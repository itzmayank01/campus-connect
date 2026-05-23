"use client"

import { FileText, BookOpen, Video, Archive, Play } from "lucide-react"
import { type ReactNode } from "react"

/* ── Static resource data — same for all users ── */
interface StaticCard {
  id: string
  title: string
  subject: string
  type: "NOTES" | "SYLLABUS" | "VIDEOS" | "QUESTION_PAPERS" | "REFERENCE"
  ext: string
  previewContent?: ReactNode
}

const staticCards: StaticCard[] = [
  {
    id: "1", title: "Course Content", subject: "Object Oriented Programming", type: "SYLLABUS", ext: "PDF",
    previewContent: (
      <div className="absolute inset-0 bg-white p-2 flex flex-col gap-1 text-[6px] text-gray-700 leading-tight overflow-hidden">
        <div className="flex items-center gap-1 mb-0.5"><div className="w-5 h-5 rounded bg-blue-100 shrink-0" /><div className="min-w-0"><div className="font-bold text-[7px] text-gray-900 truncate">COURSE PLAN</div><div className="text-gray-400 text-[5px]">Session 2024-25</div></div></div>
        <div className="h-px bg-gray-200" />
        <table className="w-full border-collapse"><tbody>
          <tr><td className="border border-gray-200 p-0.5 font-semibold bg-gray-50 text-[5px]">Course Code</td><td className="border border-gray-200 p-0.5 text-[5px]">CSIT201</td></tr>
          <tr><td className="border border-gray-200 p-0.5 font-semibold bg-gray-50 text-[5px]">Course Name</td><td className="border border-gray-200 p-0.5 text-[5px] truncate">Object Oriented Programming</td></tr>
          <tr><td className="border border-gray-200 p-0.5 font-semibold bg-gray-50 text-[5px]">Credits</td><td className="border border-gray-200 p-0.5 text-[5px]">4</td></tr>
        </tbody></table>
        <div className="font-bold text-[6px] text-gray-900 mt-0.5">Objectives</div>
        <div className="text-gray-500 text-[5px] truncate">1. Understand OOP concepts...</div>
      </div>
    ),
  },
  {
    id: "2", title: "Unit 1 — Overview To Virtualization", subject: "Cloud Computing", type: "NOTES", ext: "PDF",
    previewContent: (
      <div className="absolute inset-0 bg-white flex flex-col items-center justify-center text-center p-3 overflow-hidden">
        <div className="text-[5px] text-gray-400 mb-1 uppercase tracking-widest">Unit-I</div>
        <div className="text-[8px] font-bold text-gray-900 leading-snug mb-1.5">Overview To Virtualization</div>
        <div className="h-px w-8 bg-gray-300 mb-1.5" />
        <div className="text-[6px] text-gray-500 italic">Abhirup Khanna</div>
        <div className="text-[5px] text-gray-400">Department of Virtualization</div>
      </div>
    ),
  },
  {
    id: "3", title: "Virtualization Types — Server, Storage, Network", subject: "Cloud Computing", type: "NOTES", ext: "PDF",
    previewContent: (
      <div className="absolute inset-0 bg-white flex flex-col items-center justify-center text-center p-3 overflow-hidden">
        <div className="text-[5px] text-gray-400 mb-0.5 uppercase tracking-widest">Unit-II</div>
        <div className="text-[8px] font-bold text-gray-900 leading-snug mb-1">Virtualization Types</div>
        <div className="h-px w-6 bg-gray-300 mb-1" />
        <div className="text-[6px] text-gray-500 italic">Abhirup Khanna</div>
        <div className="text-[5px] text-gray-400">Department of Virtualization</div>
      </div>
    ),
  },
  {
    id: "4", title: "Containerization", subject: "Cloud Computing", type: "NOTES", ext: "PDF",
    previewContent: (
      <div className="absolute inset-0 bg-white p-3 overflow-hidden">
        <div className="text-[9px] font-bold text-gray-900 italic mb-1.5">Containerization</div>
        <div className="space-y-1">
          <div className="flex gap-1 text-[5px] text-gray-600"><span className="text-gray-400">•</span><span>Allows applications and dependencies to package in lightweight containers.</span></div>
          <div className="flex gap-1 text-[5px] text-gray-600"><span className="text-gray-400">•</span><span>Run consistently across different environments.</span></div>
        </div>
      </div>
    ),
  },
  {
    id: "5", title: "Collection and Wrapper Class", subject: "Object Oriented Programming", type: "NOTES", ext: "PDF",
    previewContent: (
      <div className="absolute inset-0 bg-[#F5F5F0] flex flex-col items-center justify-center text-center p-3 overflow-hidden">
        <div className="text-[10px] font-bold text-gray-900 leading-snug">Collection and Wrapper Class</div>
        <div className="mt-1.5 flex gap-0.5">{[...Array(4)].map((_, i) => <div key={i} className="h-0.5 rounded-full" style={{ width: "10px", background: ["#DC2626","#F59E0B","#10B981","#2563EB"][i] }} />)}</div>
      </div>
    ),
  },
  {
    id: "6", title: "Generics", subject: "Object Oriented Programming", type: "NOTES", ext: "PDF",
    previewContent: (
      <div className="absolute inset-0 bg-[#FAFAFA] flex items-center justify-center text-center p-3 overflow-hidden">
        <div className="text-[14px] font-bold text-gray-800 tracking-tight">Generics</div>
      </div>
    ),
  },
  {
    id: "7", title: "Java Programming Basics", subject: "Object Oriented Programming", type: "NOTES", ext: "PDF",
    previewContent: (
      <div className="absolute inset-0 bg-gradient-to-br from-[#1E3A5F] to-[#0D1B2A] flex items-center justify-center text-center p-3 overflow-hidden">
        <div className="text-[13px] font-extrabold text-white tracking-tight uppercase">JAVA</div>
      </div>
    ),
  },
  {
    id: "8", title: "Software Engineering Notes", subject: "Software Engineering", type: "NOTES", ext: "PDF",
    previewContent: (
      <div className="absolute inset-0 bg-white p-2.5 overflow-hidden">
        <div className="text-[7px] font-bold text-gray-900 mb-1">Software Development Life Cycle</div>
        <div className="space-y-1 text-[5px] text-gray-600">
          <div className="flex items-center gap-1"><div className="w-1 h-1 rounded-full bg-blue-500 shrink-0" /><span>Requirements Analysis</span></div>
          <div className="flex items-center gap-1"><div className="w-1 h-1 rounded-full bg-green-500 shrink-0" /><span>System Design</span></div>
          <div className="flex items-center gap-1"><div className="w-1 h-1 rounded-full bg-yellow-500 shrink-0" /><span>Implementation</span></div>
          <div className="flex items-center gap-1"><div className="w-1 h-1 rounded-full bg-red-500 shrink-0" /><span>Testing & QA</span></div>
        </div>
      </div>
    ),
  },
  {
    id: "9", title: "Data Structures — Trees & Graphs", subject: "Data Structures", type: "NOTES", ext: "PDF",
    previewContent: (
      <div className="absolute inset-0 bg-white p-2 overflow-hidden">
        <div className="text-[7px] font-bold text-gray-900 mb-1">Binary Search Trees</div>
        <div className="flex items-center justify-center mt-1">
          <div className="flex flex-col items-center gap-0.5 text-[5px] text-gray-700">
            <div className="w-4 h-4 rounded-full bg-blue-100 border border-blue-300 flex items-center justify-center font-bold text-[5px]">8</div>
            <div className="flex gap-3 mt-0.5">
              <div className="w-3.5 h-3.5 rounded-full bg-green-100 border border-green-300 flex items-center justify-center font-bold text-[4px]">3</div>
              <div className="w-3.5 h-3.5 rounded-full bg-green-100 border border-green-300 flex items-center justify-center font-bold text-[4px]">10</div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "10", title: "Operating Systems — Process Scheduling", subject: "Operating Systems", type: "NOTES", ext: "PDF",
    previewContent: (
      <div className="absolute inset-0 bg-white p-2.5 overflow-hidden">
        <div className="text-[7px] font-bold text-gray-900 mb-1">Scheduling Algorithms</div>
        <table className="w-full border-collapse text-[4px]"><tbody>
          <tr className="bg-gray-100"><td className="border border-gray-200 p-0.5 font-bold">Algorithm</td><td className="border border-gray-200 p-0.5 font-bold">Preemptive</td></tr>
          <tr><td className="border border-gray-200 p-0.5">FCFS</td><td className="border border-gray-200 p-0.5">No</td></tr>
          <tr><td className="border border-gray-200 p-0.5">SJF</td><td className="border border-gray-200 p-0.5">Optional</td></tr>
          <tr><td className="border border-gray-200 p-0.5">Round Robin</td><td className="border border-gray-200 p-0.5">Yes</td></tr>
        </tbody></table>
      </div>
    ),
  },
  {
    id: "11", title: "Computer Networks — OSI Model", subject: "Computer Networks", type: "NOTES", ext: "PDF",
    previewContent: (
      <div className="absolute inset-0 bg-white p-2 overflow-hidden flex flex-col gap-[2px]">
        <div className="text-[7px] font-bold text-gray-900 mb-0.5">OSI Model — 7 Layers</div>
        {["Application", "Presentation", "Session", "Transport", "Network", "Data Link", "Physical"].map((layer, i) => (
          <div key={layer} className="flex items-center gap-1">
            <div className="w-2.5 h-2.5 rounded-sm flex items-center justify-center text-[4px] font-bold text-white shrink-0" style={{ background: ["#7C3AED","#6366F1","#2563EB","#0891B2","#059669","#D97706","#DC2626"][i] }}>{7 - i}</div>
            <span className="text-[5px] text-gray-700 leading-none">{layer}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "12", title: "DBMS — ER Diagrams", subject: "Database Management", type: "NOTES", ext: "PDF",
    previewContent: (
      <div className="absolute inset-0 bg-white p-2.5 overflow-hidden">
        <div className="text-[7px] font-bold text-gray-900 mb-1">Entity-Relationship Model</div>
        <div className="flex items-center justify-center gap-1.5 mt-2">
          <div className="w-8 h-4 rounded border border-blue-400 bg-blue-50 flex items-center justify-center text-[4px] font-bold text-blue-700">Student</div>
          <div className="w-6 h-4 rotate-45 border border-green-400 bg-green-50 flex items-center justify-center text-[3px] font-bold text-green-700" style={{ transform: "rotate(45deg)" }}><span style={{ transform: "rotate(-45deg)" }}>Enrolls</span></div>
          <div className="w-8 h-4 rounded border border-purple-400 bg-purple-50 flex items-center justify-center text-[4px] font-bold text-purple-700">Course</div>
        </div>
      </div>
    ),
  },
]

/* ── Single hoverboard card ── */
function TickerCard({ card }: { card: StaticCard }) {
  return (
    <div className="flex-shrink-0 select-none cursor-default" style={{ width: "150px" }}>
      <div className="relative rounded-lg overflow-hidden bg-[#1a1a2e] border border-[rgba(255,255,255,0.08)] h-full flex flex-col hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(0,0,0,0.5)] transition-all duration-300">
        {/* Thumbnail preview */}
        <div className="relative overflow-hidden" style={{ aspectRatio: "3/4" }}>
          {card.previewContent || (
            <div className="absolute inset-0 bg-gradient-to-br from-[#2563EB] to-[#60A5FA] flex items-center justify-center">
              <FileText className="h-6 w-6 text-white/60" strokeWidth={1.5} />
            </div>
          )}
        </div>

        {/* Title bar — dark with white text */}
        <div className="px-2.5 py-2 bg-[rgba(0,0,0,0.85)]">
          <h4 className="text-[10px] font-medium text-white leading-snug line-clamp-1">
            {card.title}
          </h4>
          <span className="text-[8px] text-white/40 mt-0.5 block truncate">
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
    <section className="relative w-full overflow-hidden py-6 bg-[#111118]">
      {/* Ticker track */}
      <div className="group flex items-center">
        <div
          className="flex items-center gap-4 notes-ticker-track"
          style={{ animationDuration: `${staticCards.length * 4}s` }}
        >
          {items.map((card, i) => (
            <TickerCard key={`${card.id}-${i}`} card={card} />
          ))}
        </div>
      </div>
    </section>
  )
}

