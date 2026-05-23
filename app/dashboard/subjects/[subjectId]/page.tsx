"use client"

import { useState, useEffect, use } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  FileText, Video, HelpCircle, BookOpen, Download, Eye, Heart,
  Star, ArrowLeft, Loader2, Upload, ExternalLink, Play, Archive,
} from "lucide-react"
import { CourseOverview } from "@/components/dashboard/course-overview"
import { StudyAssistant } from "@/components/dashboard/study-assistant"

interface ResourceData {
  id: string
  originalFilename: string
  fileSize: number
  mimeType: string
  resourceType: string
  downloadCount: number
  likeCount: number
  averageRating: number
  isVerified: boolean
  verificationCount?: number
  uploaderRole?: string
  createdAt: string
  s3Key?: string | null
  resourceUrl?: string | null
  resourceUrlType?: string | null
  youtubeVideoId?: string | null
  youtubePlaylistId?: string | null
  youtubeThumbnail?: string | null
  youtubeTitle?: string | null
  youtubeChannel?: string | null
  uploader?: { id: string; name: string | null; email: string; image?: string | null }
}

interface NoteData {
  id: string
  title: string
  type: string
  format: string
  fileUrl: string | null
  fileSize: string | null
  downloads: number
  createdAt: string
  uploadedBy?: { id: string; name: string | null; email: string; image?: string | null }
}

interface SubjectInfo {
  id: string
  name: string
  code: string
  credits: number
  semester?: { number: number }
}

function getYoutubeThumbnailUrl(thumbnail: string | null | undefined, videoId: string | null | undefined, url: string | null | undefined) {
  if (thumbnail) return thumbnail
  if (videoId) return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
  if (url) {
    const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([^&?/]{11})/)
    if (match && match[1]) {
      return `https://img.youtube.com/vi/${match[1]}/hqdefault.jpg`
    }
  }
  return null
}

/* ── Section styles per resource type ──────────────────────── */
const sectionStyles: Record<string, { gradient: string; accent: string; icon: any; label: string }> = {
  SYLLABUS:        { gradient: "from-[#7C3AED] to-[#A78BFA]", accent: "#7C3AED", icon: BookOpen,   label: "SYLLABUS" },
  NOTES:           { gradient: "from-[#2563EB] to-[#60A5FA]", accent: "#2563EB", icon: FileText,   label: "NOTES" },
  QUESTION_PAPERS: { gradient: "from-[#D97706] to-[#FCD34D]", accent: "#D97706", icon: HelpCircle, label: "QUESTION PAPERS" },
  VIDEOS:          { gradient: "from-[#DC2626] to-[#F87171]", accent: "#DC2626", icon: Video,      label: "VIDEOS" },
  REFERENCE:       { gradient: "from-[#059669] to-[#34D399]", accent: "#059669", icon: BookOpen,   label: "REFERENCE" },
}
const typeOrder = ["SYLLABUS", "NOTES", "QUESTION_PAPERS", "VIDEOS", "REFERENCE"]

