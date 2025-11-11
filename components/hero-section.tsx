"use client";

import type React from "react";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";

export function HeroSection() {
  const [url, setUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleGeneratePreview = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim()) {
      setIsLoading(true);
      router.push(`/preview?url=${encodeURIComponent(url)}`);
    }
  };

  return (
    <section className="min-h-[700px] flex pt-16 px-4 relative overflow-hidden items-center flex-row justify-center bg-primary">
      {/* Gradient background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl text-center w-full">
        <div className="mb-6 inline-flex items-center gap-2 bg-primary-foreground/10 px-4 py-2 rounded-full border border-primary/20">
          <Sparkles className="w-4 h-4 text-primary-foreground" />
          <span className="text-sm font-medium text-primary-foreground">
            Free and instant
          </span>
        </div>

        <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight text-primary-foreground">
          Easily Preview How Your Website Appears on Social Media
        </h1>

        <p className="text-xl mb-8 text-pretty text-primary-foreground">
          Preview your website across all social platforms before sharing
        </p>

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

        <p className="text-sm text-muted">
          No sign-up required • Takes less than 1 second • Your data is never
          stored
        </p>
      </div>
    </section>
  );
}
