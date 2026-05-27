import { Metadata } from 'next'
import AboutClient from './AboutClient'

export const metadata: Metadata = {
  title: 'About Us - The Welfare Team Inc',
  description: 'Learn about our mission, values, and the impact we\'re making in communities across the country.',
}

export default function About() {
  return <AboutClient />
}
