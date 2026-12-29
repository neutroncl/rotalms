import PaymentVerified, {
  type PaymentVerifiedMethod,
} from '@/components/courses/payment-verified'

export default async function CheckoutVerifiedPage({
  searchParams,
}: {
  searchParams: Promise<{ method?: string }>
}) {
  const { method } = await searchParams
  const paymentMethod: PaymentVerifiedMethod =
    method === 'crypto' ? 'crypto' : 'card'

  return <PaymentVerified method={paymentMethod} />
}
