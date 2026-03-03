import { motion } from 'motion/react';
import { MapPin, Navigation, Train, Landmark, Building2, Church } from 'lucide-react';

const landmarks = [
  { name: 'Banaras Hindu University', distance: '1.5 km', icon: Building2 },
  { name: 'Sankat Mochan Temple', distance: '2.0 km', icon: Church },
  { name: 'Kashi Vishwanath Temple', distance: '3.5 km', icon: Landmark },
  { name: 'Ramnagar Fort', distance: '5.0 km', icon: Building2 },
  { name: 'Varanasi Railway Station', distance: '6.0 km', icon: Train },
  { name: 'Sarnath', distance: '15.0 km', icon: Landmark },
];

export default function Location() {
  return (
    <section id="location" className="py-24 bg-white text-slate-900">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Text Content */}
          <div className="w-full lg:w-1/2 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="text-yellow-600 uppercase tracking-widest font-medium mb-2 text-sm">Explore Varanasi</h3>
              <h2 className="font-serif text-4xl md:text-5xl leading-tight mb-6 text-slate-900">
                In the Heart of <br /> <span className="italic text-slate-500">Divinity</span>
              </h2>
              <p className="text-gray-600 leading-relaxed text-lg font-light mb-8">
                Hotel Madhuvan Palace is strategically located to offer you the best of Varanasi. Whether you wish to witness the Ganga Aarti, visit the ancient temples, or explore the bustling markets, everything is just a short drive away.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {landmarks.map((landmark, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 border border-gray-100 rounded-sm hover:shadow-md transition-shadow group">
                    <div className="p-3 bg-slate-50 text-slate-400 group-hover:bg-yellow-50 group-hover:text-yellow-600 rounded-full transition-colors">
                      <landmark.icon size={20} />
                    </div>
                    <div>
                      <h4 className="font-serif text-lg text-slate-800">{landmark.name}</h4>
                      <p className="text-sm text-gray-500 font-mono">{landmark.distance}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-10">
                <a 
                  href="https://www.google.com/maps/search/?api=1&query=Hotel+Madhuvan+Palace+Varanasi" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 text-white uppercase tracking-widest hover:bg-slate-800 transition-colors rounded-sm shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  <Navigation size={18} /> Get Directions
                </a>
              </div>
            </motion.div>
          </div>

          {/* Map/Image Content */}
          <div className="w-full lg:w-1/2 h-[500px] relative rounded-lg overflow-hidden shadow-2xl border-4 border-white">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.666476483646!2d82.9833!3d25.2819!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDE2JzU0LjgiTiA4MsKwNTgnNTkuOSJF!5e0!3m2!1sen!2sin!4v1625567890123!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy"
              className="grayscale hover:grayscale-0 transition-all duration-500"
            ></iframe>
            
            {/* Overlay Card */}
            <div className="absolute bottom-6 left-6 bg-white p-6 shadow-lg max-w-xs rounded-sm border-l-4 border-yellow-500 hidden sm:block">
              <div className="flex items-start gap-3">
                <MapPin className="text-yellow-600 mt-1 shrink-0" size={20} />
                <div>
                  <h4 className="font-serif text-lg font-bold text-slate-900">Hotel Madhuvan Palace</h4>
                  <p className="text-sm text-gray-500 mt-1 leading-relaxed">
                    N 10/75 K-1 M, Kakarmatta<br />
                    Varanasi - 221004 (UP) India
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
