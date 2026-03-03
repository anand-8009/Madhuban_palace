import { motion } from 'motion/react';
import { Wifi, Utensils, Briefcase, Shirt, Tv, Car, Wind, Coffee } from 'lucide-react';

const amenities = [
  { icon: Wifi, title: 'High-Speed Wifi', description: 'Stay connected throughout the property.' },
  { icon: Utensils, title: 'Multi-Cuisine Restaurant', description: 'Savor authentic flavors and global delicacies.' },
  { icon: Briefcase, title: 'Business Center', description: 'Fully equipped for your professional needs.' },
  { icon: Shirt, title: 'Laundry Service', description: 'Prompt and professional garment care.' },
  { icon: Tv, title: 'Cable TV', description: 'Entertainment in every room.' },
  { icon: Car, title: 'Valet Parking', description: 'Hassle-free parking for your vehicle.' },
  { icon: Wind, title: 'Air Conditioning', description: 'Climate control for your comfort.' },
  { icon: Coffee, title: '24/7 Room Service', description: 'Delightful meals delivered to your door.' },
];

export default function Amenities() {
  return (
    <section id="amenities" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h3 className="text-yellow-500 uppercase tracking-widest font-medium mb-2 text-sm">Our Facilities</h3>
          <h2 className="font-serif text-4xl md:text-5xl mb-4">World-Class <span className="italic text-gray-400">Comforts</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto font-light">Experience seamless hospitality with our range of premium amenities designed for your convenience.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {amenities.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-8 border border-white/10 hover:border-yellow-500/50 bg-white/5 hover:bg-white/10 transition-all duration-300 rounded-sm backdrop-blur-sm"
            >
              <div className="mb-6 text-yellow-500 group-hover:scale-110 transition-transform duration-300">
                <item.icon size={40} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-serif mb-3 group-hover:text-yellow-500 transition-colors">{item.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed font-light">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
