import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const phoneNumber = '905551234567';
  const message = 'Merhaba, inşaat ve dekorasyon hizmetleriniz hakkında bilgi almak istiyorum.';
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-all duration-300 hover:scale-110 z-50 flex items-center gap-2 group"
      aria-label="WhatsApp ile iletişime geç"
    >
      <MessageCircle size={24} className="animate-pulse" />
      <span className="hidden sm:inline-block max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap font-medium">
        Bize Yazın
      </span>
    </a>
  );
}
