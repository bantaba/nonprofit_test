'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, CheckCircle, AlertCircle, Loader2, CreditCard, Smartphone, Building2, Copy, Check } from 'lucide-react'

const PRESET_AMOUNTS = [25, 50, 100, 250, 500]

const PROGRAMS = [
  { id: 'general', label: 'Where Most Needed' },
  { id: 'education', label: 'Education Support' },
  { id: 'housing', label: 'Housing Assistance' },
  { id: 'food', label: 'Food Security' },
  { id: 'healthcare', label: 'Healthcare Access' },
]

type PaymentMethod = 'card' | 'paypal' | 'zelle' | 'cashapp' | 'venmo' | 'bank'
type DonationStatus = 'idle' | 'loading' | 'success' | 'error'

const PAYMENT_METHODS: { id: PaymentMethod; label: string; icon: string; description: string }[] = [
  { id: 'card',    label: 'Credit / Debit Card', icon: '💳', description: 'Visa, Mastercard, Amex, Discover' },
  { id: 'paypal',  label: 'PayPal',              icon: '🅿️', description: 'Pay with your PayPal account' },
  { id: 'zelle',   label: 'Zelle',               icon: '⚡', description: 'Instant bank transfer' },
  { id: 'cashapp', label: 'Cash App',            icon: '💚', description: 'Pay with $Cashtag' },
  { id: 'venmo',   label: 'Venmo',               icon: '💙', description: 'Pay with @handle' },
  { id: 'bank',    label: 'Bank Transfer (ACH)', icon: '🏦', description: 'Direct from your bank account' },
]

// Boilerplate payment details — replace with real values
const PAYMENT_DETAILS: Record<string, { label: string; value: string; note?: string }[]> = {
  zelle:   [{ label: 'Zelle Email', value: 'donate@thewelfareteaminc.org', note: 'Include your name and program in the memo' }],
  cashapp: [{ label: 'Cash App', value: '$WelfareTeamInc', note: 'Include your name and program in the note' }],
  venmo:   [{ label: 'Venmo', value: '@WelfareTeam-Inc', note: 'Set payment to "Public" and include program in note' }],
  bank:    [
    { label: 'Bank Name',       value: 'First Community Bank' },
    { label: 'Account Name',    value: 'The Welfare Team Inc' },
    { label: 'Routing Number',  value: '021000021' },
    { label: 'Account Number',  value: '1234567890' },
    { label: 'Account Type',    value: 'Checking' },
  ],
}

function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    navigator.clipboard.writeText(value)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <button onClick={copy} className="ml-2 text-gray-400 hover:text-gray-600 transition-colors" title="Copy">
      {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
    </button>
  )
}

