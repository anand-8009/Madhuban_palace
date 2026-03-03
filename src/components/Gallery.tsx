import { motion } from 'motion/react';

const images = [
  'https://www.madhuvanpalace.co.in/images/g6.jpg',
  'https://www.madhuvanpalace.co.in/images/g1.jpg',
  'https://www.madhuvanpalace.co.in/images/madhuvan22.jpg',
  'https://www.madhuvanpalace.co.in/images/madhuvan3.jpg',
  'https://www.madhuvanpalace.co.in/images/madhuvan15.jpg',
  'https://www.madhuvanpalace.co.in/images/g15.jpg',
  'https://www.madhuvanpalace.co.in/images/g17.jpg',
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h3 className="text-yellow-600 uppercase tracking-widest font-medium mb-2 text-sm">Gallery</h3>
          <h2 className="font-serif text-4xl md:text-5xl text-slate-900 mb-4">Glimpses of <span className="italic text-slate-500">Luxury</span></h2>
          <p className="text-gray-600 max-w-2xl mx-auto font-light">A visual journey through the elegance and serenity of Madhuvan Palace.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {images.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative overflow-hidden group rounded-sm shadow-md ${
                index === 0 || index === 3 ? 'md:col-span-2' : ''
              }`}
            >
              <img
                src={src}
                alt={`Gallery Image ${index + 1}`}
                className="w-full h-64 md:h-80 object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
