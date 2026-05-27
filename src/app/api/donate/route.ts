import { NextRequest, NextResponse } from 'next/server'

type PaymentMethod = 'card' | 'paypal' | 'zelle' | 'cashapp' | 'venmo' | 'bank'

interface DonationPayload {
  amount: number
  program: string
  frequency: 'one-time' | 'monthly'
  paymentMethod: PaymentMethod
}

const VALID_PAYMENT_METHODS: PaymentMethod[] = ['card', 'paypal', 'zelle', 'cashapp', 'venmo', 'bank']

export async function POST(request: NextRequest) {
  try {
    const body: DonationPayload = await request.json()
    const { amount, program, frequency, paymentMethod } = body

    // --- Validation ---
    if (!amount || typeof amount !== 'number' || amount <= 0) {
      return NextResponse.json({ message: 'A valid donation amount is required.' }, { status: 400 })
    }
    if (!['one-time', 'monthly'].includes(frequency)) {
      return NextResponse.json({ message: 'Invalid donation frequency.' }, { status: 400 })
    }
    if (!VALID_PAYMENT_METHODS.includes(paymentMethod)) {
      return NextResponse.json({ message: 'Invalid payment method.' }, { status: 400 })
    }

    // --- Route to payment processor ---

    if (paymentMethod === 'card') {
      // ── Stripe ──────────────────────────────────────────────────────────────
      // import Stripe from 'stripe'
      // const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: '2023-10-16' })
      // const session = await stripe.checkout.sessions.create({
      //   payment_method_types: ['card'],
      //   mode: frequency === 'monthly' ? 'subscription' : 'payment',
      //   line_items: [{
      //     price_data: {
      //       currency: 'usd',
      //       product_data: { name: `Donation – ${program}` },
      //       unit_amount: amount * 100,
      //       ...(frequency === 'monthly' && { recurring: { interval: 'month' } }),
      //     },
      //     quantity: 1,
      //   }],
      //   success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/donate?success=true`,
      //   cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/donate`,
      //   metadata: { program, frequency },
      // })
      // return NextResponse.json({ checkoutUrl: session.url })
    }

    if (paymentMethod === 'paypal') {
      // ── PayPal Orders API ────────────────────────────────────────────────────
      // const auth = Buffer.from(`${process.env.PAYPAL_CLIENT_ID}:${process.env.PAYPAL_SECRET}`).toString('base64')
      // const tokenRes = await fetch('https://api-m.paypal.com/v1/oauth2/token', {
      //   method: 'POST',
      //   headers: { Authorization: `Basic ${auth}`, 'Content-Type': 'application/x-www-form-urlencoded' },
      //   body: 'grant_type=client_credentials',
      // })
      // const { access_token } = await tokenRes.json()
      // const orderRes = await fetch('https://api-m.paypal.com/v2/checkout/orders', {
      //   method: 'POST',
      //   headers: { Authorization: `Bearer ${access_token}`, 'Content-Type': 'application/json' },
      //   body: JSON.stringify({
      //     intent: 'CAPTURE',
      //     purchase_units: [{ amount: { currency_code: 'USD', value: amount.toFixed(2) }, description: `Donation – ${program}` }],
      //     application_context: {
      //       return_url: `${process.env.NEXT_PUBLIC_BASE_URL}/donate?success=true`,
      //       cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/donate`,
      //     },
      //   }),
      // })
      // const order = await orderRes.json()
      // const approveLink = order.links.find((l: any) => l.rel === 'approve')
      // return NextResponse.json({ checkoutUrl: approveLink.href })
    }

    // ── Manual payments (Zelle, Cash App, Venmo, Bank Transfer) ─────────────
    // These are handled client-side by showing payment details.
    // Here we just log/record the donor's intent and send a confirmation email.
    //
    // Example with SendGrid:
    // import sgMail from '@sendgrid/mail'
    // sgMail.setApiKey(process.env.SENDGRID_API_KEY!)
    // await sgMail.send({
    //   to: 'donations@thewelfareteaminc.org',
    //   from: 'noreply@thewelfareteaminc.org',
    //   subject: `New ${paymentMethod} donation intent: $${amount}`,
    //   text: `Program: ${program}\nFrequency: ${frequency}\nAmount: $${amount}\nMethod: ${paymentMethod}`,
    // })

    console.log('Donation recorded:', { amount, program, frequency, paymentMethod })

    return NextResponse.json(
      { success: true, message: 'Donation recorded successfully.', data: { amount, program, frequency, paymentMethod } },
      { status: 200 }
    )
  } catch (error) {
    console.error('Donation API error:', error)
    return NextResponse.json({ message: 'An unexpected error occurred. Please try again.' }, { status: 500 })
  }
}
