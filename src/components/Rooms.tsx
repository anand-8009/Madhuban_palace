import { motion } from 'motion/react';
import { ArrowRight, Bed, Wifi, Tv, Coffee } from 'lucide-react';

const rooms = [
  {
    id: 1,
    name: 'Deluxe Room',
    description: 'A spacious and comfortable room designed for relaxation after a day of exploring the holy city.',
    price: '₹3,500',
    amenities: ['King Bed', 'Free Wifi', 'City View'],
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    name: 'Super Deluxe Room',
    description: 'Elevated luxury with premium furnishings and enhanced amenities for a truly indulgent stay.',
    price: '₹4,500',
    amenities: ['King Bed', 'Work Desk', 'Mini Bar'],
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    name: 'Royal Suite',
    description: 'Experience the pinnacle of luxury with a separate living area and panoramic views of Varanasi.',
    price: '₹7,500',
    amenities: ['Living Area', 'Bathtub', 'Butler Service'],
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
];

interface RoomsProps {
  onBookNow: (roomName: string) => void;
}

export default function Rooms({ onBookNow }: RoomsProps) {
  return (
    <section id="rooms" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h3 className="text-yellow-600 uppercase tracking-widest font-medium mb-2 text-sm">Accommodations</h3>
          <h2 className="font-serif text-4xl md:text-5xl text-slate-900 mb-4">Elegant <span className="italic text-slate-500">Living Spaces</span></h2>
          <p className="text-gray-600 max-w-2xl mx-auto font-light">Designed with a blend of traditional aesthetics and modern comfort, our rooms offer a peaceful retreat.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room, index) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white rounded-sm shadow-lg hover:shadow-xl transition-shadow overflow-hidden border border-gray-100"
            >
              <div className="relative overflow-hidden h-64">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-bold uppercase tracking-widest text-slate-900 shadow-sm">
                  From {room.price} / Night
                </div>
              </div>
              
              <div className="p-8">
                <h3 className="font-serif text-2xl text-slate-900 mb-3 group-hover:text-yellow-600 transition-colors">{room.name}</h3>
                <p className="text-gray-500 text-sm mb-6 leading-relaxed line-clamp-3">{room.description}</p>
                
                <div className="flex gap-4 mb-6 border-t border-gray-100 pt-4">
                  {room.amenities.map((amenity, i) => (
                    <div key={i} className="flex items-center gap-1 text-xs text-gray-400 uppercase tracking-wide">
                      {i === 0 && <Bed size={14} />}
                      {i === 1 && <Wifi size={14} />}
                      {i === 2 && <Coffee size={14} />}
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>

                <button 
                  onClick={() => onBookNow(room.name)}
                  className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-slate-900 hover:text-yellow-600 transition-colors group-hover:gap-3"
                >
                  Book Now <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <a href="#all-rooms" className="px-8 py-3 border border-slate-900 text-slate-900 uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-colors duration-300">
            View All Rooms
          </a>
        </div>
      </div>
    </section>
  );
}
