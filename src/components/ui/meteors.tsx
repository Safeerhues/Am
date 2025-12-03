'use client';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import React from 'react';

export const Meteors = ({ number = 20, className }: { number?: number; className?: string }) => {
  return (
    <motion.div
      className={cn('absolute inset-0 pointer-events-none', className)}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {Array.from({ length: number }).map((_, idx) => {
        const leftPos = Math.random() * 100; // percentage
        const delay = Math.random() * 5;
        const duration = 5 + Math.random() * 5;

        return (
          <span
            key={idx}
            className="absolute h-0.5 w-0.5 rounded-full bg-white shadow-[0_0_2px_#fff]"
            style={{
              top: '-10px',
              left: `${leftPos}%`,
              animation: `meteorFall ${duration}s linear ${delay}s infinite`,
            }}
          ></span>
        );
      })}
      <style jsx>{`
        @keyframes meteorFall {
          0% {
            transform: translateY(0) translateX(0) rotate(45deg);
            opacity: 0.8;
          }
          100% {
            transform: translateY(120vh) translateX(50px) rotate(45deg);
            opacity: 0;
          }
        }
      `}</style>
    </motion.div>
  );
};
