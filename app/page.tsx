"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"

export default function AppleIntelligenceDemo() {
  const [isActive, setIsActive] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const handleToggle = () => {
    if (!isActive) {
      setIsActive(true)
      if (audioRef.current) {
        audioRef.current.currentTime = 0
        audioRef.current.play().catch(() => {})
      }
    } else {
      setIsActive(false)
    }
  }

  return (
    <main className="relative min-h-screen bg-neutral-900">
      <audio ref={audioRef} src="/apple-intelligence.mp3" preload="auto" />

      {isActive && (
        <div className="fixed inset-0 z-40 pointer-events-none">
          <div className="absolute inset-0 bg-black">
            <div className="absolute inset-[8px] rounded-3xl bg-neutral-900" />
          </div>
          
          <div className="absolute inset-[8px] rounded-3xl overflow-hidden">
            <div 
              className="absolute inset-x-0 top-0 h-[35px] animate-shimmer-top"
              style={{
                background: "linear-gradient(to bottom, rgba(249, 115, 22, 0.8), rgba(239, 68, 68, 0.4), transparent)",
                filter: "blur(10px)",
              }}
            />
            <div 
              className="absolute inset-y-0 right-0 w-[35px] animate-shimmer-right"
              style={{
                background: "linear-gradient(to left, rgba(239, 68, 68, 0.8), rgba(168, 85, 247, 0.4), transparent)",
                filter: "blur(10px)",
              }}
            />
            <div 
              className="absolute inset-x-0 bottom-0 h-[35px] animate-shimmer-bottom"
              style={{
                background: "linear-gradient(to top, rgba(59, 130, 246, 0.8), rgba(168, 85, 247, 0.4), transparent)",
                filter: "blur(10px)",
              }}
            />
            <div 
              className="absolute inset-y-0 left-0 w-[35px] animate-shimmer-left"
              style={{
                background: "linear-gradient(to right, rgba(168, 85, 247, 0.8), rgba(249, 115, 22, 0.4), transparent)",
                filter: "blur(10px)",
              }}
            />
            <div 
              className="absolute top-0 right-0 w-[55px] h-[55px]"
              style={{
                background: "radial-gradient(circle at top right, rgba(249, 115, 22, 0.6), transparent 70%)",
                filter: "blur(12px)",
              }}
            />
            <div 
              className="absolute bottom-0 right-0 w-[55px] h-[55px]"
              style={{
                background: "radial-gradient(circle at bottom right, rgba(168, 85, 247, 0.6), transparent 70%)",
                filter: "blur(12px)",
              }}
            />
            <div 
              className="absolute bottom-0 left-0 w-[55px] h-[55px]"
              style={{
                background: "radial-gradient(circle at bottom left, rgba(59, 130, 246, 0.6), transparent 70%)",
                filter: "blur(12px)",
              }}
            />
            <div 
              className="absolute top-0 left-0 w-[55px] h-[55px]"
              style={{
                background: "radial-gradient(circle at top left, rgba(168, 85, 247, 0.6), transparent 70%)",
                filter: "blur(12px)",
              }}
            />
          </div>
        </div>
      )}
      
      <div className="relative z-50 flex min-h-screen flex-col items-center justify-center gap-8">
        <div className="text-center">
          <p className="text-xs uppercase tracking-wider text-neutral-500">
            Click to see
          </p>
          <p className="text-xs uppercase tracking-wider text-neutral-500">
            the border
          </p>
          <p className="text-xs uppercase tracking-wider text-neutral-500">
            gradient
          </p>
          <div className="mx-auto mt-8 h-12 w-px bg-gradient-to-b from-neutral-500 to-transparent" />
        </div>
        
        <Button 
          onClick={handleToggle}
          size="lg"
          variant="secondary"
          className="bg-neutral-900 text-white hover:bg-neutral-800"
        >
          {isActive ? "Turn Off Apple Intelligence" : "Turn On Apple Intelligence"}
        </Button>
      </div>
    </main>
  )
}
