
import { Link } from "react-router-dom";
import { Mail, ArrowUpRight } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const gradient =
  "linear-gradient(90deg,#7334E4 0%,#8B31D3 23%,#B52BB5 42%,#ED2689 61%,#FF9222 100%)";

const certifications = [
  {
    src: "/assets/logos/one 1.svg",
    alt: "Certification 1",
  },
  {
    src: "/assets/logos/two 1.svg",
    alt: "Certification 2",
  },
  {
    src: "/assets/logos/three 1.svg",
    alt: "Certification 3",
  },
];

const quickLinks = [
  { label: "Who We Are", href: "/about" },
  { label: "What We Do", href: "/services" },
  { label: "Experiences", href: "/experience" },
  { label: "Contact", href: "/contact" },
];

const socialLinks = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/",
    icon: FaFacebookF,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/",
    icon: FaInstagram,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/",
    icon: FaLinkedinIn,
  },
];

export default function Footer() {
  return (
    <footer className="flex w-full flex-col items-center bg-[#061A32] text-center text-white">

      {/* Main Logo */}
      <div className="flex w-full items-center justify-center px-5 pb-7 pt-10 sm:pb-9 sm:pt-12">
        <Link to="/" aria-label="Imprexive Home">
          <img
            src="/assets/logos/IMPREXIVE-LOGO.svg"
            alt="Imprexive"
            className="h-auto w-[150px] object-contain sm:w-[180px] lg:w-[200px]"
          />
        </Link>
      </div>

      {/* Certification Heading */}
      <div className="w-full px-5">
        <h3 className="mx-auto max-w-3xl font-manrope text-sm font-medium leading-6 sm:text-base md:text-lg">
          An ISO/IEC 27001:2013, 9001:2015, 14001:2015 Certified Company
        </h3>
      </div>

      {/* Certification Logos */}
      <div className="flex w-full max-w-3xl flex-wrap items-center justify-center gap-x-8 gap-y-6 px-5 py-8 sm:gap-x-12 sm:py-10 md:gap-x-16">
        {certifications.map((certification) => (
          <div
            key={certification.src}
            className="flex min-w-0 items-center justify-center"
          >
            <img
              src={certification.src}
              alt={certification.alt}
              loading="lazy"
              className="h-10 w-auto max-w-[100px] object-contain sm:h-14 sm:max-w-[130px] lg:h-[72px] lg:max-w-[150px]"
            />
          </div>
        ))}
      </div>

      {/* Footer Information */}
      <div className="w-full max-w-[1200px] px-5 pb-10 sm:px-8">
        <div className="grid grid-cols-1 gap-10 border-t border-white/15 py-9 sm:grid-cols-2 sm:text-left lg:grid-cols-2">

          {/* Email & Social Media */}
          <div className="flex flex-col items-center sm:items-start">
            <h3 className="mb-4 font-manrope text-base font-bold sm:text-lg">
              Get in Touch
            </h3>

            <a
              href="mailto:info@imprexive.com"
              className="inline-flex items-center gap-2 font-dm text-sm text-white/75 transition-colors duration-300 hover:text-white sm:text-base"
            >
              <Mail size={18} />
              info@imprexive.com
              <ArrowUpRight size={15} />
            </a>

          {/* Social Media Icons */}
<div className="mt-6 flex items-center gap-3">
  {socialLinks.map((social) => {
    const Icon = social.icon;

    return (
      <a
        key={social.name}
        href={social.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={social.name}
        title={social.name}
        className="group relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/20 text-white/75 transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:text-white"
      >
        {/* Gradient Background */}
        <span
          className="absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: gradient }}
        />

        {/* Social Icon */}
        <Icon
          size={17}
          className="relative z-10"
        />
      </a>
    );
  })}
</div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center sm:items-end">
            

            <div className="flex flex-col items-end justify-center gap-x-5 gap-y-2 sm:justify-end">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="font-dm text-sm text-white/75 transition-colors duration-300 hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Copyright */}
      <div className="w-full border-t border-white/10 px-5 py-6 sm:px-8 sm:py-7">
        <p className="mx-auto max-w-4xl font-dm text-xs leading-6 text-white/75 sm:text-sm">
          © Copyright {new Date().getFullYear()} - Imprexive Marketing
          Solution Pvt. Ltd.
        </p>

        <div className="mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-2 font-dm text-xs text-white/75 sm:text-sm">
          <Link
            to="/privacy"
            className="transition-colors hover:text-white"
          >
            Privacy Policy
          </Link>

          <span aria-hidden="true">|</span>

          <Link
            to="/terms"
            className="transition-colors hover:text-white"
          >
            Terms & Conditions
          </Link>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div
        className="h-2 w-full sm:h-3"
        style={{ background: gradient }}
      />

    </footer>
  );
}
