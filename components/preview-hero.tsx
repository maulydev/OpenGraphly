"use client";

import type React from "react";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight } from "lucide-react";

export function PreviewHero() {
  const [url, setUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleGeneratePreview = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim()) {
      setIsLoading(true);
      setTimeout(() => {
        router.push(`/preview?url=${encodeURIComponent(url)}`);
        setIsLoading(false);
      }, 500);
    }
  };

  return (
    <section className="min-h-[300px] flex pt-28 px-4 relative overflow-hidden items-center flex-row justify-center bg-primary">
      {/* Gradient background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl text-center w-full">
        <h1 className="max-w-4xl mx-auto text-4xl md:text-6xl font-bold mb-6 leading-tight text-primary-foreground">
          Instant Open Graph Preview
        </h1>

        <form
          onSubmit={handleGeneratePreview}
          className="flex flex-col sm:flex-row gap-3 mb-12 max-w-2xl mx-auto"
        >
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Enter your website URL (e.g. https://example.com)"
            className="flex-1 px-6 py-3 rounded-full bg-card border border-border text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50"
            required
          />
          <button
            type="submit"
            disabled={isLoading}
            className="px-8 py-3 text-primary-foreground rounded-full font-semibold hover:opacity-90 transition flex items-center justify-center gap-2 whitespace-nowrap disabled:opacity-50 bg-primary shadow-lg border-white border cursor-pointer hover:bg-blue-800 hover:scale-[103%] duration-700"
          >
            {isLoading ? "Generating..." : "Generate Preview"}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </section>
  );
}
