import { TRAINERS } from '../utils/constants';
import { useInView } from '../hooks/useInView';

const Trainers = () => {
  const [ref, isInView] = useInView();

  return (
    <section id="trainers" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16" ref={ref}>
          <h2
            className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4 transition-all duration-700 ${
              isInView ? 'animate-fade-in-up' : 'opacity-0'
            }`}
          >
            Expert Trainers
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Meet our certified fitness professionals
          </p>
        </div>

        {/* Trainers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TRAINERS.map((trainer, index) => (
            <div
              key={trainer.name}
              className={`bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-center ${
                isInView ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Circular Image */}
              <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-blue-100 shadow-lg">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  loading="lazy"
                />
              </div>

              {/* Info */}
              <h3 className="text-xl font-bold text-slate-900 mb-1">{trainer.name}</h3>
              <p className="text-primary font-semibold mb-3">{trainer.role}</p>
              <p className="text-slate-600 text-sm leading-relaxed">{trainer.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trainers;
