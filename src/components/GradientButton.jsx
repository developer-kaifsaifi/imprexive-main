
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const MotionLink = motion.create(Link);
const MotionButton = motion.button;

export default function GradientButton({
  children = "Let's Create Together",
  href,
  asButton = false,
  type = "button",
  showArrow = true,
  className = "",
  onClick,
  disabled = false,
}) {
  const gradient =
    "linear-gradient(90deg, #7334E4 0%, #8B31D3 23%, #B52BB5 42%, #ED2689 61%, #FF9222 100%)";

  const sharedProps = {
    whileHover: disabled ? undefined : "hover",
    initial: "rest",
    animate: "rest",
    onClick,
    disabled,
    className: `relative isolate inline-flex items-center justify-center gap-2 overflow-hidden rounded-[10px] border border-[#B52BB5] px-7 py-4 font-dm text-5 font-semibold shadow-sm transition-opacity disabled:cursor-not-allowed disabled:opacity-70 ${className}`,
  };

  const content = (
    <>
      {/* Gradient Background */}

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{ background: gradient }}
      />

      {/* White Hover Background */}

      <motion.span
        aria-hidden="true"
        variants={{
          rest: {
            clipPath: "inset(0 100% 0 0)",
          },
          hover: {
            clipPath: "inset(0 0% 0 0)",
          },
        }}
        transition={{
          duration: 0.45,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="pointer-events-none absolute inset-0 z-[1] bg-white"
      />

      {/* Button Text */}

      <motion.span
        variants={{
          rest: { color: "#FFFFFF" },
          hover: { color: "#B52BB5" },
        }}
        transition={{ duration: 0.25 }}
        className="relative z-10"
      >
        {children}
      </motion.span>

      {/* Arrow Animation */}

      {showArrow && (
        <motion.span
          variants={{
            rest: { color: "#FFFFFF", x: 0 },
            hover: { color: "#B52BB5", x: 3 },
          }}
          transition={{
            duration: 0.25,
            ease: "easeOut",
          }}
          className="relative z-10"
        >
          <ArrowUpRight
            size={18}
            strokeWidth={1.8}
            aria-hidden="true"
          />
        </motion.span>
      )}
    </>
  );

  // Actual HTML Button

  if (asButton) {
    return (
      <MotionButton
        type={type}
        {...sharedProps}
      >
        {content}
      </MotionButton>
    );
  }

  // Navigation Link

  if (href) {
  return (
    <MotionLink
      to={href}
      {...sharedProps}
      onClick={onClick}
    >
      {content}
    </MotionLink>
  );
}

  // Default Button

  return (
    <MotionButton
      type={type}
      {...sharedProps}
    >
      {content}
    </MotionButton>
  );
}
