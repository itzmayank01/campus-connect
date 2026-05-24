"use client"

import { useState, useEffect, useRef } from "react"

// Hex to RGB helper for dynamic color dropshadows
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
    color: "#4F8EF7",
    bg: "#EFF6FF",
    icon: (
      <svg viewBox="0 0 32 32" className="w-8 h-8">
        <defs>
          <linearGradient id="tool-bookGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
        </defs>
        <path d="M6 4h18a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="url(#tool-bookGrad)" />
        <path d="M6 4h2v24H6z" fill="#1D4ED8" opacity="0.3" />
        <path d="M10 8h10v2H10zm0 4h10v2H10zm0 4h6v2H10z" fill="#FFFFFF" opacity="0.9" />
      </svg>
    ),
  },
  {
    label: "PYQs",
    tooltipName: "Previous Year Papers",
    tooltipDesc: "Exam question banks",
    color: "#F97316",
    bg: "#FFF7ED",
    icon: (
      <svg viewBox="0 0 32 32" className="w-8 h-8">
        <defs>
          <linearGradient id="tool-paperGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDBA74" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
        </defs>
        <path d="M8 3h11l7 7v17a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill="url(#tool-paperGrad)" />
        <path d="M19 3v7h7z" fill="#C2410C" opacity="0.5" />
        <circle cx="11" cy="14" r="1.5" fill="#FFFFFF" />
        <circle cx="11" cy="19" r="1.5" fill="#FFFFFF" />
        <path d="M14 13.5h7v1H14zm0 5h7v1H14z" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    label: "AI Chat",
    tooltipName: "AI Study Assistant",
    tooltipDesc: "Ask anything, get answers",
    color: "#8B5CF6",
    bg: "#F5F3FF",
    icon: (
      <svg viewBox="0 0 32 32" className="w-8 h-8">
        <defs>
          <linearGradient id="tool-aiGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C084FC" />
            <stop offset="50%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#6366F1" />
          </linearGradient>
        </defs>
        <path d="M16 3l4.5 8.5L29 16l-8.5 4.5L16 29l-4.5-8.5L3 16l8.5-4.5z" fill="url(#tool-aiGrad)" />
        <path d="M16 10l1.8 3.5 3.5 1.8-3.5 1.8-1.8 3.5-1.8-3.5-3.5-1.8 3.5-1.8z" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    label: "Smart Feed",
    tooltipName: "Smart Feed",
    tooltipDesc: "Personalized for you",
    color: "#F59E0B",
    bg: "#FFFBEB",
    icon: (
      <svg viewBox="0 0 32 32" className="w-8 h-8">
        <defs>
          <linearGradient id="tool-zapGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
        </defs>
        <path d="M19 3L7 17h9v12l12-14h-9z" fill="url(#tool-zapGrad)" />
      </svg>
    ),
  },
  {
    label: "Rankings",
    tooltipName: "Campus Leaderboard",
    tooltipDesc: "Compete & climb ranks",
    color: "#EF4444",
    bg: "#FEF2F2",
    icon: (
      <svg viewBox="0 0 32 32" className="w-8 h-8">
        <defs>
          <linearGradient id="tool-goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="60%" stopColor="#EAB308" />
            <stop offset="100%" stopColor="#CA8A04" />
          </linearGradient>
        </defs>
        <path d="M8 8h16v8c0 4-3 7-7 7h-2c-4 0-7-3-7-7V8z" fill="url(#tool-goldGrad)" />
        <path d="M6 10h2v4H6c-1.1 0-2-.9-2-2s.9-2 2-2zm20 0h2c1.1 0 2 .9 2 2s-.9 2-2 2h-2v-4z" fill="#EAB308" />
        <path d="M12 23h8v2h-8zm3 2h2v4h-2z" fill="#CA8A04" />
        <path d="M10 29h12v1H10z" fill="#475569" />
      </svg>
    ),
  },
  {
    label: "Analytics",
    tooltipName: "Study Analytics",
    tooltipDesc: "Track your progress",
    color: "#22C55E",
    bg: "#F0FDF4",
    icon: (
      <svg viewBox="0 0 32 32" className="w-8 h-8">
        <defs>
          <linearGradient id="tool-chartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4ADE80" />
            <stop offset="100%" stopColor="#16A34A" />
          </linearGradient>
        </defs>
        <rect x="5" y="16" width="5" height="11" rx="1.5" fill="url(#tool-chartGrad)" />
        <rect x="13" y="10" width="5" height="17" rx="1.5" fill="url(#tool-chartGrad)" />
        <rect x="21" y="6" width="5" height="21" rx="1.5" fill="url(#tool-chartGrad)" />
      </svg>
    ),
  },
  {
    label: "Upload",
    tooltipName: "Share Resources",
    tooltipDesc: "Help your peers learn",
    color: "#06B6D4",
    bg: "#ECFEFF",
    icon: (
      <svg viewBox="0 0 32 32" className="w-8 h-8">
        <defs>
          <linearGradient id="tool-uploadGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#0891B2" />
          </linearGradient>
        </defs>
        <path d="M22.5 12.5a6 6 0 0 0-11.3-2.2 4.5 4.5 0 0 0-2.2 8.7h13.5a4.5 4.5 0 0 0 0-9z" fill="url(#tool-uploadGrad)" />
        <path d="M16 11v8M13 14l3-3 3 3" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    ),
  },
  {
    label: "Streaks",
    tooltipName: "Daily Streaks",
    tooltipDesc: "Build study habits",
    color: "#F97316",
    bg: "#FFF7ED",
    icon: (
      <svg viewBox="0 0 32 32" className="w-8 h-8">
        <defs>
          <linearGradient id="tool-flameGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#EF4444" />
          </linearGradient>
        </defs>
        <path d="M17.6 3c-.4.5-.7 1-.9 1.6C15 8.2 11 10.4 11 15.5c0 3 2.2 5.5 5 5.5s5-2.5 5-5.5c0-3.5-3-6-3.4-6.5-.2.5-.5.9-.9 1.3-.8.8-1.7 1.2-1.7 2.2 0 .5.4 1 1 1s1-.5 1-1c0-.8-.3-1.3-.7-1.8.8-1 1.7-2 2.3-3.2.4.8.8 1.7.8 2.8 0 4-3.1 7.2-7 7.2S8 19.8 8 15.8c0-5 5.4-8.8 9.6-12.8z" fill="url(#tool-flameGrad)" />
      </svg>
    ),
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
  { targetNumber: "50+", label: "Mentors" },
  { targetNumber: "100%", label: "Easy to Use" },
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
          const duration = 1500
          const stepTime = 30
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
  const [activeIndex, setActiveIndex] = useState(2)
  const containerRef = useRef<HTMLDivElement>(null)
  const isHovered = useRef(false)

  // Hardware-accelerated auto-revolving animations running at GPU framerates via direct DOM variables
  useEffect(() => {
    let rotationVal = 0
    let animationFrameId: number
    let lastTime = performance.now()

    const animate = (time: number) => {
      const delta = time - lastTime
      lastTime = time

      if (!isHovered.current) {
        // Revolves counter-clockwise (Right-To-Left along the top arc)
        // 360 degrees in 30 seconds = 0.012 degrees per millisecond
        rotationVal = (rotationVal - delta * 0.012) % 360
        if (containerRef.current) {
          containerRef.current.style.setProperty("--rotation", `${rotationVal}deg`)
        }
      }

      animationFrameId = requestAnimationFrame(animate)
    }

    animationFrameId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrameId)
  }, [])

  return (
    <section className="relative w-full py-20 bg-[#FAFBFF] border-y border-gray-100/50 overflow-hidden">
      {/* Decorative Radial Background */}
      <div className="absolute inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(79,142,247,0.03)_0%,transparent_70%)]" />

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

        {/* Desktop Arched Auto-Revolving View */}
        <div className="desktop-only">
          <div ref={containerRef} className="arc-container">
            {/* Center CC Logo */}
            <div className="absolute top-[190px] left-1/2 -translate-x-1/2 z-10 pointer-events-none">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#4F8EF7] text-white text-[18px] font-bold tracking-tight shadow-[0_8px_24px_rgba(79,142,247,0.25)] animate-center-pulse">
                CC
              </div>
            </div>

            {/* Decorative Dashed Arc Path */}
            <div className="arc-ring-decorative" />

            {/* Arched Showcase Items */}
            {tools.map((tool, i) => {
              const accentRgb = hexToRgb(tool.color)
              // Each card has an index-based spacing offset of 45 degrees
              const isActive = activeIndex === i

              return (
                <div
                  key={i}
                  className={`arc-item ${isActive ? "active" : ""}`}
                  style={{ 
                    "--i": i,
                    "--accent": tool.color,
                    "--accent-shadow": `rgba(${accentRgb}, 0.15)`
                  } as React.CSSProperties}
                  onMouseEnter={() => {
                    isHovered.current = true
                    setActiveIndex(i)
                  }}
                  onMouseLeave={() => {
                    isHovered.current = false
                  }}
                >
                  <div className="arc-card">
                    <div 
                      className="w-12 h-12 rounded-full flex items-center justify-center transition-colors"
                      style={{ backgroundColor: tool.bg, color: tool.color }}
                    >
                      {tool.icon}
                    </div>
                  </div>
                </div>
              )
            })}

            {/* Center Dynamic Text Display */}
            <div className="absolute top-[275px] left-1/2 -translate-x-1/2 text-center w-[360px] h-[60px] z-10 select-none">
              {tools.map((tool, idx) => (
                <div
                  key={idx}
                  className={`transition-all duration-300 absolute inset-x-0 top-0 flex flex-col items-center ${
                    activeIndex === idx 
                      ? "opacity-100 translate-y-0 pointer-events-auto" 
                      : "opacity-0 translate-y-2 pointer-events-none"
                  }`}
                >
                  <div className="text-[18px] font-bold text-gray-900 tracking-tight">
                    {tool.tooltipName}
                  </div>
                  <div className="text-[13px] text-gray-500 font-medium mt-1">
                    {tool.tooltipDesc}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* Mobile static 2x4 grid view */}
        <div className="mobile-only">
          <div className="grid grid-cols-2 gap-4 max-w-[320px] mx-auto py-4">
            {tools.map((tool, idx) => {
              const isSelected = activeIndex === idx
              const accentRgb = hexToRgb(tool.color)
              return (
                <div
                  key={idx}
                  className={`flex flex-col items-center p-3.5 bg-white border rounded-2xl cursor-pointer transition-all ${
                    isSelected 
                      ? "border-2 shadow-sm" 
                      : "border-[#F1F5F9] shadow-none"
                  }`}
                  style={{ 
                    borderColor: isSelected ? tool.color : "#F1F5F9",
                    boxShadow: isSelected ? `0 8px 24px rgba(${accentRgb}, 0.1)` : "none"
                  }}
                  onClick={() => setActiveIndex(idx)}
                >
                  <div 
                    className="w-11 h-11 rounded-full flex items-center justify-center mb-2"
                    style={{ backgroundColor: tool.bg, color: tool.color }}
                  >
                    {tool.icon}
                  </div>
                  <span className="text-[11px] font-bold text-gray-700">{tool.label}</span>
                </div>
              )
            })}
          </div>

          {/* Mobile tool selection description */}
          <div className="mobile-detail-box mt-6 text-center min-h-[50px] px-6 select-none">
            <div className="text-[15px] font-bold text-gray-900">
              {tools[activeIndex].tooltipName}
            </div>
            <div className="text-[12px] text-gray-500 mt-1">
              {tools[activeIndex].tooltipDesc}
            </div>
          </div>
        </div>

        {/* Feature Pills Row */}
        <div className="flex flex-wrap justify-center gap-2.5 mt-16 max-w-4xl mx-auto">
          {pills.map((pill, i) => (
            <div
              key={i}
              className="bg-white border border-[#E2E8F0] rounded-full px-3.5 py-1.5 text-[12px] inline-flex items-center gap-1.5 shadow-[0_2px_4px_rgba(0,0,0,0.01)]"
            >
              <span className="text-[#22C55E] text-[12px] font-black">✓</span>
              <span className="text-[#64748B] font-semibold">{pill}</span>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="stats-wrapper mt-24">
          <div className="stats-container bg-white border border-[#F1F5F9] rounded-2xl py-8 px-6 md:px-12 max-w-[900px] mx-auto shadow-[0_4px_20px_rgba(0,0,0,0.01)]">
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

      {/* Scoped CSS Styles for Showcase Animations */}
      <style>{`
        .arc-container {
          position: relative;
          width: 100%;
          max-width: 900px;
          height: 400px;
          margin: 0 auto;
          overflow: visible;
        }

        .arc-ring-decorative {
          position: absolute;
          top: 360px;
          left: 50%;
          width: 480px;
          height: 480px;
          margin-left: -240px;
          margin-top: -240px;
          border: 1px dashed rgba(79, 142, 247, 0.12);
          border-radius: 50%;
          pointer-events: none;
          z-index: 1;
        }

        .arc-item {
          position: absolute;
          left: 50%;
          top: 360px; /* Center of rotation */
          width: 90px;
          height: 90px;
          margin-left: -45px;
          margin-top: -45px;
          transform-origin: center 240px; /* Center of rotation is 240px below the card */
          /* Default tilted angle changes as the parent rotation variable revolves */
          --card-angle: calc(var(--rotation, 0deg) + var(--i) * 45deg);
          transform: rotate(var(--card-angle)) translateY(-240px);
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), z-index 0.3s;
          z-index: 5;
        }

        /* Hovered card slides out radially and rotates back to upright (rotate(-card-angle)) */
        .arc-item:hover,
        .arc-item.active {
          transform: rotate(var(--card-angle)) translateY(-265px) rotate(calc(var(--card-angle) * -1)) scale(1.18);
          z-index: 50;
        }

        .arc-card {
          width: 90px;
          height: 90px;
          background: white;
          border: 1px solid #F1F5F9;
          border-radius: 24px;
          box-shadow: 0 4px 16px rgba(0,0,0,0.04);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 300ms ease;
          position: relative;
        }

        .arc-item:hover .arc-card,
        .arc-item.active .arc-card {
          border-color: var(--accent);
          box-shadow: 0 12px 32px var(--accent-shadow);
          background: white;
        }

        /* Logo Pulse animation keys */
        @keyframes centerPulse {
          0%, 100% { 
            box-shadow: 0 0 0 0 rgba(79,142,247,0.25);
          }
          50% { 
            box-shadow: 0 0 0 10px rgba(79, 142, 247, 0);
          }
        }
        .animate-center-pulse {
          animation: centerPulse 3s ease infinite;
        }

        /* Stats Grid & Dividers */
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

        /* Desktop vs Mobile Toggle */
        .desktop-only {
          display: block;
        }
        .mobile-only {
          display: none;
        }

        /* Mobile Layout Adjustments */
        @media (max-width: 767px) {
          .desktop-only {
            display: none !important;
          }
          .mobile-only {
            display: block !important;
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
