"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export default function PortraitMorph() {
  const [waving, setWaving] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 110, damping: 22, mass: 1 });
  const springY = useSpring(mouseY, { stiffness: 110, damping: 22, mass: 1 });
  const rotateX = useSpring(mouseY, { stiffness: 110, damping: 22, mass: 1 });
  const rotateY = useSpring(mouseX, { stiffness: 110, damping: 22, mass: 1 });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;

    mouseX.set(x * 0.025);
    mouseY.set(-y * 0.025);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setWaving(false);
  };

  return (
    <div className="w-full max-w-[390px] perspective-[1200px]">
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setWaving(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          x: springX,
          y: springY,
          rotateX,
          rotateY,
        }}
        className="group relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-border bg-[#f1f2f4] shadow-[0_24px_60px_-20px_rgba(20,21,23,0.18)] will-change-transform dark:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)]"
      >
        {/* Default studio portrait */}
        <Image
          src="/mahesh.jpeg"
          alt="Portrait of Mahesh in a crisp white shirt"
          fill
          priority
          sizes="(max-width: 768px) 92vw, 390px"
          className={`object-cover object-top transition-all duration-500 ease-out ${
            waving ? "scale-[1.02] opacity-0" : "scale-100 opacity-100"
          }`}
        />

        {/* Interactive waving portrait */}
        <Image
          src="/hmahesh.png"
          alt="Mahesh smiling and waving hello"
          fill
          priority
          sizes="(max-width: 768px) 92vw, 390px"
          className={`object-cover object-top transition-all duration-500 ease-out ${
            waving ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
          }`}
        />

        {/* Subtle bottom studio scrim */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />

        {/* Interactive caption / touch toggle */}
        <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-2">
          <div className="rounded-full bg-black/60 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
            {waving ? "Hello there" : "Mahesh"}
          </div>

          <button
            type="button"
            onClick={() => setWaving((prev) => !prev)}
            aria-pressed={waving}
            aria-label={waving ? "Show calm portrait" : "Show waving portrait"}
            className="focus-ring rounded-full border border-white/25 bg-black/60 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md transition-colors hover:bg-black/80"
          >
            {waving ? "Reset pose" : "Wave hello"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
