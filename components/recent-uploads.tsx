"use client"

import { useRef, type ReactNode } from "react"
import { Play, ChevronLeft, ChevronRight } from "lucide-react"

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
    id: "5", title: "Free DevOps Course Day-1", subject: "DevOps & Cloud Systems", type: "VIDEOS", ext: "MP4",
    previewContent: (
      <div className="absolute inset-0 bg-white">
        <img
          src="/images/devops-course-thumb.png"
          alt="Free DevOps Course Day-1"
          className="w-full h-full object-cover select-none pointer-events-none"
        />
        <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
          <div className="w-14 h-14 rounded-full bg-[#EF4444] flex items-center justify-center shadow-lg transition-transform hover:scale-110">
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
          <div className="w-14 h-14 rounded-full bg-[#EF4444] flex items-center justify-center shadow-lg transition-transform hover:scale-110">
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
          <div className="w-14 h-14 rounded-full bg-[#EF4444] flex items-center justify-center shadow-lg transition-transform hover:scale-110">
            <Play className="w-6 h-6 text-white fill-white ml-0.5" />
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "1", title: "Course Content", subject: "Object Oriented Programming", type: "SYLLABUS", ext: "PDF", rating: "5.0",
    previewContent: (
      <div className="absolute inset-0 bg-[#F8FAFC] p-5 flex flex-col justify-between select-none">
        <div className="flex items-center justify-between">
          <span className="bg-[#EFF6FF] text-[#2563EB] text-[10px] font-extrabold px-3 py-1 rounded-md uppercase tracking-wider">Syllabus</span>
          <span className="text-gray-400 text-[10px] font-semibold">CSIT201</span>
        </div>
        <div className="my-auto py-2">
          <div className="text-[18px] font-black text-gray-900 leading-snug">Course Plan & Objectives</div>
          <div className="text-[13px] text-[#64748B] font-semibold mt-1">Object Oriented Programming</div>
        </div>
        <div className="flex items-center gap-2.5 border-t border-[#F1F5F9] pt-2.5 mt-auto">
          <div className="w-7 h-7 rounded-full bg-[#EFF6FF] flex items-center justify-center text-[13px]">📘</div>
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
          <div className="w-14 h-14 rounded-full bg-[#EF4444] flex items-center justify-center shadow-lg transition-transform hover:scale-110">
            <Play className="w-6 h-6 text-white fill-white ml-0.5" />
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "3", title: "Unit 1 — Overview To Virtualization", subject: "Cloud Computing", type: "NOTES", ext: "PDF", rating: "4.8",
    previewContent: (
      <div className="absolute inset-0 bg-[#F8FAFC] p-5 flex flex-col justify-between select-none">
        <div className="flex items-center justify-between">
          <span className="bg-[#EEF2F6] text-[#4F46E5] text-[10px] font-extrabold px-3 py-1 rounded-md uppercase tracking-wider">Unit-I Notes</span>
          <span className="text-gray-400 text-[10px] font-semibold">Cloud Comp.</span>
        </div>
        <div className="my-auto py-2">
          <div className="text-[18px] font-black text-gray-900 leading-snug">Overview To Virtualization</div>
          <div className="text-[13px] text-[#64748B] font-semibold mt-1">Detailed Lecture Study Guide</div>
        </div>
        <div className="flex items-center gap-2.5 border-t border-[#F1F5F9] pt-2.5 mt-auto">
          <div className="w-7 h-7 rounded-full bg-[#F5F3FF] flex items-center justify-center text-[13px]">📝</div>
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
          <div className="w-14 h-14 rounded-full bg-[#EF4444] flex items-center justify-center shadow-lg transition-transform hover:scale-110">
            <Play className="w-6 h-6 text-white fill-white ml-0.5" />
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "6", title: "Collection and Wrapper Class", subject: "Object Oriented Programming", type: "NOTES", ext: "PDF", rating: "4.7",
    previewContent: (
      <div className="absolute inset-0 bg-[#F8FAFC] p-5 flex flex-col justify-between select-none">
        <div className="flex items-center justify-between">
          <span className="bg-[#FEF3C7] text-[#D97706] text-[10px] font-extrabold px-3 py-1 rounded-md uppercase tracking-wider">Study Notes</span>
          <span className="text-gray-400 text-[10px] font-semibold">Java OOP</span>
        </div>
        <div className="my-auto py-2">
          <div className="text-[18px] font-black text-gray-900 leading-snug">Collection & Wrapper Class</div>
          <div className="text-[13px] text-[#64748B] font-semibold mt-1">Core Java Framework Guide</div>
        </div>
        <div className="flex gap-1.5 border-t border-[#F1F5F9] pt-2.5 mt-auto">
          {["#DC2626", "#F59E0B", "#10B981", "#2563EB"].map((color, i) => (
            <div key={i} className="h-2 rounded-full" style={{ width: "20px", background: color }} />
          ))}
        </div>
      </div>
    ),
  },
]

export function RecentUploads() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -340, behavior: "smooth" })
    }
  }

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 340, behavior: "smooth" })
    }
  }

  return (
    <section className="relative w-full py-20 bg-white border-b border-gray-150/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Left-Right scroll buttons */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="bg-[#EFF6FF] text-[#2563EB] text-[12px] font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider inline-block">
              Fresh Content
            </span>
            <h2 className="text-[36px] md:text-[42px] font-extrabold text-[#1E293B] leading-none mt-4">
              Recent Uploads
            </h2>
            <p className="text-[15px] md:text-[16px] text-[#64748B] mt-3 font-medium">
              Check out the latest study materials added by our community
            </p>
          </div>

          {/* Slider controls */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={scrollLeft}
              className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-all shadow-sm"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={scrollRight}
              className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-all shadow-sm"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scroll Container */}
        <div
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto pb-8 pt-2 scrollbar-none snap-x snap-mandatory"
          style={{ scrollbarWidth: "none" }}
        >
          {staticCards.map((card) => {
            const isVideo = card.type === "VIDEOS"
            return (
              <div
                key={card.id}
                className="flex-shrink-0 w-[300px] sm:w-[320px] select-none cursor-default snap-start"
              >
                <div className="relative rounded-2xl overflow-hidden bg-white border border-[#E2E8F0] h-[260px] flex flex-col hover:-translate-y-2 hover:shadow-[0_12px_24px_rgba(0,0,0,0.06)] transition-all duration-300">
                  {/* Thumbnail / Preview */}
                  <div className="relative overflow-hidden w-full h-[180px] bg-slate-50 border-b border-[#F1F5F9]">
                    {card.previewContent}

                    {/* PDF label badge */}
                    {!isVideo && (
                      <div className="absolute bottom-3 left-3 bg-[#EF4444] text-[9px] text-white font-extrabold px-2.5 py-0.5 rounded uppercase tracking-wider shadow-sm z-10">
                        PDF
                      </div>
                    )}

                    {/* Rating badge */}
                    {!isVideo && card.rating && (
                      <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm text-[9px] text-[#FBBF24] font-bold px-2.5 py-0.5 rounded flex items-center gap-0.5 z-10 shadow-sm">
                        <span>★</span>
                        <span className="text-white">{card.rating}</span>
                      </div>
                    )}
                  </div>

                  {/* Title & Subject */}
                  <div className="px-4 py-4 bg-white flex-grow flex flex-col justify-center">
                    <h4 className="text-[14px] font-bold text-gray-800 leading-snug line-clamp-1">
                      {card.title}
                    </h4>
                    <span className="text-[11px] text-gray-500 mt-1 block truncate font-medium">
                      {card.subject}
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
