"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "What are Open Graph meta tags?",
    answer:
      "Open Graph (OG) tags are HTML elements that control how content appears when shared on social media platforms. They specify the title, description, image, and other metadata that platforms display in rich link previews.",
  },
  {
    question: "How can I add OG tags to my website?",
    answer:
      'Add OG meta tags to the <head> section of your HTML. Example: <meta property="og:title" content="Your Title" />. Tools like this can help you preview and verify your tags are working correctly.',
  },
  {
    question: "Why do my OG images not show correctly?",
    answer:
      "Common issues include: images not being publicly accessible, incorrect image format/size, or social platforms caching old data. Use this tool to verify your images are loading properly across platforms.",
  },
  {
    question: "Does this tool change my website content?",
    answer:
      "No, this tool is read-only. It only fetches and displays existing meta tags from your website without making any modifications to your site or data.",
  },
  {
    question: "Can I use it for free?",
    answer:
      "Yes! OpenGraphly is completely free and always will be. No sign-up, no limits, no hidden costs. Just enter your URL and get instant previews.",
  },
]

export function FAQSection() {
  return (
    <section id="faqs" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-pretty">Frequently Asked Questions</h2>
          <p className="text-lg text-foreground/70">Everything you need to know about Open Graph meta tags</p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border-border">
              <AccordionTrigger className="text-left hover:text-primary transition">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-foreground/70 leading-relaxed">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
