"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function CTABanner() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="relative overflow-hidden rounded-3xl bg-primary p-12 md:p-20">
          {/* Animated background elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary-foreground/10 rounded-full blur-3xl -z-10"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-foreground/10 rounded-full blur-3xl -z-10"></div>

          <div className="relative z-10 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4 text-pretty">
              Ready to See How Your Website Looks?
            </h2>
            <p className="text-lg text-primary-foreground/90 mb-8 text-pretty max-w-2xl mx-auto">
              Try the Open Graph Preview Generator — it's free, instant, and no sign-up required
            </p>
            <Link
              href="/#get-started"
              className="inline-flex items-center gap-2 px-8 py-3 bg-primary-foreground text-primary rounded-full font-semibold hover:shadow-lg transition"
            >
              Try It for Free
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
