"use client"

import { FileText, BookOpen, Video, HelpCircle, Code, Cpu, Database, Globe, Lightbulb, Layers } from "lucide-react"
import { type ReactNode } from "react"

/* ── Placeholder cards — will be replaced with real content ── */
interface TickerItem {
  id: string
  label: string
  subtitle: string
  icon: ReactNode
  gradient: string
  border: string
}

const placeholderItems: TickerItem[] = [
  { id: "1", label: "Data Structures", subtitle: "Semester 3", icon: <Code className="h-5 w-5 text-white" />, gradient: "linear-gradient(135deg, #2563EB, #60A5FA)", border: "rgba(37,99,235,0.25)" },
  { id: "2", label: "Operating Systems", subtitle: "Semester 4", icon: <Cpu className="h-5 w-5 text-white" />, gradient: "linear-gradient(135deg, #7C3AED, #A78BFA)", border: "rgba(124,58,237,0.25)" },
  { id: "3", label: "Database Management", subtitle: "Semester 5", icon: <Database className="h-5 w-5 text-white" />, gradient: "linear-gradient(135deg, #059669, #34D399)", border: "rgba(5,150,105,0.25)" },
  { id: "4", label: "Computer Networks", subtitle: "Semester 5", icon: <Globe className="h-5 w-5 text-white" />, gradient: "linear-gradient(135deg, #D97706, #FCD34D)", border: "rgba(217,119,6,0.25)" },
  { id: "5", label: "Web Engineering", subtitle: "Semester 6", icon: <Layers className="h-5 w-5 text-white" />, gradient: "linear-gradient(135deg, #DC2626, #F87171)", border: "rgba(220,38,38,0.25)" },
  { id: "6", label: "Machine Learning", subtitle: "Semester 7", icon: <Lightbulb className="h-5 w-5 text-white" />, gradient: "linear-gradient(135deg, #0891B2, #67E8F9)", border: "rgba(8,145,178,0.25)" },
  { id: "7", label: "Software Engineering", subtitle: "Semester 4", icon: <BookOpen className="h-5 w-5 text-white" />, gradient: "linear-gradient(135deg, #BE185D, #F472B6)", border: "rgba(190,24,93,0.25)" },
  { id: "8", label: "Discrete Mathematics", subtitle: "Semester 2", icon: <HelpCircle className="h-5 w-5 text-white" />, gradient: "linear-gradient(135deg, #4F46E5, #818CF8)", border: "rgba(79,70,229,0.25)" },
  { id: "9", label: "Digital Electronics", subtitle: "Semester 3", icon: <Cpu className="h-5 w-5 text-white" />, gradient: "linear-gradient(135deg, #B45309, #FDE68A)", border: "rgba(180,83,9,0.25)" },
  { id: "10", label: "OOP with Java", subtitle: "Semester 4", icon: <Code className="h-5 w-5 text-white" />, gradient: "linear-gradient(135deg, #15803D, #86EFAC)", border: "rgba(21,128,61,0.25)" },
  { id: "11", label: "Theory of Computation", subtitle: "Semester 5", icon: <FileText className="h-5 w-5 text-white" />, gradient: "linear-gradient(135deg, #7E22CE, #D8B4FE)", border: "rgba(126,34,206,0.25)" },
  { id: "12", label: "Cloud Computing", subtitle: "Semester 7", icon: <Globe className="h-5 w-5 text-white" />, gradient: "linear-gradient(135deg, #0369A1, #7DD3FC)", border: "rgba(3,105,161,0.25)" },
]

/* ── Single ticker card ── */
function TickerCard({ item }: { item: TickerItem }) {
  return (
    <div
      className="flex-shrink-0 flex items-center gap-3 rounded-xl px-5 py-3.5 select-none cursor-default"
      style={{
        background: `${item.gradient.replace("linear-gradient(135deg, ", "linear-gradient(135deg, ").replace(")", "")}10)`,
        border: `1px solid ${item.border}`,
        backdropFilter: "blur(8px)",
        minWidth: "240px",
      }}
    >
      {/* Icon */}
      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg shadow-lg"
        style={{ background: item.gradient }}
      >
        {item.icon}
      </div>

      {/* Info */}
      <div className="flex flex-col min-w-0">
        <span className="text-[13px] font-semibold text-foreground/90 truncate leading-snug">
          {item.label}
        </span>
        <span className="text-[11px] text-muted-foreground mt-0.5">
          {item.subtitle}
        </span>
      </div>
    </div>
  )
}

/* ── Main NotesTicker ── */
export function NotesTicker() {
  // Duplicate items for seamless infinite loop
  const items = [...placeholderItems, ...placeholderItems]

  return (
    <section className="relative w-full overflow-hidden py-8">
      {/* Section label */}
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 md:px-8 mb-5">
        <div className="flex items-center gap-2">
          <div className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Explore Study Materials
          </span>
          <div className="flex-1 h-px bg-border ml-2" />
        </div>
      </div>

      {/* Fade edges */}
      <div
        className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 sm:w-40 z-10"
        style={{ background: "linear-gradient(to right, var(--background), transparent)" }}
      />
      <div
        className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 sm:w-40 z-10"
        style={{ background: "linear-gradient(to left, var(--background), transparent)" }}
      />

      {/* Ticker track */}
      <div className="group flex items-center">
        <div
          className="flex items-center gap-4 notes-ticker-track"
          style={{
            animationDuration: `${placeholderItems.length * 3}s`,
          }}
        >
          {items.map((item, i) => (
            <TickerCard key={`${item.id}-${i}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}
