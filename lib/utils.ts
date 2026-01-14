// Format number with commas
export function formatNumber(num: number): string {
  return num.toLocaleString('en-US')
}

// Format currency
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

// Animate counter
export function animateValue(
  start: number,
  end: number,
  duration: number,
  callback: (value: number) => void
) {
  const startTime = Date.now()
  const endTime = startTime + duration

  const update = () => {
    const now = Date.now()
    const progress = Math.min((now - startTime) / duration, 1)

    // Easing function for smooth animation
    const easeOutQuad = (t: number) => t * (2 - t)
    const easedProgress = easeOutQuad(progress)

    const current = Math.floor(start + (end - start) * easedProgress)
    callback(current)

    if (now < endTime) {
      requestAnimationFrame(update)
    } else {
      callback(end)
    }
  }

  requestAnimationFrame(update)
}

// Class name merger
export function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ')
}
