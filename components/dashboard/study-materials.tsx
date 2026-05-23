"use client"

import { useState, useEffect } from "react"
import { Download, FileText, Video, HelpCircle, BookOpen, Search, ArrowRight, Play, FileArchive, File, Eye } from "lucide-react"
import { useRouter } from "next/navigation"

type MaterialType = "notes" | "question_papers" | "videos" | "reference" | "syllabus" | "all"

interface Material {
  id: string
  title: string
  subject: string
  type: MaterialType
  format: string
  size: string
  semester: string | number
  downloads: number
  uploaderName?: string
  isYoutube?: boolean
  mimeType?: string
  resourceUrl?: string | null
  youtubeThumbnail?: string | null
}

interface StudyMaterialsProps {
  initialMaterials?: Material[]
}

const tabs: { label: string; value: MaterialType; icon: React.ElementType; color: string }[] = [
  { label: "Notes", value: "notes", icon: FileText, color: "#2563EB" },
  { label: "Question Papers", value: "question_papers", icon: HelpCircle, color: "#D97706" },
  { label: "Videos", value: "videos", icon: Video, color: "#DC2626" },
  { label: "Syllabus", value: "syllabus", icon: BookOpen, color: "#7C3AED" },
  { label: "Reference", value: "reference", icon: BookOpen, color: "#059669" },
]

const typeGradients: Record<string, string> = {
  notes: "from-[#2563EB] to-[#60A5FA]",
  question_papers: "from-[#D97706] to-[#FCD34D]",
  videos: "from-[#DC2626] to-[#F87171]",
  syllabus: "from-[#7C3AED] to-[#A78BFA]",
  reference: "from-[#059669] to-[#34D399]",
}

