



import { motion } from "motion/react";
import GradientButton from "@/components/GradientButton";


const steps = [
  {
    number: "01",
    label: "DISCOVER",
    title: "Discover",
    description:
      "Understand your goals, audience and practical requirements.",
  },
  {
    number: "02",
    label: "CREATE",
    title: "Create",
    description:
      "Develop the creative direction and build the production plan.",
  },
  {
    number: "03",
    label: "DELIVER",
    title: "Deliver",
    description:
      "Coordinate teams, production and on-site execution.",
  },
  {
    number: "04",
    label: "REFLECT",
    title: "Reflect",
    description:
      "Where agreed, review feedback and capture lessons for the next event.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const revealImage = {
  hidden: { opacity: 0, scale: 1.06 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1] },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
    },
  },
};

export default function WhoWeAre() {
  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#FCFAFF] px-0 pb-14 font-dm text-[#17121F] antialiased sm:pb-20 lg:pb-28">
      <main id="about">

        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_top_left,rgba(115,52,228,0.13),transparent_48%),radial-gradient(ellipse_at_top_right,rgba(237,38,137,0.10),transparent_42%),#f8f4ff] pt-10 sm:pt-16 lg:pt-24">

          <div className="mx-auto w-[calc(100%-32px)] max-w-[1160px] sm:w-[calc(100%-48px)] lg:w-[calc(100%-64px)]">

            <div className="mb-8 grid items-start gap-6 sm:mb-10 md:grid-cols-[1.4fr_1fr] md:items-end md:gap-10 lg:gap-14">

              <motion.div
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
              >
                <motion.p
                  variants={fadeUp}
                  className="mb-4 text-sm font-extrabold uppercase tracking-[0.15em] text-[#8736d5]"
                >
                  Who we are
                </motion.p>

                <motion.h1
                  variants={fadeUp}
                  className="font-manrope text-[clamp(2.65rem,7.2vw,6.25rem)] font-bold leading-[1.02] tracking-[-0.055em]"
                >
                  Ideas become{" "}
                  <span className="bg-gradient-to-r from-[#7334E4] via-[#B52BB5] to-[#FF9222] bg-clip-text text-transparent">
                    experiences.
                  </span>
                </motion.h1>
              </motion.div>

              <motion.div
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
              >
                <motion.p
                  variants={fadeUp}
                  className="mb-5 text-base leading-7 text-[#5d5368] sm:text-[17px] sm:leading-[1.7]"
                >
                  Imprexive brings strategy, creative design and on-ground
                  execution together to create events that connect brands
                  with people.
                </motion.p>

                <motion.div variants={fadeUp}>
                  <GradientButton href="/contact" >Connect with us</GradientButton>
                </motion.div>
              </motion.div>

            </div>

            <motion.div
              variants={revealImage}
              initial="hidden"
              animate="visible"
              className="overflow-hidden rounded-t-xl shadow-[0_24px_70px_rgba(62,31,100,0.16)] sm:rounded-t-2xl"
            >
              <motion.img
                src="https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913546/etihad-4.webp"
                alt="Imprexive event experience"
                whileHover={{ scale: 1.025 }}
                transition={{ duration: 0.6 }}
                className="block aspect-[1.18] w-full object-cover sm:aspect-[1.55] md:aspect-[3.15]"
              />
            </motion.div>

          </div>
        </section>

        {/* OUR APPROACH */}
        <section
          id="our-story"
          className="mx-auto grid w-[calc(100%-36px)] max-w-[1160px] items-center gap-7 py-12 sm:gap-9 sm:py-16 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-24"
        >

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={revealImage}
            className="order-2 overflow-hidden rounded-xl sm:rounded-[14px] lg:order-1"
          >
            <motion.img
              src="https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913543/SF_2.webp"
              alt="Event production colleagues reviewing floor plans together"
              loading="lazy"
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.7 }}
              className="h-[clamp(220px,34vw,415px)] w-full object-cover shadow-[0_20px_55px_rgba(62,31,100,0.14)]"
            />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className="order-1 lg:order-2"
          >
            <motion.p
              variants={fadeUp}
              className="mb-4 text-sm font-extrabold uppercase tracking-[0.15em] text-[#8736d5]"
            >
              Our approach
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className="mb-5 font-manrope text-[clamp(34px,5vw,62px)] font-bold leading-[1.02] tracking-[-0.055em]"
            >
              Every detail serves a purpose.
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="text-[17px] leading-[1.65] text-[#5d5368]"
            >
              We work across corporate events, conferences, exhibitions and
              brand activations. We start with what you want people to take
              away, then build the concept and plan the production around
              that goal.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mb-0 mt-4 text-base leading-7 text-[#5d5368] sm:text-[17px] sm:leading-[1.7]"
            >
              From the first brief to show day, we coordinate the creative
              and on-ground details that shape how people experience your
              brand.
            </motion.p>
          </motion.div>

        </section>

        {/* PROCESS SECTION */}
        <section
          id="process"
          className="m-0 w-full overflow-hidden bg-[#061A32] p-0 text-white"
        >
          <div className="mx-auto w-full max-w-none px-6 py-10 sm:px-10 sm:py-12 lg:px-[8%] lg:py-[46px]">

            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="font-manrope text-[28px] font-semibold leading-[1.2] tracking-[-0.7px] sm:text-[34px] lg:text-[38px]"
            >
              From “what if”
              <br />
              to “you had to be there.”
            </motion.h2>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="mt-6 grid grid-cols-1 gap-x-6 gap-y-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-6"
            >
              {steps.map((step) => (
                <motion.article
                  key={step.title}
                  variants={fadeUp}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                  className="min-w-0"
                >
                  <div className="mb-3 h-px w-full bg-white/15 transition-colors duration-300 hover:bg-[#B52BB5]" />

                  <p className="font-dm text-[10px] font-normal tracking-[0.12em] text-[#C6A2FF]">
                    {step.number} &nbsp; {step.label}
                  </p>

                  <h3 className="mt-2 font-manrope text-[18px] font-semibold leading-tight sm:text-[19px]">
                    {step.title}
                  </h3>

                  <p className="mt-1 max-w-[240px] font-dm text-[11px] leading-[1.6] text-[#AAB6C7]">
                    {step.description}
                  </p>
                </motion.article>
              ))}
            </motion.div>

          </div>
        </section>

        {/* CONTACT CTA */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerContainer}
          className="mx-auto mt-10 mb-14 grid w-[calc(100%-32px)] max-w-[1160px] overflow-hidden rounded-2xl border border-[#eee4fb] bg-[#f3edff] shadow-[0_18px_60px_rgba(71,36,110,0.08)] sm:mt-16 sm:mb-24 sm:w-[calc(100%-48px)] lg:mt-20 lg:mb-32 lg:w-[calc(100%-64px)] lg:grid-cols-2"
        >

          <div className="p-6 sm:p-10 lg:p-14 xl:p-16">

            <motion.p
              variants={fadeUp}
              className="mb-4 text-sm font-extrabold uppercase tracking-[0.15em] text-[#8736d5]"
            >
              Let’s create together
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className="mb-5 font-manrope text-[clamp(34px,5vw,62px)] font-bold leading-[1.02] tracking-[-0.055em]"
            >
              What are you planning next?
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mb-5 text-base leading-7 text-[#5d5368] sm:text-[17px] sm:leading-[1.7]"
            >
              Tell us about your brief and the people you want to bring
              together.
            </motion.p>

            <motion.div variants={fadeUp}>
              <GradientButton href="/contact" >Lets Create together</GradientButton>
            </motion.div>

          </div>

          <motion.div
            variants={revealImage}
            className="overflow-hidden"
          >
            <motion.img
              src="https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913543/03-Circle-of-Trust-Team-HD.jpg.webp"
              alt="Imprexive event production"
              loading="lazy"
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.7 }}
              className="h-56 min-h-[224px] w-full object-cover sm:h-72 lg:h-full lg:min-h-[420px]"
            />
          </motion.div>

        </motion.section>

      </main>
    </div>
  );
}


