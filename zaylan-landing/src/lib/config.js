// Zaylan business contact and ordering configuration.
// WhatsApp number uses country code first, without +, spaces or punctuation.
export const WHATSAPP_NUMBER = '919016614068'
export const INSTAGRAM_URL = 'https://www.instagram.com/zaylan.in'

const generalMessage = `Hi Zaylan 👋

I’d like to place an order for your desserts.
Please share today's availability and delivery options.

Thank you!`

export function openWhatsApp(message = generalMessage) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
  window.open(url, '_blank', 'noopener,noreferrer')
}

export function orderProduct(product) {
  openWhatsApp(`Hi Zaylan 👋

I’d like to order *${product.categoryLabel} – ${product.name}* for *₹${product.price}*.

Please confirm availability and share the delivery options.

Thank you!`)
}

export function askAddress(branch) {
  openWhatsApp(`Hi Zaylan 👋

Could you please share the address and location of ${branch}?

Thank you!`)
}
