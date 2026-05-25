"use client"

import { ThumbsUp, MessageSquare, MoreHorizontal } from "lucide-react"

interface Testimonial {
  id: string
  name: string
  username: string
  avatarLetter: string
  timeAgo: string
  comment: string
  likes: number
  replies: number
}

const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    username: "@study_sarah",
    avatarLetter: "S",
    timeAgo: "2 weeks ago",
    comment: "This platform is literally a lifesaver! The way organic chemistry concepts are broken down made everything click. Got an A- on the midterm thanks to these study materials!",
    likes: 247,
    replies: 18,
  },
  {
    id: "2",
    name: "Michael Torres",
    username: "@mike_academic",
    avatarLetter: "M",
    timeAgo: "1 month ago",
    comment: "Finding quality study materials used to be so time-consuming. Not anymore! The algorithm notes helped me understand the complexity analysis perfectly.",
    likes: 189,
    replies: 7,
  },
  {
    id: "3",
    name: "Ava Patel",
    username: "@ava_studies",
    avatarLetter: "A",
    timeAgo: "3 weeks ago",
    comment: "The community support and peer-shared notes are invaluable. Been using it for 2 semesters now and it has significantly improved my grades.",
    likes: 312,
    replies: 24,
  },
]

export function Testimonials() {
  return (
    <section className="py-20 w-full bg-[#FAFBFF] border-b border-gray-100/50">
      <div className="mx-auto w-full max-w-[900px] px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="bg-[#EFF6FF] text-[#2563EB] text-[12px] font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider inline-block shadow-[0_2px_10px_rgba(37,99,235,0.05)]">
            Student Testimonials
          </span>
          <h2 className="text-[36px] md:text-[42px] font-extrabold text-[#1E293B] leading-none mt-4 tracking-tight">
            What Our Users Say
          </h2>
          <p className="text-[15px] md:text-[16px] text-[#64748B] mt-4 font-medium max-w-[500px] mx-auto leading-relaxed">
            Read what students have to say about their experience with our platform
          </p>
        </div>

        {/* Testimonials Stack */}
        <div className="space-y-6">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.01)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:border-gray-300 transition-all duration-300 relative group"
            >
              {/* Top Row: User details & menu icon */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3.5">
                  {/* Circular Avatar */}
                  <div className="w-10 h-10 rounded-full bg-[#8B5CF6] text-white flex items-center justify-center font-bold text-[15px] shadow-[0_4px_10px_rgba(139,92,246,0.15)]">
                    {t.avatarLetter}
                  </div>
                  
                  {/* Name and Username */}
                  <div>
                    <h4 className="text-[15px] font-bold text-[#1E293B] leading-tight">
                      {t.name}
                    </h4>
                    <span className="text-[13px] text-[#64748B] font-medium mt-0.5 block">
                      {t.username} • <span className="opacity-80">{t.timeAgo}</span>
                    </span>
                  </div>
                </div>

                {/* More options button */}
                <button className="text-gray-400 hover:text-gray-650 transition-colors" aria-label="More options">
                  <MoreHorizontal className="w-5 h-5" />
                </button>
              </div>

              {/* Comment Content */}
              <p className="text-[14px] sm:text-[15px] text-[#334155] leading-relaxed font-medium pl-[54px] pr-4 mb-4">
                {t.comment}
              </p>

              {/* Bottom Actions Row: Likes & Replies */}
              <div className="flex items-center gap-6 pl-[54px] text-[12px] text-[#94A3B8] font-bold select-none">
                <button className="flex items-center gap-1.5 hover:text-[#2563EB] transition-colors group/like">
                  <ThumbsUp className="w-4 h-4 text-[#94A3B8] group-hover/like:text-[#2563EB] transition-colors" />
                  <span>{t.likes}</span>
                </button>
                <button className="flex items-center gap-1.5 hover:text-[#7C3AED] transition-colors group/reply">
                  <MessageSquare className="w-4 h-4 text-[#94A3B8] group-hover/reply:text-[#7C3AED] transition-colors" />
                  <span>{t.replies} replies</span>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
