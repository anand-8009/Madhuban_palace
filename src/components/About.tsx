import { motion } from 'motion/react';
import { MapPin, Star, Coffee } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-white text-slate-900 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Text Content */}
          <div className="w-full lg:w-1/2 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="text-yellow-600 uppercase tracking-widest font-medium mb-2 text-sm">Our Story</h3>
              <h2 className="font-serif text-4xl md:text-5xl leading-tight mb-6 text-slate-900">
                A Sanctuary in the <br /> <span className="italic text-slate-500">Holy City</span>
              </h2>
              <p className="text-gray-600 leading-relaxed text-lg font-light">
                Nestled in the spiritual heart of India, Hotel Madhuvan Palace is more than just a stay; it is an experience of Varanasi's timeless charm blended with modern luxury. Just moments away from the sacred Ganges Ghats and the Kashi Vishwanath Temple, we offer a peaceful retreat amidst the vibrant energy of the city.
              </p>
              <p className="text-gray-600 leading-relaxed text-lg font-light mt-4">
                Whether you are here for a spiritual journey, a business trip, or a leisurely escape, our world-class hospitality ensures your stay is nothing short of extraordinary.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 pt-8 border-t border-gray-100">
                <div className="flex flex-col gap-2">
                  <MapPin className="text-yellow-600 mb-2" size={24} />
                  <h4 className="font-serif text-lg font-medium">Prime Location</h4>
                  <p className="text-sm text-gray-500">Near BHU & Ghats</p>
                </div>
                <div className="flex flex-col gap-2">
                  <Star className="text-yellow-600 mb-2" size={24} />
                  <h4 className="font-serif text-lg font-medium">4-Star Luxury</h4>
                  <p className="text-sm text-gray-500">Premium Comfort</p>
                </div>
                <div className="flex flex-col gap-2">
                  <Coffee className="text-yellow-600 mb-2" size={24} />
                  <h4 className="font-serif text-lg font-medium">Fine Dining</h4>
                  <p className="text-sm text-gray-500">Multi-Cuisine</p>
                </div>
              </div>
              
              <div className="mt-10">
                <a href="#contact" className="inline-block border-b-2 border-slate-900 pb-1 text-slate-900 uppercase tracking-widest hover:text-yellow-600 hover:border-yellow-600 transition-colors">
                  Discover More
                </a>
              </div>
            </motion.div>
          </div>

          {/* Image Content */}
          <div className="w-full lg:w-1/2 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative z-10"
            >
              <img 
                src="https://www.madhuvanpalace.co.in/images/madhuvan10.jpg" 
                alt="Luxury Hotel Interior" 
                className="w-full h-[600px] object-cover rounded-sm shadow-2xl"
              />
              
              {/* Floating Card */}
              <div className="absolute -bottom-10 -left-10 bg-white p-8 shadow-xl max-w-xs hidden md:block border-l-4 border-yellow-500">
                <p className="font-serif text-2xl italic text-slate-800 mb-2">"An oasis of calm in the chaos of Varanasi."</p>
                <div className="flex text-yellow-500 gap-1">
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                </div>
                <p className="text-xs text-gray-400 mt-2 uppercase tracking-widest">TripAdvisor Traveler Rating</p>
              </div>
            </motion.div>
            
            {/* Decorative Background Element */}
            <div className="absolute top-10 -right-10 w-full h-full border-2 border-yellow-500/20 z-0 hidden lg:block" />
          </div>

        </div>
      </div>
    </section>
  );
}
