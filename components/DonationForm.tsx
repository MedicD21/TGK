'use client'

import { useState } from 'react'
import Button from './Button'

interface DonationFormProps {
  onSubmit?: (amount: number, frequency: 'once' | 'monthly') => void
}

export default function DonationForm({ onSubmit }: DonationFormProps) {
  const [amount, setAmount] = useState<number | ''>('')
  const [customAmount, setCustomAmount] = useState('')
  const [frequency, setFrequency] = useState<'once' | 'monthly'>('once')
  const [isProcessing, setIsProcessing] = useState(false)

  const presetAmounts = [25, 50, 100, 250, 500]

  const handlePresetClick = (preset: number) => {
    setAmount(preset)
    setCustomAmount('')
  }

  const handleCustomAmountChange = (value: string) => {
    setCustomAmount(value)
    const numValue = parseFloat(value)
    if (!isNaN(numValue) && numValue > 0) {
      setAmount(numValue)
    } else {
      setAmount('')
    }
  }

  const handleDonate = async () => {
    if (!amount || amount <= 0) {
      alert('Please enter a valid donation amount')
      return
    }

    setIsProcessing(true)

    try {
      // In production, this would:
      // 1. Create a Stripe payment intent or checkout session
      // 2. Redirect to Stripe Checkout or handle payment with Stripe Elements
      // 3. Process the donation on the backend

      console.log('Processing donation:', { amount, frequency })

      // For demo purposes, we'll simulate the process
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // In production, redirect to Stripe Checkout:
      // const stripe = await loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)
      // const response = await fetch('/api/create-checkout-session', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ amount, frequency })
      // })
      // const session = await response.json()
      // await stripe.redirectToCheckout({ sessionId: session.id })

      alert(`Thank you for your ${frequency === 'once' ? 'one-time' : 'monthly'} donation of $${amount}!`)

      if (onSubmit) {
        onSubmit(amount as number, frequency)
      }

      // Reset form
      setAmount('')
      setCustomAmount('')
    } catch (error) {
      console.error('Donation error:', error)
      alert('There was an error processing your donation. Please try again.')
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <div className="bg-white p-8 rounded-3xl shadow-lg border-2 border-gray-100">
      {/* Frequency Toggle */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-charcoal mb-3">
          Donation Frequency
        </label>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => setFrequency('once')}
            className={`flex-1 py-3 px-6 rounded-full font-semibold transition-all ${
              frequency === 'once'
                ? 'bg-warm-orange text-white'
                : 'bg-gray-100 text-charcoal hover:bg-gray-200'
            }`}
          >
            One-Time
          </button>
          <button
            type="button"
            onClick={() => setFrequency('monthly')}
            className={`flex-1 py-3 px-6 rounded-full font-semibold transition-all ${
              frequency === 'monthly'
                ? 'bg-warm-orange text-white'
                : 'bg-gray-100 text-charcoal hover:bg-gray-200'
            }`}
          >
            Monthly
          </button>
        </div>
        {frequency === 'monthly' && (
          <p className="mt-2 text-sm text-charcoal/60">
            Recurring donations help us plan and sustain our impact
          </p>
        )}
      </div>

      {/* Preset Amounts */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-charcoal mb-3">
          Select Amount
        </label>
        <div className="grid grid-cols-3 gap-3">
          {presetAmounts.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => handlePresetClick(preset)}
              className={`py-3 px-4 rounded-xl font-semibold transition-all ${
                amount === preset
                  ? 'bg-sage text-white shadow-md'
                  : 'bg-gray-100 text-charcoal hover:bg-gray-200'
              }`}
            >
              ${preset}
            </button>
          ))}
        </div>
      </div>

      {/* Custom Amount */}
      <div className="mb-6">
        <label htmlFor="customAmount" className="block text-sm font-medium text-charcoal mb-2">
          Or Enter Custom Amount
        </label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/60 font-medium">
            $
          </span>
          <input
            type="number"
            id="customAmount"
            value={customAmount}
            onChange={(e) => handleCustomAmountChange(e.target.value)}
            placeholder="0.00"
            min="1"
            step="1"
            className="w-full pl-8 pr-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sage focus:border-transparent"
          />
        </div>
      </div>

      {/* Impact Preview */}
      {amount && amount > 0 && (
        <div className="mb-6 p-4 bg-sage/10 rounded-xl border-2 border-sage/20">
          <p className="text-sm font-medium text-charcoal mb-1">Your Impact:</p>
          <p className="text-sm text-charcoal/80">
            ${amount} {frequency === 'monthly' ? 'per month' : ''} provides approximately{' '}
            <strong>{Math.floor((amount as number) / 8)} chef-prepared meals</strong> to families in need.
          </p>
        </div>
      )}

      {/* Submit Button */}
      <Button
        onClick={handleDonate}
        variant="primary"
        size="lg"
        disabled={!amount || amount <= 0 || isProcessing}
        className="w-full"
      >
        {isProcessing
          ? 'Processing...'
          : `Donate $${amount || 0} ${frequency === 'monthly' ? '/month' : ''}`}
      </Button>

      {/* Security Note */}
      <div className="mt-4 text-center">
        <p className="text-xs text-charcoal/60">
          🔒 Secure payment powered by Stripe. Your information is protected.
        </p>
      </div>
    </div>
  )
}
