import { Facebook, Twitter, Instagram, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white pt-24 pb-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="space-y-6">
            <h2 className="font-serif text-3xl font-bold tracking-wider text-white">
              MADHUVAN <span className="text-yellow-500 italic font-light">PALACE</span>
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs font-light">
              Experience the divine luxury of Varanasi. Where tradition meets modern elegance in the heart of the holy city.
            </p>
            <div className="flex gap-4 pt-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 hover:bg-yellow-500 hover:text-slate-900 flex items-center justify-center transition-all duration-300 group">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 hover:bg-yellow-500 hover:text-slate-900 flex items-center justify-center transition-all duration-300 group">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 hover:bg-yellow-500 hover:text-slate-900 flex items-center justify-center transition-all duration-300 group">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-serif font-medium mb-6 text-yellow-500">Explore</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><a href="#about" className="hover:text-white transition-colors flex items-center gap-2 group"><span className="w-0 group-hover:w-2 h-[1px] bg-yellow-500 transition-all duration-300"></span>About Us</a></li>
              <li><a href="#rooms" className="hover:text-white transition-colors flex items-center gap-2 group"><span className="w-0 group-hover:w-2 h-[1px] bg-yellow-500 transition-all duration-300"></span>Accommodations</a></li>
              <li><a href="#amenities" className="hover:text-white transition-colors flex items-center gap-2 group"><span className="w-0 group-hover:w-2 h-[1px] bg-yellow-500 transition-all duration-300"></span>Amenities</a></li>
              <li><a href="#gallery" className="hover:text-white transition-colors flex items-center gap-2 group"><span className="w-0 group-hover:w-2 h-[1px] bg-yellow-500 transition-all duration-300"></span>Gallery</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors flex items-center gap-2 group"><span className="w-0 group-hover:w-2 h-[1px] bg-yellow-500 transition-all duration-300"></span>Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-serif font-medium mb-6 text-yellow-500">Contact Us</h3>
            <ul className="space-y-6 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin className="text-yellow-500 mt-1 shrink-0" size={18} />
                <span>N 10/75 K-1 M, Kakarmatta,<br />Varanasi - 221004 (UP) India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-yellow-500 shrink-0" size={18} />
                <a href="tel:+9105422300275" className="hover:text-white transition-colors">0542 2300275-76</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-yellow-500 shrink-0" size={18} />
                <a href="mailto:info@madhuvanpalace.co.in" className="hover:text-white transition-colors">info@madhuvanpalace.co.in</a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-serif font-medium mb-6 text-yellow-500">Newsletter</h3>
            <p className="text-gray-400 text-sm mb-4 font-light">Subscribe to receive exclusive offers and updates.</p>
            <form className="space-y-3">
              <input 
                type="email" 
                placeholder="Your Email Address" 
                className="w-full bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500 transition-colors rounded-sm"
              />
              <button 
                type="submit" 
                className="w-full bg-yellow-600 hover:bg-yellow-500 text-white px-4 py-3 text-sm uppercase tracking-widest font-medium transition-all duration-300 flex items-center justify-center gap-2 rounded-sm"
              >
                Subscribe <ArrowRight size={16} />
              </button>
            </form>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500 font-light uppercase tracking-wider">
          <p>&copy; {new Date().getFullYear()} Hotel Madhuvan Palace. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
