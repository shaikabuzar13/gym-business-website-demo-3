import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Transformations from './components/Transformations';
import Gallery from './components/Gallery';
import Plans from './components/Plans';
import Trainers from './components/Trainers';
import Testimonials from './components/Testimonials';
import CTASection from './components/CTASection';
import GymTimings from './components/GymTimings';
import GoogleMap from './components/GoogleMap';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';

function App() {
  return (
    <div className="font-sans antialiased">
      <Navbar />
      <Hero />
      <Services />
      <Transformations />
      <Plans />
      <Gallery />
      <Trainers />
      <Testimonials />
      <CTASection />
      <GymTimings />
      <GoogleMap />
      <Contact />
      <Footer />
      <FloatingButtons />
    </div>
  );
}

export default App;
