import { MessageCircle } from 'lucide-react'
import { BRANDING } from '../constants/branding'

export default function WhatsAppButton() {
  const whatsappUrl = `https://wa.me/${BRANDING.whatsapp}?text=Hi! I'm interested in your products/services.`

  return (
    // <a
    //   href={whatsappUrl}
    //   target="_blank"
    //   rel="noopener noreferrer"
    //   className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] text-white px-5 py-3.5 rounded-full shadow-2xl hover:bg-[#20bd5a] transition-all duration-300 hover:scale-105 animate-pulse-glow group"
    //   aria-label="Chat on WhatsApp"
    // >
    //   <MessageCircle className="w-6 h-6" />
    //   <span className="hidden sm:inline font-semibold text-sm">Chat with us</span>
    // </a>
    <div>
      
    </div>
  )
}
