import { cn } from '@/lib/utils'

interface SectionProps {
  children: React.ReactNode
  className?: string
  background?: 'white' | 'light' | 'dark'
  id?: string
}

export default function Section({
  children,
  className,
  background = 'white',
  id,
}: SectionProps) {
  const backgrounds = {
    white: 'bg-white',
    light: 'bg-gray-50',
    dark: 'bg-charcoal text-white',
  }

  return (
    <section
      id={id}
      className={cn(
        'py-16 md:py-24',
        backgrounds[background],
        className
      )}
    >
      <div className="section-container">
        {children}
      </div>
    </section>
  )
}
