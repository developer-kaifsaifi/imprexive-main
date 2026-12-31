import { useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

// ==========================================
// EXPERIENCE DATA
// ==========================================

const experiences = [
  {
    category: "Salesforce",
    type: "Celebrations",
    title: "Salesforce Executive Dinner 2026",
    description:
      "An intimate executive dinner featuring bespoke event branding, thoughtfully curated dining and elevated hospitality.",
    images: [
      "https://res.cloudinary.com/wqwbfkm4/image/upload/f_auto,q_auto,w_1200,c_limit/v1797913544/01-Circle-of-Trust-Entrance-HD.jpg.webp",
      "https://res.cloudinary.com/wqwbfkm4/image/upload/f_auto,q_auto,w_1200,c_limit/v1797913543/03-Circle-of-Trust-Team-HD.jpg.webp",
      "https://res.cloudinary.com/wqwbfkm4/image/upload/f_auto,q_auto,w_1200,c_limit/v1797913544/02-Circle-of-Trust-Registration-HD.jpg.webp",
      "https://res.cloudinary.com/wqwbfkm4/image/upload/f_auto,q_auto,w_1200,c_limit/v1797913543/05-Circle-of-Trust-Fireside-HD.jpg.webp",
      "https://res.cloudinary.com/wqwbfkm4/image/upload/f_auto,q_auto,w_1200,c_limit/v1797913543/04-Circle-of-Trust-Guests-HD.jpg.webp",
    ],
  },
  {
    category: "Etihad Charlotte",
    type: "Celebrations",
    title: "Etihad – 15 Years in Bengaluru 2026",
    description:
      "Celebrating 15 years of Etihad in Bengaluru with a memorable brand experience inspired by its Beyond Borders spirit.",
    images: [
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913547/etihad-1.webp",
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913546/etihad-2.webp",
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913546/etihad-3.webp",
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913546/etihad-4.webp",
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913546/etihad-5.webp",
    ],
  },
  {
    category: "DevRev",
    type: "Business",
    title: "DevRev at Global FinTech Fest 2026",
    description:
      "A striking exhibition booth experience designed to showcase DevRev's CX innovations and spark meaningful conversations.",
    images: [
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913547/07-DevRev-Booth-ICICI-HD.jpg.webp",
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913547/06-DevRev-Booth-CX-HD.jpg.webp",
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913547/08-DevRev-Booth-Interior-HD.jpg.webp",
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913547/09-DevRev-Booth-Pipeline-HD.jpg.webp",
    ],
  },
  {
    category: "Salesforce",
    type: "Business",
    title: "Salesforce Exhibition Booth 2026",
    description:
      "An engaging exhibition environment showcasing the Agentic Financial Enterprise through interactive experiences and impactful booth design.",
    images: [
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913542/SF_1.webp",
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913543/SF_2.webp",
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913542/SF_3.webp",
    ],
  },
  {
    category: "Salesforce",
    type: "Business",
    title: "Salesforce AI Summit 2026",
    description:
      "A dynamic event experience bringing AI innovation closer to audiences through engaging showcases and interactive brand experiences.",
    images: [
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913544/09-Agentforce-Booth-Welcome-HD.jpg.webp",
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913543/11-Agentforce-Booth-Slack-HD.jpg.webp",
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913543/10-Salesforce-Booth-Interior-HD.jpg.webp",
    ],
  },
  {
    category: "OPPO",
    type: "Brand experiences",
    title: "OPPO Study Tour 2026",
    description:
      "Giving students a closer look at OPPO through an engaging, brand-led learning and discovery experience.",
    images: [
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913545/03-OPPO-Study-Tour-Students-HD.jpg.webp",
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913545/05-OPPO-Study-Tour-Arrival-HD.jpg.webp",
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913545/04-OPPO-Study-Tour-Team-HD.jpg.webp",
    ],
  },
  {
    category: "RIB",
    type: "Business",
    title: "RIB Unite India 2026",
    description:
      "Bringing industry leaders together for insightful discussions, knowledge sharing and meaningful business connections.",
    images: [
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913545/02-RIB-Unite-India-Group-HD.jpg.webp",
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913545/01-RIB-Unite-India-Panel-HD.jpg.webp",
    ],
  },
  {
    category: "Autodesk",
    type: "Business",
    title: "Autodesk Tech Connect 2026",
    description:
      "Connecting the Autodesk community through an engaging technology conference featuring expert insights and knowledge exchange.",
    images: [
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913548/autodesk-1.webp",
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913548/autodesk-2.webp",
    ],
  },
  {
    category: "Akamai",
    type: "Business",
    title: "Akamai Exclusive Executive Experience 2026",
    description:
      "An exclusive executive gathering pairing curated culinary experiences with meaningful conversations around digital security.",
    images: [
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913547/akamai-2.webp",
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913547/akamai-1.webp",
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913548/akamai-3.webp",
    ],
  },
  {
    category: "TrendAI",
    type: "Business",
    title: "TrendAI Spark 2026",
    description:
      "A high-energy event experience exploring the future of AI security through impactful staging and engaging content.",
    images: [
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913542/1.webp",
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913544/3.webp",
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913542/2.webp",
    ],
  },
  {
    category: "ServiceNow",
    type: "Business",
    title: "ServiceNow AI Day 2026",
    description:
      "Exploring enterprise AI possibilities through business-focused discussions, technology showcases and meaningful industry engagement.",
    images: [
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913540/SN-1.webp",
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913540/SN-2.webp",
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913540/SN-3.webp",
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913541/SN-4.webp",
    ],
  },
  {
    category: "CockroachDB",
    type: "Business",
    title: "CockroachDB at Global FinTech Fest 2026",
    description:
      "Making a bold exhibition statement with striking anamorphic visuals and an attention-grabbing booth experience.",
    images: [
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913548/CBD-1.webp",
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913548/CBD-2.webp",
    ],
  },
  {
    category: "Herbalife",
    type: "Celebrations",
    title: "Herbalife Future Business Builders 2026",
    description:
      "Recognising entrepreneurial spirit and achievement through an engaging celebration of Herbalife's Future Business Builders.",
    images: [
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913546/HL-1.webp",
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913546/HL-2.webp",
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913546/HL-3.webp",
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913545/HL-4.webp",
    ],
  },
  {
    category: "EtihadxTolly",
    type: "Celebrations",
    title: "Etihad x Tolly Gala Night 2026",
    description:
      "An elegant gala evening brought to life with live entertainment, vibrant event production and curated hospitality.",
    images: [
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913541/tolly-1.webp",
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913541/tolly-2.webp",
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913542/tolly-3.webp",
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913542/tolly-4.webp",
    ],
  },
  {
    category: "Etihad",
    type: "Brand experiences",
    title: "Etihad Formula 1 Brand Activation 2026",
    description:
      "Bringing the excitement of Formula 1 to audiences through an interactive racing experience.",
    images: [
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913541/F1-1.webp",
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913540/F1-3.webp",
      "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913540/F1-2.webp",
    ],
  },
];

// ==========================================
// CONFIGURATION
// ==========================================

const categories = [
  "All experiences",
  "Business",
  "Brand experiences",
  "Celebrations",
];

const gradient =
  "linear-gradient(90deg, #7334E4 0%, #8B31D3 23%, #B52BB5 42%, #ED2689 61%, #FF9222 100%)";

const INITIAL_COUNT = 6;

// ==========================================
// ANIMATED IMAGE COMPONENT
// ==========================================

function AnimatedImage({ src, alt, reduceMotion }) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <div className="relative h-[240px] w-full overflow-hidden bg-[#F4F5F8] sm:h-[260px] lg:h-[280px]">
      {/* Skeleton */}
      <AnimatePresence>
        {!loaded && !error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-[1] animate-pulse bg-[#E9E9EF]"
          />
        )}
      </AnimatePresence>

      {/* Image */}
      {!error && (
        <motion.img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          fetchPriority="low"
          draggable={false}
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
          initial={{
            opacity: 0,
            scale: reduceMotion ? 1 : 1.07,
          }}
          animate={{
            opacity: loaded ? 1 : 0,
            scale: loaded || reduceMotion ? 1 : 1.07,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      )}

      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#F4F5F8] font-dm text-xs text-[#737D8D]">
          Image unavailable
        </div>
      )}
    </div>
  );
}

