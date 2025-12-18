"use client"

import { useState } from "react"
import { CandleGrid } from "@/components/candle-grid"
import { Header } from "@/components/header"

const wishes = [
  "Anh ước rằng em sẽ luôn mạnh khoẻ ạ!",
  "Anh ước rằng em yêu của anh sẽ luôn hạnh phúc!",
  "Anh ước rằng em yêu của anh sẽ luôn vui vẻ khi em ở bên anh ",
  "Anh ước rằng em sẽ luôn là người hạnh phúc nhất thế giới",
  "Anh ước rằng em sẽ luôn cười thiệt nhiều khi em ở bên anh ạ vì em cười xinh lắm ạ",
  "Anh ước rằng mọi điều trong cuộc sống sẽ luôn suôn sẻ với em ạ",
  "Anh ước rằng em yêu của anh sẽ luôn được ở bên người em yêu ạ",
  "Anh ước rằng chúng mình sẽ luôn bên nhau thiệt lâu và hông rời xa nhau ạ",
  "Anh ước rằng em yêu của anh sẽ luôn xinh đẹp và em tự tin ạ. Bởi vì em là người tuyệt vời nhất",
  "Anh ước rằng thế giới sẽ luôn dịu dàng với em, sẽ hông quá khắt khe với anh để em yêu luôn cười thiệt là xinh ạ",
  "Hồng Huệ của anh cute nhất thế giới!",
  "Hồng Huệ đáng yêu siêu cấp vũ trụ!",
  "Hồng Huệ giỏi nhất quả đất!",
  "Hồng Huệ thông minh nhất trái đất!",
  "Hồng Huệ siêu siêu siêu tinh tế!",
  "Hồng Huệ quyến rũ nhất sever trái đất!",
  "Hồng Huệ kiên cường nhất địa cầu!",
  "Hồng Huệ chăm chỉ nhất quá trời quá đất!",
  "Hồng Huệ yêu anh nhất, là người con gái yêu anh nhất của cuộc đời anh!",
  "Hồng Huệ là người con gái anh yêu nhất nhất nhất đời anh!",
]

export default function WishesPage() {
  const [openedCandles, setOpenedCandles] = useState<number[]>([])

  const handleCandleClick = (index: number) => {
    if (!openedCandles.includes(index)) {
      setOpenedCandles([...openedCandles, index])
    }
  }

  const handleCloseWish = (index: number) => {
    setOpenedCandles(openedCandles.filter((i) => i !== index))
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary text-center mb-4">Lời Yêu Thương Dành Cho Hồng Huệ</h1>

         

          <CandleGrid
            wishes={wishes}
            openedCandles={openedCandles}
            onCandleClick={handleCandleClick}
            onCloseWish={handleCloseWish}
          />
        </div>
      </main>
    </>
  )
}
