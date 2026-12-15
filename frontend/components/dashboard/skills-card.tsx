'use client'

import { useId } from 'react'

export interface SkillsCardProps {
  title?: string
  skills?: string[]
  extraCount?: number
  onSkillClick?: (skill: string) => void
  onMoreClick?: () => void
}

const DEFAULT_SKILLS: string[] = [
  'UX Research',
  'Wireframing',
  'UI Design',
  'Design Systems',
  'Product Strategy',
  'User Testing',
  'Responsive Design',
]

export default function SkillsCard({
  title = 'Skills Gained',
  skills = DEFAULT_SKILLS,
  extraCount = 6,
  onSkillClick,
  onMoreClick,
}: SkillsCardProps) {
  const uid = useId().replace(/:/g, '')

  return (
    <section
      aria-labelledby={`skills-title-${uid}`}
      style={{ fontFamily: "var(--font-lato), 'Lato', sans-serif" }}
      className='bg-white dark:bg-[#0A0A0A] text-[#1e1e1e] dark:text-[#E0E0E0] rounded-[24px] p-4 sm:p-5 border border-[#EFEFEF] dark:border-white/[0.04] flex flex-col gap-3 shrink-0 font-[family-name:var(--font-lato)]'
    >
      <h3
        id={`skills-title-${uid}`}
        className='text-sm sm:text-[15px] font-normal tracking-[-0.01em] text-[#1e1e1e] dark:text-[#E0E0E0]'
      >
        {title}
      </h3>

      <div className='rounded-[18px] bg-[#FAFAFA] dark:bg-[#111111] border border-[#F2F2F2] dark:border-white/[0.04] p-2.5 flex flex-wrap items-center gap-1.5'>
        {skills.map((skill) => {
          const content = <span className='truncate'>{skill}</span>

          if (onSkillClick) {
            return (
              <button
                key={skill}
                type='button'
                onClick={() => onSkillClick(skill)}
                className='h-7 px-3 rounded-full bg-white dark:bg-[#161616] hover:bg-[#F3F3F5] dark:hover:bg-[#1D1D1D] border border-[#EAEAEA] dark:border-white/[0.07] text-[11px] font-normal text-[#1e1e1e] dark:text-[#E0E0E0] inline-flex items-center justify-center whitespace-nowrap transition cursor-pointer'
              >
                {content}
              </button>
            )
          }

          return (
            <span
              key={skill}
              className='h-7 px-3 rounded-full bg-white dark:bg-[#161616] border border-[#EAEAEA] dark:border-white/[0.07] text-[11px] font-normal text-[#1e1e1e] dark:text-[#E0E0E0] inline-flex items-center justify-center whitespace-nowrap select-none'
            >
              {content}
            </span>
          )
        })}

        {extraCount > 0 ? (
          onMoreClick ? (
            <button
              type='button'
              onClick={onMoreClick}
              className='h-7 px-2.5 rounded-full bg-white dark:bg-[#161616] hover:bg-[#F3F3F5] dark:hover:bg-[#1D1D1D] border border-[#EAEAEA] dark:border-white/[0.07] text-[11px] font-normal text-[#1e1e1e] dark:text-[#E0E0E0] inline-flex items-center justify-center whitespace-nowrap tabular-nums transition cursor-pointer'
            >
              +{extraCount}
            </button>
          ) : (
            <span className='h-7 px-2.5 rounded-full bg-white dark:bg-[#161616] border border-[#EAEAEA] dark:border-white/[0.07] text-[11px] font-normal text-[#1e1e1e] dark:text-[#E0E0E0] inline-flex items-center justify-center whitespace-nowrap tabular-nums select-none'>
              +{extraCount}
            </span>
          )
        ) : null}
      </div>
    </section>
  )
}