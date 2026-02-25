'use client'

import dynamic from 'next/dynamic'
import Breadcrumb from '@/components/Breadcrumb'
import { ContactInfoCards, defaultContactLocations } from '@/components/ContactInfo'
import { type ContactFormData } from '@/lib/validations/contact'

// Lazy load the contact form since it's below the fold
const ContactForm = dynamic(() => import('@/components/ContactForm'), {
  loading: () => <div className="animate-pulse h-96 bg-gray-200 rounded-lg" />,
  ssr: false // Form doesn't need SSR
})

export default function ContactClient() {
  const handleFormSubmit = async (data: ContactFormData) => {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.message || 'Failed to send message')
    }

    return response.json()
  }

  return (
    <div className="bg-white">
      {/* Breadcrumb */}
      <div className="mx-auto max-w-7xl px-6 pt-8 lg:px-8">
        <Breadcrumb />
      </div>
      
      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Contact Us
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Get in touch with us to learn more about our programs or to get involved. 
            Our enhanced contact form will help us better understand your needs.
          </p>
        </div>

        {/* Contact Information */}
        <div className="mx-auto mt-16 max-w-4xl">
          <ContactInfoCards 
            locations={defaultContactLocations}
            className="grid-cols-1"
          />
        </div>

        {/* Enhanced Contact Form */}
        <div className="mx-auto mt-16 max-w-2xl">
          <ContactForm onSubmit={handleFormSubmit} />
        </div>
      </div>
    </div>
  )
}
