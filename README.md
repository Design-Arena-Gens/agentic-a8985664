# 📹 YouTube Upload Agent

An automated YouTube video upload platform with AI-powered SEO optimization.

## 🚀 Live Demo

**[https://agentic-a8985664.vercel.app](https://agentic-a8985664.vercel.app)**

## ✨ Features

- **Automated SEO Optimization**: AI-generated titles, descriptions, tags, and hashtags
- **YouTube API Integration**: Direct upload to your YouTube channel
- **Multiple Upload Options**: Support for file uploads and video URLs
- **Smart Scheduling**: Schedule videos for future publication
- **Category-Specific Optimization**: Tailored SEO for Tech, Vlog, Shorts, Gaming, and Tutorial content
- **Multi-Language Support**: Generate metadata in 9+ languages
- **Thumbnail Prompts**: AI-generated suggestions for eye-catching thumbnails
- **Monetization Ready**: Built-in monetization preference settings

## 🎯 How It Works

1. **Connect YouTube**: Sign in with your Google account
2. **Upload Video**: Choose file upload or paste a video URL
3. **Configure Settings**:
   - Category (tech, vlog, shorts, gaming, tutorial)
   - Language preference
   - Monetization settings
   - Optional schedule time
4. **AI Processing**: Automatically generates:
   - SEO-optimized title (60-70 chars)
   - Keyword-rich description
   - 15-20 relevant tags
   - 3-5 trending hashtags
   - Thumbnail design prompt
5. **Upload & Publish**: Video is uploaded directly to YouTube

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React, TailwindCSS
- **Backend**: Next.js API Routes (Node.js)
- **AI**: OpenAI GPT-4o-mini for SEO generation
- **YouTube**: Google APIs for OAuth and video upload
- **Deployment**: Vercel (serverless)

## 📋 Setup Instructions

### Prerequisites

- Node.js 18+
- Google Cloud Project with YouTube Data API v3 enabled
- OpenAI API key (optional, fallback SEO available)

### Environment Variables

Create a `.env` file:

```env
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_REDIRECT_URI=https://your-domain.com/api/auth/callback
OPENAI_API_KEY=your_openai_api_key
```

### Installation

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`

### Deployment

```bash
vercel deploy --prod
```

## 🔐 Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project or select existing
3. Enable YouTube Data API v3
4. Create OAuth 2.0 credentials
5. Add authorized redirect URIs:
   - `http://localhost:3000/api/auth/callback` (development)
   - `https://your-domain.com/api/auth/callback` (production)
6. Copy Client ID and Client Secret to `.env`

## 📝 API Endpoints

- `GET /api/auth/google` - Initiate Google OAuth flow
- `GET /api/auth/callback` - OAuth callback handler
- `POST /api/upload` - Upload video with SEO generation

## 🎨 Features by Category

### Tech Videos
- Keywords: technology, review, tutorial, innovation
- Focus: Technical accuracy, product names, specs

### Vlogs
- Keywords: lifestyle, daily vlog, personal
- Focus: Authenticity, storytelling, engagement

### Shorts
- Keywords: viral, trending, quick tips
- Focus: Hook in first 3 seconds, trending audio

### Gaming
- Keywords: gameplay, walkthrough, highlights
- Focus: Game titles, strategies, entertainment

### Tutorials
- Keywords: how-to, step-by-step, learn
- Focus: Clear instructions, educational value

## 📊 SEO Optimization

The AI generates:
- **Titles**: 60-70 characters, keyword-rich, compelling
- **Descriptions**: 150-200 words with natural keywords, CTAs, timestamp structure
- **Tags**: 15-20 relevant, searchable terms
- **Hashtags**: 3-5 trending, category-specific
- **Thumbnails**: Detailed prompts for design tools

## 🔒 Security

- OAuth tokens stored in httpOnly cookies
- Environment variables for sensitive data
- No client-side API key exposure
- Secure video upload handling

## 🚦 Limitations

- Max video file size: Dependent on Vercel limits (use video URLs for large files)
- Processing timeout: 5 minutes per upload
- Requires valid YouTube channel
- OpenAI API costs apply (optional)

## 🤝 Contributing

This is an automated demo project. For production use:
- Add database for token persistence
- Implement proper session management
- Add video processing queue
- Enhanced error handling
- Rate limiting

## 📄 License

MIT License - feel free to use and modify

## 🌟 Future Enhancements

- [ ] Bulk video uploads
- [ ] Thumbnail generation with AI
- [ ] Analytics dashboard
- [ ] A/B testing for titles
- [ ] Auto-chapter generation
- [ ] Comment auto-responses
- [ ] Multi-channel management

---

**Built with ❤️ using Claude Code**
