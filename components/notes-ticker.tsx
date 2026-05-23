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
      <div className="absolute inset-0 bg-slate-50 p-2">
        <div className="w-full h-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.06)] border border-gray-200/60 rounded p-1.5 flex flex-col gap-1.5 text-[7px] text-gray-600 leading-tight overflow-hidden select-none">
          <div className="flex items-center gap-1.5 mb-0.5"><div className="w-5 h-5 rounded bg-blue-100 shrink-0" /><div className="min-w-0"><div className="font-bold text-[8px] text-gray-900 truncate">COURSE PLAN</div><div className="text-gray-450 text-[5px]">Session 2024-25</div></div></div>
          <div className="h-px bg-gray-200" />
          <table className="w-full border-collapse"><tbody>
            <tr><td className="border border-gray-200 p-0.5 font-semibold bg-gray-50 text-[5px]">Code</td><td className="border border-gray-200 p-0.5 text-[5px]">CSIT201</td></tr>
            <tr><td className="border border-gray-200 p-0.5 font-semibold bg-gray-50 text-[5px]">Name</td><td className="border border-gray-200 p-0.5 text-[5px] truncate">OOP</td></tr>
            <tr><td className="border border-gray-200 p-0.5 font-semibold bg-gray-50 text-[5px]">Credits</td><td className="border border-gray-200 p-0.5 text-[5px]">4</td></tr>
          </tbody></table>
          <div className="font-bold text-[6px] text-gray-900 mt-0.5">Objectives</div>
          <div className="text-gray-400 text-[5px] truncate">1. OOP concepts in Java...</div>
        </div>
      </div>
    ),
  },
  {
    id: "2", title: "What is DevOps? Simply Explained", subject: "DevOps & Cloud Systems", type: "VIDEOS", ext: "MP4",
    previewContent: (
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 via-sky-300 to-blue-400 flex flex-col justify-between p-2.5 overflow-hidden text-[#0f172a] font-sans select-none">
        {/* Sunburst background effect */}
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
        
        {/* Top DevOps loop */}
        <div className="flex justify-center mt-1 z-10">
          <div className="w-10 h-5 rounded-full border border-dashed border-white/60 flex items-center justify-center text-[3px] font-bold text-white tracking-widest bg-sky-500/20 backdrop-blur-sm">
            DEV ⇄ OPS
          </div>
        </div>

        {/* Text and tutor */}
        <div className="flex justify-between items-end gap-1.5 my-auto z-10">
          <div className="flex flex-col gap-1 min-w-0">
            <span className="text-white text-[9px] font-extrabold drop-shadow-sm">What is</span>
            <div className="bg-white rounded px-1.5 py-0.5 shadow-sm text-[11px] font-black text-[#1e293b] leading-none">
              DevOps?
            </div>
            <div className="bg-black text-white text-[5px] font-bold rounded px-1 py-0.2 w-fit uppercase tracking-wider mt-0.5">
              Simply Explained
            </div>
          </div>
          <div className="w-8 h-8 rounded-full border border-white bg-zinc-200 overflow-hidden shrink-0 flex items-center justify-center text-[10px]">
            👩‍💼
          </div>
        </div>

        {/* Microsoft Badge */}
        <div className="absolute bottom-1.5 right-1.5 bg-white rounded px-1 py-0.5 flex items-center gap-0.5 shadow-[0_1px_2px_rgba(0,0,0,0.1)] text-[4px] font-bold z-10 scale-90 origin-bottom-right">
          <span className="text-gray-400">Ex-</span>
          <div className="grid grid-cols-2 gap-0.2 shrink-0"><div className="w-1.5 h-1.5 bg-[#F25022]" /><div className="w-1.5 h-1.5 bg-[#7FBA00]" /><div className="w-1.5 h-1.5 bg-[#00A4EF]" /><div className="w-1.5 h-1.5 bg-[#FFB900]" /></div>
          <span className="text-[#5e5e5e]">Microsoft</span>
        </div>

        {/* Play overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-7 h-7 rounded-full bg-red-600 flex items-center justify-center shadow-lg transition-transform hover:scale-110">
            <Play className="w-3.5 h-3.5 text-white fill-white ml-0.5" />
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "3", title: "Unit 1 — Overview To Virtualization", subject: "Cloud Computing", type: "NOTES", ext: "PDF", rating: "4.8",
    previewContent: (
      <div className="absolute inset-0 bg-slate-50 p-2">
        <div className="w-full h-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.06)] border border-gray-200/60 rounded flex flex-col items-center justify-center text-center p-3 overflow-hidden select-none">
          <div className="text-[5px] text-gray-400 mb-0.5 uppercase tracking-widest">Unit-I</div>
          <div className="text-[9px] font-bold text-gray-900 leading-snug mb-1">Overview To Virtualization</div>
          <div className="h-px w-8 bg-gray-300 mb-1.5" />
          <div className="text-[6px] text-gray-500 italic">Abhirup Khanna</div>
          <div className="text-[5px] text-gray-400">Dept. of Cloud</div>
        </div>
      </div>
    ),
  },
  {
    id: "4", title: "Kubernetes In One Shot", subject: "Containerization & Cloud", type: "VIDEOS", ext: "MP4",
    previewContent: (
      <div className="absolute inset-0 bg-[#0f172a] flex flex-col justify-between p-2.5 overflow-hidden text-white font-sans select-none">
        {/* Kubernetes floating logo */}
        <div className="absolute top-2 right-2 w-8 h-8 opacity-20 border border-blue-400 rotate-12 flex items-center justify-center rounded-lg text-[6px]">☸️</div>
        <div className="absolute bottom-4 left-1/2 w-12 h-12 opacity-15 border border-blue-400 rotate-45 flex items-center justify-center rounded-lg text-[10px]">☸️</div>

        <div className="flex justify-between items-end gap-1.5 my-auto z-10 w-full h-full">
          {/* Tutor portrait */}
          <div className="w-10 h-10 rounded-full border border-sky-400/55 bg-zinc-800 overflow-hidden shrink-0 flex items-center justify-center text-[10px] self-end mb-1">
            👨‍💼
          </div>

          {/* Texts */}
          <div className="flex flex-col items-end text-right min-w-0 flex-grow pb-1">
            <span className="text-white text-[8px] font-black italic uppercase leading-none tracking-tight">IN ONE VIDEO</span>
            <span className="text-yellow-400 text-[11px] font-black uppercase leading-none tracking-tighter mt-0.5">KUBERNETES</span>
            
            {/* YAML stack */}
            <div className="flex gap-0.5 mt-2 scale-90 origin-bottom-right">
              <div className="bg-sky-600 text-white font-bold text-[3px] px-1 py-0.5 rounded shadow-sm">YAML</div>
              <div className="bg-blue-600 text-white font-bold text-[3px] px-1 py-0.5 rounded shadow-sm -ml-1">YAML</div>
            </div>
          </div>
        </div>

        {/* YouTube logo styled play button in center */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-8 h-5.5 rounded-lg bg-red-600 flex items-center justify-center shadow-lg transition-transform hover:scale-110">
            <Play className="w-3.5 h-3.5 text-white fill-white" />
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "5", title: "Collection and Wrapper Class", subject: "Object Oriented Programming", type: "NOTES", ext: "PDF", rating: "4.7",
    previewContent: (
      <div className="absolute inset-0 bg-slate-50 p-2">
        <div className="w-full h-full bg-[#F5F5F0] shadow-[0_1px_3px_rgba(0,0,0,0.06)] border border-gray-200/60 rounded flex flex-col items-center justify-center text-center p-3 overflow-hidden select-none">
          <div className="text-[9px] font-bold text-gray-900 leading-snug">Collection and Wrapper Class</div>
          <div className="mt-1.5 flex gap-0.5">{[...Array(4)].map((_, i) => <div key={i} className="h-0.5 rounded-full" style={{ width: "10px", background: ["#DC2626","#F59E0B","#10B981","#2563EB"][i] }} />)}</div>
        </div>
      </div>
    ),
  },
  {
    id: "6", title: "AI & ML Free Roadmap", subject: "Artificial Intelligence & ML", type: "VIDEOS", ext: "MP4",
    previewContent: (
      <div className="absolute inset-0 bg-gradient-to-br from-[#b45309] to-[#78350f] flex flex-col justify-between p-2.5 overflow-hidden text-white font-sans select-none">
        <div className="text-[14px] opacity-80 leading-none">🧠</div>
        
        <div className="flex items-end justify-between gap-1.5 my-auto h-full">
          <div className="flex flex-col justify-center min-w-0 h-full pb-1">
            <span className="text-yellow-400 font-extrabold text-[12px] leading-tight tracking-tighter uppercase">AI & ML</span>
            <span className="text-white font-extrabold text-[9px] leading-tight uppercase">FREE</span>
            <span className="text-white font-extrabold text-[9px] leading-none uppercase">ROADMAP</span>
          </div>
          
          <div className="w-8 h-8 rounded-full border border-yellow-400 bg-zinc-800 overflow-hidden shrink-0 flex items-center justify-center text-[8px]">
            🎧👨‍💼
          </div>
        </div>

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-7 h-7 rounded-full bg-red-600 flex items-center justify-center shadow-lg transition-transform hover:scale-110">
            <Play className="w-3.5 h-3.5 text-white fill-white ml-0.5" />
          </div>
        </div>

        <div className="absolute bottom-1.5 right-1.5 bg-black/80 text-[6px] text-white px-1.5 py-0.5 rounded font-mono font-bold">
          1:42:15
        </div>
      </div>
    ),
  },
  {
    id: "7", title: "Data Structures — Trees & Graphs", subject: "Data Structures", type: "NOTES", ext: "PDF", rating: "4.6",
    previewContent: (
      <div className="absolute inset-0 bg-slate-50 p-2">
        <div className="w-full h-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.06)] border border-gray-200/60 rounded p-2 overflow-hidden select-none">
          <div className="text-[7px] font-bold text-gray-900 mb-0.5">Binary Search Trees</div>
          <div className="flex items-center justify-center mt-1">
            <div className="flex flex-col items-center gap-0.5 text-[5px] text-gray-700">
              <div className="w-4 h-4 rounded-full bg-blue-100 border border-blue-300 flex items-center justify-center font-bold text-[5px]">8</div>
              <div className="flex gap-2 mt-0.5">
                <div className="w-3.5 h-3.5 rounded-full bg-green-100 border border-green-300 flex items-center justify-center font-bold text-[4px]">3</div>
                <div className="w-3.5 h-3.5 rounded-full bg-green-100 border border-green-300 flex items-center justify-center font-bold text-[4px]">10</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "8", title: "Machine Learning Roadmap 2024", subject: "Machine Learning & AI", type: "VIDEOS", ext: "MP4",
    previewContent: (
      <div className="absolute inset-0 bg-black flex flex-col justify-between p-2.5 overflow-hidden text-white font-sans select-none">
        {/* Winding road graphic in background */}
        <div className="absolute bottom-0 left-0 w-24 h-16 opacity-30 border-t-2 border-r-2 border-dashed border-yellow-500 rounded-tr-full" />
        
        <div className="flex justify-between items-end gap-1.5 my-auto z-10 w-full h-full">
          <div className="flex flex-col gap-0.5 min-w-0 pb-1">
            <span className="text-white text-[9px] font-black leading-none uppercase">MACHINE</span>
            <span className="text-white text-[9px] font-black leading-none uppercase">LEARNING</span>
            <div className="bg-yellow-400 text-black text-[6px] font-black px-1.5 py-0.5 rounded-sm uppercase mt-1 w-fit">
              ROADMAP 2024
            </div>

            {/* Python / OpenAI logos */}
            <div className="flex gap-1 mt-2 items-center">
              <span className="text-[6px] bg-zinc-800/80 px-1 py-0.2 rounded border border-zinc-700">🐍 Python</span>
              <span className="text-[6px] bg-zinc-800/80 px-1 py-0.2 rounded border border-zinc-700">🤖 AI</span>
            </div>
          </div>

          {/* Tutor portrait */}
          <div className="w-10 h-10 rounded-full border border-yellow-400 bg-zinc-800 overflow-hidden shrink-0 flex items-center justify-center text-[10px] self-end mb-1">
            👓👨‍💼
          </div>
        </div>

        {/* Play overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-7 h-7 rounded-full bg-red-600 flex items-center justify-center shadow-lg transition-transform hover:scale-110">
            <Play className="w-3 h-3 text-white fill-white ml-0.5" />
          </div>
        </div>

        <div className="absolute bottom-1.5 right-1.5 bg-black/80 text-[6px] text-white px-1.5 py-0.5 rounded font-mono font-bold">
          2:34:10
        </div>
      </div>
    ),
  },
]

/* ── Single hoverboard card ── */
function TickerCard({ card }: { card: StaticCard }) {
  const isVideo = card.type === "VIDEOS"

  return (
    <div className="flex-shrink-0 select-none cursor-default" style={{ width: "180px" }}>
      <div className="relative rounded-xl overflow-hidden bg-white border border-gray-200/80 h-full flex flex-col hover:-translate-y-1.5 hover:shadow-[0_12px_24px_rgba(0,0,0,0.06)] transition-all duration-300">
        {/* Thumbnail preview container */}
        <div className="relative overflow-hidden w-full bg-slate-50" style={{ aspectRatio: "3/4" }}>
          {card.previewContent}

          {/* Type tag/badge for PDFs */}
          {!isVideo && (
            <div className="absolute bottom-2 left-2 bg-red-600 text-[7px] text-white font-extrabold px-1.5 py-0.5 rounded uppercase tracking-wider shadow-sm z-10">
              PDF
            </div>
          )}

          {/* Rating badge for notes */}
          {!isVideo && card.rating && (
            <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm text-[7px] text-yellow-400 font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5 z-10 shadow-sm">
              <span>★</span>
              <span className="text-white">{card.rating}</span>
            </div>
          )}
        </div>

        {/* Title bar — white background with dark text */}
        <div className="px-2.5 py-2 bg-white border-t border-gray-100 flex-grow flex flex-col justify-center">
          <h4 className="text-[11px] font-bold text-gray-800 leading-snug line-clamp-1">
            {card.title}
          </h4>
          <span className="text-[9px] text-gray-500 mt-0.5 block truncate">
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
    <section className="relative w-full overflow-hidden py-8 bg-white border-y border-gray-100">
      {/* Ticker track */}
      <div className="group flex items-center">
        <div
          className="flex items-center gap-5 notes-ticker-track"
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
