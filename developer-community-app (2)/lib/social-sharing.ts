interface ShareOptions {
  url: string
  title: string
  description?: string
  image?: string
  tags?: string[]
  message?: string
}

/**
 * Share content to various social media platforms
 */
export function shareTo(platform: string, options: ShareOptions): boolean {
  const { url, title, description = "", image = "", tags = [], message = "" } = options

  // Prepare the content
  const encodedUrl = encodeURIComponent(url)
  const encodedTitle = encodeURIComponent(title)
  const encodedDescription = encodeURIComponent(description)
  const encodedTags = tags.map((tag) => encodeURIComponent(tag)).join(",")
  const encodedMessage = encodeURIComponent(message || title)

  let shareUrl = ""

  switch (platform) {
    case "twitter":
      // Twitter/X sharing
      shareUrl = `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedMessage}`
      if (tags.length > 0) {
        shareUrl += `&hashtags=${encodedTags}`
      }
      break

    case "facebook":
      // Facebook sharing
      shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`
      break

    case "linkedin":
      // LinkedIn sharing
      shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`
      break

    case "email":
      // Email sharing
      shareUrl = `mailto:?subject=${encodedTitle}&body=${encodedMessage}%0A%0A${encodedUrl}`
      break

    case "copy":
      // Copy to clipboard
      try {
        navigator.clipboard.writeText(url)
        return true
      } catch (error) {
        console.error("Failed to copy:", error)
        return false
      }

    default:
      console.error(`Unsupported platform: ${platform}`)
      return false
  }

  // Open share dialog in a new window
  if (shareUrl) {
    window.open(shareUrl, "_blank", "width=600,height=400,resizable=yes,scrollbars=yes")
    return true
  }

  return false
}

/**
 * Generate a shareable link with UTM parameters
 */
export function generateShareableLink(url: string, source: string, medium: string, campaign: string): string {
  const baseUrl = new URL(url)

  // Add UTM parameters
  baseUrl.searchParams.append("utm_source", source)
  baseUrl.searchParams.append("utm_medium", medium)
  baseUrl.searchParams.append("utm_campaign", campaign)

  return baseUrl.toString()
}

/**
 * Track sharing events
 */
export function trackShare(platform: string, url: string): void {
  // This would typically integrate with your analytics platform
  console.log(`Shared to ${platform}: ${url}`)

  // Example analytics call
  if (typeof window !== "undefined" && "gtag" in window) {
    // @ts-ignore
    window.gtag("event", "share", {
      method: platform,
      content_type: "page",
      content_id: url,
    })
  }
}
