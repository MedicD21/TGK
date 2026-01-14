'use client'

import { useCountUp } from '@/lib/hooks'
import { formatNumber, formatCurrency } from '@/lib/utils'

interface ImpactMetricProps {
  value: number
  label: string
  prefix?: string
  suffix?: string
  format?: 'number' | 'currency'
  color?: 'sage' | 'blue' | 'orange'
}

export default function ImpactMetric({
  value,
  label,
  prefix = '',
  suffix = '',
  format = 'number',
  color = 'sage',
}: ImpactMetricProps) {
  const { count, ref } = useCountUp(value, 2500)

  const colorClasses = {
    sage: 'text-sage',
    blue: 'text-muted-blue',
    orange: 'text-warm-orange',
  }

  const formattedValue = format === 'currency'
    ? formatCurrency(count)
    : `${prefix}${formatNumber(count)}${suffix}`

  return (
    <div className="text-center">
      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        className={`text-5xl md:text-6xl font-bold mb-2 ${colorClasses[color]}`}
      >
        {formattedValue}
      </div>
      <div className="text-lg md:text-xl text-charcoal/70 font-medium">
        {label}
      </div>
    </div>
  )
}
