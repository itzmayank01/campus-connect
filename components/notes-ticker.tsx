"use client"

import { useState, useEffect } from "react"
import { FileText, BookOpen, Archive, Video, Play, Star } from "lucide-react"

interface TickerResource {
  id: string
  originalFilename: string
  resourceType: string
  mimeType: string
  fileSize: number
  averageRating: number
  resourceUrl?: string | null
  youtubeVideoId?: string | null
  youtubeThumbnail?: string | null
  youtubeTitle?: string | null
  youtubeChannel?: string | null
  subject?: { id: string; name: string; code: string } | null
  uploader?: { id: string; name: string | null; email: string } | null
}

/* ── Single hoverboard-style card ── */
function TickerCard({ resource }: { resource: TickerResource }) {
  const [hovered, setHovered] = useState(false)

  const isYoutube = resource.mimeType === "youtube"
  const isPdf = resource.mimeType?.includes("pdf") || resource.originalFilename?.toLowerCase().endsWith(".pdf")
  const isImage = resource.mimeType?.startsWith("image/")
  const ext = resource.originalFilename.split(".").pop()?.toUpperCase() || "FILE"
  const previewSrc = resource.resourceUrl || null

  // Pick gradient colour by type
  const gradients: Record<string, string> = {
    NOTES: "from-[#2563EB] to-[#60A5FA]",
    SYLLABUS: "from-[#7C3AED] to-[#A78BFA]",
    QUESTION_PAPERS: "from-[#D97706] to-[#FCD34D]",
    VIDEOS: "from-[#DC2626] to-[#F87171]",
    REFERENCE: "from-[#059669] to-[#34D399]",
  }
  const gradient = gradients[resource.resourceType] || gradients.NOTES

  const title = isYoutube
    ? resource.youtubeTitle || resource.originalFilename
    : resource.originalFilename

  return (
    <div
      className="flex-shrink-0 select-none cursor-default"
      style={{ width: "220px" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className="relative rounded-xl overflow-hidden bg-card border border-border h-full flex flex-col"
        style={{
          transform: hovered ? "translateY(-4px)" : "none",
          boxShadow: hovered
            ? "0 12px 40px rgba(0,0,0,0.12)"
            : "0 2px 8px rgba(0,0,0,0.06)",
          transition: "all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        }}
      >
        {/* ── Thumbnail ── */}
        <div className="relative aspect-[4/3] bg-muted flex items-center justify-center overflow-hidden">
          {isYoutube && resource.youtubeThumbnail ? (
            <>
              <img
                src={resource.youtubeThumbnail}
                alt=""
                className="w-full h-full object-cover"
                style={{
                  transform: hovered ? "scale(1.05)" : "scale(1)",
                  transition: "transform 0.5s ease",
                }}
              />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center shadow-xl">
                  <Play className="h-5 w-5 text-white fill-white" style={{ marginLeft: "1px" }} />
                </div>
              </div>
            </>
          ) : isPdf && previewSrc ? (
            <>
              <div className="absolute inset-0 bg-white">
                <iframe
                  src={`https://docs.google.com/gview?url=${encodeURIComponent(previewSrc)}&embedded=true`}
                  className="w-[200%] h-[200%] origin-top-left scale-50 border-none pointer-events-none"
                  loading="lazy"
                  title={resource.originalFilename}
                />
              </div>
              <div className="absolute bottom-2 left-2 rounded bg-red-600 px-1.5 py-0.5 text-[8px] font-bold text-white shadow">
                PDF
              </div>
            </>
          ) : isImage && previewSrc ? (
            <img
              src={previewSrc}
              alt=""
              className="w-full h-full object-cover"
              style={{
                transform: hovered ? "scale(1.05)" : "scale(1)",
                transition: "transform 0.5s ease",
              }}
            />
          ) : (
            /* ── Gradient fallback with file icon ── */
            <div className={`absolute inset-0 bg-gradient-to-br ${gradient} flex items-center justify-center`}>
              <div
                className="absolute inset-0 opacity-[0.06]"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.5) 10px, rgba(255,255,255,0.5) 20px)",
                }}
              />
              <div className="relative flex flex-col items-center gap-1.5 text-white/90">
                <div className="w-11 h-11 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center">
                  {ext === "ZIP" ? (
                    <Archive className="h-6 w-6 text-white" strokeWidth={1.5} />
                  ) : resource.resourceType === "VIDEOS" ? (
                    <Video className="h-6 w-6 text-white" strokeWidth={1.5} />
                  ) : resource.resourceType === "SYLLABUS" ? (
                    <BookOpen className="h-6 w-6 text-white" strokeWidth={1.5} />
                  ) : (
                    <FileText className="h-6 w-6 text-white" strokeWidth={1.5} />
                  )}
                </div>
                <span className="text-[10px] font-bold tracking-widest uppercase">{ext}</span>
              </div>
            </div>
          )}

          {/* Rating badge */}
          {resource.averageRating > 0 && (
            <div className="absolute top-1.5 right-1.5 flex items-center gap-0.5 rounded bg-black/60 backdrop-blur-sm px-1.5 py-0.5 text-white">
              <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />
              <span className="text-[9px] font-bold">{resource.averageRating.toFixed(1)}</span>
            </div>
          )}
        </div>

        {/* ── Title bar ── */}
        <div className="px-3 py-2.5 bg-card">
          <h4 className="text-[11px] font-semibold text-foreground/85 leading-snug line-clamp-1">
            {title}
          </h4>
          {resource.subject && (
            <span className="text-[9px] text-muted-foreground mt-0.5 block truncate">
              {resource.subject.name}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

/* ── Main NotesTicker ── */
export function NotesTicker() {
  const [resources, setResources] = useState<TickerResource[]>([])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    fetch("/api/resources?limit=30")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data.resources) && data.resources.length > 0) {
          setResources(data.resources)
        }
      })
      .catch(() => {})
      .finally(() => setLoaded(true))
  }, [])

  if (!loaded || resources.length === 0) return null

  // Duplicate for seamless infinite loop
  const items = [...resources, ...resources]

  return (
    <section className="relative w-full overflow-hidden py-8 bg-background">
      {/* Fade edges */}
      <div
        className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-28 z-10"
        style={{ background: "linear-gradient(to right, var(--background), transparent)" }}
      />
      <div
        className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-28 z-10"
        style={{ background: "linear-gradient(to left, var(--background), transparent)" }}
      />

      {/* Ticker track */}
      <div className="group flex items-center">
        <div
          className="flex items-center gap-4 notes-ticker-track"
          style={{
            animationDuration: `${resources.length * 3.5}s`,
          }}
        >
          {items.map((resource, i) => (
            <TickerCard key={`${resource.id}-${i}`} resource={resource} />
          ))}
        </div>
      </div>
    </section>
  )
}