/* ── Hoverboard Card ──────────────────────────────────────── */
function HoverCard({
  resource, style, onPreview, onDownload, downloading,
}: {
  resource: ResourceData
  style: { gradient: string; accent: string }
  onPreview: () => void
  onDownload: () => void
  downloading: boolean
}) {
  const isYoutube = resource.mimeType === "youtube"
  const isPdf = resource.mimeType?.includes("pdf") || resource.originalFilename?.toLowerCase().endsWith(".pdf")
  const isImage = resource.mimeType?.startsWith("image/")
  const ext = resource.originalFilename.split(".").pop()?.toUpperCase() || "FILE"
  const fileSize = resource.fileSize > 0
    ? resource.fileSize < 1024 * 1024
      ? `${(resource.fileSize / 1024).toFixed(0)} KB`
      : `${(resource.fileSize / (1024 * 1024)).toFixed(1)} MB`
    : null

  // Build preview URL for PDF/image thumbnails
  const previewSrc = resource.resourceUrl || null

  return (
    <div className="group/card">
      <div className="relative rounded-xl overflow-hidden bg-[#1a1a2e] border border-[rgba(255,255,255,0.06)] hover:border-[rgba(255,255,255,0.2)] hover:-translate-y-1.5 hover:shadow-[0_12px_40px_rgba(0,0,0,0.5)] transition-all duration-300 h-full flex flex-col cursor-pointer" onClick={onPreview}>
        {/* ── Thumbnail — shows real content preview ── */}
        <div className="relative aspect-[4/3] bg-[#0f0f1a] flex items-center justify-center overflow-hidden">
          {isYoutube ? (
            (() => {
              const thumb = getYoutubeThumbnailUrl(resource.youtubeThumbnail, resource.youtubeVideoId, resource.resourceUrl)
              return thumb ? (
                /* ── YouTube video thumbnail ── */
                <>
                  <img src={thumb} alt="" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover/card:bg-black/50 transition-colors">
                    <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center shadow-xl">
                      <Play className="h-6 w-6 text-white fill-white" />
                    </div>
                  </div>
                </>
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-[#DC2626] to-[#7F1D1D] flex items-center justify-center">
                  <Video className="h-10 w-10 text-white/40" />
                </div>
              )
            })()
          ) : isPdf && previewSrc ? (
            /* ── PDF first-page preview via Google Docs Viewer ── */
            <>
              <div className="absolute inset-0 bg-white">
                <iframe
                  src={`https://docs.google.com/gview?url=${encodeURIComponent(previewSrc)}&embedded=true`}
                  className="w-[200%] h-[200%] origin-top-left scale-50 border-none pointer-events-none"
                  loading="lazy"
                  title={resource.originalFilename}
                />
              </div>
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover/card:bg-black/30 flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-all">
                <div className="flex items-center gap-1.5 rounded-full bg-white/90 px-4 py-2 text-xs font-bold text-[#1a1a2e] shadow-lg">
                  <Eye className="h-3.5 w-3.5" /> Preview
                </div>
              </div>
              {/* PDF badge */}
              <div className="absolute bottom-2 left-2 rounded bg-red-600 px-2 py-0.5 text-[9px] font-bold text-white shadow">PDF</div>
            </>
          ) : isImage && previewSrc ? (
            /* ── Image preview ── */
            <>
              <img src={previewSrc} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/0 group-hover/card:bg-black/30 flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-all">
                <div className="flex items-center gap-1.5 rounded-full bg-white/90 px-4 py-2 text-xs font-bold text-[#1a1a2e] shadow-lg">
                  <Eye className="h-3.5 w-3.5" /> View
                </div>
              </div>
            </>
          ) : (
            /* ── Fallback: gradient + file icon ── */
            <div className={`absolute inset-0 bg-gradient-to-br ${style.gradient} flex items-center justify-center`}>
              <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.5) 10px, rgba(255,255,255,0.5) 20px)` }} />
              <div className="relative flex flex-col items-center gap-2 text-white/90">
                <div className="w-14 h-14 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center">
                  {ext === "ZIP" ? <Archive className="h-7 w-7 text-white" strokeWidth={1.5} /> : <FileText className="h-7 w-7 text-white" strokeWidth={1.5} />}
                </div>
                <span className="text-sm font-bold tracking-widest uppercase">{ext}</span>
              </div>
              <div className="absolute inset-0 bg-black/25 flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-opacity">
                <div className="flex items-center gap-1.5 rounded-full bg-white/90 px-4 py-2 text-xs font-bold text-[#1a1a2e] shadow-lg">
                  <Eye className="h-3.5 w-3.5" /> Preview
                </div>
              </div>
            </div>
          )}

          {/* Rating badge */}
          {resource.averageRating > 0 && (
            <div className="absolute top-2 right-2 flex items-center gap-1 rounded bg-black/60 backdrop-blur-sm px-1.5 py-0.5 text-white">
              <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
              <span className="text-[10px] font-bold">{resource.averageRating.toFixed(1)}</span>
            </div>
          )}
        </div>

        {/* ── Body ── */}
        <div className="p-3 flex flex-col flex-1 bg-[#1a1a2e]">
          <h4 className="text-[13px] font-semibold text-white/90 leading-snug line-clamp-2 mb-1">
            {isYoutube ? (resource.youtubeTitle || resource.originalFilename) : resource.originalFilename}
          </h4>
          <div className="flex items-center gap-2 text-[10px] text-white/35 mb-2">
            {fileSize && <span>{fileSize}</span>}
            {resource.uploader?.name && <span>by {resource.uploader.name.split(" ")[0]}</span>}
          </div>

          {/* Footer */}
          <div className="mt-auto flex items-center justify-between pt-2 border-t border-white/5">
            <div className="flex items-center gap-2.5 text-[10px] text-white/30">
              <span className="flex items-center gap-0.5"><Heart className="h-3 w-3" /> {resource.likeCount}</span>
              <span className="flex items-center gap-0.5"><Download className="h-3 w-3" /> {resource.downloadCount}</span>
            </div>
            <button
              onClick={(e) => { e.stopPropagation(); onDownload() }}
              disabled={downloading}
              className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-[11px] font-bold text-white transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
              style={{ backgroundColor: style.accent }}
            >
              {downloading ? <Loader2 className="h-3 w-3 animate-spin" /> : <Download className="h-3 w-3" />}
              Get
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── YouTube Video Banner ────────────────────────────────── */
function YouTubeBanner({
  videos,
  onPlay,
}: {
  videos: ResourceData[]
  onPlay: (resource: ResourceData) => void
}) {
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  if (videos.length === 0) return null

  return (
    <section className="relative rounded-2xl overflow-hidden">
      {/* Header bar */}
      <div className="flex items-center gap-3 bg-gradient-to-r from-[#DC2626] via-[#B91C1C] to-[#991B1B] px-6 py-3.5">
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-white/15 backdrop-blur-sm">
          <Play className="h-4 w-4 text-white fill-white" />
        </div>
        <h2 className="text-base font-bold text-white tracking-wider uppercase font-display">
          Video Lectures
        </h2>
        <span className="ml-auto flex items-center gap-1.5 text-xs font-bold text-white/70">
          <Video className="h-3.5 w-3.5" />
          {videos.length} video{videos.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Video grid */}
      <div className="bg-[#0a0a14] p-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {videos.map((video) => {
            const isHovered = hoveredId === video.id
            return (
              <div
                key={video.id}
                className="group/video relative rounded-xl overflow-hidden bg-[#1a1a2e] border border-white/[0.06] hover:border-red-500/40 transition-all duration-300 cursor-pointer"
                style={{
                  transform: isHovered ? "translateY(-4px) scale(1.02)" : "none",
                  boxShadow: isHovered
                    ? "0 16px 48px rgba(220, 38, 38, 0.25), 0 0 0 1px rgba(220, 38, 38, 0.15)"
                    : "0 2px 8px rgba(0,0,0,0.3)",
                  transition: "all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                }}
                onMouseEnter={() => setHoveredId(video.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => onPlay(video)}
              >
                {/* Thumbnail */}
                <div className="relative aspect-video bg-black overflow-hidden">
                  {(() => {
                    const thumbnail = getYoutubeThumbnailUrl(video.youtubeThumbnail, video.youtubeVideoId, video.resourceUrl)
                    return thumbnail ? (
                      <img
                        src={thumbnail}
                        alt={video.youtubeTitle || video.originalFilename}
                        className="w-full h-full object-cover transition-transform duration-500"
                        style={{ transform: isHovered ? "scale(1.08)" : "scale(1)" }}
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-[#DC2626] to-[#7F1D1D] flex items-center justify-center">
                        <Video className="h-10 w-10 text-white/40" />
                      </div>
                    )
                  })()}

                  {/* Dark overlay on hover */}
                  <div
                    className="absolute inset-0 bg-black/0 transition-colors duration-300"
                    style={{ backgroundColor: isHovered ? "rgba(0,0,0,0.4)" : "rgba(0,0,0,0)" }}
                  />

                  {/* Play button */}
                  <div
                    className="absolute inset-0 flex items-center justify-center"
                    style={{
                      opacity: isHovered ? 1 : 0.7,
                      transition: "opacity 0.3s ease, transform 0.3s ease",
                    }}
                  >
                    <div
                      className="flex items-center justify-center rounded-full bg-red-600 shadow-2xl"
                      style={{
                        width: isHovered ? "56px" : "48px",
                        height: isHovered ? "56px" : "48px",
                        boxShadow: isHovered
                          ? "0 0 30px rgba(220, 38, 38, 0.6)"
                          : "0 4px 12px rgba(0,0,0,0.4)",
                        transition: "all 0.3s ease",
                      }}
                    >
                      <Play
                        className="text-white fill-white"
                        style={{
                          width: isHovered ? "24px" : "20px",
                          height: isHovered ? "24px" : "20px",
                          marginLeft: "2px",
                          transition: "all 0.3s ease",
                        }}
                      />
                    </div>
                  </div>

                  {/* Duration / YouTube badge */}
                  <div className="absolute bottom-2 right-2 flex items-center gap-1 rounded bg-black/80 backdrop-blur-sm px-2 py-0.5">
                    <svg viewBox="0 0 28 20" className="h-3 w-auto" fill="none">
                      <rect width="28" height="20" rx="4" fill="#FF0000" />
                      <polygon points="11,5 11,15 20,10" fill="white" />
                    </svg>
                    <span className="text-[9px] font-bold text-white/80 uppercase tracking-wider">YouTube</span>
                  </div>
                </div>

                {/* Info */}
                <div className="p-3.5">
                  <h4 className="text-[13px] font-semibold text-white/90 leading-snug line-clamp-2 mb-1.5">
                    {video.youtubeTitle || video.originalFilename}
                  </h4>
                  <div className="flex items-center gap-2 text-[10px] text-white/40">
                    {video.youtubeChannel && (
                      <span className="flex items-center gap-1 truncate">
                        <div className="w-3.5 h-3.5 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                          <span className="text-[7px] font-bold text-white/60">
                            {video.youtubeChannel.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        {video.youtubeChannel}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2.5 mt-2 pt-2 border-t border-white/5 text-[10px] text-white/30">
                    <span className="flex items-center gap-0.5">
                      <Heart className="h-3 w-3" /> {video.likeCount}
                    </span>
                    <span className="flex items-center gap-0.5">
                      <Eye className="h-3 w-3" /> {video.downloadCount}
                    </span>
                    {video.averageRating > 0 && (
                      <span className="flex items-center gap-0.5 ml-auto text-amber-400/70">
                        <Star className="h-3 w-3 fill-amber-400/70" /> {video.averageRating.toFixed(1)}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ── Notes Banner ────────────────────────────────────────── */
function NotesBanner({
  notes,
  onPreview,
  onDownload,
  downloadingId,
}: {
  notes: ResourceData[]
  onPreview: (resource: ResourceData) => void
  onDownload: (resourceId: string) => void
  downloadingId: string | null
}) {
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  if (notes.length === 0) return null

  return (
    <section className="relative rounded-2xl overflow-hidden">
      {/* Header bar */}
      <div className="flex items-center gap-3 bg-gradient-to-r from-[#2563EB] via-[#1D4ED8] to-[#1E40AF] px-6 py-3.5">
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-white/15 backdrop-blur-sm">
          <FileText className="h-4 w-4 text-white" />
        </div>
        <h2 className="text-base font-bold text-white tracking-wider uppercase font-display">
          Notes & Documents
        </h2>
        <span className="ml-auto flex items-center gap-1.5 text-xs font-bold text-white/70">
          <FileText className="h-3.5 w-3.5" />
          {notes.length} file{notes.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Notes grid */}
      <div className="bg-[#0a0a14] p-5">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {notes.map((note) => {
            const isHovered = hoveredId === note.id
            const isPdf = note.mimeType?.includes("pdf") || note.originalFilename?.toLowerCase().endsWith(".pdf")
            const isImage = note.mimeType?.startsWith("image/")
            const ext = note.originalFilename.split(".").pop()?.toUpperCase() || "FILE"
            const previewSrc = note.resourceUrl || null
            const fileSize = note.fileSize > 0
              ? note.fileSize < 1024 * 1024
                ? `${(note.fileSize / 1024).toFixed(0)} KB`
                : `${(note.fileSize / (1024 * 1024)).toFixed(1)} MB`
              : null

            return (
              <div
                key={note.id}
                className="group/note relative rounded-xl overflow-hidden bg-[#1a1a2e] border border-white/[0.06] hover:border-blue-500/40 transition-all duration-300 cursor-pointer flex flex-col"
                style={{
                  transform: isHovered ? "translateY(-4px) scale(1.02)" : "none",
                  boxShadow: isHovered
                    ? "0 16px 48px rgba(37, 99, 235, 0.2), 0 0 0 1px rgba(37, 99, 235, 0.15)"
                    : "0 2px 8px rgba(0,0,0,0.3)",
                  transition: "all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                }}
                onMouseEnter={() => setHoveredId(note.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => onPreview(note)}
              >
                {/* Thumbnail */}
                <div className="relative aspect-[4/3] bg-[#0f0f1a] flex items-center justify-center overflow-hidden">
                  {isPdf && previewSrc ? (
                    <>
                      <div className="absolute inset-0 bg-white">
                        <iframe
                          src={`https://docs.google.com/gview?url=${encodeURIComponent(previewSrc)}&embedded=true`}
                          className="w-[200%] h-[200%] origin-top-left scale-50 border-none pointer-events-none"
                          loading="lazy"
                          title={note.originalFilename}
                        />
                      </div>
                      <div
                        className="absolute inset-0 flex items-center justify-center transition-all duration-300"
                        style={{
                          backgroundColor: isHovered ? "rgba(0,0,0,0.35)" : "rgba(0,0,0,0)",
                          opacity: isHovered ? 1 : 0,
                        }}
                      >
                        <div className="flex items-center gap-1.5 rounded-full bg-white/90 px-4 py-2 text-xs font-bold text-[#1a1a2e] shadow-lg">
                          <Eye className="h-3.5 w-3.5" /> Preview
                        </div>
                      </div>
                      <div className="absolute bottom-2 left-2 rounded bg-red-600 px-2 py-0.5 text-[9px] font-bold text-white shadow">PDF</div>
                    </>
                  ) : isImage && previewSrc ? (
                    <>
                      <img
                        src={previewSrc}
                        alt=""
                        className="w-full h-full object-cover transition-transform duration-500"
                        style={{ transform: isHovered ? "scale(1.08)" : "scale(1)" }}
                      />
                      <div
                        className="absolute inset-0 flex items-center justify-center transition-all duration-300"
                        style={{
                          backgroundColor: isHovered ? "rgba(0,0,0,0.35)" : "rgba(0,0,0,0)",
                          opacity: isHovered ? 1 : 0,
                        }}
                      >
                        <div className="flex items-center gap-1.5 rounded-full bg-white/90 px-4 py-2 text-xs font-bold text-[#1a1a2e] shadow-lg">
                          <Eye className="h-3.5 w-3.5" /> View
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-[#2563EB] to-[#60A5FA] flex items-center justify-center">
                      <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.5) 10px, rgba(255,255,255,0.5) 20px)` }} />
                      <div className="relative flex flex-col items-center gap-2 text-white/90">
                        <div className="w-12 h-12 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center">
                          {ext === "ZIP" ? <Archive className="h-6 w-6 text-white" strokeWidth={1.5} /> : <FileText className="h-6 w-6 text-white" strokeWidth={1.5} />}
                        </div>
                        <span className="text-xs font-bold tracking-widest uppercase">{ext}</span>
                      </div>
                      <div
                        className="absolute inset-0 flex items-center justify-center transition-all duration-300"
                        style={{
                          backgroundColor: isHovered ? "rgba(0,0,0,0.3)" : "rgba(0,0,0,0)",
                          opacity: isHovered ? 1 : 0,
                        }}
                      >
                        <div className="flex items-center gap-1.5 rounded-full bg-white/90 px-4 py-2 text-xs font-bold text-[#1a1a2e] shadow-lg">
                          <Eye className="h-3.5 w-3.5" /> Preview
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Rating badge */}
                  {note.averageRating > 0 && (
                    <div className="absolute top-2 right-2 flex items-center gap-1 rounded bg-black/60 backdrop-blur-sm px-1.5 py-0.5 text-white">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      <span className="text-[10px] font-bold">{note.averageRating.toFixed(1)}</span>
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="p-3 flex flex-col flex-1">
                  <h4 className="text-[13px] font-semibold text-white/90 leading-snug line-clamp-2 mb-1">
                    {note.originalFilename}
                  </h4>
                  <div className="flex items-center gap-2 text-[10px] text-white/35 mb-2">
                    {fileSize && <span>{fileSize}</span>}
                    {note.uploader?.name && <span>by {note.uploader.name.split(" ")[0]}</span>}
                  </div>

                  {/* Footer */}
                  <div className="mt-auto flex items-center justify-between pt-2 border-t border-white/5">
                    <div className="flex items-center gap-2.5 text-[10px] text-white/30">
                      <span className="flex items-center gap-0.5"><Heart className="h-3 w-3" /> {note.likeCount}</span>
                      <span className="flex items-center gap-0.5"><Download className="h-3 w-3" /> {note.downloadCount}</span>
                    </div>
                    <button
                      onClick={(e) => { e.stopPropagation(); onDownload(note.id) }}
                      disabled={downloadingId === note.id}
                      className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-[11px] font-bold text-white bg-[#2563EB] transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
                    >
                      {downloadingId === note.id ? <Loader2 className="h-3 w-3 animate-spin" /> : <Download className="h-3 w-3" />}
                      Get
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ── Main Page ───────────────────────────────────────────── */
export default function SubjectDetailPage({ params }: { params: Promise<{ subjectId: string }> }) {
  const resolvedParams = use(params)
  const router = useRouter()
  const [subject, setSubject] = useState<SubjectInfo | null>(null)
  const [resources, setResources] = useState<ResourceData[]>([])
  const [notes, setNotes] = useState<NoteData[]>([])
  const [loading, setLoading] = useState(true)
  const [youtubeModal, setYoutubeModal] = useState<ResourceData | null>(null)
  const [downloadingId, setDownloadingId] = useState<string | null>(null)

  useEffect(() => {
    fetch(`/api/subjects/${resolvedParams.subjectId}/resources`)
      .then((r) => r.json())
      .then((data) => {
        if (data.subject) setSubject(data.subject)
        if (Array.isArray(data.resources)) setResources(data.resources)
        if (Array.isArray(data.notes)) setNotes(data.notes)
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [resolvedParams.subjectId])

  const handleDownload = async (resourceId: string) => {
    setDownloadingId(resourceId)
    try {
      const res = await fetch(`/api/resources/${resourceId}/download`)
      if (!res.ok) throw new Error()
      const data = await res.json()
      if (data.type === "youtube") { window.open(data.redirectUrl, "_blank") }
      else { const a = document.createElement("a"); a.href = data.downloadUrl; a.download = ""; document.body.appendChild(a); a.click(); document.body.removeChild(a) }
    } catch { alert("Download failed.") }
    finally { setDownloadingId(null) }
  }

  const handlePreview = async (resource: ResourceData) => {
    if (resource.mimeType === "youtube") { setYoutubeModal(resource); return }
    try {
      const res = await fetch(`/api/resources/${resource.id}/preview`)
      if (!res.ok) throw new Error()
      const data = await res.json()
      window.open(data.previewUrl, "_blank")
    } catch { alert("Preview not available.") }
  }

  // Group resources by type
  const grouped: Record<string, ResourceData[]> = {}
  for (const r of resources) { if (!grouped[r.resourceType]) grouped[r.resourceType] = []; grouped[r.resourceType].push(r) }

  const allTotal = resources.length + notes.length

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3">
        <Loader2 className="h-8 w-8 animate-spin text-[#4F8EF7]" />
        <p className="text-sm text-[#94A3B8]">Loading resources…</p>
      </div>
    )
  }

  return (
    <div className="space-y-8 max-w-[1400px] mx-auto">
      {/* Back */}
      <button onClick={() => router.push("/dashboard/subjects")} className="flex items-center gap-1.5 text-sm font-medium text-[#64748B] hover:text-[#4F8EF7] transition-colors">
        <ArrowLeft className="h-4 w-4" /> Back to Subjects
      </button>

      {/* Hero Banner */}
      {subject && (
        <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-[#1E293B] to-[#334155] p-6 sm:p-8 text-white shadow-xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#4F8EF7]/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="relative flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10">
              <BookOpen className="h-7 w-7 text-white" strokeWidth={1.5} />
            </div>
            <div className="flex-1">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight font-display">{subject.name}</h1>
              <div className="flex items-center gap-2 mt-2 flex-wrap">
                <span className="rounded-lg bg-white/15 text-white px-3 py-1 text-xs font-bold border border-white/10">{subject.code}</span>
                {subject.semester && <span className="rounded-lg bg-[#F5A623]/20 text-[#FCD34D] px-3 py-1 text-xs font-bold border border-[#F5A623]/20">Semester {subject.semester.number}</span>}
                <span className="rounded-lg bg-[#10B981]/20 text-[#6EE7B7] px-3 py-1 text-xs font-bold border border-[#10B981]/20">{allTotal} resource{allTotal !== 1 ? "s" : ""}</span>
              </div>
            </div>
            <Link href="/dashboard/upload/new" className="flex items-center gap-2 rounded-xl bg-[#4F8EF7] text-white font-semibold px-5 py-3 shadow-lg shadow-[#4F8EF7]/30 hover:bg-[#3B7AE0] transition-all no-underline shrink-0">
              <Upload className="h-4 w-4" /> Upload Resource
            </Link>
          </div>
        </div>
      )}

      {/* Course Overview & AI Study Assistant */}
      {subject && <CourseOverview subjectId={subject.id} subjectName={subject.name} />}
      {subject && (
        <StudyAssistant subjectId={subject.id} subjectName={subject.name} subjectCode={subject.code}
          studyMaterials={resources.filter(r => r.resourceType !== "VIDEOS").map(r => ({ id: r.id, originalFilename: r.originalFilename, createdAt: r.createdAt, uploader: r.uploader ? { name: r.uploader.name, email: r.uploader.email } : undefined }))}
          onUploadMaterial={() => router.push('/dashboard/upload/new')}
        />
      )}

      {/* ── YouTube Video Banner ── */}
      <YouTubeBanner
        videos={resources.filter(r => r.resourceType === "VIDEOS" && r.mimeType === "youtube")}
        onPlay={(resource) => setYoutubeModal(resource)}
      />

      {/* ── Notes Banner ── */}
      <NotesBanner
        notes={grouped["NOTES"] || []}
        onPreview={handlePreview}
        onDownload={handleDownload}
        downloadingId={downloadingId}
      />

      {/* ════════════════════════════════════════════════════════
           HOVERBOARD SECTIONS — Like unicheatsheet.com
         ════════════════════════════════════════════════════════ */}
      {typeOrder.map((type) => {
        const items = grouped[type]
        if (!items || items.length === 0) return null
        const style = sectionStyles[type] || sectionStyles.NOTES

        return (
          <section key={type}>
            {/* Section Header — full-width gradient bar */}
            <div className={`flex items-center gap-3 rounded-t-xl bg-gradient-to-r ${style.gradient} px-6 py-3`}>
              <style.icon className="h-5 w-5 text-white" strokeWidth={2} />
              <h2 className="text-base font-bold text-white tracking-wider uppercase font-display">{style.label}</h2>
              <span className="ml-auto text-xs font-bold text-white/70">{items.length} file{items.length !== 1 ? "s" : ""}</span>
            </div>

            {/* Dark container with 4-col grid */}
            <div className="rounded-b-xl bg-[#12121f] p-5">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {items.slice(0, 5).map((resource) => (
                  <HoverCard
                    key={resource.id}
                    resource={resource}
                    style={style}
                    onPreview={() => handlePreview(resource)}
                    onDownload={() => handleDownload(resource.id)}
                    downloading={downloadingId === resource.id}
                  />
                ))}
              </div>
              {items.length > 5 && (
                <p className="text-center text-xs text-white/30 mt-4 pt-3 border-t border-white/5">
                  +{items.length - 5} more — scroll up to upload or search
                </p>
              )}
            </div>
          </section>
        )
      })}

      {/* Empty */}
      {allTotal === 0 && (
        <div className="rounded-2xl bg-white border border-[#F1F5F9] p-16 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#F1F3F9] mx-auto mb-5">
            <BookOpen className="h-10 w-10 text-[#CBD5E1]" strokeWidth={1.5} />
          </div>
          <h3 className="text-lg font-bold text-[#334155]">No resources yet</h3>
          <p className="text-sm text-[#94A3B8] mt-2">Be the first to upload study materials for {subject?.name || "this subject"}!</p>
          <Link href="/dashboard/upload/new" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#4F8EF7] text-white font-semibold px-6 py-3 shadow-lg hover:bg-[#3B7AE0] transition-all no-underline">
            <Upload className="h-4 w-4" /> Upload Resource
          </Link>
        </div>
      )}

      {/* YouTube Modal */}
      {youtubeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={() => setYoutubeModal(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl mx-4 overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-4 border-b border-[#F1F5F9]">
              <h3 className="text-base font-bold text-[#0F1117] truncate">{youtubeModal.youtubeTitle || youtubeModal.originalFilename}</h3>
              <button onClick={() => setYoutubeModal(null)} className="flex h-8 w-8 items-center justify-center rounded-lg text-[#94A3B8] hover:text-[#0F1117] hover:bg-[#F1F5F9]">✕</button>
            </div>
            <div className="aspect-video bg-black">
              <iframe src={youtubeModal.youtubePlaylistId ? `https://www.youtube.com/embed/videoseries?list=${youtubeModal.youtubePlaylistId}` : `https://www.youtube.com/embed/${youtubeModal.youtubeVideoId}`} className="w-full h-full" allowFullScreen allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" />
            </div>
            <div className="flex items-center justify-between p-4 border-t border-[#F1F5F9]">
              <div>{youtubeModal.youtubeChannel && <p className="text-sm text-[#64748B]">Channel: {youtubeModal.youtubeChannel}</p>}</div>
              <div className="flex items-center gap-2">
                <a href={youtubeModal.resourceUrl || "#"} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium text-[#4F8EF7] bg-[#4F8EF7]/5 hover:bg-[#4F8EF7]/10 no-underline">
                  <ExternalLink className="h-4 w-4" /> Open in YouTube
                </a>
                <button onClick={() => setYoutubeModal(null)} className="rounded-lg px-4 py-2 text-sm font-medium text-[#64748B] bg-[#F1F5F9] hover:bg-[#E2E8F0]">Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
