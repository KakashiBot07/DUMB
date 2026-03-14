"use client";

import React, { useState } from "react";
import { Radio } from "lucide-react";

export default function BlogEditor({ 
  onType, 
  disabled 
}: { 
  onType: (text: string) => void,
  disabled: boolean 
}) {
  const [text, setText] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newText = e.target.value;
    setText(newText);
    onType(newText);
  };

  const wordCount = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;

  return (
    <div className="w-full h-full flex flex-col p-4">
      <div className="flex-1 mc-border bg-[#1A1A1A] p-6 relative">
        <textarea
          value={text}
          onChange={handleChange}
          disabled={disabled}
          placeholder="BROADCAST YOUR SURVIVAL STATUS..."
          className="w-full h-full bg-transparent text-[#E0E0E0] outline-none resize-none font-minecraft text-sm leading-loose placeholder:opacity-50 p-2"
          style={{ fontFamily: "var(--font-minecraft)", fontSize: "12px", lineHeight: "2" }}
        />
        
        {disabled && (
          <div className="absolute inset-0 bg-red-900/20 backdrop-blur-sm flex items-center justify-center">
            <span className="text-red-500 font-bold bg-black/60 px-4 py-2 border-2 border-red-500">
              UNDER ATTACK!
            </span>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between mt-4">
        <div className="text-sm bg-black/40 px-3 py-1 mc-border text-[#E0E0E0]">
          WORDS: {wordCount}
        </div>
        
        <button 
          title="BROADCAST"
          className="mc-button p-3 flex items-center justify-center text-zinc-800"
        >
          <Radio size={24} />
        </button>
      </div>
    </div>
  );
}
