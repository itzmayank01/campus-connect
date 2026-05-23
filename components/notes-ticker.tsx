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
      <div className="absolute inset-0 bg-slate-50 p-4">
        <div className="w-full h-full bg-white shadow-[0_4px_12px_rgba(0,0,0,0.04)] border border-gray-200 rounded-xl p-4 flex flex-col gap-3 text-[12px] text-gray-600 leading-normal overflow-hidden select-none">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-12 h-12 rounded-lg bg-blue-50 shrink-0 flex items-center justify-center text-[22px]">📘</div>
            <div className="min-w-0">
              <div className="font-bold text-[14px] text-gray-900 tracking-tight">COURSE PLAN</div>
              <div className="text-gray-400 text-[10px]">Session 2024-25</div>
            </div>
          </div>
          <div className="h-px bg-gray-150" />
          <table className="w-full border-collapse">
            <tbody>
              <tr>
                <td className="border border-gray-100 p-2 font-semibold bg-gray-50 text-[11px] w-1/3">Code</td>
                <td className="border border-gray-100 p-2 text-[11px] text-gray-700">CSIT201</td>
              </tr>
              <tr>
                <td className="border border-gray-100 p-2 font-semibold bg-gray-50 text-[11px]">Name</td>
                <td className="border border-gray-100 p-2 text-[11px] text-gray-700 truncate">Object Oriented Programming</td>
              </tr>
              <tr>
                <td className="border border-gray-100 p-2 font-semibold bg-gray-50 text-[11px]">Credits</td>
                <td className="border border-gray-100 p-2 text-[11px] text-gray-700">4 Credits</td>
              </tr>
            </tbody>
          </table>
          <div className="font-bold text-[12px] text-gray-900 mt-1">Objectives</div>
          <div className="text-gray-500 text-[10px] line-clamp-2 leading-relaxed">
            1. Learn OOP concepts in Java including Classes, Objects, Inheritance, and Polymorphism.
          </div>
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
          <div className="w-12 h-12 rounded-full bg-red-650 flex items-center justify-center shadow-lg transition-transform hover:scale-110">
            <Play className="w-5 h-5 text-white fill-white ml-0.5" />
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "3", title: "Unit 1 — Overview To Virtualization", subject: "Cloud Computing", type: "NOTES", ext: "PDF", rating: "4.8",
    previewContent: (
      <div className="absolute inset-0 bg-slate-50 p-4">
        <div className="w-full h-full bg-white shadow-[0_4px_12px_rgba(0,0,0,0.04)] border border-gray-200 rounded-xl flex flex-col items-center justify-center text-center p-5 overflow-hidden select-none">
          <div className="text-[10px] text-blue-600 font-extrabold uppercase tracking-widest mb-1.5">UNIT - I</div>
          <div className="text-[16px] font-extrabold text-gray-950 leading-snug mb-3">Overview To Virtualization</div>
          <div className="h-0.5 w-16 bg-blue-100 mb-3" />
          <div className="text-[12px] font-medium text-gray-700 italic">Abhirup Khanna</div>
          <div className="text-[10px] text-gray-400 mt-0.5">Dept. of Cloud Computing</div>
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
          <div className="w-12 h-12 rounded-full bg-red-650 flex items-center justify-center shadow-lg transition-transform hover:scale-110">
            <Play className="w-5 h-5 text-white fill-white ml-0.5" />
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "6", title: "Collection and Wrapper Class", subject: "Object Oriented Programming", type: "NOTES", ext: "PDF", rating: "4.7",
    previewContent: (
      <div className="absolute inset-0 bg-slate-50 p-4">
        <div className="w-full h-full bg-[#FAF9F5] shadow-[0_4px_12px_rgba(0,0,0,0.04)] border border-gray-200 rounded-xl flex flex-col items-center justify-center text-center p-5 overflow-hidden select-none">
          <div className="text-[10px] text-amber-600 font-extrabold uppercase tracking-widest mb-2">STUDY NOTES</div>
          <div className="text-[16px] font-extrabold text-gray-950 leading-snug">Collection and Wrapper Class</div>
          <div className="mt-4 flex gap-1.5">
            {["#DC2626", "#F59E0B", "#10B981", "#2563EB"].map((color, i) => (
              <div key={i} className="h-2 rounded-full" style={{ width: "24px", background: color }} />
            ))}
          </div>
          <div className="text-[10px] text-gray-400 mt-4">Java Programming Guide</div>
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
          <div className="w-12 h-12 rounded-full bg-red-650 flex items-center justify-center shadow-lg transition-transform hover:scale-110">
            <Play className="w-5 h-5 text-white fill-white ml-0.5" />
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
          <div className="w-12 h-12 rounded-full bg-red-650 flex items-center justify-center shadow-lg transition-transform hover:scale-110">
            <Play className="w-5 h-5 text-white fill-white ml-0.5" />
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
          <div className="w-12 h-12 rounded-full bg-red-650 flex items-center justify-center shadow-lg transition-transform hover:scale-110">
            <Play className="w-5 h-5 text-white fill-white ml-0.5" />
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
    <div className="flex-shrink-0 select-none cursor-default" style={{ width: "240px" }}>
      <div className="relative rounded-xl overflow-hidden bg-white border border-gray-200/80 h-full flex flex-col hover:-translate-y-1.5 hover:shadow-[0_12px_24px_rgba(0,0,0,0.06)] transition-all duration-300">
        {/* Thumbnail preview container */}
        <div className="relative overflow-hidden w-full bg-slate-50" style={{ aspectRatio: "3/4" }}>
          {card.previewContent}

          {/* Type tag/badge for PDFs */}
          {!isVideo && (
            <div className="absolute bottom-2.5 left-2.5 bg-red-600 text-[8px] text-white font-extrabold px-2 py-0.5 rounded uppercase tracking-wider shadow-sm z-10">
              PDF
            </div>
          )}

          {/* Rating badge for notes */}
          {!isVideo && card.rating && (
            <div className="absolute top-2.5 right-2.5 bg-black/60 backdrop-blur-sm text-[8px] text-yellow-400 font-bold px-2 py-0.5 rounded flex items-center gap-0.5 z-10 shadow-sm">
              <span>★</span>
              <span className="text-white">{card.rating}</span>
            </div>
          )}
        </div>

        {/* Title bar — white background with dark text */}
        <div className="px-3 py-3 bg-white border-t border-gray-100 flex-grow flex flex-col justify-center">
          <h4 className="text-[12px] font-bold text-gray-800 leading-snug line-clamp-1">
            {card.title}
          </h4>
          <span className="text-[10px] text-gray-500 mt-0.5 block truncate">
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
