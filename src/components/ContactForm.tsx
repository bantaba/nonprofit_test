'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  ChevronLeft, 
  ChevronRight, 
  Send, 
  CheckCircle, 
  AlertCircle,
  User,
  MessageSquare,
  Settings,
  Mail
} from 'lucide-react'
import { 
  contactFormSchema, 
  step1Schema, 
  step2Schema, 
  step3Schema, 
  step4Schema,
  type ContactFormData 
} from '@/lib/validations/contact'

interface ContactFormProps {
  onSubmit?: (data: ContactFormData) => Promise<void>
  className?: string
}

const steps = [
  { 
    id: 1, 
    title: 'Basic Information', 
    icon: User,
    schema: step1Schema 
  },
  { 
    id: 2, 
    title: 'Inquiry Details', 
    icon: MessageSquare,
    schema: step2Schema 
  },
  { 
    id: 3, 
    title: 'Your Message', 
    icon: Mail,
    schema: step3Schema 
  },
  { 
    id: 4, 
    title: 'Preferences', 
    icon: Settings,
    schema: step4Schema 
  }
]

const inquiryTypes = [
  { value: 'general', label: 'General Information' },
  { value: 'programs', label: 'Programs & Services' },
  { value: 'volunteer', label: 'Volunteer Opportunities' },
  { value: 'donation', label: 'Donations & Support' },
  { value: 'partnership', label: 'Partnership Opportunities' },
  { value: 'media', label: 'Media Inquiries' }
]

const programs = [
  'Housing Assistance',
  'Food Security',
  'Job Training',
  'Educational Support',
  'Healthcare Navigation',
  'Financial Literacy',
  'Other'
]

