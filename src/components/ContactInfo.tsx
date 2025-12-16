'use client'

import { Phone, Mail, MapPin, Clock, ExternalLink } from 'lucide-react'
import { motion } from 'framer-motion'

export interface ContactLocation {
  id: string
  name: string
  address: {
    street: string
    city: string
    state: string
    zipCode: string
    country?: string
  }
  phone: string
  email: string
  hours: {
    [key: string]: string
  }
  services?: string[]
  isMain?: boolean
}

interface ContactInfoProps {
  location: ContactLocation
  showServices?: boolean
  compact?: boolean
  className?: string
}

interface ContactInfoCardProps {
  locations: ContactLocation[]
  showAllServices?: boolean
  className?: string
}

interface QuickContactProps {
  phone: string
  email: string
  className?: string
}

// Individual contact information component
export function ContactInfo({ 
  location, 
  showServices = true, 
  compact = false, 
  className = '' 
}: ContactInfoProps) {
  const handlePhoneClick = () => {
    window.open(`tel:${location.phone}`, '_self')
  }

  const handleEmailClick = () => {
    window.open(`mailto:${location.email}`, '_self')
  }

  const handleAddressClick = () => {
    const addressString = `${location.address.street}, ${location.address.city}, ${location.address.state} ${location.address.zipCode}`
    const mapsUrl = `https://maps.google.com/?q=${encodeURIComponent(addressString)}`
    window.open(mapsUrl, '_blank')
  }

  const formatHours = (hours: { [key: string]: string }) => {
    const entries = Object.entries(hours)
    if (entries.length === 0) return 'Contact for hours'
    
    // Group consecutive days with same hours
    const grouped: { days: string; hours: string }[] = []
    let currentGroup: string[] = []
    let currentHours = ''
    
    entries.forEach(([day, dayHours], index) => {
      if (dayHours === currentHours && currentGroup.length > 0) {
        currentGroup.push(day)
      } else {
        if (currentGroup.length > 0) {
          grouped.push({
            days: currentGroup.length === 1 ? currentGroup[0] : `${currentGroup[0]}-${currentGroup[currentGroup.length - 1]}`,
            hours: currentHours
          })
        }
        currentGroup = [day]
        currentHours = dayHours
      }
      
      if (index === entries.length - 1) {
        grouped.push({
          days: currentGroup.length === 1 ? currentGroup[0] : `${currentGroup[0]}-${currentGroup[currentGroup.length - 1]}`,
          hours: currentHours
        })
      }
    })
    
    return grouped.map(group => `${group.days}: ${group.hours}`).join('\n')
  }

  if (compact) {
    return (
      <div className={`bg-white rounded-lg border border-gray-200 p-4 ${className}`}>
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-gray-900">{location.name}</h3>
          {location.isMain && (
            <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
              Main Office
            </span>
          )}
        </div>
        
        <div className="space-y-2 text-sm">
          <button
            onClick={handlePhoneClick}
            className="flex items-center text-blue-600 hover:text-blue-800 transition-colors"
          >
            <Phone className="h-4 w-4 mr-2" />
            {location.phone}
          </button>
          
          <button
            onClick={handleEmailClick}
            className="flex items-center text-blue-600 hover:text-blue-800 transition-colors"
          >
            <Mail className="h-4 w-4 mr-2" />
            {location.email}
          </button>
        </div>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-white rounded-lg shadow-lg border border-gray-200 p-6 ${className}`}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-gray-900">{location.name}</h3>
        {location.isMain && (
          <span className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">
            Main Office
          </span>
        )}
      </div>

      <div className="space-y-4">
        {/* Address */}
        <div className="flex items-start">
          <MapPin className="h-5 w-5 text-gray-400 mr-3 mt-0.5 flex-shrink-0" />
          <div>
            <button
              onClick={handleAddressClick}
              className="text-left text-gray-700 hover:text-blue-600 transition-colors group"
            >
              <div>{location.address.street}</div>
              <div>
                {location.address.city}, {location.address.state} {location.address.zipCode}
              </div>
              {location.address.country && location.address.country !== 'USA' && (
                <div>{location.address.country}</div>
              )}
              <ExternalLink className="h-4 w-4 inline ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          </div>
        </div>

        {/* Phone */}
        <div className="flex items-center">
          <Phone className="h-5 w-5 text-gray-400 mr-3 flex-shrink-0" />
          <button
            onClick={handlePhoneClick}
            className="text-blue-600 hover:text-blue-800 transition-colors font-medium"
          >
            {location.phone}
          </button>
        </div>

        {/* Email */}
        <div className="flex items-center">
          <Mail className="h-5 w-5 text-gray-400 mr-3 flex-shrink-0" />
          <button
            onClick={handleEmailClick}
            className="text-blue-600 hover:text-blue-800 transition-colors font-medium break-all"
          >
            {location.email}
          </button>
        </div>

        {/* Hours */}
        <div className="flex items-start">
          <Clock className="h-5 w-5 text-gray-400 mr-3 mt-0.5 flex-shrink-0" />
          <div className="text-gray-700">
            <div className="font-medium mb-1">Hours:</div>
            <pre className="text-sm whitespace-pre-line font-sans">
              {formatHours(location.hours)}
            </pre>
          </div>
        </div>

        {/* Services */}
        {showServices && location.services && location.services.length > 0 && (
          <div className="pt-4 border-t border-gray-200">
            <div className="font-medium text-gray-900 mb-2">Services Available:</div>
            <div className="flex flex-wrap gap-2">
              {location.services.map((service, index) => (
                <span
                  key={index}
                  className="bg-gray-100 text-gray-700 text-sm px-3 py-1 rounded-full"
                >
                  {service}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  )
}

// Contact information cards for multiple locations
export function ContactInfoCards({ 
  locations, 
  showAllServices = true, 
  className = '' 
}: ContactInfoCardProps) {
  return (
    <div className={`grid gap-6 ${className}`}>
      {locations.map((location, index) => (
        <motion.div
          key={location.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <ContactInfo 
            location={location} 
            showServices={showAllServices}
          />
        </motion.div>
      ))}
    </div>
  )
}

// Quick contact component for headers/footers
export function QuickContact({ phone, email, className = '' }: QuickContactProps) {
  const handlePhoneClick = () => {
    window.open(`tel:${phone}`, '_self')
  }

  const handleEmailClick = () => {
    window.open(`mailto:${email}`, '_self')
  }

  return (
    <div className={`flex items-center space-x-4 ${className}`}>
      <button
        onClick={handlePhoneClick}
        className="flex items-center text-sm text-gray-600 hover:text-blue-600 transition-colors"
        aria-label={`Call ${phone}`}
      >
        <Phone className="h-4 w-4 mr-1" />
        <span className="hidden sm:inline">{phone}</span>
      </button>
      
      <button
        onClick={handleEmailClick}
        className="flex items-center text-sm text-gray-600 hover:text-blue-600 transition-colors"
        aria-label={`Email ${email}`}
      >
        <Mail className="h-4 w-4 mr-1" />
        <span className="hidden sm:inline">{email}</span>
      </button>
    </div>
  )
}

// Contact information data - this would typically come from a CMS or API
export const defaultContactLocations: ContactLocation[] = [
  {
    id: 'main',
    name: 'The Welfare Team - Main Office',
    address: {
      street: '123 Community Drive',
      city: 'Springfield',
      state: 'IL',
      zipCode: '62701',
      country: 'USA'
    },
    phone: '(555) 123-4567',
    email: 'info@thewelfareteaminc.org',
    hours: {
      'Mon': '9:00 AM - 5:00 PM',
      'Tue': '9:00 AM - 5:00 PM',
      'Wed': '9:00 AM - 5:00 PM',
      'Thu': '9:00 AM - 5:00 PM',
      'Fri': '9:00 AM - 5:00 PM',
      'Sat': '10:00 AM - 2:00 PM',
      'Sun': 'Closed'
    },
    services: [
      'Housing Assistance',
      'Food Security',
      'Job Training',
      'Educational Support',
      'Healthcare Navigation',
      'Financial Literacy'
    ],
    isMain: true
  }
]