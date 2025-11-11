"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Search } from "lucide-react"

interface URLInputFormProps {
  initialUrl?: string
  showHeading?: boolean
}

export function URLInputForm({ initialUrl = "", showHeading = true }: URLInputFormProps) {
  const [url, setUrl] = useState(initialUrl)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!url.trim()) {
      setError("Please enter a valid URL")
      return
    }

    let urlToFetch = url.trim()
    if (!urlToFetch.startsWith("http://") && !urlToFetch.startsWith("https://")) {
      urlToFetch = `https://${urlToFetch}`
    }

    try {
      // Validate URL format
      new URL(urlToFetch)
      setLoading(true)
      // Use window.location for navigation to ensure the URL parameter is updated
      window.location.href = `/preview?url=${encodeURIComponent(urlToFetch)}`
    } catch {
      setError("Please enter a valid URL")
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full">
      {showHeading && (
        <div className="text-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold mb-2 text-pretty">Generate Another Preview</h2>
          <p className="text-foreground/60">Enter any URL to see how it appears on social media</p>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <input
            type="url"
            value={url}
            onChange={(e) => {
              setUrl(e.target.value)
              setError("")
            }}
            placeholder="Enter website URL (e.g., example.com)"
            className="w-full px-4 py-3 bg-card border border-border rounded-full focus:outline-none focus:ring-2 focus:ring-primary transition"
            disabled={loading}
          />
          {error && <p className="text-destructive text-sm mt-2">{error}</p>}
        </div>
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold hover:opacity-90 transition disabled:opacity-50 flex items-center justify-center gap-2 whitespace-nowrap"
        >
          <Search className="w-4 h-4" />
          {loading ? "Analyzing..." : "Analyze"}
        </button>
      </div>
    </form>
  )
}
