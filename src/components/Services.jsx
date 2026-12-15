
import React from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  
  Sparkles,
} from "lucide-react";
import GradientButton from "../components/GradientButton.jsx";

const services = [
  {
    id: "corporate-events",
    number: "01",
    title: "Corporate Events & Conferences",
    description:
      "Bring your teams, customers or industry together. We shape the programme, develop the event creative and coordinate production on the ground.",
    tags: ["Conferences", "Leadership meets", "Town halls"],
    image: "/assets/images/corp.png",
    alt: "Speaker and audience in a modern conference hall",
    subject: "Corporate Events & Conferences enquiry",
  },
  {
    id: "brand-activations",
    number: "02",
    title: "Experiential & Brand Activations",
    description:
      "Give people a hands-on way to experience your brand. We develop creative concepts and interactive environments that invite audiences to take part.",
    tags: ["Product launches", "Live activations", "Interactive experiences"],
    image: "/assets/images/experi.png",
    alt: "Visitors exploring an interactive brand installation",
    subject: "Experiential & Brand Activations enquiry",
  },
  {
    id: "exhibitions",
    number: "03",
    title: "Exhibitions & Spatial Design",
    description:
      "Make your brand easy to find and explore on a busy show floor. We design exhibition stands and branded spaces around the story or product you want to showcase.",
    tags: ["Exhibition stands", "Demo zones", "Branded environments"],
    image: "/assets/images/exhib.png",
    alt: "Contemporary exhibition booth",
    subject: "Exhibitions & Spatial Design enquiry",
  },
  {
    id: "creative-marketing",
    number: "04",
    title: "Creative & Integrated Marketing",
    description:
      "Carry one clear idea across the channels your audience uses. We develop creative concepts and communications for digital campaigns, events and physical touchpoints.",
    tags: ["Campaign creative", "Event branding", "Digital and print assets"],
    image: "/assets/images/creative.png",
    alt: "Creative branding and marketing concepts",
    subject: "Creative & Integrated Marketing enquiry",
  },
  {
    id: "mice",
    number: "05",
    title: "MICE & Curated Experiences",
    description:
      "Build the programme around your guests, venue and goals. We bring together the setting, agenda and on-ground details for business gatherings and curated corporate experiences.",
    tags: ["Business meetings", "Corporate offsites", "Curated evenings"],
    image: "/assets/images/mice.png",
    alt: "Elegant corporate dinner with warm lighting",
    subject: "MICE & Curated Experiences enquiry",
  },
];

