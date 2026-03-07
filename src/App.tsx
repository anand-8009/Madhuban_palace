import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BookingWidget from './components/BookingWidget';
import About from './components/About';
import Rooms from './components/Rooms';
import Amenities from './components/Amenities';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Location from './components/Location';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import BookingModal from './components/BookingModal';

export default function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [bookingData, setBookingData] = useState({});

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookNow = (data = {}) => {
    setBookingData(data);
    setIsBookingModalOpen(true);
  };

  return (
    <div className="font-sans antialiased text-slate-900 bg-white selection:bg-yellow-200 selection:text-slate-900">
      <Navbar onBookNow={() => handleBookNow()} />
      <Hero onBookNow={() => handleBookNow()} />
      <BookingWidget onBookNow={(data: any) => handleBookNow(data)} />
      <About />
      <Rooms onBookNow={(roomName: string) => handleBookNow({ roomType: roomName })} />
      <Amenities />
      <Gallery />
      <Testimonials />
      <Location />
      <Footer />
      <WhatsAppButton />
      
      <BookingModal 
        isOpen={isBookingModalOpen} 
        onClose={() => setIsBookingModalOpen(false)} 
        initialData={bookingData}
      />

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 bg-yellow-600 hover:bg-yellow-500 text-white p-3 rounded-full shadow-lg transition-all duration-300 z-50 ${
          showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
        }`}
        aria-label="Scroll to top"
      >
        <ArrowUp size={24} />
      </button>
    </div>
  );
}
