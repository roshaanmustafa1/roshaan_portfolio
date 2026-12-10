// Central place for contact details used across the site.
export const WHATSAPP_NUMBER = '923134781894' // international format, no "+" or spaces
export const WHATSAPP_DISPLAY = '+92 313 4781894'

export const whatsappLink = (message = "Hi Roshaan, I found your portfolio and I'd like to discuss a project.") =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
