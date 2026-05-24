import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../utils/constants';
import { useInView } from '../hooks/useInView';

const Testimonials = () => {
  const [ref, isInView] = useInView();

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16" ref={ref}>
          <h2
            className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4 transition-all duration-700 ${
              isInView ? 'animate-fade-in-up' : 'opacity-0'
            }`}
          >
            What Our Members Say
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Real reviews from real members
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className={`bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative ${
                isInView ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Quote Icon */}
              <Quote className="absolute top-6 right-6 text-blue-100" size={40} />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, idx) => (
                  <Star key={idx} className="fill-yellow-400 text-yellow-400" size={20} />
                ))}
              </div>

              {/* Review */}
              <p className="text-slate-600 mb-6 leading-relaxed relative z-10">
                "{testimonial.review}"
              </p>

              {/* Author */}
              <div className="border-t border-slate-200 pt-4">
                <p className="font-bold text-slate-900">{testimonial.name}</p>
                <p className="text-sm text-slate-500">{testimonial.duration}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