const navItems = [
  { label: "Corporate Events", id: "corporate-events" },
  { label: "Brand Activations", id: "brand-activations" },
  { label: "Exhibitions", id: "exhibitions" },
  { label: "Creative & Marketing", id: "creative-marketing" },
  { label: "MICE", id: "mice" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

function ServiceCard({ service, index }) {
  const reverse = index % 2 !== 0;

  return (
    <motion.article
      id={service.id}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      className="grid scroll-mt-10 items-center gap-9 border-b border-[#ece3fa] py-14 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24"
    >
      {/* Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className={`group relative overflow-hidden rounded-2xl shadow-[0_20px_55px_rgba(62,31,100,0.12)] ${
          reverse ? "lg:order-2" : ""
        }`}
      >
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#17121F]/45 via-transparent to-transparent opacity-75 transition-opacity duration-500 group-hover:opacity-35" />

        <img
          src={service.image}
          alt={service.alt}
          loading="lazy"
          className="aspect-[1.55] w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <span className="absolute bottom-5 left-5 z-20 rounded-full border border-white/30 bg-[#17121F]/55 px-4 py-2 text-xs font-semibold tracking-wider text-white backdrop-blur-md">
          IMPREXIVE / {service.number}
        </span>
      </motion.div>

      {/* Content */}
      <div className={reverse ? "lg:order-1" : ""}>
        <div className="mb-5 flex items-center gap-3">
          <span className="text-sm font-bold tracking-[0.2em] text-[#8736d5]">
            {service.number}
          </span>
          <span className="h-px w-12 bg-gradient-to-r from-[#7334E4] to-[#FF9222]" />
          <span className="text-xs font-extrabold uppercase tracking-[0.15em] text-[#5d5368]">
            What we do
          </span>
        </div>

        <h2 className="mb-6 font-manrope text-3xl font-bold leading-[1.08] tracking-[-0.04em] text-[#17121F] sm:text-4xl lg:text-[48px]">
          {service.title}
        </h2>

        <p className="mb-8 max-w-xl font-dm text-base leading-7 text-[#5d5368] sm:text-[17px] sm:leading-[1.7]">
          {service.description}
        </p>

        <div className="mb-9 flex flex-wrap gap-2">
          {service.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[#e5daf8] bg-[#f8f4ff] px-4 py-2 font-dm text-xs font-medium text-[#5d5368] transition-all duration-300 hover:border-[#8736d5]/50 hover:bg-[#f3edff] hover:text-[#17121F] sm:text-sm"
            >
              {tag}
            </span>
          ))}
        </div>

        <a
          href={`mailto:info@imprexive.com?subject=${encodeURIComponent(
            service.subject
          )}`}
          className="group inline-flex items-center gap-3 font-dm text-sm font-bold text-[#17121F] transition-colors hover:text-[#8736d5]"
        >
          Enquire about this service
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d9c8f5] bg-[#f8f4ff] transition-all duration-300 group-hover:border-[#8736d5] group-hover:bg-[#8736d5] group-hover:text-white">
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:rotate-45"
            />
          </span>
        </a>
      </div>
    </motion.article>
  );
}

export default function WhatWeDo() {
  return (
    <main className="overflow-x-clip bg-[#FCFAFF] font-dm text-[#17121F] antialiased">
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_top_left,rgba(115,52,228,0.13),transparent_48%),radial-gradient(ellipse_at_top_right,rgba(237,38,137,0.10),transparent_42%),#f8f4ff] px-5 pb-16 pt-20 sm:px-8 sm:pb-24 sm:pt-28 lg:px-12 lg:pb-32 lg:pt-32">
        <div className="mx-auto grid max-w-[1160px] items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.13 },
              },
            }}
          >
            <motion.div variants={fadeUp} className="mb-6 flex items-center gap-2.5">
              <Sparkles size={16} className="text-[#8736d5]" />
              <span className="font-dm text-sm font-extrabold uppercase tracking-[0.15em] text-[#8736d5]">
                What we do
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="mb-7 max-w-3xl font-manrope text-[clamp(2.75rem,6.5vw,5.125rem)] font-bold leading-[1.02] tracking-[-0.055em] text-[#17121F]"
            >
              Big-picture thinking.
              <span
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #7334E4 0%, #8B31D3 23%, #B52BB5 42%, #ED2689 61%, #FF9222 100%)",
                }}
                className="block bg-clip-text text-transparent"
              >
                Every detail covered.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mb-9 max-w-xl font-dm text-base leading-7 text-[#5d5368] sm:text-[17px] sm:leading-[1.7]"
            >
              Imprexive brings strategy, creative design and on-ground
              execution together for events, exhibitions, brand activations
              and marketing campaigns.
            </motion.p>

            <motion.div variants={fadeUp}>
              <GradientButton href="#services">
                Explore our services
                
              </GradientButton>
            </motion.div>
          </motion.div>

          {/* Hero image */}
          <motion.div
            initial={{ opacity: 0, x: 35, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.25 }}
            className="relative"
          >
            <div className="absolute -inset-3 rounded-[26px] bg-gradient-to-br from-[#7334E4]/25 via-[#ED2689]/15 to-[#FF9222]/20 blur-xl" />

            <div className="relative overflow-hidden rounded-2xl border border-[#e7dcf9] bg-white shadow-[0_24px_70px_rgba(62,31,100,0.16)]">
              <img
                src="/assets/images/bigpic.png"
                alt="Corporate conference stage lit in violet and amber"
                className="aspect-[1.25] w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#17121F]/75 via-[#17121F]/15 to-transparent" />

              <div className="absolute bottom-5 left-5 right-5 sm:bottom-8 sm:left-8">
                <p className="font-manrope text-xl font-bold text-white sm:text-2xl">
                  Ideas into experiences.
                </p>
                <p className="mt-2 font-dm text-sm text-white/80">
                  Strategy. Creativity. Execution.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICE NAVIGATION */}
      <section
        id="services"
        className="border-y border-[#ece3fa] bg-[#f8f4ff]/80 px-5 py-5 sm:px-8 lg:px-12"
      >
        <div className="mx-auto flex max-w-[1160px] flex-wrap items-center gap-3">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="rounded-full border border-[#e2d6f7] bg-white px-4 py-2.5 font-dm text-xs font-semibold text-[#5d5368] transition-all duration-300 hover:border-[#8736d5] hover:bg-[#f3edff] hover:text-[#17121F] sm:text-sm"
            >
              {item.label}
            </a>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1160px]">
          {services.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
            />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section
        id="contact"
        className="px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
      >
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto max-w-[1160px] overflow-hidden rounded-2xl border border-[#eee4fb] bg-[#f3edff] px-7 py-12 shadow-[0_18px_60px_rgba(71,36,110,0.08)] sm:px-12 sm:py-16 lg:px-20 lg:py-20"
        >
          <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-[#7334E4]/15 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-[#ED2689]/10 blur-[100px]" />

          <div className="relative z-10 flex flex-col justify-between gap-9 md:flex-row md:items-center">
            <div>
              <span className="mb-4 inline-flex items-center gap-2 font-dm text-sm font-extrabold uppercase tracking-[0.15em] text-[#8736d5]">
                <Sparkles size={15} />
                Let&apos;s create something
              </span>

              <h2 className="mb-5 max-w-2xl font-manrope text-[clamp(34px,5vw,62px)] font-bold leading-[1.02] tracking-[-0.055em] text-[#17121F]">
                What are you planning next?
              </h2>

              <p className="max-w-xl font-dm text-base leading-7 text-[#5d5368] sm:text-[17px] sm:leading-[1.7]">
                Share your audience, objectives and timeline with the
                Imprexive team.
              </p>
            </div>

            <GradientButton href="mailto:info@imprexive.com?subject=New%20project%20enquiry">
              Start a conversation
            </GradientButton>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
