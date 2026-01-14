'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import Button from './Button'

interface ChefFormData {
  name: string
  email: string
  phone: string
  experience: string
  partnershipType: 'guest' | 'residency' | 'restaurant'
  availability: string
  certifications: string
  motivation: string
}

export default function ChefApplicationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ChefFormData>()

  const onSubmit = async (data: ChefFormData) => {
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      // In production, this would send to your backend API
      console.log('Chef Application:', data)

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      setSubmitStatus('success')
      reset()

      // Reset success message after 5 seconds
      setTimeout(() => setSubmitStatus('idle'), 5000)
    } catch (error) {
      console.error('Submission error:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-2xl mx-auto">
      {/* Name */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-charcoal mb-2">
          Full Name *
        </label>
        <input
          {...register('name', { required: 'Name is required' })}
          type="text"
          id="name"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sage"
          placeholder="Chef John Doe"
        />
        {errors.name && (
          <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
        )}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-charcoal mb-2">
          Email Address *
        </label>
        <input
          {...register('email', {
            required: 'Email is required',
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: 'Invalid email address',
            },
          })}
          type="email"
          id="email"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sage"
          placeholder="chef@example.com"
        />
        {errors.email && (
          <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
        )}
      </div>

      {/* Phone */}
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-charcoal mb-2">
          Phone Number *
        </label>
        <input
          {...register('phone', { required: 'Phone number is required' })}
          type="tel"
          id="phone"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sage"
          placeholder="(555) 123-4567"
        />
        {errors.phone && (
          <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>
        )}
      </div>

      {/* Experience */}
      <div>
        <label htmlFor="experience" className="block text-sm font-medium text-charcoal mb-2">
          Culinary Experience *
        </label>
        <textarea
          {...register('experience', { required: 'Please describe your experience' })}
          id="experience"
          rows={3}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sage"
          placeholder="Briefly describe your culinary background, training, and experience..."
        />
        {errors.experience && (
          <p className="mt-1 text-sm text-red-600">{errors.experience.message}</p>
        )}
      </div>

      {/* Partnership Type */}
      <div>
        <label htmlFor="partnershipType" className="block text-sm font-medium text-charcoal mb-2">
          Partnership Interest *
        </label>
        <select
          {...register('partnershipType', { required: 'Please select a partnership type' })}
          id="partnershipType"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sage"
        >
          <option value="">Select one...</option>
          <option value="guest">Guest Chef Service Date (One-time)</option>
          <option value="residency">Chef Residency (Ongoing)</option>
          <option value="restaurant">Restaurant Partnership</option>
        </select>
        {errors.partnershipType && (
          <p className="mt-1 text-sm text-red-600">{errors.partnershipType.message}</p>
        )}
      </div>

      {/* Availability */}
      <div>
        <label htmlFor="availability" className="block text-sm font-medium text-charcoal mb-2">
          Availability *
        </label>
        <input
          {...register('availability', { required: 'Please share your availability' })}
          type="text"
          id="availability"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sage"
          placeholder="e.g., Weekends, Tuesday evenings, flexible..."
        />
        {errors.availability && (
          <p className="mt-1 text-sm text-red-600">{errors.availability.message}</p>
        )}
      </div>

      {/* Certifications */}
      <div>
        <label htmlFor="certifications" className="block text-sm font-medium text-charcoal mb-2">
          Food Safety Certifications
        </label>
        <input
          {...register('certifications')}
          type="text"
          id="certifications"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sage"
          placeholder="e.g., ServSafe, Food Handler's Card (if applicable)"
        />
        <p className="mt-1 text-sm text-gray-600">
          Required for participation. We can help you obtain certification if needed.
        </p>
      </div>

      {/* Motivation */}
      <div>
        <label htmlFor="motivation" className="block text-sm font-medium text-charcoal mb-2">
          Why do you want to partner with us? *
        </label>
        <textarea
          {...register('motivation', { required: 'Please share your motivation' })}
          id="motivation"
          rows={4}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sage"
          placeholder="Tell us what draws you to The Good Kitchen Project..."
        />
        {errors.motivation && (
          <p className="mt-1 text-sm text-red-600">{errors.motivation.message}</p>
        )}
      </div>

      {/* Submit Button */}
      <div className="pt-4">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={isSubmitting}
          className="w-full"
        >
          {isSubmitting ? 'Submitting...' : 'Submit Application'}
        </Button>
      </div>

      {/* Status Messages */}
      {submitStatus === 'success' && (
        <div className="p-4 bg-sage/10 border-2 border-sage/20 rounded-lg">
          <p className="text-sage font-medium">
            Thank you for your application! We'll be in touch within 2-3 business days.
          </p>
        </div>
      )}

      {submitStatus === 'error' && (
        <div className="p-4 bg-red-50 border-2 border-red-200 rounded-lg">
          <p className="text-red-600 font-medium">
            There was an error submitting your application. Please try again or contact us directly.
          </p>
        </div>
      )}
    </form>
  )
}