// ==========================================
// EXPERIENCE CARD
// ==========================================
// ==========================================
// EXPERIENCE CARD
// ==========================================

function ExperienceCard({ item, reduceMotion }) {
  const swiperRef = useRef(null);

  const handleMouseEnter = () => {
    const swiper = swiperRef.current;

    if (!swiper || item.images.length <= 1 || reduceMotion) return;

    swiper.autoplay?.start();

    if (!swiper.animating) {
      swiper.slideNext(800);
    }
  };

  const handleMouseLeave = () => {
    const swiper = swiperRef.current;

    if (!swiper) return;

    swiper.autoplay?.stop();
    swiper.slideToLoop(0, 500);
  };

  return (
    <motion.article
      layout
      initial={{
        opacity: 0,
        y: reduceMotion ? 0 : 28,
        scale: reduceMotion ? 1 : 0.97,
      }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      exit={{
        opacity: 0,
        y: reduceMotion ? 0 : -18,
        scale: reduceMotion ? 1 : 0.97,
      }}
      whileHover={
        reduceMotion
          ? {}
          : {
              y: -7,
              transition: {
                duration: 0.35,
                ease: [0.22, 1, 0.36, 1],
              },
            }
      }
      transition={{
        opacity: {
          duration: reduceMotion ? 0 : 0.35,
        },
        y: {
          duration: reduceMotion ? 0 : 0.5,
          ease: [0.22, 1, 0.36, 1],
        },
        scale: {
          duration: reduceMotion ? 0 : 0.5,
        },
        layout: {
          duration: reduceMotion ? 0 : 0.45,
        },
      }}
      className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-[#E9E9EF] bg-white p-2 transition-all duration-500 hover:border-[#B52BB5]/50 hover:shadow-[0_18px_45px_rgba(115,52,228,0.10)]"
    >
      {/* GRADIENT HOVER BACKGROUND */}
      <div
        className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "linear-gradient(135deg, rgba(115,52,228,0.08), rgba(237,38,137,0.06), rgba(255,146,34,0.08))",
        }}
      />

      <div className="relative z-[1] flex h-full flex-col">
        {/* IMAGE SLIDER */}
        <div
          className="shrink-0 overflow-hidden rounded-lg bg-[#F4F5F8]"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <Swiper
            modules={[Autoplay]}
            onSwiper={(instance) => {
              swiperRef.current = instance;
              instance.autoplay?.stop();
            }}
            slidesPerView={1}
            spaceBetween={0}
            loop={item.images.length > 1}
            watchSlidesProgress
            lazyPreloadPrevNext={1}
            speed={900}
            autoplay={{
              delay: 1600,
              disableOnInteraction: false,
            }}
            allowTouchMove
            grabCursor
            className="experience-swiper w-full"
          >
            {item.images.map((image, index) => (
              <SwiperSlide key={`${image}-${index}`}>
                <AnimatedImage
                  src={image}
                  alt={`${item.category} - ${index + 1}`}
                  reduceMotion={reduceMotion}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* EVENT DETAILS */}
        <div className="flex flex-1 flex-col px-2 pb-3 pt-4">
          {/* TITLE */}
          <h3 className="min-h-[22px] font-manrope text-base font-bold leading-snug text-[#101010] transition-colors duration-300 group-hover:text-[#8734D8] sm:text-lg">
            {item.title}
          </h3>

          {/* DESCRIPTION */}
          <p className="mt-1 line-clamp-3 min-h-[60px] font-dm text-xs leading-relaxed text-[#737D8D] sm:text-sm">
            {item.description}
          </p>
        </div>
      </div>
    </motion.article>
  );
}


// ==========================================
// MAIN EXPERIENCE COMPONENT
// ==========================================

export default function Experience() {
  const [active, setActive] = useState("All experiences");
  const [showAll, setShowAll] = useState(false);

  const reduceMotion = useReducedMotion();

  // Category filtering
  const filtered = experiences.filter(
    (item) =>
      active === "All experiences" || item.type === active
  );

  // Display only initial 6 cards
  const displayedExperiences = showAll
    ? filtered
    : filtered.slice(0, INITIAL_COUNT);

  const hasMore = filtered.length > INITIAL_COUNT;

  // Category change
  const handleCategoryChange = (category) => {
    if (category === active) return;

    setActive(category);
    setShowAll(false);
  };

  // Heading animation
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

  return (
    <section
      id="experiences"
      className="w-full overflow-x-clip bg-white px-5 py-14 text-[#101010] sm:px-8 sm:py-16 md:px-12 lg:px-16 lg:py-20 xl:px-24"
    >
      <div className="mx-auto max-w-[1440px]">

        {/* ================================= */}
        {/* HEADING */}
        {/* ================================= */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.3,
          }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: reduceMotion ? 0 : 0.15,
              },
            },
          }}
          className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
        >
          <motion.h2
            variants={fadeUp}
            className="font-manrope text-[clamp(2rem,4.2vw,3.25rem)] font-extrabold leading-[1.12] tracking-tight"
          >
            Different formats.
            <br />
            The same ambition.
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="max-w-sm font-dm text-sm leading-relaxed text-[#737D8D] sm:pb-1 sm:text-base"
          >
            Every experience starts with a purpose and becomes something people
            remember.
          </motion.p>
        </motion.div>

        {/* ================================= */}
        {/* CATEGORY FILTERS */}
        {/* ================================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : 15,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.5,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.5,
            delay: 0.1,
          }}
          className="mt-7 flex gap-2 overflow-x-auto pb-2"
        >
          {categories.map((category) => {
            const isActive = active === category;

            return (
              <motion.button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
                aria-pressed={isActive}
                whileTap={reduceMotion ? {} : { scale: 0.96 }}
                className={`shrink-0 rounded-full border px-4 py-2 font-dm text-xs transition-colors duration-300 sm:text-sm ${
                  isActive
                    ? "border-transparent text-white"
                    : "border-[#D9D9DF] bg-white text-[#555B66] hover:border-[#A338E8] hover:text-[#A338E8]"
                }`}
                style={
                  isActive
                    ? {
                        background: gradient,
                        borderColor: "transparent",
                      }
                    : undefined
                }
              >
                {category}
              </motion.button>
            );
          })}
        </motion.div>

        {/* ================================= */}
        {/* EXPERIENCE GRID */}
        {/* ================================= */}

        <div className="mt-7">
          {displayedExperiences.length > 0 ? (
            <>
              <motion.div
                layout
                className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
              >
                <AnimatePresence
                  mode="popLayout"
                  initial={false}
                >
                  {displayedExperiences.map((item, index) => (
                    <motion.div
                      key={item.category}
                      layout
                      className="min-w-0"
                      initial={{
                        opacity: 0,
                        y: reduceMotion ? 0 : 25,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        transition: {
                          duration: reduceMotion ? 0 : 0.5,
                          delay: reduceMotion ? 0 : index * 0.07,
                          ease: [0.22, 1, 0.36, 1],
                        },
                      }}
                      exit={{
                        opacity: 0,
                        y: reduceMotion ? 0 : -15,
                        transition: {
                          duration: reduceMotion ? 0 : 0.2,
                        },
                      }}
                    >
                      <ExperienceCard
                        item={item}
                        reduceMotion={reduceMotion}
                      />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>

              {/* ================================= */}
              {/* EXPLORE MORE */}
              {/* ================================= */}

              <AnimatePresence>
                {hasMore && (
                  <motion.div
                    initial={{
                      opacity: 0,
                      y: 15,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    exit={{
                      opacity: 0,
                      y: 10,
                    }}
                    className="mt-10 flex justify-center"
                  >
                    <motion.button
                      type="button"
                      onClick={() =>
                        setShowAll((prev) => !prev)
                      }
                      whileHover={
                        reduceMotion ? {} : { scale: 1.03 }
                      }
                      whileTap={
                        reduceMotion ? {} : { scale: 0.97 }
                      }
                      className="rounded-full px-7 py-3 font-dm text-sm font-semibold text-white transition-opacity hover:opacity-90"
                      style={{
                        background: gradient,
                      }}
                    >
                      {showAll ? "Show less" : "Explore more"}
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          ) : (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-10 font-dm text-[#737D8D]"
            >
              No experiences found.
            </motion.p>
          )}
        </div>
      </div>
    </section>
  );
}