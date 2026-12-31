
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";
import GradientButton from "@/components/GradientButton";

// ==========================================
// SERVICES
// ==========================================

const services = [
  "Corporate event",
  "Conference",
  "Exhibition",
  "Brand activation",
  "Other",
];

// ==========================================
// GRADIENT
// ==========================================

const gradient =
  "linear-gradient(90deg, #7334E4 0%, #8B31D3 23%, #B52BB5 42%, #ED2689 61%, #FF9222 100%)";

// ==========================================
// CONTACT COMPONENT
// ==========================================

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    type: "",
    timeline: "",
    idea: "",
  });

  const reduceMotion = useReducedMotion();

  // ==========================================
  // HANDLE INPUT CHANGE
  // ==========================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ==========================================
  // INPUT STYLING
  // ==========================================

  const inputClass =
    "mt-2 w-full rounded-md border border-slate-200 bg-white px-4 py-3 text-sm text-[#061A32] outline-none transition placeholder:text-slate-400 focus:border-[#8B31D3] focus:ring-2 focus:ring-[#8B31D3]/10";

  const labelClass =
    "block font-dm text-sm font-medium text-[#061A32]";

  // ==========================================
  // ANIMATIONS
  // ==========================================

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 24,
    },

    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.65,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const stagger = {
    hidden: {},

    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.12,
      },
    },
  };

  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="w-full bg-white text-[#061A32]">
      <section
        id="enquiry"
        className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-6 py-16 sm:px-10 sm:py-20 lg:grid-cols-2 lg:items-start lg:gap-20 lg:px-[8%] lg:py-24"
      >
        {/* LEFT CONTENT */}

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="lg:sticky lg:top-24"
        >
          <motion.p
            variants={fadeUp}
            className="mb-6 font-dm text-[10px] font-semibold tracking-[0.2em] text-slate-500"
          >
            YOUR NEXT BIG MOMENT STARTS HERE
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="overflow-visible font-manrope text-[42px] font-bold leading-[1.15] tracking-[-1.5px] sm:text-[56px] lg:text-[64px]"
          >
            Got a brief?
            <br />
            Or just a
            <br />

            <motion.span
              className="inline-block bg-clip-text pb-[0.12em] text-transparent"
              style={{
                backgroundImage: gradient,
                backgroundSize: "200% 100%",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "0% 50%",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
              animate={
                reduceMotion
                  ? { backgroundPosition: "50% 50%" }
                  : {
                      backgroundPosition: [
                        "0% 50%",
                        "100% 50%",
                        "0% 50%",
                      ],
                    }
              }
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              big idea?
            </motion.span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-7 max-w-lg font-dm text-sm leading-7 text-slate-600 sm:text-base"
          >
            Whether you’re planning a corporate event, exhibition, brand
            activation or a broader marketing initiative, tell us what
            you’re working towards.
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="mt-4 font-dm text-sm leading-7 text-slate-600 sm:text-base"
          >
            Share what you know. We’ll take it from there.
          </motion.p>
        </motion.div>

        {/* ENQUIRY FORM */}

        <motion.form
          onSubmit={(e) => e.preventDefault()}
          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : 30,
          }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: reduceMotion ? 0 : 0.7,
            delay: reduceMotion ? 0 : 0.15,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="w-full rounded-xl border border-slate-200 bg-[#F2F2F2] p-6 sm:p-8 lg:p-10"
        >
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-8 font-manrope text-2xl font-semibold tracking-tight sm:text-3xl"
          >
            Let’s start with your idea.
          </motion.h2>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {/* NAME AND COMPANY */}

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <motion.label
                variants={fadeUp}
                className={labelClass}
              >
                Your name

                <input
                  className={inputClass}
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  autoComplete="name"
                  placeholder="Your full name"
                  required
                />
              </motion.label>

              <motion.label
                variants={fadeUp}
                className={labelClass}
              >
                Company

                <input
                  className={inputClass}
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  autoComplete="organization"
                  placeholder="Your organisation"
                  required
                />
              </motion.label>
            </div>

            {/* EMAIL */}

            <motion.label
              variants={fadeUp}
              className={`${labelClass} mt-5`}
            >
              Work email

              <input
                className={inputClass}
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                placeholder="name@company.com"
                required
              />
            </motion.label>

            {/* PROJECT TYPE AND TIMELINE */}

            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <motion.label
                variants={fadeUp}
                className={labelClass}
              >
                What are you planning?

                <select
                  className={inputClass}
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  required
                >
                  <option value="" disabled>
                    Select project type
                  </option>

                  {services.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </motion.label>

              <motion.label
                variants={fadeUp}
                className={labelClass}
              >
                Project timeline

                <input
                  className={inputClass}
                  type="text"
                  name="timeline"
                  value={formData.timeline}
                  onChange={handleChange}
                  placeholder="Preferred date or timeframe"
                />
              </motion.label>
            </div>

            {/* PROJECT DETAILS */}

            <motion.label
              variants={fadeUp}
              className={`${labelClass} mt-5`}
            >
              Tell us more

              <textarea
                className={`${inputClass} min-h-32 resize-y`}
                name="idea"
                value={formData.idea}
                onChange={handleChange}
                rows={4}
                placeholder="Your objectives, audience, requirements or initial thoughts..."
                required
              />
            </motion.label>

            {/* SUBMIT BUTTON */}

            <GradientButton
              asButton
              type="submit"
              className="mt-7"
              showArrow
            >
              Send Inquiry
            </GradientButton>

            {/* PRIVACY INFORMATION */}

            <motion.p
              variants={fadeUp}
              className="mt-5 font-dm text-xs leading-5 text-slate-500"
            >
              Your information is submitted to our team.
              We’ll get back to you soon.{" "}

              <Link
                to="/privacy"
                className="underline underline-offset-4 transition hover:text-[#8B31D3]"
              >
                Privacy Policy
              </Link>
            </motion.p>
          </motion.div>
        </motion.form>
      </section>
    </div>
  );
}
