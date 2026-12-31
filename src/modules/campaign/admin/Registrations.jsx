
import { useEffect, useState } from "react";
import * as XLSX from "xlsx";
import {
  Download,
  Search,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  Users,
} from "lucide-react";

import {
  getAllCampaigns,
  getCampaignById,
  getAllRegistrations,
} from "../services/campaignApi";

const PAGE_LIMIT = 20;
const EXPORT_LIMIT = 100;

// Backend response:
// { success, count, total, page, limit, totalPages, data: [] }

const getResponseData = (response) => {
  return Array.isArray(response?.data) ? response.data : [];
};

const formatDate = (date) => {
  if (!date) return "";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "";

  return parsedDate.toLocaleDateString("en-IN");
};

const Registrations = () => {
  const [campaigns, setCampaigns] = useState([]);
  const [registrations, setRegistrations] = useState([]);

  const [selectedCampaign, setSelectedCampaign] = useState("");
  const [search, setSearch] = useState("");

  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const [loadingCampaigns, setLoadingCampaigns] = useState(true);
  const [loading, setLoading] = useState(false);
  const [exporting, setExporting] = useState(false);

  const [error, setError] = useState("");

  // ==========================================
  // FETCH CAMPAIGNS
  // ==========================================

  const fetchCampaigns = async () => {
    try {
      setLoadingCampaigns(true);

      const response = await getAllCampaigns({
        page: 1,
        limit: 100,
      });

      const campaignData = getResponseData(response);

      setCampaigns(campaignData);
    } catch (err) {
      console.error("Campaign Fetch Error:", err);
      setError(err.message || "Failed to load campaigns.");
    } finally {
      setLoadingCampaigns(false);
    }
  };

  useEffect(() => {
    fetchCampaigns();
  }, []);

  // ==========================================
  // FETCH REGISTRATIONS
  // ==========================================

  const fetchRegistrations = async () => {
    if (!selectedCampaign) {
      setRegistrations([]);
      setTotal(0);
      setTotalPages(1);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await getAllRegistrations({
        page,
        limit: PAGE_LIMIT,
        campaignId: selectedCampaign,
        search: search.trim(),
      });

      const registrationData = getResponseData(response);

      setRegistrations(registrationData);
      setTotal(Number(response?.total || 0));
      setTotalPages(Math.max(1, Number(response?.totalPages || 1)));
    } catch (err) {
      console.error("Registration Fetch Error:", err);

      setError(err.message || "Failed to load registrations.");
      setRegistrations([]);
      setTotal(0);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRegistrations();
  }, [selectedCampaign, page, search]);

  // ==========================================
  // FETCH ALL REGISTRATIONS FOR EXCEL
  // ==========================================

  const fetchAllRegistrations = async (campaignId) => {
    const firstResponse = await getAllRegistrations({
      page: 1,
      limit: EXPORT_LIMIT,
      campaignId,
    });

    const allRegistrations = [
      ...getResponseData(firstResponse),
    ];

    const totalPagesToFetch = Math.max(
      1,
      Number(firstResponse?.totalPages || 1)
    );

    for (
      let currentPage = 2;
      currentPage <= totalPagesToFetch;
      currentPage++
    ) {
      const response = await getAllRegistrations({
        page: currentPage,
        limit: EXPORT_LIMIT,
        campaignId,
      });

      allRegistrations.push(...getResponseData(response));
    }

    return allRegistrations;
  };

  // ==========================================
  // EXPORT EXCEL
  // ==========================================

  const handleExportExcel = async () => {
    if (!selectedCampaign) {
      setError("Please select a campaign first.");
      return;
    }

    try {
      setExporting(true);
      setError("");

      // Fetch selected campaign's complete details
      const campaignResponse = await getCampaignById(
        selectedCampaign
      );

      const campaign = campaignResponse?.data;

      if (!campaign) {
        throw new Error("Campaign details not found.");
      }

      // Fetch every registration of selected campaign
      const allRegistrations = await fetchAllRegistrations(
        selectedCampaign
      );

      if (!allRegistrations.length) {
        setError("No customer registrations found for this campaign.");
        return;
      }

      // ======================================
      // CAMPAIGN INFORMATION
      // Campaign name intentionally excluded
      // ======================================

      const campaignInformation = [
        ["CAMPAIGN INFORMATION", ""],
        ["City", campaign.city || ""],
        ["State", campaign.state || ""],
        ["Event Date", formatDate(campaign.eventDate)],
        ["Venue", campaign.venue || ""],
        ["Description", campaign.description || ""],
        ["Campaign Status", campaign.status || ""],
        [
          "Registration Status",
          campaign.registrationOpen ? "Open" : "Closed",
        ],
        [],
        ["CUSTOMER REGISTRATIONS"],
      ];

      // ======================================
      // CUSTOMER REGISTRATION HEADERS
      // ======================================

      const registrationHeaders = [
        "First Name",
        "Last Name",
        "Company",
        "Designation",
        "City",
        "Email",
        "Mobile",
        "Data Sharing Consent",
        "Marketing Consent",
        "Registration Date",
        "Custom Fields",
      ];

      // ======================================
      // CUSTOMER REGISTRATION DATA
      // Company comes from registration.company
      // ======================================

      const registrationRows = allRegistrations.map(
        (registration) => {
          const customFields =
            registration.customFields &&
            typeof registration.customFields === "object"
              ? registration.customFields
              : {};

          return [
            registration.firstName || "",
            registration.lastName || "",
            registration.company || "",
            registration.designation || "",
            registration.city || "",
            registration.email || "",
            registration.mobile || "",
            registration.dataSharingConsent ? "Yes" : "No",
            registration.marketingConsent ? "Yes" : "No",
            formatDate(registration.createdAt),
            Object.entries(customFields)
              .map(([key, value]) => `${key}: ${value}`)
              .join(" | "),
          ];
        }
      );

      // ======================================
      // CREATE SINGLE EXCEL SHEET
      // ======================================

      const worksheetData = [
        ...campaignInformation,
        registrationHeaders,
        ...registrationRows,
      ];

      const worksheet = XLSX.utils.aoa_to_sheet(
        worksheetData
      );

      // Column widths
      worksheet["!cols"] = [
        { wch: 16 },
        { wch: 16 },
        { wch: 28 },
        { wch: 22 },
        { wch: 18 },
        { wch: 30 },
        { wch: 18 },
        { wch: 22 },
        { wch: 20 },
        { wch: 20 },
        { wch: 40 },
      ];

      const workbook = XLSX.utils.book_new();

      XLSX.utils.book_append_sheet(
        workbook,
        worksheet,
        "Registrations"
      );

      XLSX.writeFile(
        workbook,
        "Campaign-Registrations.xlsx"
      );
    } catch (err) {
      console.error("Excel Export Error:", err);

      setError(
        err.message || "Failed to export Excel file."
      );
    } finally {
      setExporting(false);
    }
  };

  // ==========================================
  // CAMPAIGN SELECTION
  // ==========================================

  const handleCampaignChange = (event) => {
    setSelectedCampaign(event.target.value);
    setPage(1);
    setSearch("");
    setRegistrations([]);
    setTotal(0);
    setError("");
  };

  // ==========================================
  // SEARCH
  // ==========================================

  const handleSearchChange = (event) => {
    setSearch(event.target.value);
    setPage(1);
  };

  const selectedCampaignData = campaigns.find(
    (campaign) => campaign._id === selectedCampaign
  );

  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Campaign Registrations
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            View and export customer registrations campaign-wise.
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportExcel}
          disabled={
            !selectedCampaign ||
            exporting ||
            loading ||
            loadingCampaigns ||
            total === 0
          }
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7334E4] via-[#B52BB5] to-[#FF9222] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {exporting ? (
            <RefreshCw
              size={18}
              className="animate-spin"
            />
          ) : (
            <Download size={18} />
          )}

          {exporting ? "Exporting..." : "Export Excel"}
        </button>

      </div>

      {/* CAMPAIGN FILTER */}

      <div className="rounded-2xl border border-gray-200 bg-white p-5">

        <label className="mb-2 block text-sm font-semibold text-gray-700">
          Select Campaign
        </label>

        <select
          value={selectedCampaign}
          onChange={handleCampaignChange}
          disabled={loadingCampaigns}
          className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-purple-400 md:max-w-md"
        >
          <option value="">
            {loadingCampaigns
              ? "Loading campaigns..."
              : "Select a campaign"}
          </option>

          {campaigns.map((campaign) => (
            <option
              key={campaign._id}
              value={campaign._id}
            >
              {campaign.name}
            </option>
          ))}
        </select>

        {selectedCampaignData && (
          <div className="mt-3 text-sm text-gray-500">
            {selectedCampaignData.city},{" "}
            {selectedCampaignData.state}
          </div>
        )}

      </div>

      {/* ERROR */}

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* SHOW ONLY AFTER CAMPAIGN SELECTION */}

      {!selectedCampaign ? (
        <div className="rounded-2xl border border-gray-200 bg-white px-5 py-16 text-center">

          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-50 text-purple-600">
            <Users size={26} />
          </div>

          <h3 className="text-lg font-semibold text-gray-900">
            Select a Campaign
          </h3>

          <p className="mt-2 text-sm text-gray-500">
            Select a campaign above to view its customer registrations.
          </p>

        </div>
      ) : (
        <>
          {/* SEARCH */}

          <div className="flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-4 md:flex-row md:items-center">

            <div className="relative flex-1">

              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                value={search}
                onChange={handleSearchChange}
                placeholder="Search customer, company, email or mobile..."
                className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-purple-400"
              />

            </div>

          </div>

          {/* TOTAL REGISTRATIONS */}

          <div className="rounded-2xl border border-gray-200 bg-white p-5">

            <p className="text-sm text-gray-500">
              Total Customer Registrations
            </p>

            <p className="mt-1 text-3xl font-bold text-gray-900">
              {total}
            </p>

          </div>

          {/* TABLE */}

          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">

            <div className="overflow-x-auto">

              <table className="w-full min-w-[1000px] text-left text-sm">

                <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">

                  <tr>
                    <th className="px-5 py-4">Participant</th>
                    <th className="px-5 py-4">Company</th>
                    <th className="px-5 py-4">Designation</th>
                    <th className="px-5 py-4">City</th>
                    <th className="px-5 py-4">Email</th>
                    <th className="px-5 py-4">Mobile</th>
                    <th className="px-5 py-4">Registered On</th>
                  </tr>

                </thead>

                <tbody className="divide-y divide-gray-100">

                  {loading ? (
                    <tr>
                      <td
                        colSpan={7}
                        className="px-5 py-12 text-center text-gray-500"
                      >
                        Loading customer registrations...
                      </td>
                    </tr>
                  ) : registrations.length === 0 ? (
                    <tr>
                      <td
                        colSpan={7}
                        className="px-5 py-12 text-center text-gray-500"
                      >
                        No customer registrations found.
                      </td>
                    </tr>
                  ) : (
                    registrations.map((registration) => (
                      <tr
                        key={registration._id}
                        className="transition hover:bg-gray-50"
                      >

                        <td className="px-5 py-4 font-semibold text-gray-900">
                          {registration.firstName}{" "}
                          {registration.lastName}
                        </td>

                        {/* CUSTOMER COMPANY */}
                        <td className="px-5 py-4 font-medium text-gray-700">
                          {registration.company || "—"}
                        </td>

                        <td className="px-5 py-4 text-gray-600">
                          {registration.designation || "—"}
                        </td>

                        <td className="px-5 py-4 text-gray-600">
                          {registration.city || "—"}
                        </td>

                        <td className="px-5 py-4 text-gray-600">
                          {registration.email || "—"}
                        </td>

                        <td className="px-5 py-4 text-gray-600">
                          {registration.mobile || "—"}
                        </td>

                        <td className="px-5 py-4 text-gray-600">
                          {formatDate(registration.createdAt) || "—"}
                        </td>

                      </tr>
                    ))
                  )}

                </tbody>

              </table>

            </div>

            {/* PAGINATION */}

            <div className="flex flex-col gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">

              <p className="text-sm text-gray-500">
                Page {page} of {totalPages} · {total} registrations
              </p>

              <div className="flex items-center gap-2">

                <button
                  type="button"
                  disabled={page <= 1 || loading}
                  onClick={() => setPage((current) => current - 1)}
                  className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-sm disabled:opacity-40"
                >
                  <ChevronLeft size={16} />
                  Previous
                </button>

                <button
                  type="button"
                  disabled={page >= totalPages || loading}
                  onClick={() => setPage((current) => current + 1)}
                  className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-sm disabled:opacity-40"
                >
                  Next
                  <ChevronRight size={16} />
                </button>

              </div>

            </div>

          </div>
        </>
      )}

    </div>
  );
};

export default Registrations;
