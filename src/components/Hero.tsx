import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';

interface HeroProps {
  onBookNow: () => void;
}

export default function Hero({ onBookNow }: HeroProps) {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="object-cover w-full h-full brightness-50"
        >
          <source src="https://res.cloudinary.com/deqgmfcwa/video/upload/v1772555224/Luxury_hotel_ganga_ghats_video_7cefd465fc_m8vap8.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80" />
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 container mx-auto px-6 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <h2 className="text-sm md:text-lg uppercase tracking-[0.3em] text-yellow-500 mb-4 font-medium">
            Welcome to Varanasi
          </h2>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-tight mb-6 drop-shadow-2xl">
            Madhuvan <span className="italic font-light text-yellow-500">Palace</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto mb-10 font-light tracking-wide leading-relaxed">
            Where timeless tradition meets modern elegance. Experience the divine luxury of the holy city.
          </p>
          
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <button
              onClick={onBookNow}
              className="px-8 py-4 bg-yellow-600 hover:bg-yellow-500 text-white uppercase tracking-widest font-medium transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-yellow-500/20 rounded-sm"
            >
              Book Your Stay
            </button>
            <a
              href="#rooms"
              className="px-8 py-4 border border-white/30 hover:bg-white/10 text-white uppercase tracking-widest font-medium transition-all duration-300 backdrop-blur-sm rounded-sm"
            >
              Explore Rooms
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 hover:text-white transition-colors cursor-pointer"
      >
        <a href="#booking-widget">
            <ChevronDown size={32} />
        </a>
      </motion.div>
    </section>
  );
}
