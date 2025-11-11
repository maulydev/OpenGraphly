"use client"

interface SocialPreviewProps {
  title: string
  description: string
  image?: string
  url: string
  platform: "facebook" | "twitter" | "linkedin" | "whatsapp" | "discord"
}

export function SocialPreview({ title, description, image, url, platform }: SocialPreviewProps) {
  const getDomain = (urlString: string) => {
    try {
      const urlObj = new URL(urlString)
      return urlObj.hostname.replace("www.", "")
    } catch {
      return "website.com"
    }
  }

  const domain = getDomain(url)

  const previewConfigs = {
    facebook: {
      className: "bg-card border border-border rounded-lg overflow-hidden shadow-md",
      content: (
        <div className="flex">
          {image && <img src={image || "/placeholder.svg"} alt="" className="w-32 h-32 object-cover" />}
          <div className="flex-1 p-4">
            <p className="text-xs text-foreground/60 uppercase tracking-wide mb-1">{domain}</p>
            <h3 className="font-bold text-foreground mb-1 line-clamp-2">{title}</h3>
            <p className="text-sm text-foreground/70 line-clamp-2">{description}</p>
          </div>
        </div>
      ),
    },
    twitter: {
      className: "bg-card border border-border rounded-xl overflow-hidden shadow-md",
      content: (
        <div className="p-3">
          {image && (
            <img src={image || "/placeholder.svg"} alt="" className="w-full h-40 object-cover rounded-lg mb-3" />
          )}
          <h3 className="font-bold text-foreground">{title}</h3>
          <p className="text-sm text-foreground/70 line-clamp-3 mt-1">{description}</p>
          <p className="text-xs text-foreground/50 mt-2">{domain}</p>
        </div>
      ),
    },
    linkedin: {
      className: "bg-card border border-border rounded-lg overflow-hidden shadow-md",
      content: (
        <div className="flex flex-col">
          {image && <img src={image || "/placeholder.svg"} alt="" className="w-full h-40 object-cover" />}
          <div className="p-3">
            <h3 className="font-bold text-foreground text-sm">{title}</h3>
            <p className="text-xs text-foreground/70 line-clamp-2 mt-1">{description}</p>
            <p className="text-xs text-foreground/50 mt-2">{domain}</p>
          </div>
        </div>
      ),
    },
    whatsapp: {
      className: "bg-card border border-border rounded-lg overflow-hidden shadow-md max-w-xs",
      content: (
        <div className="p-2 flex gap-2">
          {image && <img src={image || "/placeholder.svg"} alt="" className="w-16 h-16 object-cover rounded" />}
          <div className="flex-1">
            <h3 className="font-semibold text-foreground text-xs">{title}</h3>
            <p className="text-xs text-foreground/70 line-clamp-2">{description}</p>
            <p className="text-xs text-foreground/50 mt-1">{domain}</p>
          </div>
        </div>
      ),
    },
    discord: {
      className: "bg-card border border-border rounded-lg overflow-hidden shadow-md max-w-md",
      content: (
        <div className="p-3 bg-accent/10 border-l-4 border-primary">
          {image && <img src={image || "/placeholder.svg"} alt="" className="w-full h-40 object-cover rounded mb-2" />}
          <h3 className="font-bold text-foreground text-sm">{title}</h3>
          <p className="text-xs text-foreground/70 mt-1">{description}</p>
          <p className="text-xs text-foreground/50 mt-2">{domain}</p>
        </div>
      ),
    },
  }

  const config = previewConfigs[platform]

  return (
    <div className="flex flex-col items-center gap-2">
      <div className={config.className}>{config.content}</div>
      <p className="text-xs font-semibold text-foreground/60 uppercase tracking-wide">{platform}</p>
    </div>
  )
}