export default function ContactForm({ onSubmit, className = '' }: ContactFormProps) {
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    trigger,
    watch,
    reset
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    mode: 'onChange',
    defaultValues: {
      newsletter: false,
      privacyConsent: false,
      urgency: 'medium',
      preferredContact: 'email'
    }
  })

  const watchedValues = watch()

  const validateCurrentStep = async () => {
    const currentStepSchema = steps[currentStep - 1].schema
    const currentStepData: Partial<ContactFormData> = {}
    
    Object.keys(currentStepSchema.shape).forEach(key => {
      const typedKey = key as keyof ContactFormData
      if (watchedValues[typedKey] !== undefined) {
        (currentStepData as any)[typedKey] = watchedValues[typedKey]
      }
    })

    try {
      currentStepSchema.parse(currentStepData)
      return true
    } catch {
      await trigger(Object.keys(currentStepSchema.shape) as (keyof ContactFormData)[])
      return false
    }
  }

  const nextStep = async () => {
    const isStepValid = await validateCurrentStep()
    if (isStepValid && currentStep < steps.length) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const onFormSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)
    setSubmitError(null)

    try {
      if (onSubmit) {
        await onSubmit(data)
      } else {
        // Default submission handler
        console.log('Form submitted:', data)
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000))
      }
      
      setIsSubmitted(true)
      reset()
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'An error occurred while submitting the form')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`bg-green-50 border border-green-200 rounded-lg p-8 text-center ${className}`}
      >
        <CheckCircle className="mx-auto h-16 w-16 text-green-600 mb-4" />
        <h3 className="text-xl font-semibold text-green-900 mb-2">
          Thank you for your message!
        </h3>
        <p className="text-green-700 mb-6">
          We've received your inquiry and will get back to you within 24 hours.
        </p>
        <button
          onClick={() => {
            setIsSubmitted(false)
            setCurrentStep(1)
          }}
          className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition-colors"
        >
          Send Another Message
        </button>
      </motion.div>
    )
  }

  return (
    <div className={`bg-white rounded-lg shadow-lg p-6 ${className}`}>
      {/* Progress Indicator */}
      <div className="mb-8" role="progressbar" aria-valuenow={currentStep} aria-valuemin={1} aria-valuemax={steps.length} aria-label="Form progress">
        <div className="flex items-center justify-between mb-4">
          {steps.map((step, index) => {
            const Icon = step.icon
            const isActive = currentStep === step.id
            const isCompleted = currentStep > step.id
            
            return (
              <div key={step.id} className="flex items-center">
                <div 
                  className={`
                    flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors
                    ${isActive ? 'border-blue-600 bg-blue-600 text-white' : 
                      isCompleted ? 'border-green-600 bg-green-600 text-white' : 
                      'border-gray-300 bg-white text-gray-400'}
                  `}
                  aria-label={`Step ${step.id}: ${step.title}${isCompleted ? ' - Completed' : isActive ? ' - Current' : ''}`}
                >
                  {isCompleted ? (
                    <CheckCircle className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  )}
                </div>
                {index < steps.length - 1 && (
                  <div className={`
                    w-16 h-0.5 mx-2 transition-colors
                    ${isCompleted ? 'bg-green-600' : 'bg-gray-300'}
                  `} aria-hidden="true" />
                )}
              </div>
            )
          })}
        </div>
        <h2 className="text-xl font-semibold text-gray-900" id="form-step-title">
          {steps[currentStep - 1].title}
        </h2>
      </div>

      <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6" aria-labelledby="form-step-title">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {/* Step 1: Basic Information */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    {...register('name')}
                    type="text"
                    id="name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your full name"
                    aria-required="true"
                    aria-invalid={errors.name ? 'true' : 'false'}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name && (
                    <p id="name-error" className="mt-1 text-sm text-red-600" role="alert">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    {...register('email')}
                    type="email"
                    id="email"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your email address"
                    aria-required="true"
                    aria-invalid={errors.email ? 'true' : 'false'}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-1 text-sm text-red-600" role="alert">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number (Optional)
                  </label>
                  <input
                    {...register('phone')}
                    type="tel"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your phone number"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>
                  )}
                </div>
              </div>
            )}

            {/* Step 2: Inquiry Details */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div>
                  <label htmlFor="inquiryType" className="block text-sm font-medium text-gray-700 mb-2">
                    Type of Inquiry *
                  </label>
                  <select
                    {...register('inquiryType')}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select inquiry type</option>
                    {inquiryTypes.map(type => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                  {errors.inquiryType && (
                    <p className="mt-1 text-sm text-red-600">{errors.inquiryType.message}</p>
                  )}
                </div>

                {watchedValues.inquiryType === 'programs' && (
                  <div>
                    <label htmlFor="program" className="block text-sm font-medium text-gray-700 mb-2">
                      Specific Program
                    </label>
                    <select
                      {...register('program')}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select a program</option>
                      {programs.map(program => (
                        <option key={program} value={program}>
                          {program}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Urgency Level *
                  </label>
                  <div className="space-y-2">
                    {[
                      { value: 'low', label: 'Low - General inquiry, no rush' },
                      { value: 'medium', label: 'Medium - Would like response within a few days' },
                      { value: 'high', label: 'High - Urgent, need response within 24 hours' }
                    ].map(option => (
                      <label key={option.value} className="flex items-center">
                        <input
                          {...register('urgency')}
                          type="radio"
                          value={option.value}
                          className="mr-2"
                        />
                        <span className="text-sm text-gray-700">{option.label}</span>
                      </label>
                    ))}
                  </div>
                  {errors.urgency && (
                    <p className="mt-1 text-sm text-red-600">{errors.urgency.message}</p>
                  )}
                </div>
              </div>
            )}

            {/* Step 3: Message */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Subject *
                  </label>
                  <input
                    {...register('subject')}
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Brief subject line for your message"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-sm text-red-600">{errors.subject.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    {...register('message')}
                    rows={6}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Please provide details about your inquiry..."
                  />
                  {errors.message && (
                    <p className="mt-1 text-sm text-red-600">{errors.message.message}</p>
                  )}
                  <p className="mt-1 text-sm text-gray-500">
                    {watchedValues.message?.length || 0}/2000 characters
                  </p>
                </div>
              </div>
            )}

            {/* Step 4: Preferences */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Contact Method *
                  </label>
                  <div className="space-y-2">
                    {[
                      { value: 'email', label: 'Email' },
                      { value: 'phone', label: 'Phone' },
                      { value: 'either', label: 'Either email or phone' }
                    ].map(option => (
                      <label key={option.value} className="flex items-center">
                        <input
                          {...register('preferredContact')}
                          type="radio"
                          value={option.value}
                          className="mr-2"
                        />
                        <span className="text-sm text-gray-700">{option.label}</span>
                      </label>
                    ))}
                  </div>
                  {errors.preferredContact && (
                    <p className="mt-1 text-sm text-red-600">{errors.preferredContact.message}</p>
                  )}
                </div>

                {(watchedValues.preferredContact === 'phone' || watchedValues.preferredContact === 'either') && (
                  <div>
                    <label htmlFor="bestTimeToCall" className="block text-sm font-medium text-gray-700 mb-2">
                      Best Time to Call
                    </label>
                    <input
                      {...register('bestTimeToCall')}
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="e.g., Weekdays 9am-5pm, Evenings after 6pm"
                    />
                  </div>
                )}

                <div className="space-y-4">
                  <label className="flex items-center">
                    <input
                      {...register('newsletter')}
                      type="checkbox"
                      className="mr-2"
                    />
                    <span className="text-sm text-gray-700">
                      Subscribe to our newsletter for updates on programs and events
                    </span>
                  </label>

                  <label className="flex items-start">
                    <input
                      {...register('privacyConsent')}
                      type="checkbox"
                      className="mr-2 mt-1"
                    />
                    <span className="text-sm text-gray-700">
                      I agree to the <a href="/privacy" className="text-blue-600 hover:underline">privacy policy</a> and 
                      consent to having my information stored and used to respond to my inquiry. *
                    </span>
                  </label>
                  {errors.privacyConsent && (
                    <p className="mt-1 text-sm text-red-600">{errors.privacyConsent.message}</p>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Error Display */}
        {submitError && (
          <div className="bg-red-50 border border-red-200 rounded-md p-4 flex items-center">
            <AlertCircle className="h-5 w-5 text-red-600 mr-2" />
            <span className="text-red-700">{submitError}</span>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between pt-6">
          <button
            type="button"
            onClick={prevStep}
            disabled={currentStep === 1}
            className={`
              flex items-center px-4 py-2 rounded-md transition-colors
              ${currentStep === 1 
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}
            `}
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            Previous
          </button>

          {currentStep < steps.length ? (
            <button
              type="button"
              onClick={nextStep}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              Next
              <ChevronRight className="w-4 h-4 ml-1" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={isSubmitting || !isValid}
              className={`
                flex items-center px-6 py-2 rounded-md transition-colors
                ${isSubmitting || !isValid
                  ? 'bg-gray-400 text-gray-200 cursor-not-allowed'
                  : 'bg-green-600 text-white hover:bg-green-700'}
              `}
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </>
              )}
            </button>
          )}
        </div>
      </form>
    </div>
  )
}