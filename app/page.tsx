'use client'

import { useState } from 'react'

interface UploadResult {
  title: string
  description: string
  tags: string[]
  hashtags: string[]
  thumbnailPrompt: string
  scheduledTime?: string
  videoUrl?: string
  videoId?: string
}

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [videoSource, setVideoSource] = useState<'file' | 'link'>('file')
  const [videoFile, setVideoFile] = useState<File | null>(null)
  const [videoLink, setVideoLink] = useState('')
  const [category, setCategory] = useState('tech')
  const [language, setLanguage] = useState('en')
  const [monetization, setMonetization] = useState(true)
  const [scheduleTime, setScheduleTime] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [uploadResult, setUploadResult] = useState<UploadResult | null>(null)
  const [error, setError] = useState('')

  const handleAuth = async () => {
    window.location.href = '/api/auth/google'
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)
    setError('')
    setUploadResult(null)

    try {
      const formData = new FormData()

      if (videoSource === 'file' && videoFile) {
        formData.append('video', videoFile)
      } else if (videoSource === 'link' && videoLink) {
        formData.append('videoLink', videoLink)
      }

      formData.append('category', category)
      formData.append('language', language)
      formData.append('monetization', String(monetization))
      if (scheduleTime) {
        formData.append('scheduleTime', scheduleTime)
      }

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Upload failed')
      }

      setUploadResult(data)
    } catch (err: any) {
      setError(err.message || 'An error occurred')
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-red-50 to-purple-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-gray-800 mb-2">📹 YouTube Upload Agent</h1>
          <p className="text-gray-600">Automated video upload with AI-powered SEO optimization</p>
        </div>

        {!isAuthenticated ? (
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <div className="mb-6">
              <svg className="mx-auto h-24 w-24 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </div>
            <h2 className="text-2xl font-bold mb-4">Connect Your YouTube Account</h2>
            <p className="text-gray-600 mb-6">
              Sign in with Google to start uploading videos with automated SEO optimization
            </p>
            <button
              onClick={handleAuth}
              className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded-lg transition-colors"
            >
              Sign in with Google
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Video Source
                </label>
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setVideoSource('file')}
                    className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                      videoSource === 'file'
                        ? 'bg-red-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    Upload File
                  </button>
                  <button
                    type="button"
                    onClick={() => setVideoSource('link')}
                    className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                      videoSource === 'link'
                        ? 'bg-red-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    Video Link
                  </button>
                </div>
              </div>

              {videoSource === 'file' ? (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Video File
                  </label>
                  <input
                    type="file"
                    accept="video/*"
                    onChange={(e) => setVideoFile(e.target.files?.[0] || null)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    required={videoSource === 'file'}
                  />
                  {videoFile && (
                    <p className="mt-2 text-sm text-gray-600">
                      Selected: {videoFile.name} ({(videoFile.size / 1024 / 1024).toFixed(2)} MB)
                    </p>
                  )}
                </div>
              ) : (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Video URL
                  </label>
                  <input
                    type="url"
                    value={videoLink}
                    onChange={(e) => setVideoLink(e.target.value)}
                    placeholder="https://example.com/video.mp4"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    required={videoSource === 'link'}
                  />
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  >
                    <option value="tech">Tech</option>
                    <option value="vlog">Vlog</option>
                    <option value="shorts">Shorts</option>
                    <option value="gaming">Gaming</option>
                    <option value="tutorial">Tutorial</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Language
                  </label>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  >
                    <option value="en">English</option>
                    <option value="es">Spanish</option>
                    <option value="fr">French</option>
                    <option value="de">German</option>
                    <option value="hi">Hindi</option>
                    <option value="ja">Japanese</option>
                    <option value="ko">Korean</option>
                    <option value="pt">Portuguese</option>
                    <option value="zh">Chinese</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={monetization}
                    onChange={(e) => setMonetization(e.target.checked)}
                    className="w-5 h-5 text-red-600 border-gray-300 rounded focus:ring-red-500"
                  />
                  <span className="text-sm font-semibold text-gray-700">
                    Enable Monetization
                  </span>
                </label>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Schedule Publish (Optional)
                </label>
                <input
                  type="datetime-local"
                  value={scheduleTime}
                  onChange={(e) => setScheduleTime(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>

              <button
                type="submit"
                disabled={isProcessing}
                className="w-full bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white font-bold py-3 px-6 rounded-lg transition-colors"
              >
                {isProcessing ? '🚀 Processing & Uploading...' : '📤 Upload to YouTube'}
              </button>
            </form>

            {error && (
              <div className="mt-6 bg-red-50 border-l-4 border-red-500 p-4 rounded">
                <p className="text-red-700">{error}</p>
              </div>
            )}

            {uploadResult && (
              <div className="mt-8 bg-green-50 border border-green-200 rounded-2xl p-6">
                <h3 className="text-2xl font-bold text-green-800 mb-4">✅ Upload Successful!</h3>

                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-700 mb-1">Video Title:</h4>
                    <p className="text-gray-900">{uploadResult.title}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-700 mb-1">Description:</h4>
                    <p className="text-gray-900 whitespace-pre-wrap">{uploadResult.description}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-700 mb-1">Tags:</h4>
                    <div className="flex flex-wrap gap-2">
                      {uploadResult.tags.map((tag, i) => (
                        <span key={i} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-700 mb-1">Hashtags:</h4>
                    <p className="text-gray-900">{uploadResult.hashtags.join(' ')}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-700 mb-1">Thumbnail Prompt:</h4>
                    <p className="text-gray-900 italic">{uploadResult.thumbnailPrompt}</p>
                  </div>

                  {uploadResult.scheduledTime && (
                    <div>
                      <h4 className="font-semibold text-gray-700 mb-1">Scheduled Publish:</h4>
                      <p className="text-gray-900">{uploadResult.scheduledTime}</p>
                    </div>
                  )}

                  {uploadResult.videoUrl && (
                    <div>
                      <a
                        href={uploadResult.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-6 rounded-lg transition-colors"
                      >
                        View on YouTube →
                      </a>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        <div className="mt-8 text-center text-sm text-gray-600">
          <p>Powered by AI • Optimized for SEO • Automated Excellence</p>
        </div>
      </div>
    </main>
  )
}
