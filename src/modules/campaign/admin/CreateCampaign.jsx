
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  MapPin,
  Save,
  LoaderCircle,
  Megaphone,
  Globe,
} from "lucide-react";

import { createCampaign } from "../services/campaignApi";

const initialForm = {
  name: "",
  slug: "",
  city: "",
  state: "",
  eventDate: "",
  venue: "",
  description: "",
  registrationOpen: true,
  status: "ACTIVE",
};

export default function CreateCampaign() {
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const generateSlug = (value) =>
    value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

  const handleNameChange = (value) => {
    setForm((prev) => ({
      ...prev,
      name: value,
      slug: generateSlug(value),
    }));
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!form.name.trim()) {
      setError("Campaign name is required.");
      return;
    }

    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(form.slug)) {
      setError("Please enter a valid campaign slug.");
      return;
    }

    if (!form.city.trim() || !form.state.trim()) {
      setError("City and state are required.");
      return;
    }

    const payload = {
      name: form.name.trim(),
      slug: form.slug.trim().toLowerCase(),
      city: form.city.trim(),
      state: form.state.trim(),
      eventDate: form.eventDate
        ? new Date(form.eventDate).toISOString()
        : null,
      venue: form.venue.trim(),
      description: form.description.trim(),
      registrationOpen: form.registrationOpen,
      status: form.status,
    };

    try {
      setLoading(true);

      await createCampaign(payload);

      setSuccess("Campaign created successfully!");

      setTimeout(() => {
        navigate("/admin/campaign/campaigns");
      }, 1000);
    } catch (err) {
      setError(err.message || "Failed to create campaign.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-7">

      {/* Page Heading */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <button
            type="button"
            onClick={() => navigate("/admin/campaign")}
            className="mb-3 flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-purple-600"
          >
            <ArrowLeft size={17} />
            Back to Dashboard
          </button>

          <h2 className="text-2xl font-bold text-gray-900">
            Create Campaign
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Add the basic information for your new campaign.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Basic Information */}
        <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">

          <div className="mb-7 flex items-center gap-3">
            <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
              <Megaphone size={21} />
            </div>

            <div>
              <h3 className="font-bold text-gray-900">
                Basic Information
              </h3>
              <p className="text-xs text-gray-500">
                Campaign name and identification.
              </p>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">

            {/* Campaign Name */}
            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Campaign Name <span className="text-red-500">*</span>
              </label>

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="Enter campaign name"
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
              />
            </div>

            {/* Slug */}
            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Campaign Slug <span className="text-red-500">*</span>
              </label>

              <input
                type="text"
                name="slug"
                value={form.slug}
                onChange={handleChange}
                placeholder="campaign-name"
                required
                pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
              />

              <p className="mt-2 text-xs text-gray-400">
                URL identifier. Only lowercase letters, numbers and hyphens.
              </p>
            </div>

          </div>
        </section>

        {/* Location & Event Details */}
        <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">

          <div className="mb-7 flex items-center gap-3">
            <div className="rounded-xl bg-pink-50 p-3 text-pink-600">
              <MapPin size={21} />
            </div>

            <div>
              <h3 className="font-bold text-gray-900">
                Location & Event Details
              </h3>
              <p className="text-xs text-gray-500">
                Specify where and when the campaign takes place.
              </p>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">

            {/* City */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                City <span className="text-red-500">*</span>
              </label>

              <input
                type="text"
                name="city"
                value={form.city}
                onChange={handleChange}
                placeholder="Enter city"
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
              />
            </div>

            {/* State */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                State <span className="text-red-500">*</span>
              </label>

              <input
                type="text"
                name="state"
                value={form.state}
                onChange={handleChange}
                placeholder="Enter state"
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
              />
            </div>

            {/* Event Date */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Event Date
              </label>

              <div className="relative">
                <CalendarDays
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="date"
                  name="eventDate"
                  value={form.eventDate}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
                />
              </div>
            </div>

            {/* Venue */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Venue
              </label>

              <input
                type="text"
                name="venue"
                value={form.venue}
                onChange={handleChange}
                placeholder="Enter venue"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
              />
            </div>

          </div>
        </section>

        {/* Description */}
        <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">

          <h3 className="font-bold text-gray-900">
            Campaign Description
          </h3>

          <p className="mt-1 text-xs text-gray-500">
            Add a short introduction about this campaign.
          </p>

          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={5}
            placeholder="Write campaign description..."
            className="mt-5 w-full resize-y rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
          />
        </section>

        {/* Registration Settings */}
        <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">

          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-orange-50 p-3 text-orange-500">
              <Globe size={21} />
            </div>

            <div>
              <h3 className="font-bold text-gray-900">
                Registration Settings
              </h3>
              <p className="text-xs text-gray-500">
                Control campaign availability.
              </p>
            </div>
          </div>

          <div className="space-y-5">

            <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-gray-100 p-4">
              <div>
                <p className="text-sm font-semibold text-gray-800">
                  Open Registrations
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  Allow users to register for this campaign.
                </p>
              </div>

              <input
                type="checkbox"
                name="registrationOpen"
                checked={form.registrationOpen}
                onChange={handleChange}
                className="h-5 w-5 accent-purple-600"
              />
            </label>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Campaign Status
              </label>

              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
              >
                <option value="ACTIVE">Active</option>
                <option value="ARCHIVED">Archived</option>
              </select>
            </div>

          </div>
        </section>

        {/* Feedback */}
        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {success && (
          <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
            {success}
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">

          <button
            type="button"
            onClick={() => navigate("/admin/campaign")}
            disabled={loading}
            className="rounded-xl border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-200 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <LoaderCircle size={18} className="animate-spin" />
                Creating...
              </>
            ) : (
              <>
                <Save size={18} />
                Create Campaign
              </>
            )}
          </button>

        </div>

      </form>
    </div>
  );
}
