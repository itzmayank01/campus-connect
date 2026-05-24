"use client"

import { useState, useEffect, useRef } from "react"
import { BookOpen, FileQuestion, Sparkles, Zap, Trophy, BarChart2, Upload, Flame, Play } from "lucide-react"

// Hex to RGB parser to build dynamic shadow colors matching the tool's theme
function hexToRgb(hex: string) {
  const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
  const fullHex = hex.replace(shorthandRegex, (_, r, g, b) => r + r + g + g + b + b);
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(fullHex);
  return result 
    ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
    : "79, 142, 247";
}

const tools = [
  {
    label: "Resources",
    tooltipName: "Study Resources",
    tooltipDesc: "Notes, PDFs & more",
    icon: BookOpen,
    color: "#4F8EF7",
    bg: "#EFF6FF",
  },
  {
    label: "PYQs",
    tooltipName: "Previous Year Papers",
    tooltipDesc: "Exam question banks",
    icon: FileQuestion,
    color: "#F97316",
    bg: "#FFF7ED",
  },
  {
    label: "AI Chat",
    tooltipName: "AI Study Assistant",
    tooltipDesc: "Ask anything, get answers",
    icon: Sparkles,
    color: "#8B5CF6",
    bg: "#F5F3FF",
  },
  {
    label: "Smart Feed",
    tooltipName: "Smart Feed",
    tooltipDesc: "Personalized for you",
    icon: Zap,
    color: "#F59E0B",
    bg: "#FFFBEB",
  },
  {
    label: "Rankings",
    tooltipName: "Campus Leaderboard",
    tooltipDesc: "Compete & climb ranks",
    icon: Trophy,
    color: "#EF4444",
    bg: "#FEF2F2",
  },
  {
    label: "Analytics",
    tooltipName: "Study Analytics",
    tooltipDesc: "Track your progress",
    icon: BarChart2,
    color: "#22C55E",
    bg: "#F0FDF4",
  },
  {
    label: "Upload",
    tooltipName: "Share Resources",
    tooltipDesc: "Help your peers learn",
    icon: Upload,
    color: "#06B6D4",
    bg: "#ECFEFF",
  },
  {
    label: "Streaks",
    tooltipName: "Daily Streaks",
    tooltipDesc: "Build study habits",
    icon: Flame,
    color: "#F97316",
    bg: "#FFF7ED",
  },
]

const pills = [
  "Free to use",
  "No login needed to browse",
  "All engineering branches",
  "Semester-wise organized",
  "AI-powered search",
  "Verified by faculty",
]

const stats = [
  { targetNumber: "847+", label: "Students" },
  { targetNumber: "1,200+", label: "Resources Shared" },
  { targetNumber: "8", label: "Semesters Covered" },
  { targetNumber: "100%", label: "Free to Use" },
]

function StatItem({ targetNumber, label, isLast }: { targetNumber: string; label: string; isLast: boolean }) {
  const [displayVal, setDisplayVal] = useState("0")
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const numericPart = parseInt(targetNumber.replace(/[^0-9]/g, ""), 10)
    const hasComma = targetNumber.includes(",")
    const suffix = targetNumber.replace(/[0-9,]/g, "")
    let hasAnimated = false

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries
        if (entry.isIntersecting && !hasAnimated) {
          hasAnimated = true
          let start = 0
          const duration = 1500 // ms
          const stepTime = 30 // ms
          const totalSteps = duration / stepTime
          const stepValue = numericPart / totalSteps
          
          const timer = setInterval(() => {
            start += stepValue
            if (start >= numericPart) {
              setDisplayVal(targetNumber)
              clearInterval(timer)
            } else {
              const formattedVal = hasComma 
                ? Math.floor(start).toLocaleString("en-US")
                : Math.floor(start).toString();
              setDisplayVal(formattedVal + suffix)
            }
          }, stepTime)
        }
      },
      { threshold: 0.1 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      observer.disconnect()
    }
  }, [targetNumber])

  return (
    <div ref={ref} className="stat-item text-center">
      <div className="text-[36px] md:text-[40px] font-bold text-[#1E293B] tabular-nums leading-none mb-1">
        {displayVal}
      </div>
      <div className="text-[13px] md:text-[14px] text-[#64748B] font-medium">
        {label}
      </div>
    </div>
  )
}

