import { Metadata } from 'next'
import DonateClient from './DonateClient'

export const metadata: Metadata = {
  title: 'Donate - The Welfare Team Inc',
  description: 'Support our mission by making a donation. Every contribution helps us serve more families in need.',
}

export default function Donate() {
  return <DonateClient />
}
