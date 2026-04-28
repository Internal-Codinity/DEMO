"use client"

import { useState, useRef, useEffect } from "react"
import { Play, Pause, Volume2, VolumeX, Maximize, Settings, SkipForward, SkipBack } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Card, CardContent } from "@/components/ui/card"

interface Chapter {
  id: string
  title: string
  startTime: number
  endTime: number
  codeSnippet?: string
  description?: string
  keyPoints?: string[]
}

interface VideoPlayerProps {
  videoUrl: string
  chapters: Chapter[]
  onChapterChange?: (chapter: Chapter) => void
  onCodeHighlight?: (code: string) => void
}

export default function VideoPlayerWithChapters({
  videoUrl,
  chapters,
  onChapterChange,
  onCodeHighlight,
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const [isMuted, setIsMuted] = useState(false)
  const [currentChapter, setCurrentChapter] = useState<Chapter | null>(null)
  const [playbackSpeed, setPlaybackSpeed] = useState(1)
  const [showChapters, setShowChapters] = useState(true)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const updateTime = () => setCurrentTime(video.currentTime)
    const updateDuration = () => setDuration(video.duration)

    video.addEventListener("timeupdate", updateTime)
    video.addEventListener("loadedmetadata", updateDuration)

    return () => {
      video.removeEventListener("timeupdate", updateTime)
      video.removeEventListener("loadedmetadata", updateDuration)
    }
  }, [])

  useEffect(() => {
    const chapter = chapters.find((ch) => currentTime >= ch.startTime && currentTime < ch.endTime)
    if (chapter && chapter !== currentChapter) {
      setCurrentChapter(chapter)
      onChapterChange?.(chapter)
      if (chapter.codeSnippet) {
        onCodeHighlight?.(chapter.codeSnippet)
      }
    }
  }, [currentTime, chapters, currentChapter, onChapterChange, onCodeHighlight])

  const togglePlay = () => {
    const video = videoRef.current
    if (!video) return

    if (isPlaying) {
      video.pause()
    } else {
      video.play()
    }
    setIsPlaying(!isPlaying)
  }

  const handleSeek = (value: number[]) => {
    const video = videoRef.current
    if (!video) return

    const newTime = (value[0] / 100) * duration
    video.currentTime = newTime
    setCurrentTime(newTime)
  }

  const handleVolumeChange = (value: number[]) => {
    const video = videoRef.current
    if (!video) return

    const newVolume = value[0] / 100
    video.volume = newVolume
    setVolume(newVolume)
    setIsMuted(newVolume === 0)
  }

  const toggleMute = () => {
    const video = videoRef.current
    if (!video) return

    if (isMuted) {
      video.volume = volume
      setIsMuted(false)
    } else {
      video.volume = 0
      setIsMuted(true)
    }
  }

  const jumpToChapter = (chapter: Chapter) => {
    const video = videoRef.current
    if (!video) return

    video.currentTime = chapter.startTime
    setCurrentTime(chapter.startTime)
  }

  const skipForward = () => {
    const video = videoRef.current
    if (!video) return

    video.currentTime = Math.min(video.currentTime + 10, duration)
  }

  const skipBackward = () => {
    const video = videoRef.current
    if (!video) return

    video.currentTime = Math.max(video.currentTime - 10, 0)
  }

  const changePlaybackSpeed = (speed: number) => {
    const video = videoRef.current
    if (!video) return

    video.playbackRate = speed
    setPlaybackSpeed(speed)
  }

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, "0")}`
  }

  const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0

  return (
    <div className="w-full space-y-4">
      {/* Video Container */}
      <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
        <video
          ref={videoRef}
          src={videoUrl}
          className="w-full h-full"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />

        {/* Video Controls Overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
          {/* Progress Bar */}
          <div className="mb-4">
            <Slider value={[progressPercentage]} onValueChange={handleSeek} max={100} step={0.1} className="w-full" />
            <div className="flex justify-between text-xs text-white mt-1">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Control Buttons */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="icon" onClick={skipBackward} className="text-white hover:bg-white/20">
                <SkipBack className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" onClick={togglePlay} className="text-white hover:bg-white/20">
                {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
              </Button>
              <Button variant="ghost" size="icon" onClick={skipForward} className="text-white hover:bg-white/20">
                <SkipForward className="h-5 w-5" />
              </Button>

              <div className="flex items-center space-x-2 ml-4">
                <Button variant="ghost" size="icon" onClick={toggleMute} className="text-white hover:bg-white/20">
                  {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                </Button>
                <div className="w-20">
                  <Slider value={[isMuted ? 0 : volume * 100]} onValueChange={handleVolumeChange} max={100} step={1} />
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              {/* Playback Speed */}
              <select
                value={playbackSpeed}
                onChange={(e) => changePlaybackSpeed(Number(e.target.value))}
                className="bg-black/50 text-white text-sm rounded px-2 py-1 border border-white/20"
              >
                <option value={0.5}>0.5x</option>
                <option value={0.75}>0.75x</option>
                <option value={1}>1x</option>
                <option value={1.25}>1.25x</option>
                <option value={1.5}>1.5x</option>
                <option value={2}>2x</option>
              </select>

              <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                <Settings className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                <Maximize className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Chapter Indicator */}
        {currentChapter && (
          <div className="absolute top-4 left-4 bg-black/80 text-white px-3 py-2 rounded-lg">
            <div className="text-sm font-medium">{currentChapter.title}</div>
            {currentChapter.keyPoints && (
              <div className="text-xs text-gray-300 mt-1">Key: {currentChapter.keyPoints.join(", ")}</div>
            )}
          </div>
        )}
      </div>

      {/* Chapters Panel */}
      {showChapters && (
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Chapters</h3>
              <Button variant="ghost" size="sm" onClick={() => setShowChapters(false)}>
                Hide
              </Button>
            </div>
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {chapters.map((chapter) => (
                <div
                  key={chapter.id}
                  className={`p-3 rounded-lg cursor-pointer transition-colors ${
                    currentChapter?.id === chapter.id ? "bg-blue-100 border-l-4 border-blue-500" : "hover:bg-gray-100"
                  }`}
                  onClick={() => jumpToChapter(chapter)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="font-medium text-sm">{chapter.title}</div>
                      {chapter.description && <div className="text-xs text-gray-600 mt-1">{chapter.description}</div>}
                    </div>
                    <div className="text-xs text-gray-500 ml-2">{formatTime(chapter.startTime)}</div>
                  </div>
                  {chapter.keyPoints && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {chapter.keyPoints.map((point, index) => (
                        <span key={index} className="inline-block bg-gray-200 text-gray-700 text-xs px-2 py-1 rounded">
                          {point}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
