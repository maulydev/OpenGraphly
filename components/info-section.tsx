"use client"

import { Share2, TrendingUp, Search } from "lucide-react"

const benefits = [
  {
    icon: Share2,
    title: "Better Social Media Presence",
    description:
      "Meta tags improve how your links appear on social platforms like Facebook, Twitter, LinkedIn, and more. First impressions matter.",
  },
  {
    icon: TrendingUp,
    title: "Increase Click-Through Rates",
    description:
      "Well-crafted Open Graph tags with proper titles, descriptions, and images can significantly boost engagement and click-through rates.",
  },
  {
    icon: Search,
    title: "Enhanced SEO Understanding",
    description:
      "Search engines use meta information to better understand your page content and context for improved indexing and ranking.",
  },
]

export function InfoSection() {
  return (
    <section id="why-meta" className="py-20 px-4 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-pretty">Why Meta Tags Matter</h2>
          <p className="text-xl text-foreground/70 text-pretty">
            Open Graph and Twitter meta tags are the secret to controlling how your content appears when shared online
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <div
                key={index}
                className="p-8 bg-background rounded-2xl border border-border hover:border-primary/50 transition group cursor-default"
              >
                <div className="mb-4 p-3 bg-primary/10 w-fit rounded-lg group-hover:bg-primary/20 transition">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{benefit.title}</h3>
                <p className="text-foreground/70 leading-relaxed">{benefit.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
