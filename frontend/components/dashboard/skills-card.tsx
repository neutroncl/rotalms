import { Badge } from '@/components/ui/badge'

const SKILLS = [
  'UX Research',
  'Wireframing',
  'UI Design',
  'Design Systems',
  'Product Strategy',
  'User Testing',
  'Responsive Design',
  '+6',
]

export default function SkillsCard() {
  return (
    <div className='bg-card rounded-3xl p-5 flex flex-col gap-4 border border-border/50'>
      <h2 className='text-lg font-medium'>Skills Gained</h2>

      <div className='rounded-2xl bg-muted/40 p-3 flex flex-wrap gap-1.5'>
        {SKILLS.map((skill) => (
          <Badge
            key={skill}
            variant='outline'
            className='bg-card border-border/60 text-foreground font-normal text-[11px] px-2.5 py-1 h-auto rounded-full'
          >
            {skill}
          </Badge>
        ))}
      </div>
    </div>
  )
}