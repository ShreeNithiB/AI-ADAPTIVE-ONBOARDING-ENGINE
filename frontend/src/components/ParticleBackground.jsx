import React from 'react';
import { motion } from 'framer-motion';

export default function ParticleBackground() {
  // Generate random particles
  const particles = Array.from({ length: 40 });

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {particles.map((_, i) => {
        const size = Math.random() * 4 + 1;
        const initialX = Math.random() * 100 + 'vw';
        const initialY = Math.random() * 100 + 'vh';
        const duration = Math.random() * 20 + 20;
        const delay = Math.random() * 5;

        return (
          <motion.div
            key={i}
            className="absolute rounded-full bg-purple-500/20 shadow-[0_0_10px_rgba(139,92,246,0.3)]"
            style={{ width: size, height: size, left: initialX, top: initialY }}
            animate={{
              y: [0, -50, 0],
              x: [0, 50, 0],
              opacity: [0.2, 0.6, 0.2]
            }}
            transition={{
              duration: duration,
              repeat: Infinity,
              ease: "linear",
              delay: delay
            }}
          />
        );
      })}
      
      {/* Glow Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/10 blur-[100px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-600/10 blur-[100px]" />
    </div>
  );
}
