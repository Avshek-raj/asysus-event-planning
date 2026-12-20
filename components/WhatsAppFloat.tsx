import { MessageCircle } from 'lucide-react';
import { waLink } from '@/lib/utils';

export default function WhatsAppFloat({ whatsappNumber, agencyName }: { whatsappNumber: string; agencyName: string }) {
  return (
    <a
      href={waLink(whatsappNumber, `Namaste ${agencyName}! I found you on your website and would like to plan an event.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-green-700 p-4 text-white shadow-lg transition-colors hover:bg-green-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 md:px-5 md:py-3"
    >
      <MessageCircle aria-hidden className="h-6 w-6" />
      <span className="hidden text-sm font-semibold md:inline">Chat on WhatsApp</span>
    </a>
  );
}
