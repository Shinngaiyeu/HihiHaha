import { Header } from "@/components/header"
import { Sparkles } from "lucide-react"

const memories = [
  {
    id: "1",
    image: "/hinh1.jpg",
    note: "Ngày anh được chính thức trở thành người yêu của em ><",
  },
  {
    id: "2",
    image: "/hinh2.jpg",
    note: "Lần đầu anh được nắm tay em nè",
  },
  {
    id: "3",
    image: "/hinh3.jpg",
    note: "Lần đầu anh được đi karaoke với em nè",
  },
  {
    id: "4",
    image: "/hinh4.jpg",
    note: "Lần đầu anh tự tin selfie cùng em nòooo",
  },
  {
    id: "5",
    image: "/hinh5.jpg",
    note: "Anh được hun má em nòooo. Hí hí. Trông mặt hớn hở chưa kìa ><",
  },
  {
    id: "6",
    image: "/hinh6.jpg",
    note: "Bó hoa đầu tiên anh tặng em nòoo",
  },

  {
    id: "6",
    image: "/hinh7.jpg",
    note: "Em yêu xinh của anh nòoo",
  },

  {
    id: "6",
    image: "/hinh8.jpg",
    note: "Em yêu xinh của anh nữa nòoo",
  },

  {
    id: "6",
    image: "/hinh9.jpg",
    note: "Món quà em tặng anh nò. Anh thích lắm luôn ạ. Hí hí",
  },

  {
    id: "6",
    image: "/hinh10.jpg",
    note: "Tình yêu giản dị của chúng mình được em vẽ bằng tình yêu của em nò ><",
  },

  {
    id: "6",
    image: "/hinh11.jpg",
    note: "Em xinh nữa nò. Em xinh quá đi à. Ỏooo",
  },

  {
    id: "6",
    image: "/hinh12.jpg",
    note: "Em xinh nữa nò. Ùi uiii. Em cuốn quá đi à ><",
  },

]

export default function MemoriesPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-pink-100 p-4 md:p-8 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <Sparkles
            className="absolute top-20 left-10 w-6 h-6 text-pink-300 animate-pulse"
            style={{ animationDelay: "0s" }}
          />
          <Sparkles
            className="absolute top-40 right-20 w-5 h-5 text-rose-300 animate-pulse"
            style={{ animationDelay: "0.5s" }}
          />
          <Sparkles
            className="absolute bottom-32 left-1/4 w-4 h-4 text-pink-300 animate-pulse"
            style={{ animationDelay: "1s" }}
          />
          <Sparkles
            className="absolute bottom-20 right-1/3 w-6 h-6 text-rose-300 animate-pulse"
            style={{ animationDelay: "1.5s" }}
          />
        </div>

        <div className="max-w-6xl mx-auto relative">
          <div className="text-center mb-16 relative">
            <div className="inline-block relative">
              <h1 className="font-serif text-4xl md:text-6xl font-bold text-primary mb-2">Kỷ Niệm Của Chúng Mình</h1>
              <div className="h-1 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full"></div>
            </div>
          </div>

          <div className="relative">
            {/* String line with gradient */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full shadow-lg"></div>

            {/* Decorative clips/pins on the string with glow effect */}
            <div className="absolute top-0 left-0 right-0 flex justify-around">
              {memories.map((_, index) => (
                <div key={index} className="relative">
                  <div
                    className="w-4 h-4 bg-primary rounded-full -mt-1.5 shadow-lg ring-2 ring-pink-200 animate-pulse"
                    style={{ animationDelay: `${index * 0.3}s` }}
                  ></div>
                  <div className="absolute inset-0 w-4 h-4 bg-primary rounded-full blur-sm opacity-50"></div>
                </div>
              ))}
            </div>

            {/* Photo grid hanging from string */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12 pt-16">
              {memories.map((memory, index) => (
                <div
                  key={memory.id}
                  className="group animate-float"
                  style={{
                    animationDelay: `${index * 0.2}s`,
                    animationDuration: `${3 + (index % 3) * 0.5}s`,
                  }}
                >
                  {/* Hanging string from clip to photo with shadow */}
                  <div className="relative">
                    <div className="w-0.5 h-12 bg-gradient-to-b from-primary via-primary/50 to-transparent mx-auto mb-3"></div>
                  </div>

                  <div className="relative bg-white p-4 pb-16 shadow-2xl rotate-[-3deg] group-hover:rotate-0 transition-all duration-500 hover:shadow-pink-300/50 hover:scale-110 hover:z-10">
                    {/* Decorative washi tape */}
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 bg-pink-200/60 rotate-[-5deg] rounded-sm"></div>

                    <div className="aspect-square relative overflow-hidden bg-muted border-4 border-white">
                      <img
                        src={memory.image || "/placeholder.svg"}
                        alt="Memory"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {/* Vintage photo effect overlay */}
                      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-pink-100/20 pointer-events-none"></div>
                    </div>

                    <div className="mt-4">
                      <p className="text-sm text-center text-muted-foreground font-handwriting leading-relaxed">
                        {memory.note}
                      </p>
                    </div>

                    {/* Corner decorations */}
                    <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-pink-300 opacity-30"></div>
                    <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-pink-300 opacity-30"></div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-20 text-center relative">
              <div className="inline-block relative">
                <svg className="w-24 h-12 mx-auto mb-4" viewBox="0 0 100 50">
                  <path
                    d="M 10,25 C 20,10 30,40 40,25 C 50,10 60,40 70,25 C 80,10 90,25 90,25"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                    className="text-primary"
                    strokeLinecap="round"
                  />
                </svg>
                <p className="text-xl text-primary font-serif italic">Forever in my heart ❤️</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
