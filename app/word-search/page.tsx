"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RotateCcw, PartyPopper, X } from "lucide-react"

const WORDS = [
  { word: "MINH", hint: "Tên anh là gì?" },
  { word: "HONGHUE", hint: "Tên của em là gì?" },
  { word: "LOVE", hint: "Tình yêu là gì?" },
]

const GRID_SIZE = 8

type Position = { row: number; col: number }
type Direction = "horizontal" | "vertical"

export default function WordSearchPage() {
  const [grid, setGrid] = useState<string[][]>([])
  const [selectedCells, setSelectedCells] = useState<Set<string>>(new Set())
  const [foundWords, setFoundWords] = useState<Set<string>>(new Set())
  const [currentSelection, setCurrentSelection] = useState<Position[]>([])
  const [isSelecting, setIsSelecting] = useState(false)
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    generateGrid()
  }, [])

  useEffect(() => {
    if (foundWords.size === WORDS.length) {
      setIsComplete(true)
    }
  }, [foundWords])

  const generateGrid = () => {
    const newGrid: string[][] = Array(GRID_SIZE)
      .fill(null)
      .map(() => Array(GRID_SIZE).fill(""))

    const placedWords: { word: string; positions: Position[] }[] = []

    WORDS.forEach(({ word }) => {
      let placed = false
      let attempts = 0

      while (!placed && attempts < 100) {
        const direction: Direction = Math.random() > 0.5 ? "horizontal" : "vertical"
        const row = Math.floor(Math.random() * GRID_SIZE)
        const col = Math.floor(Math.random() * GRID_SIZE)

        if (canPlaceWord(newGrid, word, row, col, direction)) {
          const positions = placeWord(newGrid, word, row, col, direction)
          placedWords.push({ word, positions })
          placed = true
        }
        attempts++
      }
    })

    const letters = "ABCDEFGHIKLMNOPQRSTUVWXYZ"
    for (let i = 0; i < GRID_SIZE; i++) {
      for (let j = 0; j < GRID_SIZE; j++) {
        if (newGrid[i][j] === "") {
          newGrid[i][j] = letters[Math.floor(Math.random() * letters.length)]
        }
      }
    }

    setGrid(newGrid)
    setFoundWords(new Set())
    setSelectedCells(new Set())
    setCurrentSelection([])
    setIsComplete(false)
  }

  const canPlaceWord = (grid: string[][], word: string, row: number, col: number, direction: Direction): boolean => {
    if (direction === "horizontal") {
      if (col + word.length > GRID_SIZE) return false
      for (let i = 0; i < word.length; i++) {
        if (grid[row][col + i] !== "" && grid[row][col + i] !== word[i]) {
          return false
        }
      }
    } else {
      if (row + word.length > GRID_SIZE) return false
      for (let i = 0; i < word.length; i++) {
        if (grid[row + i][col] !== "" && grid[row + i][col] !== word[i]) {
          return false
        }
      }
    }
    return true
  }

  const placeWord = (grid: string[][], word: string, row: number, col: number, direction: Direction): Position[] => {
    const positions: Position[] = []
    if (direction === "horizontal") {
      for (let i = 0; i < word.length; i++) {
        grid[row][col + i] = word[i]
        positions.push({ row, col: col + i })
      }
    } else {
      for (let i = 0; i < word.length; i++) {
        grid[row + i][col] = word[i]
        positions.push({ row: row + i, col })
      }
    }
    return positions
  }

  const getCellKey = (row: number, col: number) => `${row}-${col}`

  const handleMouseDown = (row: number, col: number) => {
    setIsSelecting(true)
    setCurrentSelection([{ row, col }])
  }

  const handleMouseEnter = (row: number, col: number) => {
    if (isSelecting && currentSelection.length > 0) {
      const first = currentSelection[0]
      const newSelection: Position[] = []

      if (row === first.row) {
        const minCol = Math.min(first.col, col)
        const maxCol = Math.max(first.col, col)
        for (let c = minCol; c <= maxCol; c++) {
          newSelection.push({ row, col: c })
        }
      } else if (col === first.col) {
        const minRow = Math.min(first.row, row)
        const maxRow = Math.max(first.row, row)
        for (let r = minRow; r <= maxRow; r++) {
          newSelection.push({ row: r, col })
        }
      }

      if (newSelection.length > 0) {
        setCurrentSelection(newSelection)
      }
    }
  }

  const handleMouseUp = () => {
    if (currentSelection.length > 0) {
      const selectedWord = currentSelection.map((pos) => grid[pos.row][pos.col]).join("")

      const matchedWord = WORDS.find(
        (w) => w.word === selectedWord || w.word === selectedWord.split("").reverse().join(""),
      )

      if (matchedWord && !foundWords.has(matchedWord.word)) {
        const newFoundWords = new Set(foundWords)
        newFoundWords.add(matchedWord.word)
        setFoundWords(newFoundWords)

        const newSelectedCells = new Set(selectedCells)
        currentSelection.forEach((pos) => {
          newSelectedCells.add(getCellKey(pos.row, pos.col))
        })
        setSelectedCells(newSelectedCells)
      }
    }

    setCurrentSelection([])
    setIsSelecting(false)
  }

  const isCellInCurrentSelection = (row: number, col: number) => {
    return currentSelection.some((pos) => pos.row === row && pos.col === col)
  }

  const isCellSelected = (row: number, col: number) => {
    return selectedCells.has(getCellKey(row, col))
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-pink-100 via-pink-50 to-rose-50 p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary text-center mb-4">Tìm Chữ Yêu Thương</h1>
          <p className="text-center text-muted-foreground mb-8">
            Tìm các từ theo hàng ngang hoặc hàng dọc trong bảng chữ cái để tìm lời yêu thương của Quý Minh với Hồng Huệ
          </p>

          <div className="flex flex-col lg:flex-row gap-6 justify-center items-start">
            {/* Word search grid */}
            <Card className="p-6 bg-card/80 backdrop-blur">
              <div
                className="inline-block"
                onMouseLeave={() => {
                  if (isSelecting) {
                    handleMouseUp()
                  }
                }}
              >
                <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))` }}>
                  {grid.map((row, rowIndex) =>
                    row.map((letter, colIndex) => (
                      <button
                        key={getCellKey(rowIndex, colIndex)}
                        onMouseDown={() => handleMouseDown(rowIndex, colIndex)}
                        onMouseEnter={() => handleMouseEnter(rowIndex, colIndex)}
                        onMouseUp={handleMouseUp}
                        className={`w-12 h-12 md:w-14 md:h-14 flex items-center justify-center font-bold text-lg md:text-xl rounded transition-all select-none ${
                          isCellSelected(rowIndex, colIndex)
                            ? "bg-primary text-primary-foreground shadow-lg scale-105"
                            : isCellInCurrentSelection(rowIndex, colIndex)
                              ? "bg-accent text-accent-foreground"
                              : "bg-secondary hover:bg-accent/50 text-foreground"
                        }`}
                      >
                        {letter}
                      </button>
                    )),
                  )}
                </div>
              </div>
            </Card>

            {/* Word list and hints */}
            <div className="space-y-4">
              <Card className="p-6 bg-card/80 backdrop-blur w-full lg:w-80">
                <h2 className="font-serif text-2xl font-bold text-primary mb-6 text-center">Gợi Ý</h2>
                <div className="space-y-4">
                  {WORDS.map(({ word, hint }) => (
                    <div
                      key={word}
                      className={`p-4 rounded-lg transition-all border-2 ${
                        foundWords.has(word)
                          ? "bg-primary/20 border-primary shadow-md"
                          : "bg-gradient-to-br from-pink-50 to-rose-50 border-pink-200"
                      }`}
                    >
                      <p className="text-base font-semibold text-foreground mb-2">{hint}</p>
                      <p
                        className={`font-bold text-lg ${
                          foundWords.has(word) ? "text-primary" : "text-muted-foreground tracking-widest"
                        }`}
                      >
                        {foundWords.has(word) ? word : "? ".repeat(word.length)}
                      </p>
                    </div>
                  ))}
                </div>
              </Card>

              <Button onClick={generateGrid} variant="outline" className="w-full gap-2 bg-card/80">
                <RotateCcw className="w-4 h-4" />
                Tạo Lại Bảng
              </Button>
            </div>
          </div>

          {/* Success message */}
          {isComplete && (
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in">
              <Card className="p-8 max-w-md w-full text-center bg-card/95 backdrop-blur animate-in zoom-in">
                <PartyPopper className="w-16 h-16 mx-auto mb-4 text-primary animate-bounce" />
                <h2 className="font-serif text-3xl font-bold text-primary mb-4">Chúc Mừng Em Yêu!</h2>
                <p className="text-lg mb-2 text-foreground">Em đã tìm ra đáp án đúng!</p>
                <p className="text-2xl font-bold text-primary mb-6">MINH LOVE HONG HUE</p>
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
