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
      <div className="absolute inset-0 bg-slate-50 p-2.5">
        <div className="w-full h-full bg-white shadow-[0_2px_4px_rgba(0,0,0,0.06)] border border-gray-200 rounded-lg p-2.5 flex flex-col gap-2 text-[8px] text-gray-655 leading-tight overflow-hidden select-none">
          <div className="flex items-center gap-2 mb-0.5"><div className="w-7 h-7 rounded bg-blue-100 shrink-0 flex items-center justify-center text-[12px]">📘</div><div className="min-w-0"><div className="font-bold text-[9px] text-gray-900 truncate">COURSE PLAN</div><div className="text-gray-400 text-[7px]">Session 2024-25</div></div></div>
          <div className="h-px bg-gray-200" />
          <table className="w-full border-collapse"><tbody>
            <tr><td className="border border-gray-200 p-1 font-semibold bg-gray-50 text-[7px]">Code</td><td className="border border-gray-200 p-1 text-[7px]">CSIT201</td></tr>
            <tr><td className="border border-gray-200 p-1 font-semibold bg-gray-50 text-[7px]">Name</td><td className="border border-gray-200 p-1 text-[7px] truncate">Object Oriented Programming</td></tr>
            <tr><td className="border border-gray-200 p-1 font-semibold bg-gray-50 text-[7px]">Credits</td><td className="border border-gray-200 p-1 text-[7px]">4</td></tr>
          </tbody></table>
          <div className="font-bold text-[8px] text-gray-900 mt-1">Objectives</div>
          <div className="text-gray-450 text-[7px] truncate">1. OOP concepts in Java...</div>
        </div>
      </div>
    ),
  },
  {
    id: "2", title: "What is DevOps? Simply Explained", subject: "DevOps & Cloud Systems", type: "VIDEOS", ext: "MP4",
    previewContent: (
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 via-sky-300 to-blue-400 flex flex-col justify-between p-3 overflow-hidden text-[#0f172a] font-sans select-none">
        {/* Sunburst background effect */}
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
        
        {/* Top DevOps loop */}
        <div className="flex justify-center mt-1.5 z-10">
          <div className="w-14 h-7 rounded-full border border-dashed border-white/60 flex items-center justify-center text-[5px] font-bold text-white tracking-widest bg-sky-500/20 backdrop-blur-sm">
            DEV ⇄ OPS
          </div>
        </div>

        {/* Text and tutor */}
        <div className="flex justify-between items-end gap-1.5 my-auto z-10">
          <div className="flex flex-col gap-1.5 min-w-0">
            <span className="text-white text-[12px] font-extrabold drop-shadow-sm">What is</span>
            <div className="bg-white rounded-md px-2 py-1 shadow-sm text-[14px] font-black text-[#1e293b] leading-none">
              DevOps?
            </div>
            <div className="bg-black text-white text-[6px] font-bold rounded px-1.5 py-0.5 w-fit uppercase tracking-wider mt-1">
              Simply Explained
            </div>
          </div>
          <div className="w-12 h-12 rounded-full border-2 border-white bg-zinc-200 overflow-hidden shrink-0 flex items-center justify-center text-[14px] shadow-sm">
            👩‍💼
          </div>
        </div>

        {/* Microsoft Badge */}
        <div className="absolute bottom-2 right-2 bg-white rounded-md px-1.5 py-0.5 flex items-center gap-1 shadow-[0_1px_2px_rgba(0,0,0,0.1)] text-[6px] font-bold z-10">
          <span className="text-gray-400">Ex-</span>
          <div className="grid grid-cols-2 gap-0.5 shrink-0"><div className="w-1.5 h-1.5 bg-[#F25022]" /><div className="w-1.5 h-1.5 bg-[#7FBA00]" /><div className="w-1.5 h-1.5 bg-[#00A4EF]" /><div className="w-1.5 h-1.5 bg-[#FFB900]" /></div>
          <span className="text-[#5e5e5e]">Microsoft</span>
        </div>

        {/* Play overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-9 h-9 rounded-full bg-red-600 flex items-center justify-center shadow-lg transition-transform hover:scale-110">
            <Play className="w-4.5 h-4.5 text-white fill-white ml-0.5" />
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "3", title: "Unit 1 — Overview To Virtualization", subject: "Cloud Computing", type: "NOTES", ext: "PDF", rating: "4.8",
    previewContent: (
      <div className="absolute inset-0 bg-slate-50 p-2.5">
        <div className="w-full h-full bg-white shadow-[0_2px_4px_rgba(0,0,0,0.06)] border border-gray-200 rounded-lg flex flex-col items-center justify-center text-center p-3 overflow-hidden select-none">
          <div className="text-[6px] text-gray-400 mb-1 uppercase tracking-widest">Unit-I</div>
          <div className="text-[12px] font-bold text-gray-900 leading-snug mb-2">Overview To Virtualization</div>
          <div className="h-px w-12 bg-gray-300 mb-2" />
          <div className="text-[9px] text-gray-500 italic">Abhirup Khanna</div>
          <div className="text-[7px] text-gray-400">Dept. of Cloud</div>
        </div>
      </div>
    ),
  },
  {
    id: "4", title: "Kubernetes In One Shot", subject: "Containerization & Cloud", type: "VIDEOS", ext: "MP4",
    previewContent: (
      <div className="absolute inset-0 bg-[#0f172a] flex flex-col justify-between p-3 overflow-hidden text-white font-sans select-none">
        {/* Kubernetes floating logo */}
        <div className="absolute top-3 right-3 w-10 h-10 opacity-20 border border-blue-400 rotate-12 flex items-center justify-center rounded-lg text-[10px]">☸️</div>
        <div className="absolute bottom-6 left-1/3 w-14 h-14 opacity-15 border border-blue-400 rotate-45 flex items-center justify-center rounded-lg text-[14px]">☸️</div>

        <div className="flex justify-between items-end gap-1.5 my-auto z-10 w-full h-full">
          {/* Tutor portrait */}
          <div className="w-13 h-13 rounded-full border-2 border-sky-400/55 bg-zinc-800 overflow-hidden shrink-0 flex items-center justify-center text-[14px] self-end mb-1 shadow-sm">
            👨‍💼
          </div>

          {/* Texts */}
          <div className="flex flex-col items-end text-right min-w-0 flex-grow pb-1">
            <span className="text-white text-[10px] font-black italic uppercase leading-none tracking-tight">IN ONE VIDEO</span>
            <span className="text-yellow-400 text-[14px] font-black uppercase leading-none tracking-tighter mt-1">KUBERNETES</span>
            
            {/* YAML stack */}
            <div className="flex gap-1 mt-2.5">
              <div className="bg-sky-655 text-white font-bold text-[5px] px-1.5 py-0.5 rounded shadow-sm">YAML</div>
              <div className="bg-blue-600 text-white font-bold text-[5px] px-1.5 py-0.5 rounded shadow-sm -ml-1.5">YAML</div>
            </div>
          </div>
        </div>

        {/* YouTube logo styled play button in center */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-11 h-7.5 rounded-xl bg-red-600 flex items-center justify-center shadow-lg transition-transform hover:scale-110">
            <Play className="w-4.5 h-4.5 text-white fill-white" />
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "5", title: "Free DevOps Course Day-1", subject: "DevOps & Cloud Systems", type: "VIDEOS", ext: "MP4",
    previewContent: (
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-100 to-sky-200 flex flex-col justify-between p-3 overflow-hidden text-gray-800 font-sans select-none border border-gray-150">
        {/* Day-1 tag */}
        <div className="flex justify-between items-start">
          <span className="bg-rose-100 text-rose-800 text-[8px] px-2 py-0.5 rounded font-black uppercase">DAY-1</span>
          <span className="bg-red-600 text-white text-[7px] px-2 py-0.5 rounded font-black uppercase tracking-wider">FREE COURSE</span>
        </div>

        {/* Center content */}
        <div className="my-auto flex items-center gap-2 justify-between mt-2 z-10">
          <div className="w-13 h-13 rounded-full bg-zinc-800 border-2 border-white/60 shrink-0 flex items-center justify-center text-[22px] shadow-sm">
            👨‍💻
          </div>
          <div className="flex flex-col min-w-0">
            <div className="text-[12px] font-black text-gray-900 leading-tight">
              WHAT IS DEVOPS?
            </div>
            <div className="text-[10px] text-gray-700 font-bold leading-tight mt-0.5">
              WHY DEVOPS?
            </div>
            <div className="text-[8px] text-gray-500 font-medium">
              Day to Day Tasks
            </div>
          </div>
        </div>

        {/* Play overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-9 h-9 rounded-full bg-red-600 flex items-center justify-center shadow-lg transition-transform hover:scale-110">
            <Play className="w-4.5 h-4.5 text-white fill-white ml-0.5" />
          </div>
        </div>

        <div className="absolute bottom-2 right-2 bg-black/85 text-[7px] text-white px-1.5 py-0.5 rounded font-mono font-bold">
          1:05:40
        </div>
      </div>
    ),
  },
  {
    id: "6", title: "Collection and Wrapper Class", subject: "Object Oriented Programming", type: "NOTES", ext: "PDF", rating: "4.7",
    previewContent: (
      <div className="absolute inset-0 bg-slate-50 p-2.5">
        <div className="w-full h-full bg-[#F5F5F0] shadow-[0_2px_4px_rgba(0,0,0,0.06)] border border-gray-200 rounded-lg flex flex-col items-center justify-center text-center p-3 overflow-hidden select-none">
          <div className="text-[13px] font-bold text-gray-900 leading-snug">Collection and Wrapper Class</div>
          <div className="mt-3 flex gap-1">{[...Array(4)].map((_, i) => <div key={i} className="h-1.5 rounded-full" style={{ width: "16px", background: ["#DC2626","#F59E0B","#10B981","#2563EB"][i] }} />)}</div>
        </div>
      </div>
    ),
  },
  {
    id: "7", title: "AI & ML Free Roadmap", subject: "Artificial Intelligence & ML", type: "VIDEOS", ext: "MP4",
    previewContent: (
      <div className="absolute inset-0 bg-gradient-to-br from-[#b45309] to-[#78350f] flex flex-col justify-between p-3 overflow-hidden text-white font-sans select-none">
        <div className="text-[18px] opacity-80 leading-none">🧠</div>
        
        <div className="flex items-end justify-between gap-1.5 my-auto h-full z-10">
          <div className="flex flex-col justify-center min-w-0 h-full pb-1">
            <span className="text-yellow-400 font-extrabold text-[14px] leading-tight tracking-tighter uppercase">AI & ML</span>
            <span className="text-white font-extrabold text-[10px] leading-tight uppercase">FREE</span>
            <span className="text-white font-extrabold text-[10px] leading-none uppercase">ROADMAP</span>
          </div>
          
          <div className="w-12 h-12 rounded-full border-2 border-yellow-400 bg-zinc-800 overflow-hidden shrink-0 flex items-center justify-center text-[14px] shadow-sm">
            🎧👨‍💼
          </div>
        </div>

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-9 h-9 rounded-full bg-red-600 flex items-center justify-center shadow-lg transition-transform hover:scale-110">
            <Play className="w-4.5 h-4.5 text-white fill-white ml-0.5" />
          </div>
        </div>

        <div className="absolute bottom-2 right-2 bg-black/80 text-[7px] text-white px-1.5 py-0.5 rounded font-mono font-bold">
          1:42:15
        </div>
      </div>
    ),
  },
  {
    id: "8", title: "Machine Learning Roadmap 2024", subject: "Machine Learning & AI", type: "VIDEOS", ext: "MP4",
    previewContent: (
      <div className="absolute inset-0 bg-black flex flex-col justify-between p-3 overflow-hidden text-white font-sans select-none">
        {/* Winding road graphic in background */}
        <div className="absolute bottom-0 left-0 w-28 h-20 opacity-30 border-t-2 border-r-2 border-dashed border-yellow-500 rounded-tr-full" />
        
        <div className="flex justify-between items-end gap-1.5 my-auto z-10 w-full h-full">
          <div className="flex flex-col gap-0.5 min-w-0 pb-1">
            <span className="text-white text-[12px] font-black leading-none uppercase">MACHINE</span>
            <span className="text-white text-[12px] font-black leading-none uppercase">LEARNING</span>
            <div className="bg-yellow-400 text-black text-[8px] font-black px-2 py-0.5 rounded-sm uppercase mt-1 w-fit">
              ROADMAP 2024
            </div>

            {/* Python / OpenAI logos */}
            <div className="flex gap-1.5 mt-3 items-center">
              <span className="text-[7px] bg-zinc-800/80 px-1.5 py-0.5 rounded border border-zinc-700">🐍 Python</span>
              <span className="text-[7px] bg-zinc-800/80 px-1.5 py-0.5 rounded border border-zinc-700">🤖 AI</span>
            </div>
          </div>

          {/* Tutor portrait */}
          <div className="w-12 h-12 rounded-full border-2 border-yellow-400 bg-zinc-800 overflow-hidden shrink-0 flex items-center justify-center text-[14px] self-end mb-1 shadow-sm">
            👓👨‍💼
          </div>
        </div>

        {/* Play overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-9 h-9 rounded-full bg-red-600 flex items-center justify-center shadow-lg transition-transform hover:scale-110">
            <Play className="w-4.5 h-4.5 text-white fill-white ml-0.5" />
          </div>
        </div>

        <div className="absolute bottom-2 right-2 bg-black/80 text-[7px] text-white px-1.5 py-0.5 rounded font-mono font-bold">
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
