"use client"

import { FileText, Play } from "lucide-react"
import { type ReactNode } from "react"

/* ── Static resource data — same for all users ── */
interface StaticCard {
  id: string
  title: string
  subject: string
  type: "NOTES" | "SYLLABUS" | "VIDEOS" | "QUESTION_PAPERS" | "REFERENCE"
  ext: string
  rating?: string
  previewContent?: ReactNode
}

const staticCards: StaticCard[] = [
  {
    id: "1", title: "Course Content", subject: "Object Oriented Programming", type: "SYLLABUS", ext: "PDF", rating: "5.0",
    previewContent: (
      <div className="absolute inset-0 bg-[#f8fafc] p-5 flex flex-col justify-between select-none">
        <div className="flex items-center justify-between">
          <span className="bg-blue-50 text-blue-700 text-[10px] font-extrabold px-3 py-1 rounded-md uppercase tracking-wider">Syllabus</span>
          <span className="text-gray-400 text-[10px] font-semibold">CSIT201</span>
        </div>
        <div className="my-auto py-2">
          <div className="text-[18px] font-black text-gray-900 leading-snug">Course Plan & Objectives</div>
          <div className="text-[13px] text-gray-500 font-semibold mt-1">Object Oriented Programming</div>
        </div>
        <div className="flex items-center gap-2.5 border-t border-gray-100 pt-2.5 mt-auto">
          <div className="w-7 h-7 rounded-full bg-blue-50 flex items-center justify-center text-[13px]">📘</div>
          <span className="text-[11px] text-gray-500 font-medium">Session 2024-25 • 4 Credits</span>
        </div>
      </div>
    ),
  },
  {
    id: "2", title: "What is DevOps? Simply Explained", subject: "DevOps & Cloud Systems", type: "VIDEOS", ext: "MP4",
    previewContent: (
      <div className="absolute inset-0 bg-white">
        <img
          src="/images/devops-thumb.png"
          alt="What is DevOps?"
          className="w-full h-full object-cover select-none pointer-events-none"
        />
        <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
          <div className="w-14 h-14 rounded-full bg-red-600 flex items-center justify-center shadow-lg transition-transform hover:scale-110">
            <Play className="w-6 h-6 text-white fill-white ml-0.5" />
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "3", title: "Unit 1 — Overview To Virtualization", subject: "Cloud Computing", type: "NOTES", ext: "PDF", rating: "4.8",
    previewContent: (
      <div className="absolute inset-0 bg-[#f8fafc] p-5 flex flex-col justify-between select-none">
        <div className="flex items-center justify-between">
          <span className="bg-indigo-50 text-indigo-700 text-[10px] font-extrabold px-3 py-1 rounded-md uppercase tracking-wider">Unit-I Notes</span>
          <span className="text-gray-400 text-[10px] font-semibold">Cloud Comp.</span>
        </div>
        <div className="my-auto py-2">
          <div className="text-[18px] font-black text-gray-900 leading-snug">Overview To Virtualization</div>
          <div className="text-[13px] text-gray-500 font-semibold mt-1">Detailed Lecture Study Guide</div>
        </div>
        <div className="flex items-center gap-2.5 border-t border-gray-100 pt-2.5 mt-auto">
          <div className="w-7 h-7 rounded-full bg-indigo-50 flex items-center justify-center text-[13px]">📝</div>
          <span className="text-[11px] text-gray-500 font-medium">By Abhirup Khanna</span>
        </div>
      </div>
    ),
  },
  {
    id: "4", title: "Kubernetes In One Shot", subject: "Containerization & Cloud", type: "VIDEOS", ext: "MP4",
    previewContent: (
      <div className="absolute inset-0 bg-white">
        <img
          src="/images/kubernetes-thumb.png"
          alt="Kubernetes In One Shot"
          className="w-full h-full object-cover select-none pointer-events-none"
        />
        <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
          <div className="w-14 h-14 rounded-full bg-red-600 flex items-center justify-center shadow-lg transition-transform hover:scale-110">
            <Play className="w-6 h-6 text-white fill-white ml-0.5" />
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "6", title: "Collection and Wrapper Class", subject: "Object Oriented Programming", type: "NOTES", ext: "PDF", rating: "4.7",
    previewContent: (
      <div className="absolute inset-0 bg-[#f8fafc] p-5 flex flex-col justify-between select-none">
        <div className="flex items-center justify-between">
          <span className="bg-amber-50 text-amber-700 text-[10px] font-extrabold px-3 py-1 rounded-md uppercase tracking-wider">Study Notes</span>
          <span className="text-gray-400 text-[10px] font-semibold">Java OOP</span>
        </div>
        <div className="my-auto py-2">
          <div className="text-[18px] font-black text-gray-950 leading-snug">Collection & Wrapper Class</div>
          <div className="text-[13px] text-gray-500 font-semibold mt-1">Core Java Framework Guide</div>
        </div>
        <div className="flex gap-1.5 border-t border-gray-100 pt-2.5 mt-auto">
          {["#DC2626", "#F59E0B", "#10B981", "#2563EB"].map((color, i) => (
            <div key={i} className="h-2 rounded-full" style={{ width: "20px", background: color }} />
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "5", title: "Free DevOps Course Day-1", subject: "DevOps & Cloud Systems", type: "VIDEOS", ext: "MP4",
    previewContent: (
      <div className="absolute inset-0 bg-white">
        <img
          src="/images/devops-course-thumb.png"
          alt="Free DevOps Course Day-1"
          className="w-full h-full object-cover select-none pointer-events-none"
        />
        <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
          <div className="w-14 h-14 rounded-full bg-red-600 flex items-center justify-center shadow-lg transition-transform hover:scale-110">
            <Play className="w-6 h-6 text-white fill-white ml-0.5" />
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "7", title: "AI & ML Free Roadmap", subject: "Artificial Intelligence & ML", type: "VIDEOS", ext: "MP4",
    previewContent: (
      <div className="absolute inset-0 bg-white">
        <img
          src="/images/aiml-thumb.png"
          alt="AI & ML Free Roadmap"
          className="w-full h-full object-cover select-none pointer-events-none"
        />
        <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
          <div className="w-14 h-14 rounded-full bg-red-600 flex items-center justify-center shadow-lg transition-transform hover:scale-110">
            <Play className="w-6 h-6 text-white fill-white ml-0.5" />
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "8", title: "Machine Learning Roadmap 2024", subject: "Machine Learning & AI", type: "VIDEOS", ext: "MP4",
    previewContent: (
      <div className="absolute inset-0 bg-white">
        <img
          src="/images/ml-thumb.png"
          alt="Machine Learning Roadmap 2024"
          className="w-full h-full object-cover select-none pointer-events-none"
        />
        <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
          <div className="w-14 h-14 rounded-full bg-red-600 flex items-center justify-center shadow-lg transition-transform hover:scale-110">
            <Play className="w-6 h-6 text-white fill-white ml-0.5" />
          </div>
        </div>
      </div>
    ),
  },
]

/* ── Single hoverboard card ── */
function TickerCard({ card }: { card: StaticCard }) {
  const isVideo = card.type === "VIDEOS"

  return (
    <div className="flex-shrink-0 select-none cursor-default" style={{ width: "320px" }}>
      <div className="relative rounded-xl overflow-hidden bg-white border border-gray-200/80 h-full flex flex-col hover:-translate-y-1.5 hover:shadow-[0_12px_24px_rgba(0,0,0,0.06)] transition-all duration-300">
        {/* Thumbnail preview container */}
        <div className="relative overflow-hidden w-full bg-slate-50" style={{ aspectRatio: "16/9" }}>
          {card.previewContent}

          {/* Type tag/badge for PDFs */}
          {!isVideo && (
            <div className="absolute bottom-3 left-3 bg-red-600 text-[9px] text-white font-extrabold px-2.5 py-0.5 rounded uppercase tracking-wider shadow-sm z-10">
              PDF
            </div>
          )}

          {/* Rating badge for notes */}
          {!isVideo && card.rating && (
            <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm text-[9px] text-yellow-400 font-bold px-2.5 py-0.5 rounded flex items-center gap-0.5 z-10 shadow-sm">
              <span>★</span>
              <span className="text-white">{card.rating}</span>
            </div>
          )}
        </div>

        {/* Title bar — white background with dark text */}
        <div className="px-4 py-4 bg-white border-t border-gray-100 flex-grow flex flex-col justify-center">
          <h4 className="text-[14px] font-bold text-gray-800 leading-snug line-clamp-1">
            {card.title}
          </h4>
          <span className="text-[11px] text-gray-500 mt-1 block truncate">
            {card.subject}
          </span>
        </div>
      </div>
    </div>
  )
}

/* ── Main NotesTicker ── */
export function NotesTicker() {
  // Duplicate for seamless infinite loop
  const items = [...staticCards, ...staticCards]

  return (
    <section className="relative w-full overflow-hidden py-10 bg-white border-y border-gray-100">
      {/* Ticker track */}
      <div className="group flex items-center">
        <div
          className="flex items-center gap-6 notes-ticker-track"
          style={{ animationDuration: `${staticCards.length * 4.5}s` }}
        >
          {items.map((card, i) => (
            <TickerCard key={`${card.id}-${i}`} card={card} />
          ))}
        </div>
      </div>
    </section>
  )
}
