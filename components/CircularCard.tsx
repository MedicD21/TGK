import { cn } from '@/lib/utils'

interface CircularCardProps {
  children: React.ReactNode
  color?: 'sage' | 'blue' | 'orange'
  className?: string
  outline?: boolean
}

export default function CircularCard({
  children,
  color = 'sage',
  className,
  outline = false,
}: CircularCardProps) {
  const colorClasses = {
    sage: 'bg-sage/10 border-sage/20',
    blue: 'bg-muted-blue/10 border-muted-blue/20',
    orange: 'bg-warm-orange/10 border-warm-orange/20',
  }

  return (
    <div
      className={cn(
        'relative p-8 rounded-3xl transition-all duration-300 hover:shadow-xl',
        outline && 'border-2',
        colorClasses[color],
        className
      )}
    >
      {children}
    </div>
  )
}
