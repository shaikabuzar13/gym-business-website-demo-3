import { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import { WHATSAPP_URL } from '../utils/constants';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    goal: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const goals = [
    'Weight Loss',
    'Muscle Gain',
    'General Fitness',
    'Strength Training',
    'Cardio Fitness',
    'Body Building'
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      alert('Please enter your name');
      return false;
    }
    if (!formData.phone.trim()) {
      alert('Please enter your phone number');
      return false;
    }
    if (!/^[0-9]{10}$/.test(formData.phone.replace(/\s/g, ''))) {
      alert('Please enter a valid 10-digit phone number');
      return false;
    }
    if (!formData.goal) {
      alert('Please select your fitness goal');
      return false;
    }
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    // Build WhatsApp message
    const whatsappMessage = `Hi, my name is ${formData.name}. My phone number is ${formData.phone}. My goal is ${formData.goal}. ${formData.message ? formData.message : ''}`;
    
    // URL encode the message
    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappLink = `https://wa.me/9440492924?text=${encodedMessage}`;

    // Show success message
    setShowSuccess(true);

    // Open WhatsApp in new tab
    setTimeout(() => {
      window.open(whatsappLink, '_blank');
      setIsSubmitting(false);
      
      // Reset form after 2 seconds
      setTimeout(() => {
        setShowSuccess(false);
        setFormData({ name: '', phone: '', goal: '', message: '' });
      }, 2000);
    }, 500);
  };

  return (
    <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-md border border-slate-100">
      <h3 className="text-2xl font-bold text-slate-900 mb-2">Send us a Message</h3>
      <p className="text-slate-600 mb-6">Fill out the form and we'll connect with you on WhatsApp</p>

      {showSuccess ? (
        <div className="flex items-center gap-3 bg-green-50 border border-green-200 rounded-xl p-6 animate-fade-in">
          <CheckCircle className="text-green-500 flex-shrink-0" size={24} />
          <div>
            <p className="font-semibold text-green-900">Redirecting to WhatsApp...</p>
            <p className="text-sm text-green-700 mt-1">Your message is being sent!</p>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name Field */}
          <div>
            <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-2">
              Full Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300"
              required
            />
          </div>

          {/* Phone Field */}
          <div>
            <label htmlFor="phone" className="block text-sm font-semibold text-slate-700 mb-2">
              Phone Number *
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter 10-digit phone number"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300"
              required
            />
          </div>

          {/* Goal Dropdown */}
          <div>
            <label htmlFor="goal" className="block text-sm font-semibold text-slate-700 mb-2">
              Fitness Goal *
            </label>
            <select
              id="goal"
              name="goal"
              value={formData.goal}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300 bg-white"
              required
            >
              <option value="">Select your goal</option>
              {goals.map((goal) => (
                <option key={goal} value={goal}>
                  {goal}
                </option>
              ))}
            </select>
          </div>

          {/* Message Field */}
          <div>
            <label htmlFor="message" className="block text-sm font-semibold text-slate-700 mb-2">
              Message (Optional)
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us about your fitness goals..."
              rows="4"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300 resize-none"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-blue-500 to-cyan-400 text-white px-6 py-4 rounded-xl font-semibold text-lg hover:shadow-lg hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <span className="animate-spin">⏳</span>
                Processing...
              </>
            ) : (
              <>
                <Send size={20} />
                Send via WhatsApp
              </>
            )}
          </button>

          <p className="text-xs text-slate-500 text-center">
            By submitting, you'll be redirected to WhatsApp to complete your inquiry
          </p>
        </form>
      )}
    </div>
  );
};

export default ContactForm;
