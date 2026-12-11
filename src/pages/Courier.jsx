
import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext";
import AuthenticatedNavbar from "../components/AuthenticatedNavbar.jsx";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/$/, "");

const initialForm = {
  client: "",
  courierCompany: "",
  awb: "",
  bookingDate: new Date().toLocaleDateString("en-CA"),
  origin: "",
  destination: "",
  weight: "",
  pcs: "",
  mode: "",
  consigneeName: "",
  leadNo: "",
  csName: "",
  spoc: "",
  items: "",
};

const REQUIRED_FIELDS = [
  "client",
  "courierCompany",
  "bookingDate",
  "origin",
  "destination",
  "consigneeName",
];

const formatDate = (date) => {
  if (!date) return "-";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "-";

  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getInputDate = (date) => {
  if (!date) return "";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "";

  const year = parsed.getFullYear();
  const month = String(parsed.getMonth() + 1).padStart(2, "0");
  const day = String(parsed.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export default function Courier() {
  const { user } = useAuth();

  const canManage =
    user?.role === "ADMIN" ||
    user?.role === "COURIER_MANAGER";

  const [couriers, setCouriers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [search, setSearch] = useState("");
  const [selectedClient, setSelectedClient] = useState("All");
  const [selectedCompany, setSelectedCompany] = useState("All");

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState(initialForm);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);


  // Freeze the page behind either modal and restore its exact previous styles.
  useEffect(() => {
    if (!showForm && !deleteId) return;

    const scrollY = window.scrollY;
    const body = document.body;
    const html = document.documentElement;
    const previousBodyStyles = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
      overflow: body.style.overflow,
    };
    const previousHtmlOverflow = html.style.overflow;

    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    body.style.overflow = "hidden";
    html.style.overflow = "hidden";

    return () => {
      Object.assign(body.style, previousBodyStyles);
      html.style.overflow = previousHtmlOverflow;
      window.scrollTo(0, scrollY);
    };
  }, [showForm, deleteId]);

  // Fetch all couriers
  const fetchCouriers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/courier`, {
        credentials: "include",
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to fetch couriers.");
      }

      setCouriers(result.data || []);
    } catch (err) {
      setError(err.message || "Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCouriers();
  }, []);

  // Unique client options
  const clients = useMemo(() => {
    return [
      ...new Set(
        couriers
          .map((item) => item.client)
          .filter(Boolean)
      ),
    ].sort();
  }, [couriers]);

  // Unique courier company options
  const companies = useMemo(() => {
    return [
      ...new Set(
        couriers
          .map((item) => item.courierCompany)
          .filter(Boolean)
      ),
    ].sort();
  }, [couriers]);

  // Filter courier records
  const filteredCouriers = useMemo(() => {
    const term = search.trim().toLowerCase();

    return couriers.filter((item) => {
      const matchesSearch =
        !term ||
        [
          item.client,
          item.courierCompany,
          item.awb,
          item.origin,
          item.destination,
          item.consigneeName,
          item.leadNo,
          item.csName,
          item.spoc,
          item.items,
          item.mode,
        ].some((value) =>
          String(value || "").toLowerCase().includes(term)
        );

      const matchesClient =
        selectedClient === "All" ||
        item.client === selectedClient;

      const matchesCompany =
        selectedCompany === "All" ||
        item.courierCompany === selectedCompany;

      const itemDate = getInputDate(item.bookingDate);

      const matchesStartDate =
        !startDate || itemDate >= startDate;

      const matchesEndDate =
        !endDate || itemDate <= endDate;

      return (
        matchesSearch &&
        matchesClient &&
        matchesCompany &&
        matchesStartDate &&
        matchesEndDate
      );
    });
  }, [
    couriers,
    search,
    selectedClient,
    selectedCompany,
    startDate,
    endDate,
  ]);

  // Statistics
  const totalRecords = filteredCouriers.length;

  const totalClients = new Set(
    filteredCouriers.map((item) => item.client)
  ).size;

  const totalCompanies = new Set(
    filteredCouriers.map((item) => item.courierCompany)
  ).size;

  // Handle form input
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Reset form
  const resetForm = () => {
    setForm({
      ...initialForm,
      bookingDate: new Date().toLocaleDateString("en-CA"),
    });

    setEditingId(null);
  };

  // Open add modal
  const openAddForm = () => {
    resetForm();
    setError("");
    setSuccess("");
    setShowForm(true);
  };

  // Open edit modal
  const openEditForm = (courier) => {
    setError("");
    setSuccess("");

    setEditingId(courier._id);

    setForm({
      client: courier.client || "",
      courierCompany: courier.courierCompany || "",
      awb: courier.awb || "",
      bookingDate: getInputDate(courier.bookingDate),
      origin: courier.origin || "",
      destination: courier.destination || "",
      weight: courier.weight ?? "",
      pcs: courier.pcs ?? "",
      mode: courier.mode || "",
      consigneeName: courier.consigneeName || "",
      leadNo: courier.leadNo || "",
      csName: courier.csName || "",
      spoc: courier.spoc || "",
      items: courier.items || "",
    });

    setShowForm(true);
  };

  // Close form
  const closeForm = () => {
    if (submitting) return;

    setShowForm(false);
    resetForm();
  };

  // Submit add / update
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      setError("");
      setSuccess("");

      for (const field of REQUIRED_FIELDS) {
        if (!String(form[field] || "").trim()) {
          throw new Error("Please fill all required fields.");
        }
      }

      if (
        (form.weight !== "" &&
          (!Number.isFinite(Number(form.weight)) ||
            Number(form.weight) < 0)) ||
        (form.pcs !== "" &&
          (!Number.isFinite(Number(form.pcs)) ||
            Number(form.pcs) < 0))
      ) {
        throw new Error("Weight and PCS must be valid non-negative numbers.");
      }

      const payload = {
        ...form,
        weight: form.weight === "" ? null : Number(form.weight),
        pcs: form.pcs === "" ? null : Number(form.pcs),
      };

      const isEditing = Boolean(editingId);

      const response = await fetch(
        isEditing
          ? `${API_URL}/courier/${editingId}`
          : `${API_URL}/courier`,
        {
          method: isEditing ? "PUT" : "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message ||
            (isEditing
              ? "Failed to update courier."
              : "Failed to add courier.")
        );
      }

      if (isEditing) {
        setCouriers((prev) =>
          prev.map((item) =>
            item._id === editingId ? result.data : item
          )
        );

        setSuccess("Courier updated successfully.");
      } else {
        setCouriers((prev) => [result.data, ...prev]);

        setSuccess("Courier added successfully.");
      }

      setShowForm(false);
      resetForm();
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  // Delete courier
  const handleDelete = async () => {
    if (!deleteId) return;

    try {
      setDeleting(true);
      setError("");

      const response = await fetch(
        `${API_URL}/courier/${deleteId}`,
        {
          method: "DELETE",
          credentials: "include",
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to delete courier.");
      }

      setCouriers((prev) =>
        prev.filter((item) => item._id !== deleteId)
      );

      setDeleteId(null);
      setSuccess("Courier deleted successfully.");
    } catch (err) {
      setError(err.message || "Failed to delete courier.");
    } finally {
      setDeleting(false);
    }
  };

  // Reset filters
  const resetFilters = () => {
    setSearch("");
    setSelectedClient("All");
    setSelectedCompany("All");
    setStartDate("");
    setEndDate("");
  };

  return (
    <div className="min-h-screen bg-[#f7f7fb] px-4 py-6 text-gray-900 sm:px-6 lg:px-8">
      <AuthenticatedNavbar />
      <div className="mx-auto max-w-[1600px]">

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-1 text-sm font-medium text-purple-600">
              IMPREXIVE MARKETING
            </p>

            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Courier Management
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Manage courier bookings, shipments and client deliveries.
            </p>
          </div>

          {canManage && (
            <button
              onClick={openAddForm}
              className="rounded-xl bg-gradient-to-r from-[#7334E4] via-[#B52BB5] to-[#FF9222] px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:opacity-90"
            >
              + Add Courier
            </button>
          )}
        </div>

        {/* Alerts */}
        {error && (
          <div className="mb-5 flex items-center justify-between rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            <span>{error}</span>
            <button onClick={() => setError("")}>✕</button>
          </div>
        )}

        {success && (
          <div className="mb-5 flex items-center justify-between rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
            <span>{success}</span>
            <button onClick={() => setSuccess("")}>✕</button>
          </div>
        )}

        {/* Statistics */}
        <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard
            title="Total Courier Records"
            value={totalRecords}
            description="Total bookings in selected results"
          />

          <StatCard
            title="Total Clients"
            value={totalClients}
            description="Unique clients in selected results"
          />

          <StatCard
            title="Courier Companies"
            value={totalCompanies}
            description="Unique courier partners"
          />
        </div>

        {/* Search and Filters */}
        <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
          <input
            type="text"
            placeholder="Search courier..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100 lg:col-span-2"
          />

          <select
            value={selectedClient}
            onChange={(e) => setSelectedClient(e.target.value)}
            className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-purple-500"
          >
            <option value="All">All Clients</option>
            {clients.map((client) => (
              <option key={client} value={client}>
                {client}
              </option>
            ))}
          </select>

          <select
            value={selectedCompany}
            onChange={(e) => setSelectedCompany(e.target.value)}
            className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-purple-500"
          >
            <option value="All">All Companies</option>
            {companies.map((company) => (
              <option key={company} value={company}>
                {company}
              </option>
            ))}
          </select>

          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            aria-label="Start booking date"
            className="min-w-0 rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm outline-none focus:border-purple-500"
          />

          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            aria-label="End booking date"
            min={startDate || undefined}
            className="min-w-0 rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm outline-none focus:border-purple-500"
          />

          <button
            onClick={resetFilters}
            className="rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-medium text-gray-600 transition hover:bg-gray-50 sm:col-span-2 lg:col-span-6"
          >
            Reset Filters
          </button>
        </div>

        {/* Courier Table */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-5 py-4">
            <h2 className="font-semibold">Courier Records</h2>

            <span className="text-sm text-gray-500">
              {filteredCouriers.length} records
            </span>
          </div>

          {loading ? (
            <div className="p-12 text-center text-sm text-gray-500">
              Loading courier records...
            </div>
          ) : filteredCouriers.length === 0 ? (
            <div className="p-12 text-center">
              <div className="mb-3 text-4xl">📦</div>

              <h3 className="font-semibold text-gray-800">
                No courier records found
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Add a courier or change your filters.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1450px] text-left text-sm">
                <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
                  <tr>
                    {canManage && (
                      <th className="px-4 py-4">Actions</th>
                    )}
                    <th className="px-4 py-4">Booking Date</th>
                    <th className="px-4 py-4">Client</th>
                    <th className="px-4 py-4">Courier Company</th>
                    <th className="px-4 py-4">AWB</th>
                    <th className="px-4 py-4">Origin</th>
                    <th className="px-4 py-4">Destination</th>
                    <th className="px-4 py-4">Consignee</th>
                    <th className="px-4 py-4">C.S. Name</th>
                    <th className="px-4 py-4">SPOC</th>
                    <th className="px-4 py-4">Items</th>
                    <th className="px-4 py-4">Weight</th>
                    <th className="px-4 py-4">PCS</th>
                    <th className="px-4 py-4">Mode</th>
                    <th className="px-4 py-4">Lead No.</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {filteredCouriers.map((item) => (
                    <tr
                      key={item._id}
                      className="transition hover:bg-gray-50"
                    >
                      {canManage && (
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => openEditForm(item)}
                              className="rounded-lg border border-purple-200 px-3 py-2 text-xs font-semibold text-purple-700 transition hover:bg-purple-50"
                            >
                              ✎ Edit
                            </button>

                            <button
                              onClick={() => setDeleteId(item._id)}
                              className="rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      )}

                      <td className="whitespace-nowrap px-4 py-4 text-gray-600">
                        {formatDate(item.bookingDate)}
                      </td>

                      <td className="px-4 py-4 font-semibold text-gray-800">
                        {item.client}
                      </td>

                      <td className="px-4 py-4 text-gray-600">
                        {item.courierCompany}
                      </td>

                      <td className="px-4 py-4 text-gray-600">
                        {item.awb || "-"}
                      </td>

                      <td className="px-4 py-4 text-gray-600">
                        {item.origin}
                      </td>

                      <td className="px-4 py-4 text-gray-600">
                        {item.destination}
                      </td>

                      <td className="px-4 py-4 text-gray-600">
                        {item.consigneeName}
                      </td>

                      <td className="px-4 py-4 text-gray-600">
                        {item.csName || "-"}
                      </td>

                      <td className="px-4 py-4 text-gray-600">
                        {item.spoc || "-"}
                      </td>

                      <td className="max-w-[200px] px-4 py-4 text-gray-600">
                        <span className="line-clamp-2">
                          {item.items || "-"}
                        </span>
                      </td>

                      <td className="px-4 py-4 text-gray-600">
                        {item.weight ?? "-"}
                      </td>

                      <td className="px-4 py-4 text-gray-600">
                        {item.pcs ?? "-"}
                      </td>

                      <td className="px-4 py-4 text-gray-600">
                        {item.mode || "-"}
                      </td>

                      <td className="px-4 py-4 text-gray-600">
                        {item.leadNo || "-"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Add / Edit Modal */}
      {showForm && canManage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-black/50 p-4"
          onMouseDown={(e) => {
            if (
              e.target === e.currentTarget &&
              !submitting
            ) {
              closeForm();
            }
          }}
        >
          <div className="flex max-h-[calc(100dvh-2rem)] min-h-0 w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">

            {/* Modal Header */}
            <div className="flex shrink-0 items-center justify-between border-b border-gray-100 bg-white px-6 py-5">
              <div>
                <h2 className="text-xl font-bold">
                  {editingId ? "Edit Courier" : "Add New Courier"}
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Enter courier booking and delivery details.
                </p>
              </div>

              <button
                type="button"
                onClick={closeForm}
                disabled={submitting}
                className="rounded-full bg-gray-100 px-3 py-2 text-gray-600 transition hover:bg-gray-200"
              >
                ✕
              </button>
            </div>

            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="min-h-0 flex-1 overflow-y-auto overscroll-y-contain space-y-5 p-6"
              style={{ WebkitOverflowScrolling: "touch", overscrollBehaviorY: "contain" }}
            >
              <div>
                <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-purple-600">
                  Booking Information
                </h3>

                <div className="grid gap-4 sm:grid-cols-2">

                  <FormField label="Client" required>
                    <input
                      name="client"
                      value={form.client}
                      onChange={handleChange}
                      placeholder="Enter client name"
                      className="form-input"
                      required
                    />
                  </FormField>

                  <FormField label="Courier Company" required>
                    <input
                      name="courierCompany"
                      value={form.courierCompany}
                      onChange={handleChange}
                      placeholder="e.g. Blue Dart, DTDC"
                      className="form-input"
                      required
                    />
                  </FormField>

                  <FormField label="Booking Date" required>
                    <input
                      type="date"
                      name="bookingDate"
                      value={form.bookingDate}
                      onChange={handleChange}
                      className="form-input"
                      required
                    />
                  </FormField>

                  <FormField label="AWB Number">
                    <input
                      name="awb"
                      value={form.awb}
                      onChange={handleChange}
                      placeholder="Enter AWB number"
                      className="form-input"
                    />
                  </FormField>

                  <FormField label="Origin" required>
                    <input
                      name="origin"
                      value={form.origin}
                      onChange={handleChange}
                      placeholder="Enter origin"
                      className="form-input"
                      required
                    />
                  </FormField>

                  <FormField label="Destination" required>
                    <input
                      name="destination"
                      value={form.destination}
                      onChange={handleChange}
                      placeholder="Enter destination"
                      className="form-input"
                      required
                    />
                  </FormField>

                  <FormField label="Consignee Name" required>
                    <input
                      name="consigneeName"
                      value={form.consigneeName}
                      onChange={handleChange}
                      placeholder="Enter consignee name"
                      className="form-input"
                      required
                    />
                  </FormField>

                  <FormField label="C.S. Name">
                    <input
                      name="csName"
                      value={form.csName}
                      onChange={handleChange}
                      placeholder="Enter C.S. name"
                      className="form-input"
                    />
                  </FormField>

                  <FormField label="SPOC">
                    <input
                      name="spoc"
                      value={form.spoc}
                      onChange={handleChange}
                      placeholder="Enter SPOC name"
                      className="form-input"
                    />
                  </FormField>

                  <FormField label="Lead Number">
                    <input
                      name="leadNo"
                      value={form.leadNo}
                      onChange={handleChange}
                      placeholder="Enter lead number"
                      className="form-input"
                    />
                  </FormField>

                  <FormField label="Items">
                    <input
                      name="items"
                      value={form.items}
                      onChange={handleChange}
                      placeholder="Enter item details"
                      className="form-input"
                    />
                  </FormField>

                  <FormField label="Weight (KG)">
                    <input
                      type="number"
                      name="weight"
                      min="0"
                      step="any"
                      value={form.weight}
                      onChange={handleChange}
                      placeholder="Optional weight"
                      className="form-input"
                    />
                  </FormField>

                  <FormField label="PCS">
                    <input
                      type="number"
                      name="pcs"
                      min="0"
                      step="1"
                      value={form.pcs}
                      onChange={handleChange}
                      placeholder="Optional pieces"
                      className="form-input"
                    />
                  </FormField>

                  <FormField label="Mode">
                    <select
                      name="mode"
                      value={form.mode}
                      onChange={handleChange}
                      className="form-input"
                    >
                      <option value="">Select Mode</option>
                      <option value="Surface">Surface</option>
                      <option value="Air">Air</option>
                      <option value="Express">Express</option>
                      <option value="Road">Road</option>
                      <option value="Other">Other</option>
                    </select>
                  </FormField>

                </div>
              </div>

              {/* Form Actions */}
              <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">
                <button
                  type="button"
                  onClick={closeForm}
                  disabled={submitting}
                  className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={submitting}
                  className="rounded-xl bg-gradient-to-r from-[#7334E4] to-[#ED2689] px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting
                    ? "Saving..."
                    : editingId
                      ? "Update Courier"
                      : "Save Courier"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteId && canManage && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-2xl">
              🗑️
            </div>

            <h2 className="text-lg font-bold text-gray-900">
              Delete Courier?
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Are you sure you want to delete this courier record?
              This action cannot be undone.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setDeleteId(null)}
                disabled={deleting}
                className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                disabled={deleting}
                className="rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:opacity-60"
              >
                {deleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Reusable statistic card
function StatCard({ title, value, description }) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <p className="text-sm text-gray-500">{title}</p>

      <h2 className="mt-2 text-3xl font-bold tracking-tight">
        {value}
      </h2>

      <p className="mt-1 text-xs text-gray-400">
        {description}
      </p>
    </div>
  );
}

// Reusable form field
function FormField({ label, required, children }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-gray-700">
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </label>

      {children}
    </div>
  );
}
