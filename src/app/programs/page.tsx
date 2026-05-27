import { Metadata } from 'next'
import ProgramsClient from './ProgramsClient'

export const metadata: Metadata = {
  title: 'Our Programs - The Welfare Team Inc',
  description: 'Explore our comprehensive community programs covering education, housing, food security, and healthcare.',
}

export default function Programs() {
  return <ProgramsClient />
}
