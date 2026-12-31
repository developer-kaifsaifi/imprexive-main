
import { useEffect, useState } from "react";
import {
  Search,
  Plus,
  Megaphone,
  CalendarDays,
  ArrowUpRight,
  RefreshCw,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext.jsx";
import { getAllCampaigns } from "../services/campaignApi.js";

export default function CampaignList() {
  const { user } = useAuth();

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");

  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch campaigns from backend
  useEffect(() => {
    let cancelled = false;

    const fetchCampaigns = async () => {
      try {
        setLoading(true);
        setError("");

        const params = {
          page: 1,
          limit: 100,
        };

        if (status !== "ALL") {
          params.status = status;
        }

        const response = await getAllCampaigns(params);

        if (!cancelled) {
          setCampaigns(
            Array.isArray(response.data) ? response.data : []
          );
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err.message || "Failed to load campaigns."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchCampaigns();

    return () => {
      cancelled = true;
    };
  }, [status]);

  // Search filter
  const filteredCampaigns = campaigns.filter((campaign) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      campaign.name?.toLowerCase().includes(searchText) ||
      campaign.city?.toLowerCase().includes(searchText) ||
      campaign.state?.toLowerCase().includes(searchText);

    return matchesSearch;
  });

  // Format event date
  const formatDate = (date) => {
    if (!date) return "Date not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date not available";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="space-y-7">

      {/* Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            All Campaigns
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            View and manage your marketing campaigns.
          </p>
        </div>

        {user?.role === "ADMIN" && (
          <Link
            to="/admin/campaign/create"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-200 transition hover:-translate-y-0.5"
          >
            <Plus size={18} />
            Create Campaign
          </Link>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">

        <div className="relative w-full sm:max-w-md">
          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search campaigns..."
            className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
          />
        </div>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none focus:border-purple-400"
        >
          <option value="ALL">All Status</option>
          <option value="ACTIVE">Active</option>
          <option value="ARCHIVED">Archived</option>
        </select>
      </div>

      {/* Loading */}
      {loading ? (
        <div className="flex min-h-80 flex-col items-center justify-center rounded-2xl border border-gray-100 bg-white">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-purple-100 border-t-purple-600" />

          <p className="mt-4 text-sm font-medium text-gray-500">
            Loading campaigns...
          </p>
        </div>
      ) : error ? (
        /* Error */
        <div className="flex min-h-80 flex-col items-center justify-center rounded-2xl border border-red-100 bg-white px-5 text-center">
          <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
            <Megaphone size={30} />
          </div>

          <h3 className="text-lg font-bold text-gray-900">
            Unable to load campaigns
          </h3>

          <p className="mt-2 max-w-sm text-sm text-gray-500">
            {error}
          </p>

          <button
            onClick={() => {
              // Changing status triggers a new fetch.
              setStatus((current) =>
                current === "ALL" ? "ACTIVE" : "ALL"
              );
            }}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-700"
          >
            <RefreshCw size={16} />
            Retry
          </button>
        </div>
      ) : filteredCampaigns.length === 0 ? (
        /* Empty State */
        <div className="flex min-h-80 flex-col items-center justify-center rounded-2xl border border-gray-100 bg-white px-5 text-center">

          <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-50 text-purple-500">
            <Megaphone size={30} />
          </div>

          <h3 className="text-lg font-bold text-gray-900">
            {search
              ? "No matching campaigns"
              : "No campaigns available"}
          </h3>

          <p className="mt-2 max-w-sm text-sm text-gray-500">
            {search
              ? "Try searching with another campaign name or location."
              : "Campaigns will appear here once they are available."}
          </p>

          {user?.role === "ADMIN" && !search && (
            <Link
              to="/admin/campaign/create"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-700"
            >
              <Plus size={17} />
              Create Your First Campaign
            </Link>
          )}
        </div>
      ) : (
        /* Campaign Listing */
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredCampaigns.map((campaign) => (
            <div
              key={campaign._id}
              className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex h-36 items-center justify-center bg-gradient-to-br from-purple-100 via-pink-50 to-orange-100">
                <Megaphone
                  size={38}
                  className="text-purple-500"
                />
              </div>

              <div className="space-y-4 p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-bold text-gray-900">
                    {campaign.name}
                  </h3>

                  <span
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                      campaign.status === "ACTIVE"
                        ? "bg-green-50 text-green-700"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {campaign.status}
                  </span>
                </div>

                <p className="text-sm text-gray-500">
                  {campaign.description || "No description available."}
                </p>

                <div className="space-y-2 text-xs text-gray-500">
                  <div className="flex items-center gap-2">
                    <CalendarDays size={15} />
                    {formatDate(campaign.eventDate)}
                  </div>

                  <p>
                    <span className="font-medium text-gray-700">
                      Location:
                    </span>{" "}
                    {campaign.city}, {campaign.state}
                  </p>

                  {campaign.venue && (
                    <p>
                      <span className="font-medium text-gray-700">
                        Venue:
                      </span>{" "}
                      {campaign.venue}
                    </p>
                  )}
                </div>

                <Link
                  to={`/admin/campaign/campaigns/${campaign._id}`}
                  className="flex items-center justify-between border-t border-gray-100 pt-4 text-sm font-semibold text-purple-600"
                >
                  View Details
                  <ArrowUpRight size={18} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
