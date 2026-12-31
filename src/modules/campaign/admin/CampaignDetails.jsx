
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  CalendarDays,
  MapPin,
  Building2,
  Link2,
  Megaphone,
  UserRound,
  Mail,
  Clock3,
  CheckCircle2,
  XCircle,
  Pencil,
  Archive,
  RotateCcw,
  AlertTriangle,
  X,
} from "lucide-react";

import { Link, useParams } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext.jsx";

import {
  getCampaignById,
  updateCampaignStatus,
} from "../services/campaignApi.js";

export default function CampaignDetails() {
  const { id } = useParams();
  const { user } = useAuth();

  const [campaign, setCampaign] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showConfirm, setShowConfirm] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [actionError, setActionError] = useState("");

  const isAdmin = user?.role === "ADMIN";

  const fetchCampaign = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getCampaignById(id);
      setCampaign(response.data);
    } catch (err) {
      setError(err.message || "Failed to load campaign details.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCampaign();
  }, [id]);

  const formatDate = (date) => {
    if (!date) return "Not specified";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Not specified";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const handleStatusChange = async () => {
    if (!isAdmin || !campaign) return;

    const newStatus =
      campaign.status === "ACTIVE" ? "ARCHIVED" : "ACTIVE";

    try {
      setUpdating(true);
      setActionError("");

      const response = await updateCampaignStatus(id, newStatus);

      // Update displayed campaign immediately
      setCampaign((previous) => ({
        ...previous,
        ...response.data,
      }));

      setShowConfirm(false);
    } catch (err) {
      setActionError(
        err.message || "Failed to update campaign status."
      );
    } finally {
      setUpdating(false);
    }
  };

  const DetailItem = ({ icon: Icon, label, value }) => (
    <div className="flex gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
        <Icon size={19} />
      </div>

      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
          {label}
        </p>

        <p className="mt-1 break-words text-sm font-semibold text-gray-800">
          {value || "Not specified"}
        </p>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="flex min-h-80 flex-col items-center justify-center rounded-2xl border border-gray-100 bg-white">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-purple-100 border-t-purple-600" />
        <p className="mt-4 text-sm text-gray-500">
          Loading campaign details...
        </p>
      </div>
    );
  }

  if (error || !campaign) {
    return (
      <div className="rounded-2xl border border-red-100 bg-white p-8 text-center">
        <Megaphone className="mx-auto text-red-400" size={36} />

        <h2 className="mt-4 text-lg font-bold text-gray-900">
          Unable to load campaign
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          {error || "Campaign not found."}
        </p>

        <Link
          to="/admin/campaign/campaigns"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white hover:bg-purple-700"
        >
          <ArrowLeft size={17} />
          Back to Campaigns
        </Link>
      </div>
    );
  }

  const isArchived = campaign.status === "ARCHIVED";

  return (
    <div className="space-y-7">

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Link
            to="/admin/campaign/campaigns"
            className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-purple-600"
          >
            <ArrowLeft size={16} />
            Back to Campaigns
          </Link>

          <h2 className="text-2xl font-bold text-gray-900">
            Campaign Details
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            View complete information about this campaign.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span
            className={`inline-flex items-center rounded-full px-4 py-2 text-xs font-bold ${
              isArchived
                ? "bg-gray-100 text-gray-600"
                : "bg-green-50 text-green-700"
            }`}
          >
            {campaign.status}
          </span>

          {isAdmin && (
            <>
              <Link
                to={`/admin/campaign/campaigns/${id}/edit`}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-200 transition hover:-translate-y-0.5"
              >
                <Pencil size={17} />
                Edit Campaign
              </Link>

              <button
                type="button"
                onClick={() => {
                  setActionError("");
                  setShowConfirm(true);
                }}
                className={`inline-flex items-center justify-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition ${
                  isArchived
                    ? "border-green-200 bg-green-50 text-green-700 hover:bg-green-100"
                    : "border-red-200 bg-red-50 text-red-600 hover:bg-red-100"
                }`}
              >
                {isArchived ? (
                  <RotateCcw size={17} />
                ) : (
                  <Archive size={17} />
                )}

                {isArchived ? "Activate" : "Archive"}
              </button>
            </>
          )}
        </div>
      </div>

      {/* Action Error */}
      {actionError && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {actionError}
        </div>
      )}

      {/* Campaign Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-purple-700 via-pink-500 to-orange-400 p-7 text-white sm:p-10">
        <div className="relative z-10 max-w-2xl">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/20">
            <Megaphone size={25} />
          </div>

          <p className="text-sm font-medium text-white/80">
            IMPREXIVE CAMPAIGN
          </p>

          <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
            {campaign.name}
          </h1>

          <p className="mt-3 text-sm text-white/85">
            {campaign.description ||
              "No campaign description available."}
          </p>
        </div>

        <Megaphone
          size={150}
          className="absolute -bottom-10 -right-5 rotate-12 text-white/10"
        />
      </div>

      {/* Main Details */}
      <div className="grid gap-5 lg:grid-cols-3">

        {/* Campaign Information */}
        <div className="space-y-6 rounded-2xl border border-gray-100 bg-white p-6 lg:col-span-2">
          <div>
            <h3 className="text-lg font-bold text-gray-900">
              Campaign Information
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Basic details and event information.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <DetailItem
              icon={Megaphone}
              label="Campaign Name"
              value={campaign.name}
            />

            <DetailItem
              icon={Link2}
              label="Campaign Slug"
              value={campaign.slug}
            />

            <DetailItem
              icon={MapPin}
              label="City"
              value={campaign.city}
            />

            <DetailItem
              icon={MapPin}
              label="State"
              value={campaign.state}
            />

            <DetailItem
              icon={CalendarDays}
              label="Event Date"
              value={formatDate(campaign.eventDate)}
            />

            <DetailItem
              icon={Building2}
              label="Venue"
              value={campaign.venue}
            />
          </div>

          <div className="border-t border-gray-100 pt-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
              Description
            </p>

            <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-gray-600">
              {campaign.description || "No description provided."}
            </p>
          </div>
        </div>

        {/* Status Panel */}
        <div className="space-y-5 rounded-2xl border border-gray-100 bg-white p-6">
          <div>
            <h3 className="text-lg font-bold text-gray-900">
              Campaign Status
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Current campaign settings.
            </p>
          </div>

          <div className="rounded-xl bg-gray-50 p-4">
            <div className="flex items-center gap-3">
              {isArchived ? (
                <XCircle className="text-gray-500" size={21} />
              ) : (
                <CheckCircle2 className="text-green-600" size={21} />
              )}

              <div>
                <p className="text-sm font-semibold text-gray-800">
                  {campaign.status}
                </p>
                <p className="text-xs text-gray-500">
                  Campaign status
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-gray-50 p-4">
            <div className="flex items-center gap-3">
              {campaign.registrationOpen ? (
                <CheckCircle2 className="text-green-600" size={21} />
              ) : (
                <XCircle className="text-red-500" size={21} />
              )}

              <div>
                <p className="text-sm font-semibold text-gray-800">
                  {campaign.registrationOpen ? "Open" : "Closed"}
                </p>
                <p className="text-xs text-gray-500">
                  Registration status
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
              Created By
            </p>

            <div className="mt-3 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-50 text-purple-600">
                <UserRound size={19} />
              </div>

              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-gray-800">
                  {campaign.createdBy?.name || "Not available"}
                </p>

                <p className="flex items-center gap-1 truncate text-xs text-gray-500">
                  <Mail size={12} />
                  {campaign.createdBy?.email || "Not available"}
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-5">
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <Clock3 size={14} />
              Created on {formatDate(campaign.createdAt)}
            </div>

            {campaign.updatedAt && (
              <div className="mt-2 flex items-center gap-2 text-xs text-gray-400">
                <Clock3 size={14} />
                Updated on {formatDate(campaign.updatedAt)}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">

            <div className="flex items-start justify-between">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                  isArchived
                    ? "bg-green-50 text-green-600"
                    : "bg-red-50 text-red-600"
                }`}
              >
                {isArchived ? (
                  <RotateCcw size={23} />
                ) : (
                  <AlertTriangle size={23} />
                )}
              </div>

              <button
                type="button"
                onClick={() => setShowConfirm(false)}
                disabled={updating}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
              >
                <X size={20} />
              </button>
            </div>

            <h3 className="mt-5 text-xl font-bold text-gray-900">
              {isArchived
                ? "Activate Campaign?"
                : "Archive Campaign?"}
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              {isArchived
                ? `Are you sure you want to activate "${campaign.name}"? It will become publicly available again.`
                : `Are you sure you want to archive "${campaign.name}"? It will no longer be available on the public campaign page or accept new registrations.`}
            </p>

            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                disabled={updating}
                onClick={() => setShowConfirm(false)}
                className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={updating}
                onClick={handleStatusChange}
                className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60 ${
                  isArchived
                    ? "bg-green-600 hover:bg-green-700"
                    : "bg-red-600 hover:bg-red-700"
                }`}
              >
                {updating
                  ? "Updating..."
                  : isArchived
                    ? "Yes, Activate"
                    : "Yes, Archive"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