/* ── Material Card — shows real PDF / video thumbnails ──── */
function MaterialCard({ material, gradient, onNavigate }: { material: Material; gradient: string; onNavigate: () => void }) {
  const isPdf = material.mimeType?.includes("pdf") || material.format === "PDF"
  const isImage = material.mimeType?.startsWith("image/")
  const isYoutube = material.isYoutube
  const previewSrc = material.resourceUrl || null

  return (
    <div onClick={onNavigate} className="cursor-pointer group/card">
      <div className="relative rounded-xl overflow-hidden bg-[#1a1a2e] border border-[rgba(255,255,255,0.06)] hover:border-[rgba(255,255,255,0.2)] hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-300 h-full flex flex-col">
        {/* ── Thumbnail ── */}
        <div className="relative aspect-[4/3] bg-[#0f0f1a] flex items-center justify-center overflow-hidden">
          {isYoutube ? (
            /* YouTube thumbnail */
            (() => {
              const videoId = material.resourceUrl ? material.resourceUrl.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([^&?/]{11})/)?.[1] : null
              const thumbnail = material.youtubeThumbnail || (videoId ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg` : null)
              return thumbnail ? (
                <>
                  <img src={thumbnail} alt="" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center shadow-lg">
                      <Play className="h-5 w-5 text-white fill-white" />
                    </div>
                  </div>
                </>
              ) : (
                <div className={`absolute inset-0 bg-gradient-to-br ${gradient} flex items-center justify-center`}>
                  <Video className="h-10 w-10 text-white/40" />
                </div>
              )
            })()
          ) : isPdf && previewSrc ? (
            /* PDF first page preview */
            <>
              <div className="absolute inset-0 bg-white">
                <iframe
                  src={`https://docs.google.com/gview?url=${encodeURIComponent(previewSrc)}&embedded=true`}
                  className="w-[200%] h-[200%] origin-top-left scale-50 border-none pointer-events-none"
                  loading="lazy"
                  title={material.title}
                />
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover/card:bg-black/30 flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-all">
                <div className="flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-bold text-[#1a1a2e] shadow-lg">
                  <Eye className="h-3 w-3" /> Preview
                </div>
              </div>
              <div className="absolute bottom-1.5 left-1.5 rounded bg-red-600 px-1.5 py-0.5 text-[8px] font-bold text-white shadow">PDF</div>
            </>
          ) : isImage && previewSrc ? (
            /* Image preview */
            <>
              <img src={previewSrc} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/0 group-hover/card:bg-black/30 flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-all">
                <div className="flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-bold text-[#1a1a2e] shadow-lg">
                  <Eye className="h-3 w-3" /> View
                </div>
              </div>
            </>
          ) : (
            /* Gradient fallback */
            <div className={`absolute inset-0 bg-gradient-to-br ${gradient} flex items-center justify-center`}>
              <div className="flex flex-col items-center gap-2 text-white/90">
                <div className="w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center">
                  {material.format === "ZIP" ? <FileArchive className="h-5 w-5 text-white" strokeWidth={1.5} /> : <FileText className="h-5 w-5 text-white" strokeWidth={1.5} />}
                </div>
                <span className="text-xs font-bold tracking-widest uppercase">{material.format}</span>
              </div>
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-opacity">
                <div className="flex items-center gap-1 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-bold text-[#1a1a2e] shadow">
                  <Eye className="h-3 w-3" /> View
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ── Label ── */}
        <div className="px-3 py-2.5 bg-[#1a1a2e]">
          <h4 className="text-[12px] font-semibold text-white/90 leading-snug line-clamp-1">
            {material.title}
          </h4>
          <p className="text-[10px] text-white/40 mt-0.5">{material.subject} • {material.size}</p>
        </div>
      </div>
    </div>
  )
}

export function StudyMaterials({ initialMaterials = [] }: StudyMaterialsProps) {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<MaterialType>("notes")
  const [recommendation, setRecommendation] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [targetQuery, setTargetQuery] = useState<string | null>(null)

  useEffect(() => {
    async function fetchRecs() {
      try {
        setLoading(true)
        const typeQuery = activeTab === 'all' ? '' : `&type=${activeTab}`
        const searchTarget = targetQuery ? `&query=${encodeURIComponent(targetQuery)}` : ''
        const url = `/api/dashboard/recommendations?${typeQuery}${searchTarget}`
        const res = await fetch(url)
        if (res.ok) {
          const data = await res.json()
          setRecommendation(data)
        }
      } catch (e) {
        console.error("Failed to load recommendations", e)
      } finally {
        setLoading(false)
      }
    }
    fetchRecs()
  }, [activeTab, targetQuery])

  const filtered = initialMaterials.filter((m) => m.type === activeTab).slice(0, 4)
  const gradient = typeGradients[activeTab] || typeGradients.notes
  const isRecMode = recommendation?.has_recommendation

  return (
    <div className="rounded-2xl bg-white border border-[#F1F5F9] p-5 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-bold text-[#0F1117] font-display">Study Materials</h2>
        <button onClick={() => router.push('/dashboard/study-materials')} className="text-sm font-semibold text-[#4F8EF7] hover:text-[#3B7AE0] transition-colors">
          See All →
        </button>
      </div>

      {/* Tab Pills */}
      <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide" style={{ scrollbarWidth: "none" }}>
        {tabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveTab(tab.value)}
            className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition-all duration-150 ${
              activeTab === tab.value
                ? "text-white shadow-md"
                : "bg-[#F8FAFC] text-[#64748B] border border-[#E2E8F0] hover:bg-[#F1F5F9]"
            }`}
            style={activeTab === tab.value ? { backgroundColor: tab.color } : {}}
          >
            <tab.icon className="h-3.5 w-3.5" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Dark container with 4-col grid */}
      <div className="rounded-xl bg-[#12121f] p-4 min-h-[180px]">
        {/* Recommendation Mode */}
        {isRecMode && !loading && (
          <div>
            <div className="flex items-center gap-2 mb-3 text-[12px] text-blue-300">
              <Search className="w-3.5 h-3.5" />
              <span>Based on your search: "<strong>{recommendation.trigger.query}</strong>"</span>
            </div>
            {recommendation.resources?.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {recommendation.resources.slice(0, 4).map((res: any) => (
                  <MaterialCard
                    key={res.id}
                    material={{
                      id: res.id,
                      title: res.title,
                      subject: res.subjectCode,
                      type: res.resourceType?.toLowerCase() as MaterialType,
                      format: res.mimeType === 'youtube' ? 'YT' : (res.title?.split('.').pop()?.toUpperCase() || 'PDF'),
                      size: '',
                      semester: '',
                      downloads: res.downloadCount || 0,
                      isYoutube: res.mimeType === 'youtube',
                      mimeType: res.mimeType || "",
                      resourceUrl: res.resourceUrl || null,
                      youtubeThumbnail: res.youtubeThumbnail || null,
                    }}
                    gradient={gradient}
                    onNavigate={() => router.push(`/dashboard/subjects/${res.subjectId}?highlight=${res.id}`)}
                  />
                ))}
              </div>
            ) : (
              <p className="text-center text-sm text-white/40 py-8">No matching resources found.</p>
            )}
          </div>
        )}

        {/* Regular Mode */}
        {!isRecMode && !loading && (
          filtered.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {filtered.map((material) => (
                <MaterialCard
                  key={material.id}
                  material={material}
                  gradient={gradient}
                  onNavigate={() => router.push(`/dashboard/study-materials/${material.id}`)}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-10">
              <FileText className="h-6 w-6 text-white/20" strokeWidth={1.5} />
              <p className="mt-2 text-sm text-white/30">No {activeTab.replace("_", " ")} available yet</p>
            </div>
          )
        )}
      </div>
    </div>
  )
}
