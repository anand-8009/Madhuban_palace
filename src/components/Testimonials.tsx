import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "Rajesh Kumar",
    location: "New Delhi, India",
    rating: 5,
    text: "An oasis of calm in the chaos of Varanasi. The hospitality was unmatched, and the proximity to the Ghats made our spiritual journey seamless. Truly a 4-star experience with a 5-star heart.",
  },
  {
    id: 2,
    name: "Sarah Jenkins",
    location: "London, UK",
    rating: 5,
    text: "Absolutely stunning property. The blend of traditional architecture and modern amenities is perfect. The staff went above and beyond to ensure our stay was comfortable. Will definitely return!",
  },
  {
    id: 3,
    name: "Amitabh Verma",
    location: "Mumbai, India",
    rating: 4,
    text: "Great location near BHU and the temples. The rooms are spacious and very clean. The restaurant serves delicious authentic Banarasi food. A wonderful stay for my family.",
  },
  {
    id: 4,
    name: "Elena Rossi",
    location: "Florence, Italy",
    rating: 5,
    text: "I have traveled all over India, and Madhuvan Palace stands out for its warmth and elegance. It felt like a home away from home. The morning view from the terrace is magical.",
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const nextSlide = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0,
    }),
  };

  return (
    <section id="testimonials" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-yellow-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h3 className="text-yellow-500 uppercase tracking-widest font-medium mb-2 text-sm">Guest Reviews</h3>
          <h2 className="font-serif text-4xl md:text-5xl mb-4">Stories of <span className="italic text-gray-400">Delight</span></h2>
          <div className="w-24 h-1 bg-yellow-500 mx-auto mt-6"></div>
        </div>

        <div className="max-w-4xl mx-auto relative">
          {/* Navigation Buttons */}
          <button 
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 hidden md:flex w-12 h-12 rounded-full border border-white/20 items-center justify-center hover:bg-yellow-500 hover:text-slate-900 hover:border-yellow-500 transition-all duration-300 z-20"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={24} />
          </button>
          
          <button 
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 hidden md:flex w-12 h-12 rounded-full border border-white/20 items-center justify-center hover:bg-yellow-500 hover:text-slate-900 hover:border-yellow-500 transition-all duration-300 z-20"
            aria-label="Next testimonial"
          >
            <ChevronRight size={24} />
          </button>

          <div className="relative h-[400px] md:h-[300px] overflow-hidden">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                }}
                className="absolute w-full h-full flex flex-col items-center justify-center text-center px-4"
              >
                <div className="mb-8 text-yellow-500 opacity-50">
                  <Quote size={48} fill="currentColor" />
                </div>
                
                <p className="font-serif text-xl md:text-3xl leading-relaxed mb-8 text-gray-200 italic">
                  "{testimonials[currentIndex].text}"
                </p>

                <div className="flex flex-col items-center gap-2">
                  <div className="flex gap-1 text-yellow-500 mb-2">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <Star key={i} size={18} fill="currentColor" />
                    ))}
                  </div>
                  <h4 className="text-lg font-bold uppercase tracking-wider">{testimonials[currentIndex].name}</h4>
                  <p className="text-sm text-gray-500">{testimonials[currentIndex].location}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > currentIndex ? 1 : -1);
                  setCurrentIndex(index);
                }}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'bg-yellow-500 w-8' : 'bg-white/20 hover:bg-white/40'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
