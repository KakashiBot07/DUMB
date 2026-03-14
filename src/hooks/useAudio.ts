"use client";

import { useCallback } from "react";

const SOUNDS = {
  zombie_growl: "https://www.myinstants.com/media/sounds/minecraft-zombie-growl.mp3",
  zombie_hit: "https://www.myinstants.com/media/sounds/zombie-hit.mp3",
  punch: "https://www.myinstants.com/media/sounds/minecraft_hit.mp3",
  sword_swing: "https://www.myinstants.com/media/sounds/minecraft-sword-swing.mp3",
  sword_hit: "https://www.myinstants.com/media/sounds/sword-hit-minecraft.mp3",
  zombie_death: "https://www.myinstants.com/media/sounds/zombie-death.mp3",
  victory: "https://www.myinstants.com/media/sounds/minecraft-level-up.mp3",
  wind: "https://www.myinstants.com/media/sounds/minecraft-ambient-wind.mp3",
  landing: "https://www.myinstants.com/media/sounds/minecraft-fall-damage.mp3",
  craft_success: "https://www.myinstants.com/media/sounds/minecraft-crafting-sound.mp3",
};

export default function useAudio() {
  const play = useCallback((soundKey: keyof typeof SOUNDS, volume = 0.5, loop = false) => {
    const audio = new Audio(SOUNDS[soundKey]);
    audio.volume = volume;
    audio.loop = loop;
    audio.play().catch(e => console.warn("Audio play failed:", e));
    return audio;
  }, []);

  return { play };
}
