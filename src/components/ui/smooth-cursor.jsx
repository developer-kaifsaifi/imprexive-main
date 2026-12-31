
"use client";

import { motion, useSpring } from "motion/react";
import { useEffect, useRef } from "react";

const DefaultCursor = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="22"
    height="26"
    viewBox="0 0 50 54"
    fill="none"
    style={{ display: "block" }}
  >
    <defs>
      <linearGradient
        id="imprexiveCursorGradient"
        x1="0"
        y1="0"
        x2="50"
        y2="54"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0%" stopColor="#7334E4" />
        <stop offset="23%" stopColor="#8B31D3" />
        <stop offset="42%" stopColor="#B52BB5" />
        <stop offset="61%" stopColor="#ED2689" />
        <stop offset="100%" stopColor="#FF9222" />
      </linearGradient>
    </defs>

    <path
      d="M42.6817 41.1495L27.5103 6.79925C26.7269 5.02557 24.2082 5.02558 23.3927 6.79925L7.59814 41.1495C6.75833 42.9759 8.52712 44.8902 10.4125 44.1954L24.3757 39.0496C24.8829 38.8627 25.4385 38.8627 25.9422 39.0496L39.8121 44.1954C41.6849 44.8902 43.4884 42.9759 42.6817 41.1495Z"
      fill="url(#imprexiveCursorGradient)"
      stroke="white"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
  </svg>
);

export default function SmoothCursor({
  cursor = <DefaultCursor />,
}) {
  const mouseX = useSpring(0, {
    stiffness: 1200,
    damping: 65,
    mass: 0.15,
  });

  const mouseY = useSpring(0, {
    stiffness: 1200,
    damping: 65,
    mass: 0.15,
  });

  const rotation = useSpring(-45, {
    stiffness: 350,
    damping: 30,
    mass: 0.2,
  });

  const scale = useSpring(1, {
    stiffness: 500,
    damping: 30,
  });

  const latestPosition = useRef({ x: 0, y: 0 });
  const previousPosition = useRef({ x: 0, y: 0 });

  const frameRef = useRef(null);
  const timeoutRef = useRef(null);
  const isHovering = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    const updateCursor = () => {
      const { x, y } = latestPosition.current;

      mouseX.set(x);
      mouseY.set(y);

      const dx = x - previousPosition.current.x;
      const dy = y - previousPosition.current.y;

      if (!isHovering.current && (dx !== 0 || dy !== 0)) {
        const angle =
          Math.atan2(dy, dx) * (180 / Math.PI) + 90;

        rotation.set(angle);
        scale.set(0.94);

        clearTimeout(timeoutRef.current);

        timeoutRef.current = setTimeout(() => {
          if (!isHovering.current) {
            scale.set(1);
          }
        }, 120);
      }

      previousPosition.current = { x, y };
      frameRef.current = null;
    };

    const handleMouseMove = (e) => {
      latestPosition.current = {
        x: e.clientX,
        y: e.clientY,
      };

      if (frameRef.current === null) {
        frameRef.current = requestAnimationFrame(updateCursor);
      }
    };

    const handleMouseOver = (e) => {
      const target = e.target.closest(
        "a, button, input, textarea, select, [role='button'], .link"
      );

      const hovering = Boolean(target);

      if (hovering === isHovering.current) return;

      isHovering.current = hovering;

      if (hovering) {
        // Straight normal pointer position
        rotation.set(-45);
        scale.set(1.15);
      } else {
        scale.set(1);
      }
    };

    const handleMouseDown = () => {
      scale.set(0.85);
    };

    const handleMouseUp = () => {
      scale.set(isHovering.current ? 1.15 : 1);
    };

    const handleMouseLeave = () => {
      isHovering.current = false;
      scale.set(1);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        scale.set(1);
      }
    };

    window.addEventListener("mousemove", handleMouseMove, {
      passive: true,
    });

    window.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);

      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );

      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }

      clearTimeout(timeoutRef.current);
    };
  }, [mouseX, mouseY, rotation, scale]);

  return (
    <motion.div
      style={{
        position: "fixed",
        left: mouseX,
        top: mouseY,
        x: "-50%",
        y: "-50%",
        rotate: rotation,
        scale,
        zIndex: 999999,
        pointerEvents: "none",
        willChange: "transform",
      }}
    >
      {cursor}
    </motion.div>
  );
}
