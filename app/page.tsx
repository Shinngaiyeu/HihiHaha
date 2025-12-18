"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Card } from "@/components/ui/card"
import { Sparkles, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  const [isLetterOpen, setIsLetterOpen] = useState(false)

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 flex items-center justify-center p-4">
        <div className="max-w-4xl w-full">
          <div className="text-center mb-12 animate-float">
            <h1 className="font-serif text-6xl md:text-8xl font-bold text-primary mb-4">Chúc Mừng</h1>
            <h2 className="font-serif text-5xl md:text-7xl font-bold text-primary mb-6">Sinh Nhật Em Yêu!</h2>
            
          </div>

          <div className="flex justify-center mb-8">
            <div className="relative">
              <button
                onClick={() => setIsLetterOpen(!isLetterOpen)}
                className="group relative w-64 h-48 transition-transform hover:scale-105"
              >
                <svg viewBox="0 0 240 180" className="w-full h-full drop-shadow-2xl">
                  {/* Envelope body */}
                  <rect x="10" y="30" width="220" height="140" fill="#fce7f3" stroke="#f9a8d4" strokeWidth="2" rx="4" />

                  {/* Envelope flap closed */}
                  <path d="M 10 30 L 120 110 L 230 30 Z" fill="#fbcfe8" stroke="#f9a8d4" strokeWidth="2" />
                  <path d="M 10 30 L 120 110 L 230 30" fill="none" stroke="#f472b6" strokeWidth="1" />

                  {/* Heart seal with better design */}
                  <g transform="translate(120, 90)">
                    <circle r="18" fill="#fce7f3" opacity="0.8" />
                    <path
                      d="M 0,-6 C -5,-12 -12,-12 -12,-6 C -12,0 0,10 0,10 C 0,10 12,0 12,-6 C 12,-12 5,-12 0,-6 Z"
                      fill="#ec4899"
                      stroke="#db2777"
                      strokeWidth="1.5"
                    />
                  </g>

                  {/* Decorative stamp in corner */}
                  <g transform="translate(200, 50)">
                    <rect
                      x="-15"
                      y="-12"
                      width="25"
                      height="20"
                      fill="none"
                      stroke="#f9a8d4"
                      strokeWidth="1.5"
                      strokeDasharray="2,1"
                    />
                    <text x="-8" y="0" fontSize="10" fill="#f472b6" fontFamily="serif">
                      LOVE
                    </text>
                  </g>

                  {/* Address lines */}
                  <line x1="50" y1="120" x2="120" y2="120" stroke="#f9a8d4" strokeWidth="2" strokeLinecap="round" />
                  <line x1="50" y1="135" x2="140" y2="135" stroke="#f9a8d4" strokeWidth="2" strokeLinecap="round" />
                  <line x1="50" y1="150" x2="100" y2="150" stroke="#f9a8d4" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>
          </div>

          {isLetterOpen && (
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in">
              <Card className="relative max-w-3xl w-full bg-gradient-to-br from-pink-50 via-rose-50 to-purple-50 shadow-2xl border-4 border-pink-200 animate-in zoom-in">
                {/* Close button */}
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsLetterOpen(false)}
                  className="absolute top-2 right-2 text-pink-600 hover:text-pink-800 hover:bg-pink-100"
                >
                  <X className="w-5 h-5" />
                </Button>

                {/* Decorative elements */}
                <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden rounded-lg">
                  <Sparkles className="absolute top-4 left-4 w-6 h-6 text-pink-400 animate-pulse" />
                  <Sparkles
                    className="absolute top-4 right-12 w-5 h-5 text-purple-400 animate-pulse"
                    style={{ animationDelay: "0.3s" }}
                  />
                  <Sparkles
                    className="absolute bottom-4 left-8 w-4 h-4 text-rose-400 animate-pulse"
                    style={{ animationDelay: "0.6s" }}
                  />
                  <Sparkles
                    className="absolute bottom-4 right-4 w-6 h-6 text-pink-400 animate-pulse"
                    style={{ animationDelay: "0.9s" }}
                  />
                </div>

                <div className="p-8 md:p-12 relative">
                  {/* Header with hearts */}
                  <div className="flex items-center justify-center gap-3 mb-6">
                    <svg viewBox="0 0 100 100" className="w-8 h-8">
                      <defs>
                        <linearGradient id="popupHeart1" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="#f43f5e" />
                          <stop offset="100%" stopColor="#dc2626" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M 50,85 C 25,65 10,50 10,35 C 10,20 20,10 30,10 C 40,10 45,15 50,25 C 55,15 60,10 70,10 C 80,10 90,20 90,35 C 90,50 75,65 50,85 Z"
                        fill="url(#popupHeart1)"
                      />
                    </svg>
                    <h3 className="font-serif text-3xl md:text-4xl font-bold text-pink-600 text-center">Gửi Em Yêu</h3>
                    <svg viewBox="0 0 100 100" className="w-8 h-8">
                      <path
                        d="M 50,85 C 25,65 10,50 10,35 C 10,20 20,10 30,10 C 40,10 45,15 50,25 C 55,15 60,10 70,10 C 80,10 90,20 90,35 C 90,50 75,65 50,85 Z"
                        fill="url(#popupHeart1)"
                      />
                    </svg>
                  </div>

                  {/* Message content */}
                  <div className="bg-white/80 backdrop-blur p-6 rounded-lg border-2 border-pink-200 shadow-inner mb-6">
                    <p className="text-foreground text-center text-lg md:text-xl leading-relaxed font-serif">
                      Em yêu của anh ơi. Hôm nay là một ngày thật đặc biệt của em. Ngày người anh yêu nhất ra đời ạaa. Hí hí. Em yêu của anh ơi. Đây là sinh nhật thứ ba anh được chúc mừng em một cách đặc biệt nhất. Và đây cũng là sinh nhật đầu tiên của em mà anh được ở bên em ạ. Em yêu của anh ơi. Anh thích lắm ạ. Anh chúc em sinh nhật vui vẻ ạ. Anh mong rằng em sẽ luôn hạnh phúc, bình an, vui vẻ, và mọi điều sẽ luôn dịu dàng với em ạ. Anh chúc em sẽ đạt được nhiều thành công và nhiều điều em mong ước trong tuôi mới ạ. Anh mong rằng chúng mình sẽ luôn hạnh phúc, chúng mình sẽ luôn ở bên nhau thật lâu ạ. Anh yêu em yêu của anh nhiều lắm.
                    </p>
                  </div>

                  {/* Footer decoration */}
                  <div className="flex justify-center">
                    <div className="px-6 py-2 bg-gradient-to-r from-pink-400 via-rose-400 to-purple-400 rounded-full">
                      <p className="text-white font-bold text-xl">❤️ Minh & Hồng Huệ ❤️</p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          )}

          <div className="mt-12 text-center">
            <Sparkles className="w-8 h-8 mx-auto text-primary animate-pulse" />
          </div>
        </div>
      </main>
    </>
  )
}
