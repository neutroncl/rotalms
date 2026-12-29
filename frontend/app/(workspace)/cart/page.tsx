import CartCheckout, {
  type CartModal,
  type PaymentMethodTab,
} from '@/components/courses/cart-checkout'

export default async function CartPage({
  searchParams,
}: {
  searchParams: Promise<{ method?: string; modal?: string }>
}) {
  const { method, modal } = await searchParams
  const paymentMethod: PaymentMethodTab = method === 'cart' ? 'cart' : 'crypto'
  const activeModal: CartModal | null =
    modal === 'add-card' || modal === 'crypto-qr' ? modal : null

  return (
    <CartCheckout defaultMethod={paymentMethod} defaultModal={activeModal} />
  )
}
