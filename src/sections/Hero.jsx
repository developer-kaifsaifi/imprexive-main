



import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import GradientButton from "@/components/GradientButton";



// Hero slides
// Yahin se heading, description aur image update kar sakte ho.
const heroSlides = [
  {
    id: 1,
    heading: [
      "Good events",
      "get noticed.",
      "Great experiences",
      "stay with you.",
    ],
    description: [
      "We bring brands and people together.",
      "With bold ideas. Thoughtful details.",
      "And moments that mean something.",
    ],
    image: "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913550/hero.webp",
  },
  {
    id: 2,
    heading: [
      "Ideas that move brands.",
      "Experiences that connect.",
      "Impact that lasts.",
    ],
    description: [
      "We turn bold ideas into meaningful experiences.",
      "Every detail has a purpose.",
      "Every experience leaves an impression.",
    ],
    image: "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913550/hero_2.webp",
  },
  {
    id: 3,
    heading: [
      "Bold ideas.",
      "Seamless experiences.",
      "Lasting impact.",
    ],
    description: [
      "From brand experiences to business events.",
      "We bring creativity and strategy together.",
      "Turning every moment into an opportunity to connect.",
    ],
    image: "https://res.cloudinary.com/wqwbfkm4/image/upload/v1797913550/hero_3.webp",
  },
  
  
];

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);

  const reduceMotion = useReducedMotion();

  const activeSlide = heroSlides[activeIndex];

  // Automatically change content every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % heroSlides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Heading animation
  const fadeUp = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 28,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.7,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section className="w-full">
      <div className="relative flex min-h-[720px] w-full overflow-hidden bg-[#061A32] sm:min-h-[780px] lg:min-h-screen">

        {/* Hero Background Image */}
        <img
          src={activeSlide.image}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          loading="eager"
          decoding="async"
          onLoad={() => setImageLoaded(true)}
          className={`absolute inset-0 h-full w-full object-cover object-[center_20%] transition-opacity duration-500 ${
            imageLoaded ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Content */}
        <div className="relative z-10 flex w-full flex-col px-5 pb-16 pt-24 sm:px-8 sm:pt-28 md:px-12 lg:justify-center lg:px-16 lg:py-28 xl:px-24">

          {/* Dynamic Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={{
                opacity: 0,
                y: reduceMotion ? 0 : 15,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: reduceMotion ? 0 : -10,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.45,
                ease: "easeInOut",
              }}
            >
              {/* Heading */}
              <motion.h1
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: reduceMotion ? 0 : 0.12,
                    },
                  },
                }}
                initial="hidden"
                animate="visible"
                className="max-w-5xl font-manrope text-[clamp(2.5rem,5.2vw,5rem)] font-extrabold leading-[1.08] tracking-tight text-white"
              >
                {activeSlide.heading.map((line, index) => (
                  <motion.span
                    key={`${activeSlide.id}-${index}`}
                    variants={fadeUp}
                    className="block"
                  >
                    {line}
                  </motion.span>
                ))}
              </motion.h1>

              {/* Description */}
              <motion.div
                initial={{
                  opacity: 0,
                  y: reduceMotion ? 0 : 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.7,
                  delay: reduceMotion ? 0 : 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-40 flex flex-col items-start gap-6 lg:mt-12 lg:flex-row lg:items-center lg:gap-10"
              >
                <div className="font-dm text-base font-light leading-relaxed text-white sm:text-lg lg:max-w-[520px] lg:text-xl xl:text-2xl">
                  {activeSlide.description.map((line, index) => (
                    <p key={index}>{line}</p>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* CTA Button - Always Same */}
          <div className="relative z-20 mt-6 shrink-0 lg:ml-auto lg:-mt-[58px]">
            <GradientButton href="/contact" className="mt-0">
              Let's Create Together
            </GradientButton>
          </div>

        </div>
      </div>
    </section>
  );
}


















// import { useState } from "react";
// import { motion, useReducedMotion } from "motion/react";
// import GradientButton from "../components/GradientButton.jsx";

// export default function Hero() {
//   const [imageLoaded, setImageLoaded] = useState(false);
//   const reduceMotion = useReducedMotion();

//   const fadeUp = {
//     hidden: {
//       opacity: 0,
//       y: reduceMotion ? 0 : 28,
//     },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         duration: reduceMotion ? 0 : 0.7,
//         ease: [0.22, 1, 0.36, 1],
//       },
//     },
//   };

//   return (
//     <section className="w-full">
//       <div className="relative flex min-h-[720px] w-full overflow-hidden bg-[#061A32] sm:min-h-[780px] lg:min-h-screen">
//         {/* Hero Background Image */}
//         <img
//           src="/assets/images/hero.webp"
//           alt=""
//           aria-hidden="true"
//           fetchPriority="high"
//           loading="eager"
//           decoding="async"
//           onLoad={() => setImageLoaded(true)}
//           className={`absolute inset-0 h-full w-full object-cover object-[center_20%] transition-opacity duration-500 ${
//             imageLoaded ? "opacity-100" : "opacity-0"
//           }`}
//         />

//         {/* Dark Overlay */}
//         <div className="absolute inset-0 bg-black/40" />

//         {/* Content */}
//         <div className="relative z-10 flex w-full flex-col px-5 pb-16 pt-24 sm:px-8 sm:pt-28 md:px-12 lg:justify-center lg:px-16 lg:py-28 xl:px-24">
//           {/* Heading */}
//           <motion.h1
//             variants={{
//               hidden: {},
//               visible: {
//                 transition: {
//                   staggerChildren: reduceMotion ? 0 : 0.12,
//                 },
//               },
//             }}
//             initial="hidden"
//             animate="visible"
//             className="max-w-5xl font-manrope text-[clamp(2.5rem,5.2vw,5rem)] font-extrabold leading-[1.08] tracking-tight text-white"
//           >
//             {[
//               "Good events",
//               "get noticed.",
//               "Great experiences",
//               "stay with you.",
//             ].map((line) => (
//               <motion.span
//                 key={line}
//                 variants={fadeUp}
//                 className="block"
//               >
//                 {line}
//               </motion.span>
//             ))}
//           </motion.h1>

//           {/* Description + CTA */}
//           <motion.div
//             initial="hidden"
//             animate="visible"
//             variants={{
//               hidden: { opacity: 0, y: reduceMotion ? 0 : 20 },
//               visible: {
//                 opacity: 1,
//                 y: 0,
//                 transition: {
//                   duration: reduceMotion ? 0 : 0.7,
//                   delay: reduceMotion ? 0 : 0.55,
//                   ease: [0.22, 1, 0.36, 1],
//                 },
//               },
//             }}
//             className="mt-10 flex flex-col items-start gap-6 lg:mt-12 lg:flex-row lg:items-center lg:gap-10"
//           >
//             <div className="font-dm text-base font-light leading-relaxed text-white sm:text-lg lg:max-w-[520px] lg:text-xl xl:text-2xl">
//               <p>We bring brands and people together.</p>
//               <p>With bold ideas. Thoughtful details.</p>
//               <p>And moments that mean something.</p>
//             </div>

//             <div className="shrink-0">
//   <GradientButton href="/contact" className="mt-0">
//     Let's Create Together
//   </GradientButton>
// </div>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// }