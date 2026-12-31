
import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Save,
  Megaphone,
  CalendarDays,
  MapPin,
  Building2,
  FileText,
  Link2,
} from "lucide-react";

import {
  getCampaignById,
  updateCampaign,
} from "../services/campaignApi.js";

const initialForm = {
  name: "",
  slug: "",
  city: "",
  state: "",
  eventDate: "",
  venue: "",
  description: "",
  registrationOpen: true,
};

export default function EditCampaign() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Fetch existing campaign
  useEffect(() => {
    let cancelled = false;

    const fetchCampaign = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getCampaignById(id);
        const campaign = response.data;

        if (!cancelled) {
          setForm({
            name: campaign.name || "",
            slug: campaign.slug || "",
            city: campaign.city || "",
            state: campaign.state || "",
            eventDate: campaign.eventDate
              ? new Date(campaign.eventDate)
                  .toISOString()
                  .slice(0, 10)
              : "",
            venue: campaign.venue || "",
            description: campaign.description || "",
            registrationOpen: campaign.registrationOpen ?? true,
          });
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err.message || "Failed to load campaign."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchCampaign();

    return () => {
      cancelled = true;
    };
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (
      !form.name.trim() ||
      !form.slug.trim() ||
      !form.city.trim() ||
      !form.state.trim()
    ) {
      setError("Please fill all required fields.");
      return;
    }

    const payload = {
      ...form,
      name: form.name.trim(),
      slug: form.slug.trim().toLowerCase(),
      city: form.city.trim(),
      state: form.state.trim(),
      venue: form.venue.trim(),
      description: form.description.trim(),
      eventDate: form.eventDate || null,
    };

    try {
      setSaving(true);

      const response = await updateCampaign(id, payload);

      setSuccess(
        response.message || "Campaign updated successfully."
      );

      setTimeout(() => {
        navigate(`/admin/campaign/campaigns/${id}`);
      }, 700);
    } catch (err) {
      setError(
        err.message || "Failed to update campaign."
      );
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-purple-400 focus:ring-2 focus:ring-purple-100";

  const labelClass =
    "mb-2 block text-sm font-semibold text-gray-700";

  if (loading) {
    return (
      <div className="flex min-h-80 flex-col items-center justify-center rounded-2xl border border-gray-100 bg-white">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-purple-100 border-t-purple-600" />
        <p className="mt-4 text-sm text-gray-500">
          Loading campaign...
        </p>
      </div>
    );
  }

  if (error && !form.name) {
    return (
      <div className="rounded-2xl border border-red-100 bg-white p-8 text-center">
        <h2 className="text-lg font-bold text-gray-900">
          Unable to load campaign
        </h2>

        <p className="mt-2 text-sm text-red-500">{error}</p>

        <Link
          to="/admin/campaign/campaigns"
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white"
        >
          <ArrowLeft size={17} />
          Back to Campaigns
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-7">

      {/* Heading */}
      <div>
        <Link
          to={`/admin/campaign/campaigns/${id}`}
          className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-purple-600"
        >
          <ArrowLeft size={16} />
          Back to Campaign Details
        </Link>

        <h2 className="text-2xl font-bold text-gray-900">
          Edit Campaign
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Update your campaign information and settings.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">

        <div className="rounded-2xl border border-gray-100 bg-white p-6 sm:p-8">

          <div className="mb-7 flex items-center gap-3 border-b border-gray-100 pb-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
              <Megaphone size={21} />
            </div>

            <div>
              <h3 className="font-bold text-gray-900">
                Basic Information
              </h3>
              <p className="text-xs text-gray-500">
                Campaign identity and location.
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">

            <div className="sm:col-span-2">
              <label className={labelClass}>
                Campaign Name *
              </label>

              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter campaign name"
                className={inputClass}
                required
              />
            </div>

            <div className="sm:col-span-2">
              <label className={labelClass}>
                Campaign Slug *
              </label>

              <div className="relative">
                <Link2
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  name="slug"
                  value={form.slug}
                  onChange={handleChange}
                  placeholder="campaign-name"
                  className={`${inputClass} pl-11`}
                  required
                />
              </div>

              <p className="mt-2 text-xs text-gray-400">
                Lowercase letters, numbers and hyphens only.
              </p>
            </div>

            <div>
              <label className={labelClass}>
                City *
              </label>

              <div className="relative">
                <MapPin
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  placeholder="Enter city"
                  className={`${inputClass} pl-11`}
                  required
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>
                State *
              </label>

              <input
                name="state"
                value={form.state}
                onChange={handleChange}
                placeholder="Enter state"
                className={inputClass}
                required
              />
            </div>
          </div>
        </div>

        {/* Event Information */}
        <div className="rounded-2xl border border-gray-100 bg-white p-6 sm:p-8">

          <div className="mb-7 flex items-center gap-3 border-b border-gray-100 pb-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-pink-50 text-pink-600">
              <CalendarDays size={21} />
            </div>

            <div>
              <h3 className="font-bold text-gray-900">
                Event Information
              </h3>
              <p className="text-xs text-gray-500">
                Date and venue details.
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">

            <div>
              <label className={labelClass}>
                Event Date
              </label>

              <input
                type="date"
                name="eventDate"
                value={form.eventDate}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>
                Venue
              </label>

              <div className="relative">
                <Building2
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  name="venue"
                  value={form.venue}
                  onChange={handleChange}
                  placeholder="Enter event venue"
                  className={`${inputClass} pl-11`}
                />
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className={labelClass}>
                Campaign Description
              </label>

              <div className="relative">
                <FileText
                  size={17}
                  className="absolute left-4 top-4 text-gray-400"
                />

                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Describe your campaign..."
                  rows={5}
                  className={`${inputClass} resize-y pl-11`}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Registration Settings */}
        <div className="rounded-2xl border border-gray-100 bg-white p-6 sm:p-8">

          <h3 className="font-bold text-gray-900">
            Registration Settings
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            Control whether visitors can register for this campaign.
          </p>

          <label className="mt-5 flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-gray-100 bg-gray-50 p-4">
            <div>
              <p className="text-sm font-semibold text-gray-800">
                Open Registrations
              </p>

              <p className="mt-1 text-xs text-gray-500">
                Allow visitors to submit campaign registration forms.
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
        </div>

        {/* Messages */}
        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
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
          <Link
            to={`/admin/campaign/campaigns/${id}`}
            className="inline-flex items-center justify-center rounded-xl border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-200 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Save size={17} />
            {saving ? "Saving Changes..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}
