"use client"

import Link from "next/link"
import { useEffect, useState } from "react"

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 bg-background border-b border-border"`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 text-primary-foreground">
          <Link
            href="/"
            className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-primary"
          >
            OpenGraphly
          </Link>
          <div className="hidden md:flex gap-8 text-primary-foreground">
            <Link href="/#home" className="hover:text-foreground transition text-foreground">
              Home
            </Link>
            <Link href="#why-meta" className="text-foreground/80 hover:text-foreground transition">
              About
            </Link>
            <Link href="#faqs" className="text-foreground/80 hover:text-foreground transition">
              FAQs
            </Link>
          </div>
          <Link
            href="/#get-started"
            className="px-4 py-2 bg-primary text-primary-foreground rounded-full hover:opacity-90 transition"
          >
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  )
}
