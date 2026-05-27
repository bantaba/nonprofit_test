'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Heart, CreditCard, CheckCircle, Loader2 } from 'lucide-react'

interface DonationModalProps {
  isOpen: boolean
  onClose: () => void
}

const presetAmounts = [10, 25, 50, 100, 250, 500]

type Step = 'amount' | 'details' | 'success'

export default function DonationModal({ isOpen, onClose }: DonationModalProps) {
  const [step, setStep] = useState<Step>('amount')
  const [selectedAmount, setSelectedAmount] = useState<number | null>(25)
  const [customAmount, setCustomAmount] = useState('')
  const [isRecurring, setIsRecurring] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  })

  const donationAmount = customAmount ? parseFloat(customAmount) : selectedAmount

  const handleAmountNext = () => {
    if (donationAmount && donationAmount > 0) setStep('details')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Boilerplate: replace with real payment processor (Stripe, PayPal, etc.)
    await new Promise(resolve => setTimeout(resolve, 1500))

    // TODO: integrate payment gateway
    // const result = await stripe.confirmPayment({ ... })

    setIsLoading(false)
    setStep('success')
  }

  const handleClose = () => {
    onClose()
    // Reset after animation completes
    setTimeout(() => {
      setStep('amount')
      setSelectedAmount(25)
      setCustomAmount('')
      setIsRecurring(false)
      setForm({ firstName: '', lastName: '', email: '', cardNumber: '', expiry: '', cvv: '' })
    }, 300)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={e => e.stopPropagation()}
          >
            <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden">
              {/* Header */}
              <div className="bg-primary-600 px-6 py-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Heart className="h-6 w-6 text-white" />
                  <h2 className="text-xl font-bold text-white">Make a Donation</h2>
                </div>
                <button
                  onClick={handleClose}
                  className="text-white/80 hover:text-white transition-colors"
                  aria-label="Close"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-6">
                {/* Step 1: Choose amount */}
                {step === 'amount' && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <p className="text-gray-600 mb-6">
                      Your donation helps us provide education, housing, food, and healthcare to those in need.
                    </p>

                    {/* Recurring toggle */}
                    <div className="flex items-center gap-3 mb-6 p-3 bg-gray-50 rounded-lg">
                      <button
                        onClick={() => setIsRecurring(false)}
                        className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors ${
                          !isRecurring ? 'bg-white shadow text-gray-900' : 'text-gray-500'
                        }`}
                      >
                        One-time
                      </button>
                      <button
                        onClick={() => setIsRecurring(true)}
                        className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors ${
                          isRecurring ? 'bg-white shadow text-gray-900' : 'text-gray-500'
                        }`}
                      >
                        Monthly
                      </button>
                    </div>

                    {/* Preset amounts */}
                    <div className="grid grid-cols-3 gap-3 mb-4">
                      {presetAmounts.map(amount => (
                        <button
                          key={amount}
                          onClick={() => { setSelectedAmount(amount); setCustomAmount('') }}
                          className={`py-3 rounded-lg text-sm font-semibold border-2 transition-colors ${
                            selectedAmount === amount && !customAmount
                              ? 'border-primary-600 bg-primary-50 text-primary-700'
                              : 'border-gray-200 text-gray-700 hover:border-primary-300'
                          }`}
                        >
                          ${amount}
                        </button>
                      ))}
                    </div>

                    {/* Custom amount */}
                    <div className="relative mb-6">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-medium">$</span>
                      <input
                        type="number"
                        placeholder="Custom amount"
                        value={customAmount}
                        onChange={e => { setCustomAmount(e.target.value); setSelectedAmount(null) }}
                        className="w-full pl-8 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary-500 focus:outline-none text-sm"
                        min="1"
                      />
                    </div>

                    <button
                      onClick={handleAmountNext}
                      disabled={!donationAmount || donationAmount <= 0}
                      className="w-full py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      Continue — ${donationAmount || 0}{isRecurring ? '/mo' : ''}
                    </button>
                  </motion.div>
                )}

                {/* Step 2: Payment details */}
                {step === 'details' && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <div className="flex items-center gap-2 mb-6 p-3 bg-primary-50 rounded-lg">
                      <Heart className="h-4 w-4 text-primary-600" />
                      <span className="text-sm font-medium text-primary-700">
                        Donating ${donationAmount}{isRecurring ? '/month' : ''}
                      </span>
                      <button
                        onClick={() => setStep('amount')}
                        className="ml-auto text-xs text-primary-600 underline"
                      >
                        Change
                      </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-1">First name</label>
                          <input
                            required
                            value={form.firstName}
                            onChange={e => setForm(f => ({ ...f, firstName: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:border-primary-500 focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-1">Last name</label>
                          <input
                            required
                            value={form.lastName}
                            onChange={e => setForm(f => ({ ...f, lastName: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:border-primary-500 focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Email</label>
                        <input
                          type="email"
                          required
                          value={form.email}
                          onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:border-primary-500 focus:outline-none"
                        />
                      </div>

                      {/* Card fields — replace with Stripe Elements in production */}
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">
                          <CreditCard className="inline h-3 w-3 mr-1" />
                          Card number
                        </label>
                        <input
                          required
                          placeholder="1234 5678 9012 3456"
                          value={form.cardNumber}
                          onChange={e => setForm(f => ({ ...f, cardNumber: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:border-primary-500 focus:outline-none"
                          maxLength={19}
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-1">Expiry</label>
                          <input
                            required
                            placeholder="MM / YY"
                            value={form.expiry}
                            onChange={e => setForm(f => ({ ...f, expiry: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:border-primary-500 focus:outline-none"
                            maxLength={7}
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-1">CVV</label>
                          <input
                            required
                            placeholder="123"
                            value={form.cvv}
                            onChange={e => setForm(f => ({ ...f, cvv: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:border-primary-500 focus:outline-none"
                            maxLength={4}
                          />
                        </div>
                      </div>

                      <p className="text-xs text-gray-400 flex items-center gap-1">
                        🔒 Payments are encrypted and secure.
                        {/* TODO: replace card fields with Stripe Elements for PCI compliance */}
                      </p>

                      <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-500 disabled:opacity-70 transition-colors flex items-center justify-center gap-2"
                      >
                        {isLoading ? (
                          <><Loader2 className="h-4 w-4 animate-spin" /> Processing...</>
                        ) : (
                          <>Donate ${donationAmount}{isRecurring ? '/month' : ''}</>
                        )}
                      </button>
                    </form>
                  </motion.div>
                )}

                {/* Step 3: Success */}
                {step === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-6"
                  >
                    <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Thank You!</h3>
                    <p className="text-gray-600 mb-2">
                      Your {isRecurring ? 'monthly ' : ''}donation of <strong>${donationAmount}</strong> has been received.
                    </p>
                    <p className="text-sm text-gray-500 mb-6">
                      A confirmation will be sent to {form.email || 'your email'}.
                    </p>
                    <button
                      onClick={handleClose}
                      className="px-6 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-500 transition-colors"
                    >
                      Close
                    </button>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