export default function DonateClient() {
  const [amount, setAmount] = useState<number | ''>('')
  const [customAmount, setCustomAmount] = useState('')
  const [program, setProgram] = useState('general')
  const [frequency, setFrequency] = useState<'one-time' | 'monthly'>('one-time')
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card')
  const [status, setStatus] = useState<DonationStatus>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const selectedAmount = amount !== '' ? amount : Number(customAmount) || 0
  const isOnlinePayment = paymentMethod === 'card' || paymentMethod === 'paypal'
  const isManualPayment = ['zelle', 'cashapp', 'venmo', 'bank'].includes(paymentMethod)

  const handlePreset = (value: number) => { setAmount(value); setCustomAmount('') }
  const handleCustom = (value: string) => { setCustomAmount(value); setAmount('') }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (selectedAmount <= 0) return

    setStatus('loading')
    setErrorMessage('')

    try {
      const response = await fetch('/api/donate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: selectedAmount, program, frequency, paymentMethod }),
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Donation failed. Please try again.')

      // Redirect to payment processor checkout (e.g. Stripe, PayPal)
      if (data.checkoutUrl) {
        window.location.href = data.checkoutUrl
        return
      }

      setStatus('success')
    } catch (err) {
      setStatus('error')
      setErrorMessage(err instanceof Error ? err.message : 'Something went wrong.')
    }
  }

  if (status === 'success') {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Thank You!</h1>
          <p className="text-lg text-gray-600 mb-8">
            Your {frequency === 'monthly' ? 'monthly ' : ''}donation of ${selectedAmount} has been received.
            You're making a real difference in our community.
          </p>
          <a href="/" className="rounded-md bg-primary-600 px-6 py-3 text-sm font-semibold text-white hover:bg-primary-500">
            Back to Home
          </a>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="bg-white">
      {/* Hero */}
      <div className="bg-primary-600 px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex justify-center mb-6">
            <Heart className="h-12 w-12 text-white" />
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Make a Difference Today
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="mt-6 text-lg leading-8 text-primary-100">
            Your generosity directly funds programs that change lives. Every dollar goes toward
            education, housing, food security, and healthcare for those who need it most.
          </motion.p>
        </div>
      </div>

      {/* Form */}
      <div className="mx-auto max-w-2xl px-6 py-16 lg:px-8">
        <form onSubmit={handleSubmit} className="space-y-8">

          {/* Frequency */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-3">Donation Frequency</label>
            <div className="grid grid-cols-2 gap-3">
              {(['one-time', 'monthly'] as const).map((f) => (
                <button key={f} type="button" onClick={() => setFrequency(f)}
                  className={`rounded-lg border-2 px-4 py-3 text-sm font-semibold transition-colors ${
                    frequency === f ? 'border-primary-600 bg-primary-50 text-primary-700' : 'border-gray-200 text-gray-700 hover:border-gray-300'
                  }`}>
                  {f === 'one-time' ? 'One-Time' : 'Monthly'}
                </button>
              ))}
            </div>
          </div>

          {/* Amount */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-3">Select Amount</label>
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 mb-3">
              {PRESET_AMOUNTS.map((preset) => (
                <button key={preset} type="button" onClick={() => handlePreset(preset)}
                  className={`rounded-lg border-2 px-3 py-3 text-sm font-semibold transition-colors ${
                    amount === preset ? 'border-primary-600 bg-primary-50 text-primary-700' : 'border-gray-200 text-gray-700 hover:border-gray-300'
                  }`}>
                  ${preset}
                </button>
              ))}
            </div>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-medium">$</span>
              <input type="number" min="1" placeholder="Custom amount" value={customAmount}
                onChange={(e) => handleCustom(e.target.value)}
                className="w-full rounded-lg border border-gray-300 pl-7 pr-4 py-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500" />
            </div>
          </div>

          {/* Program */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-3">Designate Your Gift</label>
            <select value={program} onChange={(e) => setProgram(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500">
              {PROGRAMS.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
            </select>
          </div>

          {/* Payment Method */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-3">Payment Method</label>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {PAYMENT_METHODS.map((method) => (
                <button key={method.id} type="button" onClick={() => setPaymentMethod(method.id)}
                  className={`rounded-lg border-2 px-3 py-3 text-left transition-colors ${
                    paymentMethod === method.id ? 'border-primary-600 bg-primary-50' : 'border-gray-200 hover:border-gray-300'
                  }`}>
                  <span className="text-xl block mb-1">{method.icon}</span>
                  <span className={`text-sm font-semibold block ${paymentMethod === method.id ? 'text-primary-700' : 'text-gray-900'}`}>
                    {method.label}
                  </span>
                  <span className="text-xs text-gray-500">{method.description}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Manual payment instructions */}
          <AnimatePresence>
            {isManualPayment && PAYMENT_DETAILS[paymentMethod] && (
              <motion.div
                key={paymentMethod}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="rounded-xl border border-gray-200 bg-gray-50 p-5 space-y-3"
              >
                <p className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                  <Smartphone className="h-4 w-4 text-primary-600" />
                  Send your donation to:
                </p>
                {PAYMENT_DETAILS[paymentMethod].map((detail) => (
                  <div key={detail.label} className="flex items-center justify-between">
                    <div>
                      <span className="text-xs text-gray-500 block">{detail.label}</span>
                      <span className="text-sm font-medium text-gray-900">{detail.value}</span>
                    </div>
                    <CopyButton value={detail.value} />
                  </div>
                ))}
                {PAYMENT_DETAILS[paymentMethod][0]?.note && (
                  <p className="text-xs text-amber-700 bg-amber-50 rounded-lg px-3 py-2 border border-amber-200">
                    📝 {PAYMENT_DETAILS[paymentMethod][0].note}
                  </p>
                )}
                <p className="text-xs text-gray-500 pt-1">
                  After sending, click "Confirm Donation" below so we can acknowledge your gift.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Error */}
          {status === 'error' && (
            <div className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
              <AlertCircle className="h-4 w-4 flex-shrink-0" />
              {errorMessage}
            </div>
          )}

          {/* Submit */}
          <button type="submit" disabled={selectedAmount <= 0 || status === 'loading'}
            className="w-full rounded-lg bg-primary-600 px-6 py-4 text-base font-semibold text-white hover:bg-primary-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-colors">
            {status === 'loading' ? (
              <><Loader2 className="h-5 w-5 animate-spin" /> Processing...</>
            ) : isManualPayment ? (
              <><Check className="h-5 w-5" /> Confirm Donation of ${selectedAmount || '—'}</>
            ) : (
              <><Heart className="h-5 w-5" />
                {frequency === 'monthly' ? `Donate $${selectedAmount || '—'}/month` : `Donate $${selectedAmount || '—'}`}
              </>
            )}
          </button>

          <p className="text-center text-xs text-gray-500">
            The Welfare Team Inc is a registered 501(c)(3) nonprofit. Your donation may be tax-deductible.
          </p>
        </form>
      </div>
    </div>
  )
}
