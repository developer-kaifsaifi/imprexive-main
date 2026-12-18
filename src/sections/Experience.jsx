import { useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

const experiences = [
  {
    category: "Salesforce Executive Dinner",
    type: "Celebrations",
    images: [
      "/assets/images-webp/salesforce-exec-dinner/02-Circle-of-Trust-Registration-HD.jpg.webp",
      "/assets/images-webp/salesforce-exec-dinner/01-Circle-of-Trust-Entrance-HD.jpg.webp",
      "/assets/images-webp/salesforce-exec-dinner/03-Circle-of-Trust-Team-HD.jpg.webp",
      "/assets/images-webp/salesforce-exec-dinner/04-Circle-of-Trust-Guests-HD.jpg.webp",
      "/assets/images-webp/salesforce-exec-dinner/05-Circle-of-Trust-Fireside-HD.jpg.webp",
    ],
  },
  {
    category: "Etihad Charlotte Event",
    type: "Celebrations",
    images: [
      "/assets/images-webp/etihad/1.webp",
      "/assets/images-webp/etihad/2.webp",
      "/assets/images-webp/etihad/3.webp",
      "/assets/images-webp/etihad/4.webp",
      "/assets/images-webp/etihad/5.webp",
    ],
  },
  {
    category: "Dev Rev GFF Booth",
    type: "Business",
    images: [
      "/assets/images-webp/devrev/06-DevRev-Booth-CX-HD.jpg.webp",
      "/assets/images-webp/devrev/07-DevRev-Booth-ICICI-HD.jpg.webp",
      "/assets/images-webp/devrev/08-DevRev-Booth-Interior-HD.jpg.webp",
      "/assets/images-webp/devrev/09-DevRev-Booth-Pipeline-HD.jpg.webp",
    ],
  },
  {
    category: "Salesforce Booth",
    type: "Business",
    images: [
      "/assets/images-webp/Salesforce_GFF_Booth/SF_3.webp",
      "/assets/images-webp/Salesforce_GFF_Booth/SF_2.webp",
      "/assets/images-webp/Salesforce_GFF_Booth/SF_1.webp",
    ],
  },
  {
    category: "Salesforce Ai Summit",
    type: "Business",
    images: [
      "/assets/images-webp/SF_Ai_summit/09-Agentforce-Booth-Welcome-HD.jpg.webp",
      "/assets/images-webp/SF_Ai_summit/10-Salesforce-Booth-Interior-HD.jpg.webp",
      "/assets/images-webp/SF_Ai_summit/11-Agentforce-Booth-Slack-HD.jpg.webp",
    ],
  },
  {
    category: "OPPo Study tour 2026",
    type: "Brand experiences",
    images: [
      "/assets/images-webp/oppo/03-OPPO-Study-Tour-Students-HD.jpg.webp",
      "/assets/images-webp/oppo/04-OPPO-Study-Tour-Team-HD.jpg.webp",
      "/assets/images-webp/oppo/05-OPPO-Study-Tour-Arrival-HD.jpg.webp",
    ],
  },
  {
    category: "RIB Unite India",
    type: "Business",
    images: [
      "/assets/images-webp/RIB/01-RIB-Unite-India-Panel-HD.jpg.webp",
      "/assets/images-webp/RIB/02-RIB-Unite-India-Group-HD.jpg.webp",
    ],
  },
  {
    category: "Autodesk Tech Connect",
    type: "Business",
    images: [
      "/assets/images-webp/autodesk/1.webp",
      "/assets/images-webp/autodesk/2.webp",
    ],
  },
  {
    category: "Akamai EXCLUSIVE EXECUTIVE EXPERIENCE",
    type: "Business",
    images: [
      "/assets/images-webp/akamai/1.webp",
      "/assets/images-webp/akamai/2.webp",
      "/assets/images-webp/akamai/3.webp",
    ],
  },
  {
    category: "TrendAI Spark Event",
    type: "Business",
    images: [
      "/assets/images-webp/TrendAi/1.webp",
      "/assets/images-webp/TrendAi/2.webp",
      "/assets/images-webp/TrendAi/3.webp",
    ],
  },
  {
    category: "ServiceNow AI Day",
    type: "Business",
    images: [
      "/assets/images-webp/servicenow/1.webp",
      "/assets/images-webp/servicenow/2.webp",
      "/assets/images-webp/servicenow/3.webp",
      "/assets/images-webp/servicenow/4.webp",
    ],
  },
  {
    category: "GFF Cockroach DB Booth",
    type: "Business",
    images: [
      "/assets/images-webp/CBD/1.webp",
      "/assets/images-webp/CBD/2.webp",
    ],
  },
  {
    category: "Herbalife FBB",
    type: "Celebrations",
    images: [
      "/assets/images-webp/herbalife/1.webp",
      "/assets/images-webp/herbalife/2.webp",
      "/assets/images-webp/herbalife/3.webp",
      "/assets/images-webp/herbalife/4.webp",
    ],
  },
  {
    category: "Etihad x Tolly Gala Night Event",
    type: "Celebrations",
    images: [
      "/assets/images-webp/etihadxtolla/1.webp",
      "/assets/images-webp/etihadxtolla/2.webp",
      "/assets/images-webp/etihadxtolla/3.webp",
      "/assets/images-webp/etihadxtolla/4.webp",
    ],
  },
  {
    category: "Etihad F1 Activation",
    type: "Brand experiences",
    images: [
      "/assets/images-webp/etihadF1/1.webp",
      "/assets/images-webp/etihadF1/2.webp",
      "/assets/images-webp/etihadF1/3.webp",
    ],
  },
];

const categories = [
  "All experiences",
  "Business",
  "Brand experiences",
  "Celebrations",
];

const gradient =
  "linear-gradient(90deg, #7334E4 0%, #8B31D3 23%, #B52BB5 42%, #ED2689 61%, #FF9222 100%)";

const INITIAL_COUNT = 6;

function ExperienceCard({ item, reduceMotion }) {
  const swiperRef = useRef(null);

  const handleMouseEnter = () => {
    const swiper = swiperRef.current;
    if (!swiper || item.images.length <= 1 || reduceMotion) return;

    if (swiper.autoplay) {
      swiper.autoplay.start();
    }
    if (!swiper.animating) {
      swiper.slideNext(800);
    }
  };

  const handleMouseLeave = () => {
    const swiper = swiperRef.current;
    if (!swiper) return;

    if (swiper.autoplay) {
      swiper.autoplay.stop();
    }
    swiper.slideToLoop(0, 500);
  };

  return (
    <motion.article
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.2 }}
      className="min-w-0"
    >
      {/* Image Slider (Swipe on Hover) */}
      <div
        className="group relative overflow-hidden rounded-sm bg-[#F4F5F8]"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <Swiper
          modules={[Autoplay]}
          onSwiper={(instance) => {
            swiperRef.current = instance;
            if (instance.autoplay) {
              instance.autoplay.stop();
            }
          }}
          slidesPerView={1}
          spaceBetween={0}
          loop={item.images.length > 1}
          watchSlidesProgress={true}
          lazyPreloadPrevNext={1}
          speed={900}
          autoplay={{
            delay: 1600,
            disableOnInteraction: false,
          }}
          allowTouchMove={true}
          grabCursor={true}
          className="experience-swiper w-full"
        >
          {item.images.map((image, index) => (
            <SwiperSlide key={`${image}-${index}`}>
              <div className="h-[240px] w-full overflow-hidden bg-[#F4F5F8] sm:h-[260px] lg:h-[280px]">
                <img
                  src={image}
                  alt={`${item.category} - ${index + 1}`}
                  loading={index === 0 ? "eager" : "lazy"}
                  decoding="async"
                  draggable="false"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Category Badge */}
        <span
          className="pointer-events-none absolute left-3 top-3 z-10 max-w-[calc(100%-24px)] px-3 py-2 font-dm text-[9px] font-semibold uppercase tracking-[0.08em] text-white sm:left-4 sm:top-4"
          style={{
            backgroundImage: gradient,
          }}
        >
          {item.category}
        </span>
      </div>
    </motion.article>
  );
}

export default function Experience() {
  const [active, setActive] = useState("All experiences");
  const [showAll, setShowAll] = useState(false);

  const reduceMotion = useReducedMotion();

  const filtered = experiences.filter(
    (item) => active === "All experiences" || item.type === active
  );

  const displayedExperiences = showAll
    ? filtered
    : filtered.slice(0, INITIAL_COUNT);

  const hasMore = filtered.length > INITIAL_COUNT;

  const handleCategoryChange = (category) => {
    if (category === active) return;
    setActive(category);
    setShowAll(false);
  };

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
        {/* Heading */}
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

        {/* Filters */}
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

        {/* Experience Cards */}
        <div className="mt-7">
          {displayedExperiences.length > 0 ? (
            <>
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                <AnimatePresence initial={false}>
                  {displayedExperiences.map((item) => (
                    <ExperienceCard
                      key={item.category}
                      item={item}
                      reduceMotion={reduceMotion}
                    />
                  ))}
                </AnimatePresence>
              </div>

              {/* Explore More Button */}
              {hasMore && (
                <div className="mt-10 flex justify-center">
                  <motion.button
                    type="button"
                    onClick={() => setShowAll((prev) => !prev)}
                    whileHover={reduceMotion ? {} : { scale: 1.03 }}
                    whileTap={reduceMotion ? {} : { scale: 0.97 }}
                    className="rounded-full px-7 py-3 font-dm text-sm font-semibold text-white transition-opacity hover:opacity-90"
                    style={{ background: gradient }}
                  >
                    {showAll ? "Show less" : "Explore more"}
                  </motion.button>
                </div>
              )}
            </>
          ) : (
            <p className="py-10 font-dm text-[#737D8D]">
              No experiences found.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
