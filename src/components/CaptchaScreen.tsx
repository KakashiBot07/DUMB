"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function CaptchaScreen({ onPass }: { onPass: () => void }) {
  const [timer, setTimer] = useState(30);
  const [selectedBlocks, setSelectedBlocks] = useState<number[]>([]);
  const [isFailed, setIsFailed] = useState(false);

  const blocks = [
    { name: "Lava", dangerous: true, color: "#CF1020" },
    { name: "Dirt", dangerous: false, color: "#8B4513" },
    { name: "Stone", dangerous: false, color: "#808080" },
    { name: "Fire", dangerous: true, color: "#FF4500" },
    { name: "Cactus", dangerous: true, color: "#228B22" },
    { name: "Glass", dangerous: false, color: "#ADD8E6" },
    { name: "Magma", dangerous: true, color: "#FF0000" },
    { name: "Wood", dangerous: false, color: "#A0522D" },
    { name: "TNT", dangerous: true, color: "#CC0000" },
    { name: "Water", dangerous: false, color: "#0000FF" },
    { name: "Obsidian", dangerous: false, color: "#2B1B17" },
    { name: "Sand", dangerous: false, color: "#F4A460" },
  ];

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((t) => t - 1), 1000);
      return () => clearInterval(interval);
    } else {
      setIsFailed(true);
    }
  }, [timer]);

  const toggleBlock = (index: number) => {
    if (selectedBlocks.includes(index)) {
      setSelectedBlocks(selectedBlocks.filter((i) => i !== index));
    } else {
      setSelectedBlocks([...selectedBlocks, index]);
    }
  };

  const handleVerify = () => {
    const dangerousSelected = selectedBlocks.some((index) => blocks[index].dangerous);
    const allSafeSelected = blocks.every((block, index) => 
      block.dangerous || selectedBlocks.includes(index)
    );

    if (!dangerousSelected && allSafeSelected) {
      onPass();
    } else {
      setIsFailed(true);
      setTimeout(() => {
        setIsFailed(false);
        setSelectedBlocks([]);
        setTimer(30);
      }, 1000);
    }
  };

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-[#1a1a1a]">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className={`w-full max-w-md p-8 mc-border bg-[#C0C0C0] text-black ${isFailed ? 'shake border-red-600' : ''}`}
      >
        <h1 className="text-xl mb-6 text-center" style={{ fontFamily: "var(--font-minecraft)" }}>
          CAPTCHA VERIFICATION
        </h1>
        <p className="text-sm mb-4 text-center">IDENTIFY ALL SAFE BLOCKS TO ENTER ZONE</p>
        
        <div className="grid grid-cols-4 gap-2 mb-6">
          {blocks.map((block, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => toggleBlock(i)}
              className={`aspect-square cursor-pointer mc-border flex items-center justify-center ${
                selectedBlocks.includes(i) ? 'brightness-125' : 'brightness-75'
              }`}
              style={{ backgroundColor: block.color }}
            >
              {selectedBlocks.includes(i) && (
                <div className="w-full h-full bg-black/20 flex items-center justify-center text-white text-xs">
                  ✓
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <div className="flex flex-col items-center gap-4">
          <div className={`text-2xl ${timer <= 5 ? 'text-red-600 font-bold' : ''}`}>
            {timer}s
          </div>
          <button 
            onClick={handleVerify}
            className="w-full mc-button text-sm py-3"
          >
            PASS TO ENTER ZONE
          </button>
        </div>
      </motion.div>
    </div>
  );
}
