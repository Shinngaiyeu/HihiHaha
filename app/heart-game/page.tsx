"use client"

import type React from "react"

import { useState } from "react"
import { Header } from "@/components/header"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RotateCcw, Sparkles, X } from "lucide-react"

export default function HeartGamePage() {
  const [draggedHeartPosition, setDraggedHeartPosition] = useState<{ x: number; y: number } | null>(null)
  const [isComplete, setIsComplete] = useState(false)
  const [showPopup, setShowPopup] = useState(false)

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    e.dataTransfer.effectAllowed = "move"
  }

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = "move"
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    const rect = e.currentTarget.getBoundingClientRect()
    setDraggedHeartPosition({ x: rect.left, y: rect.top })
    setIsComplete(true)
    setShowPopup(true)
  }

  const handleReset = () => {
    setIsComplete(false)
    setDraggedHeartPosition(null)
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-pink-100 via-rose-50 to-pink-50 p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary text-center mb-4">Trò Chơi Trái Tim</h1>
          <p className="text-center text-muted-foreground mb-12">Kéo trái tim đỏ vào vị trí trống để hoàn thành!</p>

          <Card className="p-12 bg-card/80 backdrop-blur mb-8">
            <div className="flex items-center justify-center gap-8 flex-wrap">
              <div className="text-center">
                <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-4">Minh</h2>
              </div>

              <div
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                className="relative w-40 h-40 md:w-48 md:h-48 transition-all duration-300 flex items-center justify-center"
              >
                {!isComplete ? (
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <defs>
                      <filter id="glow-outline">
                        <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                        <feMerge>
                          <feMergeNode in="coloredBlur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>
                    <path
                      d="M 50,85 C 25,65 10,50 10,35 C 10,20 20,10 30,10 C 40,10 45,15 50,25 C 55,15 60,10 70,10 C 80,10 90,20 90,35 C 90,50 75,65 50,85 Z"
                      fill="none"
                      stroke="#fda4af"
                      strokeWidth="3"
                      strokeDasharray="5,5"
                      filter="url(#glow-outline)"
                      className="animate-pulse"
                    />
                  </svg>
                ) : (
                  <div className="w-full h-full flex items-center justify-center animate-in zoom-in">
                    <svg viewBox="0 0 100 100" className="w-full h-full">
                      <defs>
                        <linearGradient id="completedHeartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="#ff4d6d" />
                          <stop offset="50%" stopColor="#f43f5e" />
                          <stop offset="100%" stopColor="#dc2626" />
                        </linearGradient>
                        <filter id="heartGlow">
                          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                          <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                          </feMerge>
                        </filter>
                        <radialGradient id="shineGradient">
                          <stop offset="0%" stopColor="white" stopOpacity="0.8" />
                          <stop offset="100%" stopColor="white" stopOpacity="0" />
                        </radialGradient>
                      </defs>
                      {/* Main heart with realistic gradient */}
                      <path
                        d="M 50,85 C 25,65 10,50 10,35 C 10,20 20,10 30,10 C 40,10 45,15 50,25 C 55,15 60,10 70,10 C 80,10 90,20 90,35 C 90,50 75,65 50,85 Z"
                        fill="url(#completedHeartGradient)"
                        filter="url(#heartGlow)"
                        className="animate-pulse"
                      />
                      {/* Multiple highlight effects for depth */}
                      <ellipse cx="32" cy="22" rx="10" ry="14" fill="url(#shineGradient)" />
                      <ellipse cx="38" cy="28" rx="6" ry="9" fill="white" opacity="0.4" />
                      <ellipse cx="65" cy="25" rx="7" ry="10" fill="white" opacity="0.25" />
                    </svg>
                  </div>
                )}
              </div>

              <div className="text-center">
                <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-4">Hồng Huệ</h2>
              </div>
            </div>
          </Card>

          {!isComplete && (
            <div className="flex justify-center mb-8">
              <div
                draggable
                onDragStart={handleDragStart}
                className="cursor-move hover:scale-110 transition-transform active:scale-95 relative"
                style={{ filter: "drop-shadow(0 10px 20px rgba(220, 38, 38, 0.4))" }}
              >
                <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-yellow-400 animate-pulse z-10" />
                <Sparkles
                  className="absolute -bottom-2 -left-2 w-5 h-5 text-yellow-300 animate-pulse z-10"
                  style={{ animationDelay: "0.5s" }}
                />

                <svg viewBox="0 0 100 100" className="w-32 h-32 md:w-40 md:h-40 animate-bounce">
                  <defs>
                    <linearGradient id="dragHeartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#ff6b6b" />
                      <stop offset="30%" stopColor="#f43f5e" />
                      <stop offset="70%" stopColor="#e11d48" />
                      <stop offset="100%" stopColor="#be123c" />
                    </linearGradient>
                    <filter id="dragHeartGlow">
                      <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
                      <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                    <radialGradient id="dragShineGradient">
                      <stop offset="0%" stopColor="white" stopOpacity="0.9" />
                      <stop offset="100%" stopColor="white" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  {/* Main heart shape with realistic gradient */}
                  <path
                    d="M 50,85 C 25,65 10,50 10,35 C 10,20 20,10 30,10 C 40,10 45,15 50,25 C 55,15 60,10 70,10 C 80,10 90,20 90,35 C 90,50 75,65 50,85 Z"
                    fill="url(#dragHeartGradient)"
                    filter="url(#dragHeartGlow)"
                  />
                  {/* Multiple shine highlights for 3D effect */}
                  <ellipse cx="30" cy="22" rx="12" ry="16" fill="url(#dragShineGradient)" />
                  <ellipse cx="36" cy="28" rx="8" ry="11" fill="white" opacity="0.5" />
                  <ellipse cx="42" cy="34" rx="4" ry="6" fill="white" opacity="0.3" />
                  <ellipse cx="68" cy="25" rx="8" ry="12" fill="white" opacity="0.3" />
                  {/* Shadow on bottom for depth */}
                  <ellipse cx="50" cy="75" rx="20" ry="8" fill="black" opacity="0.15" />
                </svg>
              </div>
            </div>
          )}

          {isComplete && (
            <div className="flex justify-center mb-8 opacity-30">
              <svg viewBox="0 0 100 100" className="w-32 h-32 md:w-40 md:h-40">
                <path
                  d="M 50,85 C 25,65 10,50 10,35 C 10,20 20,10 30,10 C 40,10 45,15 50,25 C 55,15 60,10 70,10 C 80,10 90,20 90,35 C 90,50 75,65 50,85 Z"
                  fill="#fda4af"
                  stroke="#f9a8d4"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                />
              </svg>
            </div>
          )}

          {/* Success message */}
          {showPopup && (
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in">
              <Card className="p-8 max-w-md w-full text-center bg-gradient-to-br from-pink-50 via-rose-50 to-red-50 backdrop-blur animate-in zoom-in border-4 border-pink-300 shadow-2xl">
                <div className="mb-6">
                  <svg viewBox="0 0 100 100" className="w-32 h-32 mx-auto">
                    <defs>
                      <linearGradient id="successHeartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#ff4d6d" />
                        <stop offset="50%" stopColor="#f43f5e" />
                        <stop offset="100%" stopColor="#dc2626" />
                      </linearGradient>
                      <filter id="successGlow">
                        <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                        <feMerge>
                          <feMergeNode in="coloredBlur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>
                    <path
                      d="M 50,85 C 25,65 10,50 10,35 C 10,20 20,10 30,10 C 40,10 45,15 50,25 C 55,15 60,10 70,10 C 80,10 90,20 90,35 C 90,50 75,65 50,85 Z"
                      fill="url(#successHeartGradient)"
                      filter="url(#successGlow)"
                      className="animate-pulse"
                    />
                    <ellipse cx="32" cy="25" rx="10" ry="14" fill="white" opacity="0.4" />
                    <ellipse cx="38" cy="30" rx="6" ry="9" fill="white" opacity="0.3" />
                  </svg>
                </div>
                <h2 className="font-serif text-5xl font-bold text-primary mb-4">Ỏooo</h2>
                <p className="text-3xl font-bold text-foreground mb-6">Em yêu giỏi quá đi huiii. Hoan hô em yêu của anh. Yehhhhhh</p>
                <div className="bg-white/80 p-4 rounded-lg mb-6">
                  <p className="text-2xl font-bold text-primary">Minh ❤️ Hồng Huệ</p>
                </div>
                <Button onClick={() => setShowPopup(false)} className="w-full gap-2 text-lg py-6">
                  <X className="w-5 h-5" />
                  Đóng
                </Button>
              </Card>
            </div>
          )}
        </div>
      </main>
    </>
  )
}
