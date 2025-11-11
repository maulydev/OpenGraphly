"use client"

interface SocialPreviewProps {
  title: string
  description: string
  image?: string
  url: string
  platform: "facebook" | "twitter" | "linkedin" | "whatsapp" | "slack"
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
      className: "bg-white border border-border rounded overflow-hidden shadow-sm w-[500px]",
      content: (
        <div>
          {image && <img src={image} alt="" className="w-full h-52 object-cover" />}
          <div className="p-3">
            <p className="text-[11px] text-muted-foreground uppercase tracking-wide mb-1">{domain}</p>
            <h3 className="text-[15px] font-semibold leading-snug mb-1 text-black">{title}</h3>
            <p className="text-[13px] text-muted-foreground leading-snug">{description}</p>
          </div>
        </div>
      ),
    },
    linkedin: {
      className: "bg-white border border-border rounded overflow-hidden shadow-sm w-[480px]",
      content: (
        <div>
          {image && <img src={image} alt="" className="w-full h-48 object-cover" />}
          <div className="p-3">
            <h3 className="text-[14px] font-semibold leading-tight text-black">{title}</h3>
            <p className="text-[12px] text-muted-foreground mt-1">{description}</p>
            <p className="text-[11px] text-muted-foreground mt-2">{domain}</p>
          </div>
        </div>
      ),
    },
    slack: {
      className: "bg-white text-white border border-border rounded overflow-hidden shadow-sm w-[480px]",
      content: (
        <div className="flex flex-col">
          <div className="p-3">
            <p className="text-[12px] text-[#3c9cdf] font-semibold">{title}</p>
            <p className="text-[12px] text-gray-700 mt-1">{description}</p>
          </div>
          {image && <img src={image} alt="" className="w-full h-52 object-cover" />}
        </div>
      ),
    },
    whatsapp: {
      className: "bg-[#075E54] text-white border border-border rounded overflow-hidden shadow-sm w-[480px]",
      content: (
        <div className="flex flex-col">
          {image && <img src={image} alt="" className="w-full h-44 object-cover" />}
          <div className="p-3">
            <h3 className="text-[14px] font-semibold leading-snug">{title}</h3>
            <p className="text-[12px] text-gray-300 mt-1 line-clamp-2">{description}</p>
            <p className="text-[11px] text-gray-400 mt-2">{domain}</p>
          </div>
        </div>
      ),
    },
    twitter: {
      className: "bg-[#f0f0f0] border border-border rounded overflow-hidden shadow-sm w-[360px]",
      content: (
        <div className="p-2 flex gap-2">
          {image && <img src={image} alt="" className="w-16 h-16 object-cover rounded" />}
          <div className="flex-1">
            <h3 className="text-[12px] font-semibold leading-snug text-black">{title}</h3>
            <p className="text-[11px] text-gray-600 line-clamp-2">{description}</p>
            <p className="text-[10px] text-gray-500 mt-1">{domain}</p>
          </div>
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
