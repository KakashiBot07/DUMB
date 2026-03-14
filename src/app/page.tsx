"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import CaptchaScreen from "@/components/CaptchaScreen";
import BlogEditor from "@/components/BlogEditor";
import CraftingTable from "@/components/CraftingTable";
import Zombie from "@/components/Zombie";
import SteveChicken from "@/components/SteveChicken";
import { motion, AnimatePresence } from "framer-motion";
import { Sword } from "lucide-react";

import useAudio from "@/hooks/useAudio";

type GameState = "CAPTCHA" | "IDLE" | "FALLING" | "ATTACKING" | "DEFEATED";

export default function Home() {
  const [gameState, setGameState] = useState<GameState>("CAPTCHA");
  const [hasSword, setHasSword] = useState(false);
  const [damageFlash, setDamageFlash] = useState(false);
  const [attackStep, setAttackStep] = useState(0);
  const [isZombieDead, setIsZombieDead] = useState(false);
  const { play } = useAudio();
  
  const attackTimerRef = useRef<NodeJS.Timeout | null>(null);
  const windAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (gameState === "FALLING") {
      windAudioRef.current = play("wind", 0.3, true);
    } else {
      if (windAudioRef.current) {
        windAudioRef.current.pause();
        windAudioRef.current = null;
      }
    }
  }, [gameState, play]);

  const startAttackSequence = useCallback(() => {
    setGameState("ATTACKING");
    setAttackStep(0);
    play("landing", 0.8);
    play("zombie_growl", 0.7);
    
    let step = 0;
    const interval = setInterval(() => {
      step++;
      setAttackStep(step);
      
      // Flash red on hits (steps 1-2, 4-5, 7-8)
      if (step === 2 || step === 5 || step === 8) {
        setDamageFlash(true);
        play("punch", 0.8);
        play("zombie_hit", 0.6);
        setTimeout(() => setDamageFlash(false), 200);
      }

      if (step >= 9) {
        clearInterval(interval);
        if (!isZombieDead) {
          setGameState("DEFEATED");
          play("zombie_death", 0.5); // Victorious growl/death of hope
          setTimeout(() => {
              setGameState("IDLE");
              setHasSword(false); 
          }, 3000);
        }
      }
    }, 1000);
    
    attackTimerRef.current = interval;
  }, [isZombieDead, play]);

  const handleSwordCrafted = () => {
    setHasSword(true);
    play("craft_success", 0.9);
  };

  const handleDefend = () => {
    if (gameState === "ATTACKING" && hasSword) {
      if (attackTimerRef.current) clearInterval(attackTimerRef.current);
      play("sword_swing", 0.8);
      play("sword_hit", 0.9);
      play("zombie_death", 0.8);
      play("victory", 1.0);
      setIsZombieDead(true);
      setGameState("IDLE");
      setHasSword(false);
      setTimeout(() => setIsZombieDead(false), 2000);
    }
  };

  const handleTyping = (text: string) => {
    if (gameState === "IDLE" && text.length > 0) {
      setGameState("FALLING");
    }
  };

  return (
    <main className="min-h-screen relative overflow-hidden bg-stone-gray font-minecraft selection:bg-moss-green selection:text-white">
      <div className="cave-background" />
      <div className="cave-vignette" />

      {/* Environmental Details */}
      <div className="fixed top-0 left-10 vine" style={{ animationDelay: "0s" }} />
      <div className="fixed top-0 left-60 vine" style={{ height: "300px", animationDelay: "1.2s" }} />
      <div className="fixed top-0 right-1/3 vine" style={{ height: "150px", animationDelay: "0.5s" }} />
      <div className="fixed top-0 right-20 vine" style={{ height: "250px", animationDelay: "2.1s" }} />

      {/* Main UI Layout */}
      <div className="grid grid-cols-10 h-screen p-8 gap-8 relative z-10">
        <div className="col-span-6 h-full">
          <BlogEditor 
            onType={handleTyping} 
            disabled={gameState === "ATTACKING" || gameState === "DEFEATED"} 
          />
        </div>
        
        <div className="col-span-4 relative">
          <CraftingTable 
            onSwordCrafted={handleSwordCrafted} 
            disabled={gameState === "ATTACKING" || gameState === "DEFEATED"} 
          />
          
          {/* Inventory/Status Widget */}
          <div className="absolute bottom-4 left-4 flex gap-4">
            {hasSword && (
              <motion.button
                initial={{ scale: 0, rotate: -45 }}
                animate={{ scale: 1, rotate: 0 }}
                onClick={handleDefend}
                className={`w-20 h-20 mc-button flex items-center justify-center text-cyan-400 hover:brightness-125 ${gameState === 'ATTACKING' ? 'shake' : ''}`}
                style={{ cursor: gameState === 'ATTACKING' ? 'crosshair' : 'pointer' }}
              >
                <Sword size={40} />
              </motion.button>
            )}
          </div>
        </div>
      </div>

      {/* Game Entities */}
      <Zombie 
        state={isZombieDead ? 'dead' : gameState === 'ATTACKING' ? 'attacking' : gameState === 'FALLING' ? 'alert' : 'idle'} 
        attackStep={attackStep}
      />
      
      <SteveChicken 
        isFalling={gameState === "FALLING"} 
        onLand={startAttackSequence}
        disabled={gameState === "ATTACKING" || gameState === "DEFEATED"}
      />

      {/* Overlays */}
      <AnimatePresence>
        {gameState === "CAPTCHA" && (
          <CaptchaScreen onPass={() => setGameState("IDLE")} />
        )}
      </AnimatePresence>

      {damageFlash && <div className="damage-flash" />}
      
      {gameState === "DEFEATED" && (
        <div className="fixed inset-0 bg-red-900/40 z-[90] flex items-center justify-center">
          <motion.h1 
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1.2, opacity: 1 }}
            className="text-6xl text-white drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)]"
          >
            YOU DIED!
          </motion.h1>
        </div>
      )}

      {/* Floating Particles */}
      <style jsx global>{`
        .cave-background::after {
          content: '';
          position: absolute;
          inset: 0;
          background-image: radial-gradient(circle, #fff 1px, transparent 1px);
          background-size: 100px 100px;
          opacity: 0.1;
          animation: particles 20s linear infinite;
        }
        @keyframes particles {
          from { transform: translateY(0); }
          to { transform: translateY(-1000px); }
        }
      `}</style>
    </main>
  );
}
