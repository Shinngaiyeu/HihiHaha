"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Heart, Mail, Gamepad2, Grid3x3, HeartHandshake } from "lucide-react"
import { cn } from "@/lib/utils"

export function Header() {
  const pathname = usePathname()

  const navItems = [
    { href: "/", label: "Trang Chủ", icon: Home },
    { href: "/memories", label: "Kỷ Niệm", icon: Heart },
    { href: "/wishes", label: "Lời Yêu Thương", icon: Mail },
    { href: "/game", label: "Sắp Xếp", icon: Gamepad2 },
    { href: "/word-search", label: "Tìm Chữ", icon: Grid3x3 },
    { href: "/heart-game", label: "Trái Tim", icon: HeartHandshake },
  ]

  return (
    <header className="bg-card/80 backdrop-blur-lg border-b border-border sticky top-0 z-50">
      <nav className="container mx-auto px-4">
        <ul className="flex justify-center items-center gap-2 md:gap-4 py-4 flex-wrap">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2 rounded-full transition-all duration-300 text-sm",
                    isActive
                      ? "bg-primary text-primary-foreground shadow-lg"
                      : "hover:bg-secondary text-muted-foreground hover:text-foreground",
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline font-medium">{item.label}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </header>
  )
}
