
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

// ================= PARTICLES =================

const particles = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 11) % 100}%`,
  top: `${(i * 53 + 7) % 100}%`,
  delay: (i % 8) * 0.18,
  size: i % 4 === 0 ? 4 : 2,
}));

// ================= LAUNCH INTRO =================

export default function LaunchIntro() {
  const [show, setShow] = useState(() => {
    if (typeof window === "undefined") return false;

    return (
      sessionStorage.getItem("imprexive-launch-2027") !== "played"
    );
  });

  useEffect(() => {
    if (!show) return;

    sessionStorage.setItem("imprexive-launch-2027", "played");

    const timer = setTimeout(() => {
      setShow(false);
    }, 4900);

    return () => clearTimeout(timer);
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[99999] flex items-center justify-center overflow-hidden bg-[#080710] text-white"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.04,
            filter: "blur(12px)",
            transition: {
              duration: 0.8,
              ease: [0.76, 0, 0.24, 1],
            },
          }}
        >
          {/* ================= BACKGROUND ================= */}

          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#25113d_0%,_#100c1c_42%,_#080710_78%)]" />

          {/* ================= GRADIENT GLOW ================= */}

          <motion.div
            className="absolute left-1/2 top-1/2 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[110px]"
            style={{
              background:
                "linear-gradient(135deg, #7334E4, #B52BB5, #ED2689, #FF9222)",
            }}
            animate={{
              opacity: [0.15, 0.38, 0.2],
              scale: [0.8, 1.2, 0.95],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* ================= FLOATING PARTICLES ================= */}

          {particles.map((particle) => (
            <motion.span
              key={particle.id}
              className="absolute rounded-full bg-white"
              style={{
                left: particle.left,
                top: particle.top,
                width: particle.size,
                height: particle.size,
              }}
              animate={{
                opacity: [0, 0.8, 0],
                y: [-10, -65],
                scale: [0.5, 1.5, 0.5],
              }}
              transition={{
                duration: 2.5,
                delay: particle.delay,
                repeat: Infinity,
                ease: "easeOut",
              }}
            />
          ))}

          {/* ================= ANIMATED RINGS ================= */}

          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            {[280, 420, 560].map((size, i) => (
              <motion.div
                key={size}
                className="absolute left-1/2 top-1/2 rounded-full border border-white/[0.08]"
                style={{
                  width: size,
                  height: size,
                  marginLeft: -size / 2,
                  marginTop: -size / 2,
                }}
                initial={{
                  opacity: 0,
                  scale: 0.7,
                }}
                animate={{
                  opacity: [0.1, 0.45, 0.1],
                  scale: [0.85, 1.08, 0.85],
                }}
                transition={{
                  duration: 4,
                  delay: i * 0.3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>

          {/* ================= MAIN CONTENT ================= */}

          <div className="relative z-10 flex w-full flex-col items-center px-5 text-center">

            {/* TOP LABEL */}

            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.8,
              }}
              className="mb-12 flex items-center gap-3"
            >
              <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#ED2689]" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.45em] text-white/60 sm:text-xs">
                Something Extraordinary
              </span>

              <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#FF9222]" />
            </motion.div>

            {/* ================= BRAND LOGO REVEAL ================= */}

            <motion.div
              initial={{
                opacity: 0,
                scale: 0.75,
                filter: "blur(20px)",
              }}
              animate={{
                opacity: 1,
                scale: 1,
                filter: "blur(0px)",
              }}
              transition={{
                duration: 1.1,
                delay: 0.4,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex justify-center"
            >
              <img
                src="/assets/logos/IMPREXIVE-LOGO.svg"
                alt="Imprexive"
                className="h-auto w-[220px] object-contain sm:w-[280px] md:w-[340px]"
                fetchPriority="high"
              />
            </motion.div>

            {/* GRADIENT UNDERLINE */}

            <motion.div
              className="mt-7 h-[2px] w-0 rounded-full"
              style={{
                background:
                  "linear-gradient(90deg, #7334E4, #B52BB5, #ED2689, #FF9222)",
              }}
              animate={{
                width: ["0%", "85%"],
              }}
              transition={{
                delay: 1.1,
                duration: 1,
                ease: "easeOut",
              }}
            />

            {/* ================= MAIN HEADLINE ================= */}

            <motion.div
              className="mt-12"
              initial={{
                opacity: 0,
                y: 35,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 1,
                delay: 1.5,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.5em] text-white/50 sm:text-xs">
                The Future Starts Here
              </p>

              <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
                A NEW ERA
                <br />

                <span className="bg-gradient-to-r from-[#8D57FF] via-[#ED2689] to-[#FF9222] bg-clip-text text-transparent">
                  BEGINS.
                </span>
              </h2>
            </motion.div>

            {/* ================= 2027 REVEAL ================= */}

            <motion.div
              className="mt-8"
              initial={{
                opacity: 0,
                scale: 0.5,
                filter: "blur(15px)",
              }}
              animate={{
                opacity: 1,
                scale: 1,
                filter: "blur(0px)",
              }}
              transition={{
                duration: 1.1,
                delay: 2.2,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <span className="text-7xl font-black tracking-[-0.06em] text-white/95 sm:text-8xl md:text-9xl">
                2027
              </span>
            </motion.div>

            {/* ================= BOTTOM CAPTION ================= */}

            <motion.p
              className="mt-9 text-[10px] font-medium uppercase tracking-[0.35em] text-white/40 sm:text-xs"
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{
                delay: 3.1,
                duration: 1,
              }}
            >
              Imagine. Create. Experience.
            </motion.p>
          </div>

          {/* ================= BOTTOM PROGRESS ================= */}

          <div className="absolute bottom-0 left-0 h-[2px] w-full bg-white/[0.08]">
            <motion.div
              className="h-full origin-left"
              style={{
                background:
                  "linear-gradient(90deg, #7334E4, #B52BB5, #ED2689, #FF9222)",
              }}
              initial={{
                scaleX: 0,
              }}
              animate={{
                scaleX: 1,
              }}
              transition={{
                duration: 4.5,
                ease: "linear",
              }}
            />
          </div>

          {/* ================= SKIP BUTTON ================= */}

          <motion.button
            className="absolute bottom-8 right-7 text-[10px] uppercase tracking-[0.25em] text-white/40 transition-colors hover:text-white sm:right-12"
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              delay: 2,
            }}
            onClick={() => setShow(false)}
          >
            Skip Intro →
          </motion.button>

          {/* ================= FOOTER BRAND ================= */}

          <motion.span
            className="absolute bottom-8 left-7 text-[9px] font-medium tracking-[0.3em] text-white/30 sm:left-12"
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              delay: 2,
            }}
          >
            IMPREXIVE © 2027
          </motion.span>

        </motion.div>
      )}
    </AnimatePresence>
  );
}
