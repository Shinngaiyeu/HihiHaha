"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Shuffle, RotateCcw, PartyPopper, X } from "lucide-react"

const MESSAGE = "MINH YÊU HỒNG HUỆ"
const letters = MESSAGE.split("")

export default function GamePage() {
  const [shuffledLetters, setShuffledLetters] = useState<string[]>([])
  const [selectedLetters, setSelectedLetters] = useState<number[]>([])
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    shuffleLetters()
  }, [])

  useEffect(() => {
    if (selectedLetters.length === letters.length) {
      const userMessage = selectedLetters.map((index) => shuffledLetters[index]).join("")
      if (userMessage === MESSAGE) {
        setIsComplete(true)
      }
    }
  }, [selectedLetters, shuffledLetters])

  const shuffleLetters = () => {
    const shuffled = [...letters].sort(() => Math.random() - 0.5)
    setShuffledLetters(shuffled)
    setSelectedLetters([])
    setIsComplete(false)
  }

  const handleLetterClick = (index: number) => {
    if (selectedLetters.includes(index)) {
      return
    }
    setSelectedLetters([...selectedLetters, index])
  }

  const handleReset = () => {
    setSelectedLetters([])
    setIsComplete(false)
  }

  const handleShuffle = () => {
    shuffleLetters()
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary text-center mb-4">Sắp Xếp Chữ</h1>
          <p className="text-center text-muted-foreground mb-8">
            Sắp xếp các chữ cái theo đúng thứ tự để tạo thành thông điệp bí mật!
          </p>

          <Card className="p-6 mb-8 bg-card/80 backdrop-blur">
            <div className="flex flex-wrap justify-center gap-2 min-h-[80px] items-center">
              {selectedLetters.length === 0 ? (
                <p className="text-muted-foreground italic">Nhấp vào các chữ cái bên dưới...</p>
              ) : (
                selectedLetters.map((letterIndex, position) => (
                  <div
                    key={position}
                    className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center bg-primary text-primary-foreground rounded-lg font-bold text-xl shadow-lg animate-in fade-in zoom-in"
                  >
                    {shuffledLetters[letterIndex]}
                  </div>
                ))
              )}
            </div>
          </Card>

          <div className="grid grid-cols-4 md:grid-cols-6 gap-3 mb-6">
            {shuffledLetters.map((letter, index) => (
              <button
                key={index}
                onClick={() => handleLetterClick(index)}
                disabled={selectedLetters.includes(index)}
                className={`aspect-square flex items-center justify-center text-2xl font-bold rounded-xl transition-all duration-300 ${
                  selectedLetters.includes(index)
                    ? "bg-muted text-muted-foreground scale-95 opacity-50 cursor-not-allowed"
                    : "bg-card hover:bg-primary hover:text-primary-foreground shadow-lg hover:shadow-xl hover:scale-105 cursor-pointer"
                }`}
              >
                {letter}
              </button>
            ))}
          </div>

          <div className="flex justify-center gap-4">
            <Button onClick={handleReset} variant="outline" className="gap-2 bg-transparent">
              <RotateCcw className="w-4 h-4" />
              Đặt Lại
            </Button>
            <Button onClick={handleShuffle} variant="outline" className="gap-2 bg-transparent">
              <Shuffle className="w-4 h-4" />
              Xáo Trộn
            </Button>
          </div>

          {isComplete && (
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in">
              <Card className="p-8 max-w-md w-full text-center bg-card/95 backdrop-blur animate-in zoom-in">
                <PartyPopper className="w-16 h-16 mx-auto mb-4 text-primary animate-bounce" />
                <h2 className="font-serif text-3xl font-bold text-primary mb-4">Chúc Mừng!</h2>
                <p className="text-xl font-bold mb-6 text-foreground">{MESSAGE}</p>
                <p className="text-muted-foreground mb-6">Em đã khám phá thành công thông điệp bí mật!</p>
                <Button onClick={() => setIsComplete(false)} className="w-full gap-2">
                  <X className="w-4 h-4" />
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
