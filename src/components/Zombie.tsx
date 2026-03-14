"use client";

import React from "react";
import { motion } from "framer-motion";

export default function Zombie({ 
  state, // 'idle', 'alert', 'attacking', 'dead'
  attackStep // 0-2 (for the 3 hits)
}: { 
  state: 'idle' | 'alert' | 'attacking' | 'dead',
  attackStep: number 
}) {
  const isAttacking = state === 'attacking';
  const isDead = state === 'dead';

  return (
    <div className="fixed bottom-0 right-4 w-48 h-64 z-40 pointer-events-none">
      <AnimatePresence>
        {!isDead ? (
          <motion.div
            initial={{ y: 300 }}
            animate={{ y: 0 }}
            exit={{ y: 300, rotate: -90, opacity: 0 }}
            className={`relative w-full h-full flex flex-col items-center ${state === 'alert' ? 'shake' : ''}`}
          >
            {/* Zombie Head */}
            <div className="w-24 h-24 bg-[#556B2F] mc-border relative z-10">
              <div className="absolute top-6 left-4 w-3 h-3 bg-red-800" />
              <div className="absolute top-6 right-4 w-3 h-3 bg-red-800" />
              <div className="absolute bottom-4 left-6 w-12 h-2 bg-black/20" />
            </div>

            {/* Arms - Horizontal when attacking */}
            <div className="absolute top-24 w-full flex justify-between px-2">
              <motion.div 
                animate={{ 
                  rotateX: isAttacking ? -90 : 0,
                  rotateZ: isAttacking ? (attackStep % 2 === 0 ? -20 : 0) : 0
                }}
                className="w-8 h-24 bg-[#20B2AA] mc-border origin-top" 
              />
              <motion.div 
                animate={{ 
                  rotateX: isAttacking ? -90 : 0,
                  rotateZ: isAttacking ? (attackStep % 2 === 1 ? 20 : 0) : 0
                }}
                className="w-8 h-24 bg-[#20B2AA] mc-border origin-top" 
              />
            </div>

            {/* Body */}
            <div className="w-20 h-32 bg-[#6B8E23] mc-border relative -mt-2" />

            {/* Legs */}
            <div className="flex gap-1 -mt-1">
              <div className="w-8 h-24 bg-[#1C1C7F] mc-border" />
              <div className="w-8 h-24 bg-[#1C1C7F] mc-border" />
            </div>
          </motion.div>
        ) : (
          /* Death Smoke Particles Placeholder */
          <motion.div 
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            className="flex items-center justify-center h-full text-zinc-400"
          >
            💨💨💨
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

import { AnimatePresence } from "framer-motion";
