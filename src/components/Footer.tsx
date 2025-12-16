'use client'

import Link from 'next/link'
import { Heart, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'
import { Container } from '@/components/ui'
import { formatPhoneNumber } from '@/lib/utils'
import { QuickContact } from '@/components/ContactInfo'
import { BaseComponentProps, NavigationItem, SocialLink, ContactInfo } from '@/types'

const defaultNavigation: NavigationItem[] = [
  { name: 'About', href: '/about' },
  { name: 'Programs', href: '/programs' },
  { name: 'Announcements', href: '/announcements' },
  { name: 'Testimonials', href: '/testimonials' },
  { name: 'Contact', href: '/contact' },
];

const defaultSocialLinks: SocialLink[] = [
  { name: 'Facebook', href: '#', icon: Facebook },
  { name: 'Instagram', href: '#', icon: Instagram },
  { name: 'Twitter', href: '#', icon: Twitter },
  { name: 'LinkedIn', href: '#', icon: Linkedin },
];

const defaultContactInfo: ContactInfo = {
  email: 'info@welfareteam.org',
  phone: '+1 (555) 123-4567',
  address: {
    street: '123 Community Street',
    city: 'City',
    state: 'State',
    zipCode: '12345'
  }
};

const defaultPrograms = [
  { name: 'Education Support', href: '/programs' },
  { name: 'Housing Assistance', href: '/programs' },
  { name: 'Food Security', href: '/programs' },
  { name: 'Healthcare Access', href: '/programs' },
];

interface FooterProps extends BaseComponentProps {
  navigation?: NavigationItem[];
  socialLinks?: SocialLink[];
  contactInfo?: ContactInfo;
  programs?: NavigationItem[];
  logo?: {
    text: string;
    href: string;
    icon?: React.ComponentType<{ className?: string }>;
  };
  description?: string;
  copyrightText?: string;
}

/**
 * Footer component with customizable navigation, contact info, and social links
 */
export default function Footer({
  navigation = defaultNavigation,
  socialLinks = defaultSocialLinks,
  contactInfo = defaultContactInfo,
  programs = defaultPrograms,
  logo = {
    text: "The Welfare Team",
    href: "/",
    icon: Heart
  },
  description = "Making a difference in communities through innovative programs and sustainable initiatives that create lasting positive impact.",
  copyrightText = "© 2024 The Welfare Team Inc. All rights reserved.",
  className
}: FooterProps) {
  return (
    <footer className={`bg-gray-900 ${className || ''}`} aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <Container className="pb-8 pt-16 sm:pt-24 lg:pt-32">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8">
            <div className="flex items-center space-x-2">
              {logo.icon && <logo.icon className="h-8 w-8 text-primary-400" />}
              <span className="text-xl font-bold text-white">{logo.text}</span>
            </div>
            <p className="text-sm leading-6 text-gray-300">
              {description}
            </p>
            <div className="flex space-x-6">
              {socialLinks.map((item) => (
                <a key={item.name} href={item.href} className="text-gray-400 hover:text-gray-300">
                  <span className="sr-only">{item.name}</span>
                  <item.icon className="h-6 w-6" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
          <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold leading-6 text-white">Navigation</h3>
                <ul role="list" className="mt-6 space-y-4">
                  {navigation.map((item) => (
                    <li key={item.name}>
                      <Link href={item.href} className="text-sm leading-6 text-gray-300 hover:text-white">
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="text-sm font-semibold leading-6 text-white">Programs</h3>
                <ul role="list" className="mt-6 space-y-4">
                  {programs.map((program) => (
                    <li key={program.name}>
                      <Link href={program.href} className="text-sm leading-6 text-gray-300 hover:text-white">
                        {program.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-1 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold leading-6 text-white">Contact Info</h3>
                <ul role="list" className="mt-6 space-y-4">
                  <li className="flex items-center space-x-2">
                    <Mail className="h-4 w-4 text-gray-400" />
                    <a 
                      href={`mailto:${contactInfo.email}`}
                      className="text-sm leading-6 text-gray-300 hover:text-white"
                    >
                      {contactInfo.email}
                    </a>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Phone className="h-4 w-4 text-gray-400" />
                    <a 
                      href={`tel:${contactInfo.phone}`}
                      className="text-sm leading-6 text-gray-300 hover:text-white"
                    >
                      {formatPhoneNumber(contactInfo.phone)}
                    </a>
                  </li>
                  <li className="flex items-start space-x-2">
                    <MapPin className="h-4 w-4 text-gray-400 mt-0.5" />
                    <span className="text-sm leading-6 text-gray-300">
                      {contactInfo.address.street}<br />
                      {contactInfo.address.city}, {contactInfo.address.state} {contactInfo.address.zipCode}
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-16 border-t border-white/10 pt-8 sm:mt-20 lg:mt-24">
          <p className="text-xs leading-5 text-gray-400">
            {copyrightText}
          </p>
        </div>
      </Container>
    </footer>
  )
}