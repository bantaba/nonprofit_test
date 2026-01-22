import { Metadata } from 'next'

interface OpenGraphData {
  title: string
  description: string
  url: string
  image?: string
  type?: 'website' | 'article'
  siteName?: string
}

interface TwitterCardData {
  card: 'summary' | 'summary_large_image'
  title: string
  description: string
  image?: string
  creator?: string
  site?: string
}

export function generateOpenGraphMetadata({
  title,
  description,
  url,
  image,
  type = 'website',
  siteName = 'The Welfare Team'
}: OpenGraphData): Metadata['openGraph'] {
  return {
    title,
    description,
    url,
    siteName,
    type,
    ...(image && {
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title
        }
      ]
    })
  }
}

export function generateTwitterCardMetadata({
  card,
  title,
  description,
  image,
  creator = '@welfareteam',
  site = '@welfareteam'
}: TwitterCardData): Metadata['twitter'] {
  return {
    card,
    title,
    description,
    creator,
    site,
    ...(image && {
      images: [image]
    })
  }
}

export function generateTestimonialMetadata(testimonial: {
  id: string
  body: string
  author: { name: string }
  program?: string
}): Metadata {
  const title = `${testimonial.author.name}'s Story - The Welfare Team`
  const description = testimonial.body.length > 160 
    ? `${testimonial.body.substring(0, 157)}...` 
    : testimonial.body
  const url = `${process.env.NEXT_PUBLIC_BASE_URL || 'https://thewelfareteaminc.org'}/testimonials/${testimonial.id}`

  return {
    title,
    description,
    openGraph: generateOpenGraphMetadata({
      title,
      description,
      url,
      type: 'article'
    }),
    twitter: generateTwitterCardMetadata({
      card: 'summary',
      title,
      description
    })
  }
}

export function generateProgramMetadata(program: {
  id: string
  name: string
  description: string
}): Metadata {
  const title = `${program.name} - The Welfare Team`
  const description = program.description
  const url = `${process.env.NEXT_PUBLIC_BASE_URL || 'https://thewelfareteaminc.org'}/programs/${program.id}`

  return {
    title,
    description,
    openGraph: generateOpenGraphMetadata({
      title,
      description,
      url,
      type: 'article'
    }),
    twitter: generateTwitterCardMetadata({
      card: 'summary_large_image',
      title,
      description
    })
  }
}

export function generateShareableUrl(
  path: string, 
  params?: Record<string, string>
): string {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://thewelfareteaminc.org'
  const url = new URL(path, baseUrl)
  
  // Add tracking parameters
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.set(key, value)
    })
  }
  
  // Add default tracking parameters
  url.searchParams.set('utm_source', 'social_share')
  url.searchParams.set('utm_medium', 'social')
  
  return url.toString()
}