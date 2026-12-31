
import { useEffect, useState } from "react";

import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  MapPin,
  Building2,
  CheckCircle2,
  LoaderCircle,
  Users,
  Lightbulb,
  Network,
  Zap,
} from "lucide-react";

import {
  getCampaignBySlug,
  registerForCampaign,
} from "../../services/campaignApi";

const SLUG = "servicenow";

const initialForm = {
  firstName: "",
  lastName: "",
  company: "",
  designation: "",
  city: "",
  email: "",
  mobile: "",
  dataSharingConsent: false,
  marketingConsent: false,
};

const formatDate = (date) => {
  if (!date) return "Date to be announced";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return "Date to be announced";
  }

  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const features = [
  {
    icon: Network,
    title: "Connected Experiences",
    description: "Bring people, processes and systems together.",
  },
  {
    icon: Zap,
    title: "Intelligent Workflows",
    description: "Discover smarter ways to work.",
  },
  {
    icon: Lightbulb,
    title: "New Perspectives",
    description: "Explore new possibilities for enterprise technology.",
  },
  {
    icon: Users,
    title: "Meaningful Connections",
    description: "Connect with professionals and exchange ideas.",
  },
];

function ServiceNowLandingPage() {
  const [campaign, setCampaign] = useState(null);
  const [form, setForm] = useState(initialForm);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  // Fetch campaign details from backend
  useEffect(() => {
    const fetchCampaign = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getCampaignBySlug(SLUG);

        setCampaign(
          response?.data?.campaign ||
          response?.data ||
          response?.campaign ||
          null
        );
      } catch (err) {
        setCampaign(null);
        setError(err.message || "Unable to load campaign.");
      } finally {
        setLoading(false);
      }
    };

    fetchCampaign();
  }, []);

  // Handle form input changes
  const handleChange = (event) => {
    const { name, value, checked, type } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Submit registration
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.dataSharingConsent) {
      setError("Please accept the data sharing consent.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      await registerForCampaign(SLUG, {
        ...form,
        customFields: {},
      });

      setSuccess(true);
      setForm(initialForm);
    } catch (err) {
      setError(
        err.message || "Registration failed. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Loading screen
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#071B32]">
        <LoaderCircle
          size={36}
          className="animate-spin text-[#62D5FF]"
        />
      </div>
    );
  }

  // Campaign not found
  if (!campaign) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#071B32] px-5 text-center text-white">
        <h1 className="text-3xl font-bold">
          Campaign Not Available
        </h1>

        <p className="mt-3 max-w-md text-sm text-slate-400">
          {error || "This event could not be found."}
        </p>
      </div>
    );
  }

  const registrationOpen = campaign.registrationOpen;

  return (
    <main className="min-h-screen overflow-hidden bg-[#F5F8FC] text-[#10243A]">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#071B32] text-white">

        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -right-40 -top-40 h-[600px] w-[600px] rounded-full border border-[#40C5F4]/10" />

          <div className="absolute -right-20 -top-20 h-[400px] w-[400px] rounded-full border border-[#40C5F4]/10" />

          <div className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-[#0879B9]/20 to-transparent" />

          <div className="absolute -bottom-48 left-1/4 h-96 w-96 rounded-full bg-[#0879B9]/20 blur-[120px]" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.1fr_0.9fr] lg:px-12">

          <div>
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#43C9F4]/30 bg-[#43C9F4]/10 px-4 py-2 text-xs font-semibold tracking-[0.15em] text-[#7BDFFF]">
              <span className="h-2 w-2 rounded-full bg-[#43C9F4]" />
              TECHNOLOGY & INNOVATION EVENT
            </div>

            <h1 className="max-w-3xl text-5xl font-extrabold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
              {campaign.name}

              <span className="mt-3 block bg-gradient-to-r from-[#45C9F4] to-[#8EE7FF] bg-clip-text text-transparent">
                Reimagine Work.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              {campaign.description ||
                "Explore the future of enterprise technology, smarter workflows and connected experiences."}
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#register"
                className="inline-flex items-center gap-3 rounded-lg bg-[#00A7D8] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#00A7D8]/20 transition hover:-translate-y-1 hover:bg-[#008FBE]"
              >
                Register Now
                <ArrowRight size={18} />
              </a>

              <a
                href="#about"
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Explore Event
                <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="mt-14 grid gap-5 border-t border-white/10 pt-8 sm:grid-cols-2">

              <div className="flex items-center gap-3">
                <CalendarDays className="text-[#5BD5FA]" size={21} />

                <div>
                  <p className="text-xs text-slate-400">
                    Event Date
                  </p>

                  <p className="mt-1 text-sm font-semibold">
                    {formatDate(campaign.eventDate)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <MapPin className="text-[#5BD5FA]" size={21} />

                <div>
                  <p className="text-xs text-slate-400">
                    Location
                  </p>

                  <p className="mt-1 text-sm font-semibold">
                    {campaign.city}, {campaign.state}
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="relative">
            <div className="absolute -inset-5 rounded-[35px] bg-[#00A7D8]/10 blur-3xl" />

            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#123A5A] via-[#0C2A47] to-[#071B32] p-7 sm:p-10">

              <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-[#5BD5FA]/20" />

              <div className="absolute -right-8 -top-8 h-48 w-48 rounded-full border border-[#5BD5FA]/20" />

              <div className="relative">
                <p className="text-xs font-semibold tracking-[0.25em] text-[#6EDBFF]">
                  THE FUTURE OF WORK
                </p>

                <div className="my-12 grid grid-cols-2 gap-4">
                  {features.map((item, index) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.title}
                        className={`rounded-2xl border border-white/10 bg-white/[0.05] p-5 ${
                          index % 2 === 1 ? "mt-8" : ""
                        }`}
                      >
                        <Icon
                          size={26}
                          className="text-[#63D7FA]"
                        />

                        <p className="mt-5 text-sm font-bold">
                          {item.title}
                        </p>

                        <p className="mt-2 text-xs leading-5 text-slate-400">
                          {item.description}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="border-t border-white/10 pt-6">
                  <p className="text-sm text-slate-400">
                    Event Experience
                  </p>

                  <p className="mt-2 text-lg font-extrabold tracking-wide">
                    {campaign.name}
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ABOUT EVENT */}
      <section
        id="about"
        className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">

          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-[0.25em] text-[#0879B9]">
              ABOUT THE EVENT
            </p>

            <h2 className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl">
              Transform the way
              <span className="text-[#0879B9]">
                {" "}work works.
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-500">
              Join us for an engaging experience focused on
              enterprise technology, digital transformation and
              the future of connected workflows.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {features.slice(0, 3).map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-[#F7FAFD] p-7 transition hover:-translate-y-1 hover:border-[#8BDDF5]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#DDF5FC] text-[#0879B9]">
                    <Icon size={24} />
                  </div>

                  <h3 className="mt-6 text-lg font-bold">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* EVENT DETAILS */}
      <section className="bg-[#EDF4F9] px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">

          <p className="text-xs font-bold tracking-[0.25em] text-[#0879B9]">
            EVENT DETAILS
          </p>

          <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
            Be there. Be part of it.
          </h2>

          <div className="mt-10 grid gap-5 md:grid-cols-2">

            <div className="rounded-2xl bg-white p-7">
              <CalendarDays className="text-[#0879B9]" size={27} />

              <p className="mt-6 text-sm text-slate-500">
                Date
              </p>

              <h3 className="mt-2 text-xl font-bold">
                {formatDate(campaign.eventDate)}
              </h3>
            </div>

            <div className="rounded-2xl bg-white p-7">
              <MapPin className="text-[#0879B9]" size={27} />

              <p className="mt-6 text-sm text-slate-500">
                Location
              </p>

              <h3 className="mt-2 text-xl font-bold">
                {campaign.city}, {campaign.state}
              </h3>
            </div>

            <div className="rounded-2xl bg-white p-7 md:col-span-2">
              <Building2 className="text-[#0879B9]" size={27} />

              <p className="mt-6 text-sm text-slate-500">
                Venue
              </p>

              <h3 className="mt-2 text-xl font-bold">
                {campaign.venue || "Venue to be announced"}
              </h3>
            </div>

          </div>
        </div>
      </section>

      {/* REGISTRATION */}
      <section
        id="register"
        className="bg-[#071B32] px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-28"
      >
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">

          {/* LEFT INFORMATION */}
          <div className="lg:sticky lg:top-20 lg:h-fit">
            <p className="text-xs font-bold tracking-[0.25em] text-[#65D7F8]">
              REGISTRATION
            </p>

            <h2 className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl">
              Make your
              <br />
              next move
              <br />
              <span className="text-[#65D7F8]">
                count.
              </span>
            </h2>

            <p className="mt-6 max-w-md text-sm leading-7 text-slate-400">
              Register your interest in the {campaign.name}.
              Share your details below to complete your registration.
            </p>

            <div className="mt-10 flex items-center gap-3">
              <CalendarDays className="text-[#65D7F8]" size={20} />

              <span className="text-sm text-slate-300">
                {formatDate(campaign.eventDate)}
              </span>
            </div>

            <div className="mt-4 flex items-center gap-3">
              <MapPin className="text-[#65D7F8]" size={20} />

              <span className="text-sm text-slate-300">
                {campaign.city}, {campaign.state}
              </span>
            </div>
          </div>

          {/* FORM CARD */}
          <div className="rounded-3xl border border-white/10 bg-[#102A43] p-6 sm:p-10">

            {success ? (
              <div className="flex min-h-[420px] flex-col items-center justify-center text-center">

                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-400/10 text-green-400">
                  <CheckCircle2 size={42} />
                </div>

                <h3 className="mt-7 text-3xl font-bold">
                  You're Registered!
                </h3>

                <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">
                  Thank you for registering for the {campaign.name}.
                  Your registration has been submitted successfully.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSuccess(false);
                    setError("");
                  }}
                  className="mt-8 rounded-lg border border-white/20 px-6 py-3 text-sm font-semibold transition hover:bg-white/10"
                >
                  Back to Event
                </button>
              </div>
            ) : !registrationOpen ? (
              <div className="flex min-h-[300px] flex-col items-center justify-center text-center">
                <h3 className="text-2xl font-bold">
                  Registrations Closed
                </h3>

                <p className="mt-3 text-sm text-slate-400">
                  Registration for this event is currently unavailable.
                </p>
              </div>
            ) : (
              <>
                <h3 className="text-2xl font-bold">
                  Registration Form
                </h3>

                <p className="mt-2 text-sm text-slate-400">
                  All fields marked with * are required.
                </p>

                {error && (
                  <div
                    role="alert"
                    className="mt-6 rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-300"
                  >
                    {error}
                  </div>
                )}

                <form
                  onSubmit={handleSubmit}
                  className="mt-8 space-y-6"
                >

                  {/* NAME */}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="firstName" className="form-label">
                        First Name *
                      </label>

                      <input
                        id="firstName"
                        required
                        name="firstName"
                        value={form.firstName}
                        onChange={handleChange}
                        placeholder="Enter first name"
                        autoComplete="given-name"
                        className="form-input"
                      />
                    </div>

                    <div>
                      <label htmlFor="lastName" className="form-label">
                        Last Name *
                      </label>

                      <input
                        id="lastName"
                        required
                        name="lastName"
                        value={form.lastName}
                        onChange={handleChange}
                        placeholder="Enter last name"
                        autoComplete="family-name"
                        className="form-input"
                      />
                    </div>
                  </div>

                  {/* COMPANY AND DESIGNATION */}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="company" className="form-label">
                        Company *
                      </label>

                      <input
                        id="company"
                        required
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                        placeholder="Company name"
                        autoComplete="organization"
                        className="form-input"
                      />
                    </div>

                    <div>
                      <label htmlFor="designation" className="form-label">
                        Designation *
                      </label>

                      <input
                        id="designation"
                        required
                        name="designation"
                        value={form.designation}
                        onChange={handleChange}
                        placeholder="Your designation"
                        className="form-input"
                      />
                    </div>
                  </div>

                  {/* CITY */}
                  <div>
                    <label htmlFor="city" className="form-label">
                      City *
                    </label>

                    <input
                      id="city"
                      required
                      name="city"
                      value={form.city}
                      onChange={handleChange}
                      placeholder="Your city"
                      autoComplete="address-level2"
                      className="form-input"
                    />
                  </div>

                  {/* CONTACT */}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="email" className="form-label">
                        Email Address *
                      </label>

                      <input
                        id="email"
                        required
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="name@company.com"
                        autoComplete="email"
                        className="form-input"
                      />
                    </div>

                    <div>
                      <label htmlFor="mobile" className="form-label">
                        Mobile Number *
                      </label>

                      <input
                        id="mobile"
                        required
                        type="tel"
                        name="mobile"
                        value={form.mobile}
                        onChange={handleChange}
                        placeholder="+91 XXXXX XXXXX"
                        autoComplete="tel"
                        className="form-input"
                      />
                    </div>
                  </div>

                  {/* CONSENT CHECKBOXES */}
                  <div className="space-y-4 border-t border-white/10 pt-6">

                    <label className="flex items-start gap-3 text-sm leading-6 text-slate-300">
                      <input
                        required
                        type="checkbox"
                        name="dataSharingConsent"
                        checked={form.dataSharingConsent}
                        onChange={handleChange}
                        className="mt-1 h-4 w-4 shrink-0 accent-[#00A7D8]"
                      />

                      <span>
                        I agree to the collection and processing
                        of my information for this event registration. *
                      </span>
                    </label>

                    <label className="flex items-start gap-3 text-sm leading-6 text-slate-300">
                      <input
                        type="checkbox"
                        name="marketingConsent"
                        checked={form.marketingConsent}
                        onChange={handleChange}
                        className="mt-1 h-4 w-4 shrink-0 accent-[#00A7D8]"
                      />

                      <span>
                        I agree to receive future updates and
                        marketing communications.
                      </span>
                    </label>

                  </div>

                  {/* SUBMIT */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex w-full items-center justify-center gap-3 rounded-lg bg-[#00A7D8] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#008FBE] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <LoaderCircle
                          size={18}
                          className="animate-spin"
                        />
                        Submitting Registration...
                      </>
                    ) : (
                      <>
                        Submit Registration
                        <ArrowRight size={18} />
                      </>
                    )}
                  </button>

                  <p className="text-center text-xs text-slate-500">
                    Your information will be used for event registration.
                  </p>

                </form>
              </>
            )}

          </div>
        </div>
      </section>

      {/* STANDALONE FOOTER */}
      <footer className="border-t border-white/10 bg-[#041426] px-5 py-8 text-white sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-4">
          <p className="text-sm font-semibold tracking-wide text-slate-300">
            {campaign.name}
          </p>

          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </footer>

      {/* FORM STYLES */}
      <style>{`
        .form-label {
          display: block;
          margin-bottom: 9px;
          color: #D5E1EC;
          font-size: 13px;
          font-weight: 600;
        }

        .form-input {
          width: 100%;
          border: 1px solid rgba(255,255,255,0.13);
          background: rgba(255,255,255,0.045);
          border-radius: 10px;
          padding: 14px 15px;
          color: white;
          font-size: 14px;
          outline: none;
          transition: border-color 0.2s, background 0.2s;
        }

        .form-input::placeholder {
          color: #8394A6;
        }

        .form-input:focus {
          border-color: #00A7D8;
          background: rgba(255,255,255,0.08);
        }

        .form-input:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
      `}</style>

    </main>
  );
}

export default ServiceNowLandingPage;
