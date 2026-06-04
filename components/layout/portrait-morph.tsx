"use client";

import Image from "next/image";

import {
  motion,
  useMotionValue,
  useSpring,
} from "motion/react";

export default function PortraitMorph() {

  // RAW MOUSE VALUES
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // SMOOTH POSITION SPRINGS
  const springX = useSpring(mouseX, {
    stiffness: 80,
    damping: 20,
    mass: 1.2,
  });

  const springY = useSpring(mouseY, {
    stiffness: 80,
    damping: 20,
    mass: 1.2,
  });

  // ROTATION SPRINGS
  const rotateX = useSpring(mouseY, {
    stiffness: 80,
    damping: 20,
    mass: 1.2,
  });

  const rotateY = useSpring(mouseX, {
    stiffness: 80,
    damping: 20,
    mass: 1.2,
  });

  // HANDLE MOUSE MOVE
  const handleMouseMove = (
    event: React.MouseEvent<HTMLDivElement>
  ) => {

    const rect =
      event.currentTarget.getBoundingClientRect();

    // CURSOR POSITION
    const x =
      event.clientX -
      rect.left -
      rect.width / 2;

    const y =
      event.clientY -
      rect.top -
      rect.height / 2;

    // SUBTLE MAGNETIC MOVEMENT
    mouseX.set(x * 0.035);
    mouseY.set(y * 0.035);
  };

  // RESET POSITION
  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (

    // 3D PERSPECTIVE
    <div className="perspective-[1200px]">

      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}

        style={{
          x: springX,
          y: springY,
          rotateX,
          rotateY,
        }}

        className="
          group
          relative
          h-[520px]
          w-[420px]
          overflow-hidden
          rounded-[2rem]
          border
          border-white/10
          bg-black
          shadow-2xl
          transform-gpu
          will-change-transform
        "
      >

        {/* DEFAULT IMAGE */}
        <motion.div
          className="absolute inset-0"
          whileHover={{
            scale: 1.04,
          }}
          transition={{
            type: "spring",
            stiffness: 100,
            damping: 20,
          }}
        >

          <Image
            src="/mahesh11.png"
            alt="Mahesh Portrait"
            fill
            priority
            className="
              object-cover
              object-top
              transition-all
              duration-700
              ease-out
              group-hover:opacity-0
              group-hover:blur-[1px]
            "
          />

        </motion.div>

        {/* HOVER IMAGE */}
        <motion.div
          className="absolute inset-0"
          whileHover={{
            scale: 1,
          }}
          transition={{
            type: "spring",
            stiffness: 100,
            damping: 20,
          }}
        >

          <Image
            src="/mahesh2.png"
            alt="Mahesh Hover Portrait"
            fill
            priority
            className="
              object-cover
              object-top
              opacity-0
              scale-110
              transition-all
              duration-700
              ease-out
              group-hover:scale-100
              group-hover:opacity-100
            "
          />

        </motion.div>

        {/* PREMIUM OVERLAY */}
        <div
          className="
            pointer-events-none
            absolute
            inset-0
            bg-gradient-to-t
            from-black/40
            via-transparent
            to-white/5
          "
        />

        {/* INNER BORDER */}
        <div
          className="
            pointer-events-none
            absolute
            inset-0
            rounded-[2rem]
            ring-1
            ring-white/10
          "
        />

      </motion.div>

    </div>
  );
}