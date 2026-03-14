"use client";

import React, { useState } from "react";
import { Hammer, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const ITEMS = [
  { id: "diamond", name: "Diamond", color: "#00FFFF", char: "◆" },
  { id: "stick", name: "Stick", color: "#8B4513", char: "|" },
  { id: "iron", name: "Iron Ingot", color: "#B8B8B8", char: "■" },
  { id: "gold", name: "Gold Ingot", color: "#FFD700", char: "■" },
  { id: "redstone", name: "Redstone", color: "#FF0000", char: "∴" },
  { id: "coal", name: "Coal", color: "#2F2F2F", char: "●" },
  { id: "string", name: "String", color: "#E0E0E0", char: "⁓" },
  { id: "wool", name: "Wool", color: "#FFFFFF", char: "▓" },
  { id: "torch", name: "Torch", color: "#FFA500", char: "i" },
  { id: "dirt", name: "Dirt", color: "#5C4033", char: "▒" },
];

export default function CraftingTable({ 
  onSwordCrafted,
  disabled 
}: { 
  onSwordCrafted: () => void,
  disabled: boolean 
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [grid, setGrid] = useState<(string | null)[]>(Array(9).fill(null));
  const [inventory] = useState(() => {
    // Generate random inventory
    return Array(15).fill(null).map((_, i) => {
      if (i < 3) return ITEMS[0]; // Diamonds
      if (i < 6) return ITEMS[1]; // Sticks
      return ITEMS[Math.floor(Math.random() * (ITEMS.length - 2)) + 2];
    });
  });
  const [isCrafting, setIsCrafting] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const checkRecipe = (newGrid: (string | null)[]) => {
    // Diamond Sword recipe: Vertical [Diamond, Diamond, Stick]
    const centerCol = [newGrid[1], newGrid[4], newGrid[7]];
    if (centerCol[0] === "diamond" && centerCol[1] === "diamond" && centerCol[2] === "stick") {
      setResult("sword");
    } else {
      setResult(null);
    }
  };

  const handleSlotClick = (index: number) => {
    const currentItem = grid[index];
    let nextItem: string | null = null;
    
    if (currentItem === null) nextItem = "diamond";
    else if (currentItem === "diamond") nextItem = "stick";
    else if (currentItem === "stick") nextItem = "iron";
    else if (currentItem === "iron") nextItem = null;

    const newGrid = [...grid];
    newGrid[index] = nextItem;
    setGrid(newGrid);
    checkRecipe(newGrid);
  };

  const craft = () => {
    if (result === "sword") {
      setIsCrafting(true);
      setTimeout(() => {
        setIsCrafting(false);
        onSwordCrafted();
        setGrid(Array(9).fill(null));
        setResult(null);
        setIsOpen(false);
      }, 1000);
    }
  };

  return (
    <>
      {/* 3D Crafting Table Icon */}
      <div 
        className={`fixed top-4 right-4 z-50 transition-transform hover:scale-110 active:scale-95 ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
        onClick={() => !disabled && setIsOpen(true)}
      >
        <div className="relative w-20 h-20 group">
          <div className="absolute top-0 left-4 w-12 h-12 bg-[#8B6914] mc-border rotate-45 group-hover:brightness-110" />
          <div className="absolute top-6 left-0 w-10 h-10 bg-[#5D4037] mc-border skew-y-12" />
          <div className="absolute top-6 left-10 w-10 h-10 bg-[#795548] mc-border -skew-y-12" />
          <div className="absolute inset-0 flex items-center justify-center text-white pointer-events-none z-10">
            <Hammer size={24} className="drop-shadow-md" />
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-md p-4">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#C0C0C0] p-6 mc-border w-full max-w-[500px]"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-[#333] text-lg">CRAFTING TABLE</h2>
                <button onClick={() => setIsOpen(false)} className="mc-button p-1">
                  <X size={20} />
                </button>
              </div>

              <div className="flex flex-col gap-6">
                <div className="flex gap-8 items-center justify-center bg-black/10 p-4 mc-border">
                  <div className="grid grid-cols-3 gap-1 bg-[#8B8B8B] p-1 mc-border">
                    {grid.map((item, i) => (
                      <div
                        key={i}
                        onClick={() => handleSlotClick(i)}
                        className="w-14 h-14 bg-[#C0C0C0] mc-border flex items-center justify-center cursor-pointer hover:bg-white/20 transition-colors"
                      >
                        {item && (
                          <span 
                            className="text-3xl drop-shadow-sm" 
                            style={{ color: ITEMS.find(it => it.id === item)?.color }}
                          >
                            {ITEMS.find(it => it.id === item)?.char}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="text-4xl text-zinc-600 font-bold">➜</div>

                  <div className="w-24 h-24 bg-[#8B8B8B] p-1 mc-border flex items-center justify-center">
                    {result === "sword" && !isCrafting && (
                      <motion.span 
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="text-6xl text-cyan-400 drop-shadow-[0_0_10px_rgba(0,255,255,0.5)]"
                      >
                        ⚔️
                      </motion.span>
                    )}
                    {isCrafting && (
                      <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ duration: 0.5, repeat: Infinity, ease: "linear" }}
                        className="text-5xl text-zinc-500"
                      >
                        ⚒️
                      </motion.div>
                    )}
                  </div>
                </div>

                <div className="mc-border bg-[#8B8B8B] p-3">
                  <p className="text-[#333] text-xs mb-2 uppercase opacity-70">Inventory</p>
                  <div className="grid grid-cols-9 gap-1">
                    {inventory.map((it, i) => (
                      <div 
                        key={i} 
                        className="w-full aspect-square mc-border bg-[#C0C0C0] flex items-center justify-center text-lg"
                        style={{ color: it.color }}
                      >
                        {it.char}
                      </div>
                    ))}
                    {Array(18 - inventory.length).fill(null).map((_, i) => (
                      <div key={`empty-${i}`} className="w-full aspect-square mc-border bg-[#C0C0C0]" />
                    ))}
                  </div>
                </div>

                <button 
                  disabled={!result || isCrafting}
                  onClick={craft}
                  className="w-full mc-button flex items-center justify-center gap-2 text-zinc-800 disabled:opacity-50 py-4 font-bold"
                >
                  <Hammer size={24} />
                  <span>CRAFT DIAMOND SWORD</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
