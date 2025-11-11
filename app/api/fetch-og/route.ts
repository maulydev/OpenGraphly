import { type NextRequest, NextResponse } from "next/server"

interface OGMetaTags {
  title?: string
  description?: string
  image?: string
  url?: string
  type?: string
  siteName?: string
  twitterCard?: string
  twitterTitle?: string
  twitterDescription?: string
  twitterImage?: string
}

async function parseMetaTags(html: string): Promise<OGMetaTags> {
  const tags: OGMetaTags = {}

  // Extract meta tags using regex
  const metaRegex = /<meta\s+(?:property|name)=["']([^"']+)["']\s+content=["']([^"']+)["']/gi
  let match

  while ((match = metaRegex.exec(html)) !== null) {
    const property = match[1].toLowerCase()
    const content = match[2]

    if (property === "og:title") tags.title = content
    else if (property === "og:description") tags.description = content
    else if (property === "og:image") tags.image = content
    else if (property === "og:url") tags.url = content
    else if (property === "og:type") tags.type = content
    else if (property === "og:site_name") tags.siteName = content
    else if (property === "twitter:card") tags.twitterCard = content
    else if (property === "twitter:title") tags.twitterTitle = content
    else if (property === "twitter:description") tags.twitterDescription = content
    else if (property === "twitter:image") tags.twitterImage = content
  }

  // Fallback to title and meta description if OG tags not found
  if (!tags.title) {
    const titleMatch = /<title>([^<]+)<\/title>/i.exec(html)
    if (titleMatch) tags.title = titleMatch[1]
  }

  if (!tags.description) {
    const descMatch = /<meta\s+name=["']description["']\s+content=["']([^"']+)["']/i.exec(html)
    if (descMatch) tags.description = descMatch[1]
  }

  return tags
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const url = searchParams.get("url")

    if (!url) {
      return NextResponse.json({ error: "URL parameter is required" }, { status: 400 })
    }

    // Validate URL format
    try {
      new URL(url)
    } catch {
      return NextResponse.json({ error: "Invalid URL format" }, { status: 400 })
    }

    // Fetch the webpage
    const response = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
    })

    if (!response.ok) {
      return NextResponse.json({ error: `Failed to fetch URL: ${response.statusText}` }, { status: response.status })
    }

    const html = await response.text()
    const tags = await parseMetaTags(html)

    // Validate image URL is absolute
    if (tags.image && !tags.image.startsWith("http")) {
      try {
        const baseUrl = new URL(url)
        tags.image = new URL(tags.image, baseUrl).toString()
      } catch {
        tags.image = undefined
      }
    }

    return NextResponse.json({
      url,
      ...tags,
    })
  } catch (error) {
    console.error("Error fetching OG tags:", error)
    return NextResponse.json({ error: "Failed to fetch URL. Please check the URL and try again." }, { status: 500 })
  }
}
