'use client'

import { useState } from 'react'

export interface SkillsCardProps {
  title?: string
  skills?: string[]
  extraCount?: number
  onSkillClick?: (skill: string) => void
  onExtraClick?: () => void
}

const DEFAULT_SKILLS = [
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
  onExtraClick,
}: SkillsCardProps) {
  const [expanded, setExpanded] = useState(false)
  const visibleSkills = skills.length > 0 ? skills : DEFAULT_SKILLS

  return (
    <section className='bg-white dark:bg-[#0A0A0A] rounded-[28px] p-5 sm:p-6 border border-[#EFEFEF] dark:border-white/[0.04] flex flex-col gap-4'>
      {/* Header */}
      <h2 className='text-xl sm:text-[22px] font-normal text-[#111111] dark:text-white tracking-[-0.01em]'>
        {title}
      </h2>

      {/* Inner Pill Cloud Container */}
      <div className='rounded-[22px] bg-[#F7F7F7] dark:bg-[#0F0F0F] border border-[#F0F0F0] dark:border-white/[0.04] p-4 sm:p-5 flex flex-wrap items-center gap-2.5'>
        {visibleSkills.map((skill) => (
          <button
            key={skill}
            type='button'
            onClick={() => onSkillClick?.(skill)}
            className='h-9 px-4 rounded-full bg-white dark:bg-[#141414] border border-[#EAEAEA] dark:border-white/[0.07] hover:border-[#D4D4D4] dark:hover:border-white/15 text-xs sm:text-[13px] font-normal text-[#262626] dark:text-[#E4E4E7] transition cursor-pointer'
          >
            {skill}
          </button>
        ))}

        {extraCount > 0 && !expanded ? (
          <button
            type='button'
            onClick={() => {
              setExpanded(true)
              onExtraClick?.()
            }}
            className='font-numeric h-9 px-3.5 rounded-full bg-white dark:bg-[#141414] border border-[#EAEAEA] dark:border-white/[0.07] hover:border-[#D4D4D4] dark:hover:border-white/15 text-xs sm:text-[13px] font-normal text-[#262626] dark:text-[#E4E4E7] transition cursor-pointer'
          >
            +{extraCount}
          </button>
        ) : null}
      </div>
    </section>
  )
}