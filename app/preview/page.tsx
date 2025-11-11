"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState, Suspense } from "react";
import { SocialPreview } from "@/components/social-preview";
import { URLInputForm } from "@/components/url-input-form";
import { SkeletonLoader } from "@/components/skeleton-loader";
import { ChevronDown, Code2 } from "lucide-react";
import { HeroSection } from "@/components/hero-section";
import { PreviewHero } from "@/components/preview-hero";

interface OGData {
  url?: string;
  title?: string;
  description?: string;
  image?: string;
  type?: string;
  siteName?: string;
  twitterCard?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
  error?: string;
}

function PreviewContent() {
  const searchParams = useSearchParams();
  const url = searchParams.get("url");
  const [data, setData] = useState<OGData | null>(null);
  const [loading, setLoading] = useState(true);
  const [showAllMeta, setShowAllMeta] = useState(false);

  useEffect(() => {
    if (!url) {
      setLoading(false);
      return;
    }

    const fetchOGData = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `/api/fetch-og?url=${encodeURIComponent(url)}`
        );
        const result = await response.json();
        setData(result);
      } catch (error) {
        setData({ error: "Failed to fetch preview data" });
      } finally {
        setLoading(false);
      }
    };

    fetchOGData();
  }, [url]);

  const getDomain = (urlString: string) => {
    try {
      const urlObj = new URL(urlString);
      return urlObj.hostname.replace("www.", "");
    } catch {
      return urlString;
    }
  };

  if (!url) {
    return (
      <div className="min-h-screen bg-background">
        <main className="pt-32 pb-20">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
            <URLInputForm showHeading={true} />
          </div>
        </main>
      </div>
    );
  }

  const title = data?.twitterTitle || data?.title || "No title found";
  const description =
    data?.twitterDescription || data?.description || "No description found";
  const image = data?.twitterImage || data?.image || "/website-preview.png";
  const displayUrl = decodeURIComponent(url);
  const domain = getDomain(displayUrl);

  return (
    <div className="min-h-screen bg-background">
      <PreviewHero />
      <main className="pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header with URL Display */}
          <div className="text-center mb-16 hidden">
            <h1 className="text-5xl md:text-6xl font-bold mb-4 text-pretty">
              Your Social Preview Results
            </h1>
            <p className="text-xl text-foreground/70 mb-6 text-pretty">
              Here's how your website appears across different platforms
            </p>
            <div className="inline-block px-4 py-2 bg-gradient-to-r from-primary/10 to-accent/10 border border-border rounded-full">
              <p className="text-sm text-foreground/70">
                Domain:{" "}
                <span className="text-foreground font-semibold text-primary">
                  {domain}
                </span>
              </p>
              <p className="text-xs text-foreground/50 mt-1 truncate max-w-2xl">
                {displayUrl}
              </p>
            </div>
          </div>

          {loading ? (
            <SkeletonLoader />
          ) : data?.error ? (
            <div className="bg-destructive/10 border border-destructive/50 rounded-lg p-6 text-center">
              <p className="text-destructive font-semibold">{data.error}</p>
              <p className="text-sm text-foreground/60 mt-2">
                Please check the URL and try again.
              </p>
            </div>
          ) : (
            <>
              {/* Social Previews Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                <SocialPreview
                  platform="facebook"
                  title={title}
                  description={description}
                  image={image}
                  url={url}
                />
                <SocialPreview
                  platform="twitter"
                  title={title}
                  description={description}
                  image={image}
                  url={url}
                />
                <SocialPreview
                  platform="linkedin"
                  title={title}
                  description={description}
                  image={image}
                  url={url}
                />
                <SocialPreview
                  platform="whatsapp"
                  title={title}
                  description={description}
                  image={image}
                  url={url}
                />
                <SocialPreview
                  platform="discord"
                  title={title}
                  description={description}
                  image={image}
                  url={url}
                />
              </div>

              {/* All Meta Tags Section */}
              <div className="bg-card border border-border rounded-2xl overflow-hidden">
                <button
                  onClick={() => setShowAllMeta(!showAllMeta)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-foreground/5 transition"
                >
                  <div className="flex items-center gap-3">
                    <Code2 className="w-5 h-5 text-primary" />
                    <span className="font-semibold">View All Meta Tags</span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 transition-transform ${
                      showAllMeta ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {showAllMeta && (
                  <div className="border-t border-border p-6 bg-foreground/5">
                    <pre className="overflow-x-auto text-sm text-foreground/70 font-mono">
                      {`{
  "url": "${displayUrl}",
  "domain": "${domain}",
  "title": "${title}",
  "description": "${description}",
  "image": "${image}",
  "type": "${data?.type || "Not specified"}",
  "siteName": "${data?.siteName || "Not specified"}",
  "twitterCard": "${data?.twitterCard || "Not specified"}"
}`}
                    </pre>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default function PreviewPage() {
  return (
    <Suspense fallback={<SkeletonLoader />}>
      <PreviewContent />
    </Suspense>
  );
}
