"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

export default function SteveChicken({ 
  isFalling, 
  onLand,
  disabled 
}: { 
  isFalling: boolean, 
  onLand: () => void,
  disabled: boolean
}) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [fallProgress, setFallProgress] = useState(0); // 0 to 1
  const requestRef = useRef<number>(null);
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isFalling && !disabled) {
        setPos({ x: e.clientX - 50, y: e.clientY - 50 });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [isFalling, disabled]);

  useEffect(() => {
    if (isFalling) {
      startTimeRef.current = performance.now();
      const animate = (time: number) => {
        const elapsed = time - (startTimeRef.current || 0);
        const progress = Math.min(elapsed / 60000, 1); // 60 seconds
        setFallProgress(progress);

        if (progress < 1) {
          requestRef.current = requestAnimationFrame(animate);
        } else {
          onLand();
        }
      };
      requestRef.current = requestAnimationFrame(animate);
      return () => {
        if (requestRef.current) cancelAnimationFrame(requestRef.current);
      };
    } else {
      setFallProgress(0);
      startTimeRef.current = null;
    }
  }, [isFalling, onLand]);

  const groundY = typeof window !== 'undefined' ? window.innerHeight - 150 : 0;
  const startY = pos.y;
  const currentY = isFalling ? startY + (groundY - startY) * fallProgress : pos.y;

  // Rage-baiting effects
  const rotation = isFalling ? fallProgress * 360 * 5 : 0;
  const shake = isFalling && fallProgress > 0.8 ? "shake" : "";
  const blur = isFalling && Math.random() > 0.95 ? "blur-sm" : "";

  return (
    <div 
      className={`fixed z-[60] pointer-events-none ${shake} ${blur}`}
      style={{ 
        left: pos.x, 
        top: currentY,
        transform: `rotate(${rotation}deg)`
      }}
    >
      <div className="relative w-24 h-24">
        {/* Steve Head (Helmet) */}
        <div className="absolute -top-4 left-2 w-20 h-20 bg-[#9B7653] mc-border z-20">
          <div className="absolute top-8 left-4 w-4 h-4 bg-[#3D2817]" />
          <div className="absolute top-8 right-4 w-4 h-4 bg-[#3D2817]" />
          <div className="absolute bottom-4 left-6 w-8 h-2 bg-[#1a110a]" />
        </div>

        {/* Chicken Body */}
        <div className="absolute bottom-0 w-24 h-16 bg-white mc-border">
          <div className="absolute -left-4 top-4 w-6 h-4 bg-[#FFA500] mc-border" /> {/* Beak */}
          <div className="absolute bottom-0 left-4 w-2 h-4 bg-[#FFA500]" />
          <div className="absolute bottom-0 right-4 w-2 h-4 bg-[#FFA500]" />
        </div>

        {/* Wings (Fluttering) */}
        {isFalling && (
          <motion.div 
            animate={{ rotateY: [0, 180, 0] }}
            transition={{ duration: 0.2, repeat: Infinity }}
            className="absolute top-6 -left-2 w-4 h-8 bg-zinc-100 mc-border"
          />
        )}
      </div>
    </div>
  );
}
