"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

export function BeamsBackground() {
  const reduceMotion = useReducedMotion();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const beams = [
    {
      width: "w-[100px] md:w-[200px]",
      height: "h-[150%] md:h-[200%]",
      left: "-left-[10%]",
      top: "-top-[20%]",
      gradient: "from-transparent via-[#3b4d8a]/80 to-transparent",
      blur: "blur-[40px] md:blur-[70px]",
      animDuration: 18,
      animDelay: 0,
      xOffset: 180,
    },
    {
      width: "w-[80px] md:w-[150px]",
      height: "h-[150%] md:h-[200%]",
      left: "left-[10%] md:left-[15%]",
      top: "-top-[15%]",
      gradient: "from-transparent via-[#4f5ba6]/75 to-transparent",
      blur: "blur-[30px] md:blur-[50px]",
      animDuration: 21,
      animDelay: 3,
      xOffset: -150,
    },
    {
      width: "w-[70px] md:w-[140px]",
      height: "h-[150%] md:h-[200%]",
      left: "left-[25%] md:left-[35%]",
      top: "-top-[10%]",
      gradient: "from-transparent via-[#5865b3]/85 to-transparent",
      blur: "blur-[30px] md:blur-[60px]",
      animDuration: 20,
      animDelay: 1.5,
      xOffset: -200,
    },
    {
      width: "w-[50px] md:w-[120px]",
      height: "h-[150%] md:h-[200%]",
      left: "left-[45%] md:left-[55%]",
      top: "-top-[30%]",
      gradient: "from-transparent via-[#3b4d8a]/90 to-transparent",
      blur: "blur-[20px] md:blur-[40px]",
      animDuration: 16,
      animDelay: 4,
      xOffset: 160,
    },
    {
      width: "w-[120px] md:w-[220px]",
      height: "h-[150%] md:h-[200%]",
      left: "left-[60%] md:left-[70%]",
      top: "-top-[5%]",
      gradient: "from-transparent via-[#4a5899]/80 to-transparent",
      blur: "blur-[40px] md:blur-[60px]",
      animDuration: 24,
      animDelay: 2,
      xOffset: 220,
    },
    {
      width: "w-[130px] md:w-[250px]",
      height: "h-[150%] md:h-[200%]",
      left: "left-[75%] md:left-[85%]",
      top: "-top-[10%]",
      gradient: "from-transparent via-[#5865b3]/75 to-transparent",
      blur: "blur-[50px] md:blur-[80px]",
      animDuration: 23,
      animDelay: 6,
      xOffset: -190,
    },
  ];

  if (!isMounted) return null; // Avoid hydration mismatch

  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-[#05070d] pointer-events-none">
      <div className="absolute inset-0 origin-center -rotate-12 md:-rotate-[25deg] scale-125 md:scale-150">
        {beams.map((beam, i) => {
          const staticTransform = { x: 0 };
          const animatedTransform = {
            x: [0, beam.xOffset, 0],
            opacity: [0.85, 1, 0.85],
          };

          return (
            <motion.div
              key={i}
              className={`absolute ${beam.left} ${beam.top} ${beam.width} ${beam.height} bg-gradient-to-b ${beam.gradient} ${beam.blur} mix-blend-screen opacity-95`}
              initial={reduceMotion ? staticTransform : { x: 0, opacity: 0.85 }}
              animate={reduceMotion ? staticTransform : animatedTransform}
              transition={{
                duration: beam.animDuration,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "easeInOut",
                delay: beam.animDelay,
              }}
            />
          );
        })}
      </div>
      
      {/* Base vignette overlay to keep edges dark and text readable - opacity bumped slightly to maintain contrast over brighter beams */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#05070d_100%)] opacity-85" />
    </div>
  );
}
