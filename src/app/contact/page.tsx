import { Metadata } from 'next'
import ContactClient from './ContactClient'

export const metadata: Metadata = {
  title: 'Contact Us - The Welfare Team Inc',
  description: 'Get in touch with us to learn more about our programs or to get involved.',
}

export default function Contact() {
  return <ContactClient />
}
