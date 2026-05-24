import { Clock, CheckCircle2, XCircle } from 'lucide-react';
import { GYM_INFO } from '../utils/constants';
import { useInView } from '../hooks/useInView';

const GymTimings = () => {
  const [ref, isInView] = useInView();

  const timings = [
    { day: 'Monday', morning: '6:00 AM – 12:00 AM', evening: '5:00 PM – 8:30 PM', isClosed: false },
    { day: 'Tuesday', morning: '6:00 AM – 12:00 AM', evening: '5:00 PM – 8:30 PM', isClosed: false },
    { day: 'Wednesday', morning: '6:00 AM – 12:00 AM', evening: '5:00 PM – 8:30 PM', isClosed: false },
    { day: 'Thursday', morning: '6:00 AM – 12:00 AM', evening: '5:00 PM – 8:30 PM', isClosed: false },
    { day: 'Friday', morning: '6:00 AM – 12:00 AM', evening: '5:00 PM – 8:30 PM', isClosed: false },
    { day: 'Saturday', morning: '6:00 AM – 12:00 AM', evening: '5:00 PM – 8:30 PM', isClosed: false },
    { day: 'Sunday', time: 'Closed', isClosed: true },
  ];

  const getCurrentDay = () => {
    const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const today = days[new Date().getDay()];
    return today;
  };

  const currentDay = getCurrentDay();

  return (
    <section id="timings" className="py-16 bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12" ref={ref}>
          <h2
            className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4 transition-all duration-700 ${
              isInView ? 'animate-fade-in-up' : 'opacity-0'
            }`}
          >
            Gym Timings
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Plan your workout schedule according to our operating hours
          </p>
        </div>

        {/* Timings Grid */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto ${
            isInView ? 'animate-fade-in-up' : 'opacity-0'
          }`}
          style={{ animationDelay: '0.2s' }}
        >
          {timings.map((item, index) => {
            const isToday = item.day.toLowerCase() === currentDay;
            return (
              <div
                key={item.day}
                className={`bg-white rounded-xl p-5 shadow-md hover:shadow-lg transition-all duration-300 border-2 ${
                  isToday
                    ? 'border-primary bg-blue-50'
                    : 'border-transparent'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-slate-900">{item.day}</h3>
                  {isToday && (
                    <span className="text-xs font-semibold bg-primary text-white px-2 py-1 rounded-full">
                      Today
                    </span>
                  )}
                </div>
                <div className="space-y-2">
                  {item.isClosed ? (
                    <div className="flex items-center gap-2">
                      <XCircle className="text-red-500 flex-shrink-0" size={18} />
                      <span className="text-sm font-medium text-red-600">
                        {item.time}
                      </span>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="text-green-500 flex-shrink-0" size={16} />
                        <span className="text-sm font-medium text-slate-700">
                          Morning: {item.morning}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="text-green-500 flex-shrink-0" size={16} />
                        <span className="text-sm font-medium text-slate-700">
                          Evening: {item.evening}
                        </span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Note */}
        <div className="text-center mt-8">
          <div className="inline-flex items-center gap-2 bg-white px-6 py-3 rounded-full shadow-sm">
            <Clock className="text-primary" size={20} />
            <span className="text-slate-700 font-medium">
              Morning and evening sessions available
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GymTimings;
