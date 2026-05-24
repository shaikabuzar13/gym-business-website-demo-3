import { MessageCircle, Phone } from 'lucide-react';
import { WHATSAPP_URL, PHONE_NUMBER } from '../utils/constants';

const FloatingButtons = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {/* WhatsApp Button */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300"
        aria-label="Contact on WhatsApp"
      >
        <MessageCircle className="text-white" size={28} />
      </a>

      {/* Call Button */}
      <a
        href={`tel:${PHONE_NUMBER}`}
        className="w-14 h-14 bg-blue-500 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300"
        aria-label="Call now"
      >
        <Phone className="text-white" size={28} />
      </a>
    </div>
  );
};

export default FloatingButtons;