export function RevolvingToolsShowcase() {
  const [activeTooltip, setActiveTooltip] = useState<number | null>(null)

  return (
    <section className="relative w-full py-20 bg-[#FAFBFF] border-y border-gray-100/50 overflow-hidden">
      {/* Decorative Radial Background */}
      <div className="absolute inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(79,142,247,0.04)_0%,transparent_70%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-[10px] uppercase tracking-[0.15em] text-[#4F8EF7] font-extrabold block mb-3">
            EVERYTHING IN ONE PLACE
          </span>
          <h2 className="text-[40px] md:text-[48px] font-bold text-[#1E293B] leading-[1.2] tracking-tight">
            All the tools you need,<br />built right in.
          </h2>
          <p className="text-[15px] md:text-[16px] text-[#64748B] max-w-[520px] mx-auto mt-4 leading-relaxed">
            From AI-powered notes to live study rooms — Campus Connect has everything an engineering student needs in one place.
          </p>
        </div>

        {/* Orbit container */}
        <div className="orbit-container">
          {/* Pulse Orbit CC Logo */}
          <div className="orbit-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#4F8EF7] text-white text-[20px] font-bold tracking-tight shadow-[0_8px_24px_rgba(79,142,247,0.3)] animate-center-pulse">
              CC
            </div>
          </div>

          {/* Decorative Dashed Orbit Ring */}
          <div className="orbit-ring-decorative" />

          {/* Rotating Orbit Items Container */}
          <div className="orbit-ring">
            {tools.map((tool, i) => {
              const IconComponent = tool.icon
              const accentRgb = hexToRgb(tool.color)
              return (
                <div
                  key={i}
                  className={`orbit-item ${activeTooltip === i ? "active-tooltip" : ""}`}
                  style={{ 
                    "--i": i,
                    "--accent": tool.color,
                    "--accent-light": tool.bg,
                    "--accent-shadow": `rgba(${accentRgb}, 0.2)`
                  } as React.CSSProperties}
                  onClick={() => setActiveTooltip(activeTooltip === i ? null : i)}
                  onMouseEnter={() => setActiveTooltip(i)}
                  onMouseLeave={() => setActiveTooltip(null)}
                >
                  <div className="orbit-card">
                    <div 
                      className="w-11 h-11 rounded-full flex items-center justify-center transition-colors"
                      style={{ backgroundColor: tool.bg, color: tool.color }}
                    >
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold text-[#64748B] text-center">
                      {tool.label}
                    </span>

                    {/* Tooltip Content */}
                    <div className="tooltip">
                      <div className="font-bold text-white text-[12px] text-left leading-snug">
                        {tool.tooltipName}
                      </div>
                      <div className="text-[10px] text-white/60 text-left mt-0.5 leading-snug">
                        {tool.tooltipDesc}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Feature Pills Row */}
        <div className="flex flex-wrap justify-center gap-2.5 mt-16 max-w-4xl mx-auto">
          {pills.map((pill, i) => (
            <div
              key={i}
              className="bg-white border border-[#E2E8F0] rounded-full px-3.5 py-1.5 text-[12px] color-[#64748B] inline-flex items-center gap-1.5 shadow-[0_2px_4px_rgba(0,0,0,0.02)]"
            >
              <span className="text-[#22C55E] text-[12px] font-black">✓</span>
              <span className="text-[#64748B] font-semibold">{pill}</span>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="stats-wrapper mt-24">
          <div className="stats-container bg-white border border-[#F1F5F9] rounded-2xl py-8 px-6 md:px-12 max-w-[900px] mx-auto shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
            {stats.map((stat, i) => (
              <StatItem
                key={i}
                targetNumber={stat.targetNumber}
                label={stat.label}
                isLast={i === stats.length - 1}
              />
            ))}
          </div>
        </div>

      </div>

      {/* Scoped CSS Styles for Showcase Animations & Mobile Layouts */}
      <style>{`
        .orbit-container {
          position: relative;
          width: 600px;
          height: 600px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .orbit-center {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 80px;
          height: 80px;
          background: white;
          border-radius: 20px;
          border: 1px solid #E2E8F0;
          box-shadow: 0 8px 32px rgba(79, 142, 247, 0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10;
        }

        .orbit-ring-decorative {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 480px;
          height: 480px;
          transform: translate(-50%, -50%);
          border: 1px dashed rgba(79, 142, 247, 0.15);
          border-radius: 50%;
          pointer-events: none;
          z-index: 1;
        }

        .orbit-ring {
          position: absolute;
          width: 100%;
          height: 100%;
          top: 0;
          left: 0;
          animation: orbitRotate 20s linear infinite;
          z-index: 2;
        }

        @keyframes orbitRotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .orbit-item {
          position: absolute;
          width: 90px;
          height: 90px;
          top: 50%;
          left: 50%;
          margin: -45px 0 0 -45px;
          animation: counterRotate 20s linear infinite;
          z-index: 5;
        }

        @keyframes counterRotate {
          from {
            transform: 
              rotate(calc(var(--i) * 45deg))
              translateX(240px)
              rotate(calc(var(--i) * -45deg))
              rotate(0deg);
          }
          to {
            transform: 
              rotate(calc(var(--i) * 45deg))
              translateX(240px)
              rotate(calc(var(--i) * -45deg))
              rotate(-360deg);
          }
        }

        /* Orbit Hover Pause State */
        .orbit-container:hover .orbit-ring,
        .orbit-container:hover .orbit-item {
          animation-play-state: paused !important;
        }

        /* Tooltip Card Layout */
        .orbit-card {
          width: 90px;
          height: 90px;
          background: white;
          border: 1px solid #F1F5F9;
          border-radius: 20px;
          box-shadow: 0 4px 16px rgba(0,0,0,0.06);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 6px;
          cursor: pointer;
          transition: all 200ms ease;
          position: relative;
        }

        .orbit-card:hover {
          transform: scale(1.15);
          border-color: var(--accent);
          box-shadow: 0 8px 32px var(--accent-shadow);
          background: white;
          z-index: 100;
        }

        /* Tooltip Styling */
        .orbit-item .tooltip {
          position: absolute;
          top: calc(100% + 8px);
          left: 50%;
          transform: translate(-50%, -4px);
          background: #1E293B;
          color: white;
          border-radius: 8px;
          padding: 8px 12px;
          white-space: nowrap;
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
          transition: all 150ms ease;
          z-index: 110;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
        }

        .orbit-item .tooltip::before {
          content: '';
          position: absolute;
          bottom: 100%;
          left: 50%;
          transform: translateX(-50%);
          border-width: 6px;
          border-style: solid;
          border-color: transparent transparent #1E293B transparent;
        }

        .orbit-item:hover .tooltip,
        .orbit-item.active-tooltip .tooltip {
          opacity: 1;
          visibility: visible;
          transform: translate(-50%, 0);
        }

        /* Logo Pulse Effect */
        @keyframes centerPulse {
          0%, 100% { 
            box-shadow: 0 0 0 0 rgba(79,142,247,0.3);
          }
          50% { 
            box-shadow: 0 0 0 12px rgba(79,142,247,0);
          }
        }
        .animate-center-pulse {
          animation: centerPulse 3s ease infinite;
        }

        /* Desktop Stats Grid */
        .stats-container {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }
        @media (min-width: 768px) {
          .stat-item:not(:last-child) {
            border-right: 1px solid #F1F5F9;
          }
        }

        /* Accessibility: respect prefers-reduced-motion */
        @media (prefers-reduced-motion: reduce) {
          .orbit-ring,
          .orbit-item {
            animation: none !important;
          }
          .orbit-item {
            transform: 
              rotate(calc(var(--i) * 45deg))
              translateX(240px)
              rotate(calc(var(--i) * -45deg)) !important;
          }
        }

        /* Mobile Layout Styling */
        @media (max-width: 767px) {
          .orbit-container {
            width: 100%;
            height: auto;
            min-height: auto;
            margin: 0;
            padding: 20px 0;
          }

          .orbit-center,
          .orbit-ring-decorative {
            display: none !important;
          }

          .orbit-ring {
            position: relative;
            width: 100%;
            height: auto;
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 16px;
            max-width: 320px;
            margin: 0 auto;
            animation: none !important;
            transform: none !important;
          }

          .orbit-item {
            position: relative !important;
            width: auto !important;
            height: auto !important;
            top: auto !important;
            left: auto !important;
            margin: 0 !important;
            transform: none !important;
            animation: none !important;
          }

          .orbit-card {
            width: 100% !important;
            height: 80px !important;
            border-radius: 16px !important;
          }

          .orbit-card:hover {
            transform: scale(1.05) !important;
          }

          /* Show mobile tooltips above the cards */
          .orbit-item .tooltip {
            top: auto !important;
            bottom: calc(100% + 8px) !important;
            transform: translate(-50%, 4px) !important;
          }
          .orbit-item:hover .tooltip,
          .orbit-item.active-tooltip .tooltip {
            transform: translate(-50%, 0) !important;
          }
          .orbit-item .tooltip::before {
            bottom: auto !important;
            top: 100% !important;
            border-color: #1E293B transparent transparent transparent !important;
          }

          /* Mobile Stats 2x2 grid */
          .stats-container {
            grid-template-columns: repeat(2, 1fr) !important;
            padding: 24px !important;
            gap: 20px !important;
          }
          .stat-item:nth-child(odd) {
            border-right: 1px solid #F1F5F9;
          }
          .stat-item:nth-child(1),
          .stat-item:nth-child(2) {
            border-bottom: 1px solid #F1F5F9;
            padding-bottom: 16px;
          }
          .stat-item:nth-child(3),
          .stat-item:nth-child(4) {
            padding-top: 8px;
          }
        }
      `}</style>
    </section>
  )
}
