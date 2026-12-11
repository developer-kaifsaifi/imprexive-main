
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import {
  Eye,
  EyeOff,
  Mail,
  LockKeyhole,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

const gradient =
  "linear-gradient(90deg,#7334E4 0%,#8B31D3 23%,#B52BB5 42%,#ED2689 61%,#FF9222 100%)";

const getDashboardPath = (role) => {
  switch (role) {
    case "ADMIN":
      return "/admin";
    case "INVENTORY_MANAGER":
      return "/admin";
    case "BUSINESS_HEAD":
      return "/admin";

    case "COURIER_MANAGER":
      return "/admin";

    default:
      return "/login";
  }
};

export default function Login() {
  const navigate = useNavigate();

  const { login, user, loading: authLoading } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Redirect already authenticated users.
  useEffect(() => {
    if (!authLoading && user) {
      navigate(getDashboardPath(user.role), {
        replace: true,
      });
    }
  }, [authLoading, user, navigate]);

  // Handle login.
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (submitting || authLoading) return;

    try {
      setSubmitting(true);
      setError("");

      const loggedInUser = await login(
        email.trim(),
        password
      );

      const dashboardPath = getDashboardPath(
        loggedInUser.role
      );

      if (dashboardPath === "/login") {
        setError("Your account does not have a valid role.");
        return;
      }

      navigate(dashboardPath, {
        replace: true,
      });
    } catch (err) {
      setError(
        err.message || "Login failed. Please check your credentials."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#F8F7FB] px-5 py-12 font-dm sm:px-8">

      {/* Background Decoration */}
      <div
        className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full opacity-10 blur-3xl"
        style={{ background: gradient }}
      />

      <div
        className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full opacity-10 blur-3xl"
        style={{ background: gradient }}
      />

      {/* Login Container */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.6,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative z-10 grid w-full max-w-[1050px] overflow-hidden rounded-3xl bg-white shadow-[0_20px_80px_rgba(20,15,50,0.10)] lg:grid-cols-2"
      >

        {/* Left Side */}
        <div className="relative hidden min-h-[650px] flex-col justify-between overflow-hidden bg-[#061A32] p-10 text-white lg:flex xl:p-14">

          {/* Gradient Decoration */}
          <div
            className="absolute -right-32 -top-32 h-96 w-96 rounded-full opacity-30 blur-3xl"
            style={{ background: gradient }}
          />

          <div
            className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full opacity-20 blur-3xl"
            style={{ background: gradient }}
          />

          {/* Logo */}
          <div className="relative z-10">
            <Link to="/" aria-label="Go to homepage">
              <img
                src="/assets/logos/IMPREXIVE-LOGO.svg"
                alt="Imprexive"
                className="w-[190px] object-contain"
              />
            </Link>
          </div>

          {/* Welcome Content */}
          <div className="relative z-10">
            <span className="mb-5 inline-block rounded-full border border-white/20 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-white/80">
              Welcome to Imprexive
            </span>

            <h1 className="font-manrope text-4xl font-extrabold leading-tight xl:text-5xl">
              Manage your
              <span
                className="block bg-clip-text text-transparent"
                style={{ backgroundImage: gradient }}
              >
                workspace.
              </span>
            </h1>

            <p className="mt-6 max-w-sm text-base leading-7 text-white/65">
              Access your workspace, manage operations and stay connected
              with everything happening at Imprexive.
            </p>
          </div>

          {/* Security Note */}
          <div className="relative z-10 flex items-center gap-3 border-t border-white/15 pt-6">
            <ShieldCheck
              size={22}
              className="text-[#D68AE8]"
            />

            <p className="text-sm text-white/65">
              Secure access to your workspace
            </p>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="flex flex-col justify-center px-6 py-12 sm:px-10 lg:px-12 xl:px-16">

          {/* Mobile Logo */}
          <div className="mb-10 flex justify-center lg:hidden">
            <Link to="/">
              <img
                src="/assets/logos/IMPREXIVE-LOGO.svg"
                alt="Imprexive"
                className="w-[170px] object-contain"
              />
            </Link>
          </div>

          {/* Heading */}
          <div className="mb-9">
            <span
              className="text-sm font-semibold uppercase tracking-[0.18em]"
              style={{
                backgroundImage: gradient,
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Welcome Back
            </span>

            <h2 className="mt-3 font-manrope text-3xl font-extrabold text-[#061A32] sm:text-4xl">
              Sign In
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-500">
              Enter your credentials to access your account.
            </p>
          </div>

          {/* Login Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            {/* Error Message */}
            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-600"
              >
                {error}
              </div>
            )}

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-[#061A32]"
              >
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  placeholder="Enter your email"
                  autoComplete="username"
                  required
                  disabled={submitting}
                  className="h-[52px] w-full rounded-xl border border-gray-200 bg-white pl-12 pr-4 text-sm text-[#061A32] outline-none transition-all placeholder:text-gray-400 focus:border-[#9234D5] focus:ring-4 focus:ring-purple-100 disabled:bg-gray-50"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="text-sm font-semibold text-[#061A32]"
                >
                  Password
                </label>

                <Link
                  to="/forgot-password"
                  className="text-xs font-semibold text-[#9234D5] transition-colors hover:text-[#ED2689]"
                >
                  Forgot Password?
                </Link>
              </div>

              <div className="relative">
                <LockKeyhole
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                  }}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  disabled={submitting}
                  className="h-[52px] w-full rounded-xl border border-gray-200 bg-white pl-12 pr-12 text-sm text-[#061A32] outline-none transition-all placeholder:text-gray-400 focus:border-[#9234D5] focus:ring-4 focus:ring-purple-100 disabled:bg-gray-50"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition-colors hover:text-[#9234D5]"
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-2">
              <input
                id="remember"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="size-4 accent-[#9234D5]"
              />

              <label
                htmlFor="remember"
                className="cursor-pointer text-sm text-gray-500"
              >
                Remember me
              </label>
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              whileHover={{ scale: submitting ? 1 : 0.98 }}
              whileTap={{ scale: submitting ? 1 : 0.96 }}
              disabled={submitting || authLoading}
              style={{ background: gradient }}
              className="flex h-[52px] w-full items-center justify-center gap-3 rounded-xl text-sm font-bold text-white shadow-lg shadow-purple-200/50 transition-shadow hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-70"
            >
              {submitting ? "Signing In..." : "Sign In"}

              {!submitting && <ArrowRight size={19} />}
            </motion.button>

          </form>

          {/* Bottom Note */}
          <div className="mt-8 border-t border-gray-100 pt-6 text-center">
            <p className="text-xs leading-6 text-gray-400">
              Protected access for authorized personnel only.
            </p>

            <Link
              to="/"
              className="mt-3 inline-block text-sm font-semibold text-[#9234D5] transition-colors hover:text-[#ED2689]"
            >
              Back to Website
            </Link>
          </div>

        </div>
      </motion.div>
    </section>
  );
}
