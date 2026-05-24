import { Phone, MapPin, MessageCircle, ExternalLink } from 'lucide-react';
import { GYM_INFO, PHONE_NUMBER, WHATSAPP_URL } from '../utils/constants';
import { useInView } from '../hooks/useInView';
import ContactForm from './ContactForm';

const Contact = () => {
  const [ref, isInView] = useInView();

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16" ref={ref}>
          <h2
            className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4 transition-all duration-700 ${
              isInView ? 'animate-fade-in-up' : 'opacity-0'
            }`}
          >
            Contact Us
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Get in touch and start your fitness journey today
          </p>
        </div>

        {/* Contact Info Cards */}
        <div
          className={`grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 ${
            isInView ? 'animate-fade-in-up' : 'opacity-0'
          }`}
          style={{ animationDelay: '0.2s' }}
        >
          {/* Phone Card */}
          <a
            href={`tel:${PHONE_NUMBER}`}
            className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl border border-slate-100 transition-all duration-300 hover:-translate-y-1 group"
          >
            <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary transition-colors">
              <Phone className="text-primary group-hover:text-white transition-colors" size={28} />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Phone</h3>
            <p className="text-slate-600">{PHONE_NUMBER}</p>
            <p className="text-sm text-primary mt-2 font-medium">Click to call →</p>
          </a>

          {/* Address Card */}
          <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl border border-slate-100 transition-all duration-300 hover:-translate-y-1 group">
            <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-4">
              <MapPin className="text-primary" size={28} />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Address</h3>
            <p className="text-slate-600 text-sm leading-relaxed">{GYM_INFO.address}</p>
          </div>

          {/* WhatsApp Card */}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl border border-slate-100 transition-all duration-300 hover:-translate-y-1 group"
          >
            <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-green-500 transition-colors">
              <MessageCircle className="text-green-600 group-hover:text-white transition-colors" size={28} />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">WhatsApp</h3>
            <p className="text-slate-600">Chat with us directly</p>
            <p className="text-sm text-green-600 mt-2 font-medium">Send message →</p>
          </a>
        </div>

        {/* Contact Form Section */}
        <div
          className={`max-w-3xl mx-auto ${
            isInView ? 'animate-fade-in-up' : 'opacity-0'
          }`}
          style={{ animationDelay: '0.3s' }}
        >
          <ContactForm />
        </div>
      </div>
    </section>
  );
};

export default Contact;
