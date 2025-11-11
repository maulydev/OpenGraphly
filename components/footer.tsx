"use client"

import Link from "next/link"
import { Github } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-12 border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-2 bg-linear-to-r from-primary to-accent bg-clip-text text-transparent">
              OpenGraphly
            </h3>
            <p className="text-background/80 text-sm">Built with ❤️ for all.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <div className="space-y-2">
              <Link href="/" className="text-background/80 hover:text-background transition block">
                Home
              </Link>
              <Link href="#faqs" className="text-background/80 hover:text-background transition block">
                FAQs
              </Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <div className="space-y-2">
              <Link href="#privacy" className="text-background/80 hover:text-background transition block">
                Privacy Policy
              </Link>
              <Link href="#terms" className="text-background/80 hover:text-background transition block">
                Terms
              </Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <Link
              href="#"
              className="inline-flex items-center gap-2 text-background/80 hover:text-background transition"
            >
              <Github className="w-5 h-5" />
              GitHub
            </Link>
          </div>
        </div>
        <div className="border-t border-background/20 pt-8">
          <p className="text-center text-background/60 text-sm">© {new Date().getFullYear()} OpenGraphly. All rights reserved.</p>
          <p className="text-center text-background/60 text-sm mt-4">Beyond lines, beyond limits.</p>
        </div>
      </div>
    </footer>
  )
}
