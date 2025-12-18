"use client"

import { Card } from "@/components/ui/card"
import { X } from "lucide-react"

interface CandleGridProps {
  wishes: string[]
  openedCandles: number[]
  onCandleClick: (index: number) => void
  onCloseWish: (index: number) => void
}

export function CandleGrid({ wishes, openedCandles, onCandleClick, onCloseWish }: CandleGridProps) {
  return (
    <div className="grid grid-cols-4 md:grid-cols-5 lg:grid-cols-10 gap-4 md:gap-6">
      {wishes.map((wish, index) => {
        const isOpened = openedCandles.includes(index)

        return (
          <div key={index} className="relative">
            {/* Candle */}
            <button
              onClick={() => onCandleClick(index)}
              disabled={isOpened}
              className={`relative group transition-all duration-300 ${
                isOpened ? "opacity-50 scale-95" : "hover:scale-110"
              }`}
            >
              <div className="flex flex-col items-center">
                {/* Flame */}
                <div className={`w-4 h-6 mb-1 ${isOpened ? "opacity-30" : "animate-flicker"}`}>
                  <svg viewBox="0 0 24 40" className="w-full h-full">
                    <defs>
                      <linearGradient id={`flame-${index}`} x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#FFD700" />
                        <stop offset="50%" stopColor="#FF6B35" />
                        <stop offset="100%" stopColor="#FF1744" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M12 2 Q8 8, 8 15 Q8 22, 12 26 Q16 22, 16 15 Q16 8, 12 2 Z"
                      fill={`url(#flame-${index})`}
                      className={isOpened ? "" : "drop-shadow-[0_0_8px_rgba(255,107,53,0.6)]"}
                    />
                    <ellipse cx="12" cy="18" rx="2" ry="3" fill="#FFE082" opacity="0.7" />
                  </svg>
                </div>

                {/* Candle body */}
                <div
                  className={`w-8 h-16 md:w-10 md:h-20 rounded-sm relative overflow-hidden ${
                    isOpened ? "" : "shadow-lg"
                  }`}
                  style={{
                    background: `linear-gradient(135deg, 
                      hsl(${(index * 18) % 360}, 70%, 85%), 
                      hsl(${(index * 18 + 30) % 360}, 70%, 75%))`,
                  }}
                >
                  {/* Candle shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent" />

                  {/* Candle top */}
                  <div
                    className="absolute top-0 left-0 right-0 h-2 opacity-50"
                    style={{
                      background: `linear-gradient(180deg, 
                        hsl(${(index * 18) % 360}, 60%, 40%), 
                        transparent)`,
                    }}
                  />
                </div>

                {/* Number */}
                <span className="text-xs font-bold text-foreground/70 mt-2">{index + 1}</span>
              </div>
            </button>

            {/* Message Card */}
            {isOpened && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-in fade-in duration-300">
                <Card className="relative w-full max-w-md p-8 animate-in zoom-in duration-300 shadow-2xl">
                  <button
                    onClick={() => onCloseWish(index)}
                    className="absolute top-3 right-3 p-1 hover:bg-muted rounded-full transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="text-center space-y-6">
                    <div className="text-6xl animate-bounce">💖</div>
                    <h3 className="font-serif text-2xl font-bold text-primary">Lời Yêu Thương</h3>
                    <p className="text-lg leading-relaxed text-foreground">{wish}</p>
                    <div className="flex justify-center gap-2">
                      <span className="text-2xl animate-pulse">✨</span>
                      <span className="text-2xl animate-pulse delay-75">💝</span>
                      <span className="text-2xl animate-pulse delay-150">✨</span>
                    </div>
                  </div>
                </Card>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
