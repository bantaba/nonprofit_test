import { Metadata } from 'next'
import TestimonialsClient from './TestimonialsClient'

export const metadata: Metadata = {
  title: 'Stories of Impact - The Welfare Team Inc',
  description: 'Real stories from real people whose lives have been touched by our programs.',
}

export default function Testimonials() {
  return <TestimonialsClient />
}
