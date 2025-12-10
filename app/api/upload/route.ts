import { NextRequest, NextResponse } from 'next/server'
import { google } from 'googleapis'
import OpenAI from 'openai'
import { Readable } from 'stream'
import axios from 'axios'

const openai = process.env.OPENAI_API_KEY ? new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
}) : null

interface SEOContent {
  title: string
  description: string
  tags: string[]
  hashtags: string[]
  thumbnailPrompt: string
}

async function generateSEOContent(
  category: string,
  language: string,
  videoFileName?: string
): Promise<SEOContent> {
  const prompt = `Generate SEO-optimized YouTube video metadata for a ${category} video in ${language}.

Requirements:
- Title: 60-70 characters, engaging, keyword-rich
- Description: 150-200 words, include relevant keywords naturally, call-to-action, and timestamps structure
- Tags: 15-20 relevant tags
- Hashtags: 3-5 trending hashtags
- Thumbnail prompt: Detailed description for eye-catching thumbnail

${videoFileName ? `Video file name: ${videoFileName}` : ''}

Return JSON format:
{
  "title": "...",
  "description": "...",
  "tags": ["tag1", "tag2", ...],
  "hashtags": ["#hash1", "#hash2", ...],
  "thumbnailPrompt": "..."
}`

  try {
    if (!openai) {
      console.warn('OpenAI not configured, using fallback SEO')
      return generateFallbackSEO(category, language)
    }

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are a YouTube SEO expert. Generate highly optimized metadata that will rank well and attract viewers.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      response_format: { type: 'json_object' },
      temperature: 0.8
    })

    const content = JSON.parse(completion.choices[0].message.content || '{}')
    return content as SEOContent
  } catch (error) {
    console.error('Error generating SEO content:', error)
    // Fallback content
    return generateFallbackSEO(category, language)
  }
}

function generateFallbackSEO(category: string, language: string): SEOContent {
  const categoryTitles: Record<string, string> = {
    tech: 'Amazing Tech Review & Tutorial',
    vlog: 'My Latest Vlog Adventure',
    shorts: 'Quick Viral Shorts',
    gaming: 'Epic Gaming Highlights',
    tutorial: 'Step-by-Step Tutorial Guide'
  }

  const categoryTags: Record<string, string[]> = {
    tech: ['tech', 'technology', 'review', 'tutorial', 'gadgets', 'innovation', 'software', 'hardware'],
    vlog: ['vlog', 'daily vlog', 'lifestyle', 'day in the life', 'vlogger', 'content creator'],
    shorts: ['shorts', 'viral', 'trending', 'quick video', 'short video', 'youtube shorts'],
    gaming: ['gaming', 'gameplay', 'game', 'gamer', 'let\'s play', 'walkthrough', 'highlights'],
    tutorial: ['tutorial', 'how to', 'guide', 'tips', 'learn', 'education', 'step by step']
  }

  return {
    title: categoryTitles[category] || 'Awesome Video Content',
    description: `Check out this amazing ${category} video! Like, comment, and subscribe for more content!\n\n📌 Timestamps:\n0:00 - Intro\n0:30 - Main Content\n\n🔔 Subscribe for more!\n\n#${category} #viral #trending`,
    tags: categoryTags[category] || ['video', 'content', 'youtube'],
    hashtags: [`#${category}`, '#viral', '#trending', '#youtube'],
    thumbnailPrompt: `High-quality thumbnail for ${category} video with bold text, vibrant colors, and engaging composition`
  }
}

async function uploadToYouTube(
  videoBuffer: Buffer,
  metadata: SEOContent,
  accessToken: string,
  scheduleTime?: string
): Promise<{ videoId: string; videoUrl: string }> {
  const oauth2Client = new google.auth.OAuth2()
  oauth2Client.setCredentials({ access_token: accessToken })

  const youtube = google.youtube({
    version: 'v3',
    auth: oauth2Client
  })

  const videoStream = Readable.from(videoBuffer)

  const response = await youtube.videos.insert({
    part: ['snippet', 'status'],
    requestBody: {
      snippet: {
        title: metadata.title,
        description: metadata.description,
        tags: metadata.tags,
        categoryId: '22' // People & Blogs, adjust based on category
      },
      status: {
        privacyStatus: scheduleTime ? 'private' : 'public',
        publishAt: scheduleTime || undefined,
        selfDeclaredMadeForKids: false
      }
    },
    media: {
      body: videoStream
    }
  })

  const videoId = response.data.id || ''
  const videoUrl = `https://www.youtube.com/watch?v=${videoId}`

  return { videoId, videoUrl }
}

export async function POST(request: NextRequest) {
  try {
    const accessToken = request.cookies.get('youtube_access_token')?.value

    if (!accessToken) {
      return NextResponse.json(
        { error: 'Not authenticated. Please sign in with Google.' },
        { status: 401 }
      )
    }

    const formData = await request.formData()
    const category = formData.get('category') as string
    const language = formData.get('language') as string
    const monetization = formData.get('monetization') === 'true'
    const scheduleTime = formData.get('scheduleTime') as string | null
    const videoFile = formData.get('video') as File | null
    const videoLink = formData.get('videoLink') as string | null

    let videoBuffer: Buffer
    let fileName = 'video'

    if (videoFile) {
      const bytes = await videoFile.arrayBuffer()
      videoBuffer = Buffer.from(bytes)
      fileName = videoFile.name
    } else if (videoLink) {
      const response = await axios.get(videoLink, {
        responseType: 'arraybuffer',
        timeout: 60000
      })
      videoBuffer = Buffer.from(response.data)
      fileName = videoLink.split('/').pop() || 'video'
    } else {
      return NextResponse.json(
        { error: 'No video file or link provided' },
        { status: 400 }
      )
    }

    // Generate SEO content
    const seoContent = await generateSEOContent(category, language, fileName)

    // Upload to YouTube
    const { videoId, videoUrl } = await uploadToYouTube(
      videoBuffer,
      seoContent,
      accessToken,
      scheduleTime || undefined
    )

    return NextResponse.json({
      title: seoContent.title,
      description: seoContent.description,
      tags: seoContent.tags,
      hashtags: seoContent.hashtags,
      thumbnailPrompt: seoContent.thumbnailPrompt,
      scheduledTime: scheduleTime,
      videoId,
      videoUrl
    })
  } catch (error: any) {
    console.error('Upload error:', error)
    return NextResponse.json(
      { error: error.message || 'Upload failed' },
      { status: 500 }
    )
  }
}

export const runtime = 'nodejs'
export const maxDuration = 300
