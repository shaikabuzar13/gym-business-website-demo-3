import { MessageCircle } from 'lucide-react';
import { WHATSAPP_URL } from '../utils/constants';

const CTASection = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-500 to-cyan-400">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
          Start Your Fitness Journey Today
        </h2>
        <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
          Join hundreds of satisfied members and transform your life with expert guidance
        </p>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-white text-primary px-10 py-5 rounded-full font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
        >
          <MessageCircle size={24} />
          Join via WhatsApp
        </a>
      </div>
    </section>
  );
};

export default CTASection;
