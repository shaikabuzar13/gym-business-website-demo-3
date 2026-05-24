import { ExternalLink } from 'lucide-react';
import { GYM_INFO } from '../utils/constants';
import { useInView } from '../hooks/useInView';

const GoogleMap = () => {
  const [ref, isInView] = useInView();

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-100 ${
            isInView ? 'animate-fade-in-up' : 'opacity-0'
          }`}
        >
          <div className="relative">
            {/* Map Embed */}
            <iframe
              src={GYM_INFO.mapsEmbedUrl}
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="FITFOX STUDIO Location"
              className="w-full"
            ></iframe>
            
            {/* Overlay Button */}
            <a
              href={GYM_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-6 right-6 bg-white px-5 py-3 rounded-xl shadow-lg flex items-center gap-2 hover:bg-primary hover:text-white transition-all duration-300 font-semibold group"
            >
              <ExternalLink size={18} className="group-hover:rotate-12 transition-transform" />
              Open in Google Maps
            </a>

            {/* Location Badge */}
            <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg shadow-md">
              <p className="font-bold text-slate-900 text-sm">FITFOX STUDIO</p>
              <p className="text-xs text-slate-600 mt-1">Kurnool, Andhra Pradesh</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GoogleMap;
