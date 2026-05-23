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
      <div className="absolute inset-0 bg-white p-4 flex flex-col gap-2 text-[8px] text-gray-700 leading-tight overflow-hidden">
        <div className="flex items-center gap-2 mb-1"><div className="w-8 h-8 rounded bg-blue-100" /><div><div className="font-bold text-[10px] text-gray-900">COURSE PLAN</div><div className="text-gray-400">Session 2024-25</div></div></div>
        <div className="h-px bg-gray-200" />
        <table className="w-full border-collapse"><tbody>
          <tr><td className="border border-gray-200 p-1 font-semibold bg-gray-50">Course Code</td><td className="border border-gray-200 p-1">CSIT201</td></tr>
          <tr><td className="border border-gray-200 p-1 font-semibold bg-gray-50">Course Name</td><td className="border border-gray-200 p-1">Object Oriented Programming</td></tr>
          <tr><td className="border border-gray-200 p-1 font-semibold bg-gray-50">Credits</td><td className="border border-gray-200 p-1">4</td></tr>
          <tr><td className="border border-gray-200 p-1 font-semibold bg-gray-50">Prerequisites</td><td className="border border-gray-200 p-1">Programming Fundamentals</td></tr>
        </tbody></table>
        <div className="font-bold text-[9px] text-gray-900 mt-1">Course Objectives</div>
        <div className="text-gray-500">1. Understand OOP concepts including classes, objects, inheritance...</div>
        <div className="text-gray-500">2. Implement polymorphism and abstraction in Java...</div>
      </div>
    ),
  },
  {
    id: "2", title: "Unit 1 — Overview To Virtualization", subject: "Cloud Computing", type: "NOTES", ext: "PDF",
    previewContent: (
      <div className="absolute inset-0 bg-white flex flex-col items-center justify-center text-center p-6 overflow-hidden">
        <div className="text-[7px] text-gray-400 mb-2 uppercase tracking-widest">Unit-I</div>
        <div className="text-[13px] font-bold text-gray-900 leading-snug mb-3">Overview To Virtualization</div>
        <div className="h-px w-16 bg-gray-300 mb-3" />
        <div className="text-[8px] text-gray-500 italic">Abhirup Khanna</div>
        <div className="text-[7px] text-gray-400">Department of Virtualization</div>
      </div>
    ),
  },
  {
    id: "3", title: "Virtualization Types — Server, Storage, Network", subject: "Cloud Computing", type: "NOTES", ext: "PDF",
    previewContent: (
      <div className="absolute inset-0 bg-white flex flex-col items-center justify-center text-center p-5 overflow-hidden">
        <div className="text-[7px] text-gray-400 mb-1 uppercase tracking-widest">Unit-II</div>
        <div className="text-[12px] font-bold text-gray-900 leading-snug mb-2">Virtualization Types – Server, Storage, Network, and Application</div>
        <div className="h-px w-12 bg-gray-300 mb-2" />
        <div className="text-[8px] text-gray-500 italic">Abhirup Khanna</div>
        <div className="text-[7px] text-gray-400">Department of Virtualization</div>
      </div>
    ),
  },
  {
    id: "4", title: "Containerization", subject: "Cloud Computing", type: "NOTES", ext: "PDF",
    previewContent: (
      <div className="absolute inset-0 bg-white p-5 overflow-hidden">
        <div className="text-[14px] font-bold text-gray-900 italic mb-3">Containerization</div>
        <div className="space-y-2">
          <div className="flex gap-2 text-[7px] text-gray-600"><span className="text-gray-400 mt-0.5">•</span><span>Containerization is a technology that allows applications and their dependencies to be packaged together in isolated, lightweight containers.</span></div>
          <div className="flex gap-2 text-[7px] text-gray-600"><span className="text-gray-400 mt-0.5">•</span><span>Containers run consistently across different computing environments by encapsulating everything needed to run an application.</span></div>
          <div className="flex gap-2 text-[7px] text-gray-600"><span className="text-gray-400 mt-0.5">•</span><span>Including the code, runtime, libraries, and configurations.</span></div>
        </div>
      </div>
    ),
  },
  {
    id: "5", title: "Collection and Wrapper Class", subject: "Object Oriented Programming", type: "NOTES", ext: "PDF",
    previewContent: (
      <div className="absolute inset-0 bg-[#F5F5F0] flex flex-col items-center justify-center text-center p-6 overflow-hidden">
        <div className="text-[15px] font-bold text-gray-900 leading-snug">Collection and Wrapper Class</div>
        <div className="mt-3 flex gap-1">{[...Array(4)].map((_, i) => <div key={i} className="h-1 rounded-full" style={{ width: "20px", background: ["#DC2626","#F59E0B","#10B981","#2563EB"][i] }} />)}</div>
      </div>
    ),
  },
  {
    id: "6", title: "Generics", subject: "Object Oriented Programming", type: "NOTES", ext: "PDF",
    previewContent: (
      <div className="absolute inset-0 bg-[#FAFAFA] flex items-center justify-center text-center p-6 overflow-hidden">
        <div className="text-[22px] font-bold text-gray-800 tracking-tight">Generics</div>
      </div>
    ),
  },
  {
    id: "7", title: "Java Programming Basics", subject: "Object Oriented Programming", type: "NOTES", ext: "PDF",
    previewContent: (
      <div className="absolute inset-0 bg-gradient-to-br from-[#1E3A5F] to-[#0D1B2A] flex items-center justify-center text-center p-4 overflow-hidden">
        <div className="text-[20px] font-extrabold text-white tracking-tight uppercase">JAVA</div>
      </div>
    ),
  },
  {
    id: "8", title: "Software Engineering Notes", subject: "Software Engineering", type: "NOTES", ext: "PDF",
    previewContent: (
      <div className="absolute inset-0 bg-white p-4 overflow-hidden">
        <div className="text-[10px] font-bold text-gray-900 mb-2">Software Development Life Cycle</div>
        <div className="space-y-1.5 text-[7px] text-gray-600">
          <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-500 shrink-0" /><span>Requirements Gathering & Analysis</span></div>
          <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-green-500 shrink-0" /><span>System Design & Architecture</span></div>
          <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-yellow-500 shrink-0" /><span>Implementation & Coding</span></div>
          <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-red-500 shrink-0" /><span>Testing & Quality Assurance</span></div>
          <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-purple-500 shrink-0" /><span>Deployment & Maintenance</span></div>
        </div>
      </div>
    ),
  },
  {
    id: "9", title: "Data Structures — Trees & Graphs", subject: "Data Structures", type: "NOTES", ext: "PDF",
    previewContent: (
      <div className="absolute inset-0 bg-white p-4 overflow-hidden">
        <div className="text-[10px] font-bold text-gray-900 mb-2">Binary Search Trees</div>
        <div className="flex items-center justify-center mt-2">
          <div className="flex flex-col items-center gap-0.5 text-[7px] text-gray-700">
            <div className="w-6 h-6 rounded-full bg-blue-100 border border-blue-300 flex items-center justify-center font-bold">8</div>
            <div className="flex gap-6 mt-1">
              <div className="flex flex-col items-center"><div className="w-5 h-5 rounded-full bg-green-100 border border-green-300 flex items-center justify-center font-bold">3</div></div>
              <div className="flex flex-col items-center"><div className="w-5 h-5 rounded-full bg-green-100 border border-green-300 flex items-center justify-center font-bold">10</div></div>
            </div>
            <div className="flex gap-2 mt-1">
              <div className="w-4 h-4 rounded-full bg-yellow-100 border border-yellow-300 flex items-center justify-center text-[6px] font-bold">1</div>
              <div className="w-4 h-4 rounded-full bg-yellow-100 border border-yellow-300 flex items-center justify-center text-[6px] font-bold">6</div>
              <div className="w-4 h-4 rounded-full bg-yellow-100 border border-yellow-300 flex items-center justify-center text-[6px] font-bold">14</div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "10", title: "Operating Systems — Process Scheduling", subject: "Operating Systems", type: "NOTES", ext: "PDF",
    previewContent: (
      <div className="absolute inset-0 bg-white p-4 overflow-hidden">
        <div className="text-[10px] font-bold text-gray-900 mb-2">Process Scheduling Algorithms</div>
        <table className="w-full border-collapse text-[6px]"><tbody>
          <tr className="bg-gray-100"><td className="border border-gray-200 p-1 font-bold">Algorithm</td><td className="border border-gray-200 p-1 font-bold">Type</td><td className="border border-gray-200 p-1 font-bold">Preemptive</td></tr>
          <tr><td className="border border-gray-200 p-1">FCFS</td><td className="border border-gray-200 p-1">Non-preemptive</td><td className="border border-gray-200 p-1">No</td></tr>
          <tr><td className="border border-gray-200 p-1">SJF</td><td className="border border-gray-200 p-1">Both</td><td className="border border-gray-200 p-1">Optional</td></tr>
          <tr><td className="border border-gray-200 p-1">Round Robin</td><td className="border border-gray-200 p-1">Preemptive</td><td className="border border-gray-200 p-1">Yes</td></tr>
          <tr><td className="border border-gray-200 p-1">Priority</td><td className="border border-gray-200 p-1">Both</td><td className="border border-gray-200 p-1">Optional</td></tr>
        </tbody></table>
      </div>
    ),
  },
  {
    id: "11", title: "Computer Networks — OSI Model", subject: "Computer Networks", type: "NOTES", ext: "PDF",
    previewContent: (
      <div className="absolute inset-0 bg-white p-3 overflow-hidden flex flex-col gap-[3px]">
        <div className="text-[9px] font-bold text-gray-900 mb-1">OSI Model — 7 Layers</div>
        {["Application", "Presentation", "Session", "Transport", "Network", "Data Link", "Physical"].map((layer, i) => (
          <div key={layer} className="flex items-center gap-1.5">
            <div className="w-3.5 h-3.5 rounded flex items-center justify-center text-[6px] font-bold text-white shrink-0" style={{ background: ["#7C3AED","#6366F1","#2563EB","#0891B2","#059669","#D97706","#DC2626"][i] }}>{7 - i}</div>
            <span className="text-[7px] text-gray-700">{layer}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "12", title: "DBMS — ER Diagrams", subject: "Database Management", type: "NOTES", ext: "PDF",
    previewContent: (
      <div className="absolute inset-0 bg-white p-4 overflow-hidden">
        <div className="text-[10px] font-bold text-gray-900 mb-2">Entity-Relationship Model</div>
        <div className="flex items-center justify-center gap-3 mt-3">
          <div className="w-14 h-8 rounded border-2 border-blue-400 bg-blue-50 flex items-center justify-center text-[7px] font-bold text-blue-700">Student</div>
          <div className="w-10 h-6 rotate-45 border-2 border-green-400 bg-green-50 flex items-center justify-center text-[6px] font-bold text-green-700" style={{ transform: "rotate(45deg)" }}><span style={{ transform: "rotate(-45deg)" }}>Enrolls</span></div>
          <div className="w-14 h-8 rounded border-2 border-purple-400 bg-purple-50 flex items-center justify-center text-[7px] font-bold text-purple-700">Course</div>
        </div>
      </div>
    ),
  },
]

/* ── Single hoverboard card ── */
function TickerCard({ card }: { card: StaticCard }) {
  return (
    <div className="flex-shrink-0 select-none cursor-default" style={{ width: "260px" }}>
      <div className="relative rounded-xl overflow-hidden bg-[#1a1a2e] border border-[rgba(255,255,255,0.08)] h-full flex flex-col hover:-translate-y-1.5 hover:shadow-[0_12px_40px_rgba(0,0,0,0.5)] transition-all duration-300">
        {/* Thumbnail preview */}
        <div className="relative aspect-[4/3] overflow-hidden">
          {card.previewContent || (
            <div className="absolute inset-0 bg-gradient-to-br from-[#2563EB] to-[#60A5FA] flex items-center justify-center">
              <FileText className="h-8 w-8 text-white/60" strokeWidth={1.5} />
            </div>
          )}
        </div>

        {/* Title bar — dark with white text */}
        <div className="px-3.5 py-3 bg-[rgba(0,0,0,0.85)]">
          <h4 className="text-[12px] font-semibold text-white leading-snug line-clamp-1">
            {card.title}
          </h4>
          <span className="text-[10px] text-white/40 mt-0.5 block truncate">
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
    <section className="relative w-full overflow-hidden py-10 bg-[#111118]">
      {/* Fade edges */}
      <div
        className="pointer-events-none absolute left-0 top-0 bottom-0 w-20 sm:w-36 z-10"
        style={{ background: "linear-gradient(to right, #111118, transparent)" }}
      />
      <div
        className="pointer-events-none absolute right-0 top-0 bottom-0 w-20 sm:w-36 z-10"
        style={{ background: "linear-gradient(to left, #111118, transparent)" }}
      />

      {/* Ticker track */}
      <div className="group flex items-center">
        <div
          className="flex items-center gap-5 notes-ticker-track"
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
