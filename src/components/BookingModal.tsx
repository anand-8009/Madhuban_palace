import { useState, useEffect } from 'react';
import { X, Calendar, Users, Mail, Phone, User, MessageSquare, CheckCircle, AlertCircle, MessageCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { motion, AnimatePresence } from 'motion/react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialData?: {
    checkIn?: string;
    checkOut?: string;
    guests?: string;
    roomType?: string;
  };
}

export default function BookingModal({ isOpen, onClose, initialData }: BookingModalProps) {
  const [formData, setFormData] = useState({
    guest_name: '',
    phone_number: '',
    guest_email: '',
    check_in_date: '',
    check_out_date: '',
    guest_count: '2',
    room_type: 'Deluxe Room',
    message: ''
  });

  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [sendToWhatsApp, setSendToWhatsApp] = useState(true);

  useEffect(() => {
    if (isOpen && initialData) {
      setFormData(prev => ({
        ...prev,
        check_in_date: initialData.checkIn || prev.check_in_date,
        check_out_date: initialData.checkOut || prev.check_out_date,
        guest_count: initialData.guests || prev.guest_count,
        room_type: initialData.roomType || prev.room_type
      }));
    }
  }, [isOpen, initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    // WhatsApp Logic
    if (sendToWhatsApp) {
      const message = `*New Booking Request - Madhuvan Palace*

*Guest Details:*
Name: ${formData.guest_name}
Phone: ${formData.phone_number}
Email: ${formData.guest_email}

*Stay Details:*
Check-in: ${formData.check_in_date}
Check-out: ${formData.check_out_date}
Guests: ${formData.guest_count}
Room: ${formData.room_type}

*Message:*
${formData.message || 'None'}`;

      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/918009076919?text=${encodedMessage}`;
      
      // Open in new tab immediately to avoid popup blockers
      window.open(whatsappUrl, '_blank');
    }

    const templateParams = {
      guest_name: formData.guest_name,
      phone_number: formData.phone_number,
      guest_email: formData.guest_email,
      check_in_date: formData.check_in_date,
      check_out_date: formData.check_out_date,
      guest_count: formData.guest_count,
      room_type: formData.room_type,
      message: formData.message
    };

    emailjs.send(
      'service_okhuin4',
      'template_6c3fddi',
      templateParams,
      'ufBtscNKRpGfn0mx8'
    )
      .then((response) => {
        console.log('SUCCESS!', response.status, response.text);
        setStatus('success');
        setTimeout(() => {
          onClose();
          setStatus('idle');
          setFormData({
            guest_name: '',
            phone_number: '',
            guest_email: '',
            check_in_date: '',
            check_out_date: '',
            guest_count: '2',
            room_type: 'Deluxe Room',
            message: ''
          });
        }, 3000);
      }, (err) => {
        console.log('FAILED...', err);
        setStatus('error');
      });
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl bg-white rounded-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="bg-slate-900 text-white p-6 flex justify-between items-center sticky top-0 z-10">
              <div>
                <h2 className="text-2xl font-serif font-bold text-yellow-500">Book Your Stay</h2>
                <p className="text-sm text-gray-400 mt-1">Fill in the details to request a reservation</p>
              </div>
              <button 
                onClick={onClose}
                className="text-gray-400 hover:text-white hover:bg-white/10 p-2 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 overflow-y-auto custom-scrollbar">
              {status === 'success' ? (
                <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
                  <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">Booking Request Sent!</h3>
                  <p className="text-gray-600 max-w-md">
                    Thank you for choosing Madhuvan Palace. Our team will review your request and contact you shortly to confirm your reservation.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Personal Details */}
                  <div className="space-y-4">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 border-b pb-2">Guest Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                          <User size={14} className="text-yellow-600" /> Full Name
                        </label>
                        <input
                          type="text"
                          name="guest_name"
                          required
                          value={formData.guest_name}
                          onChange={handleChange}
                          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all"
                          placeholder="John Doe"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                          <Phone size={14} className="text-yellow-600" /> Phone Number
                        </label>
                        <input
                          type="tel"
                          name="phone_number"
                          required
                          value={formData.phone_number}
                          onChange={handleChange}
                          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all"
                          placeholder="+91 98765 43210"
                        />
                      </div>
                      <div className="space-y-1 md:col-span-2">
                        <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                          <Mail size={14} className="text-yellow-600" /> Email Address
                        </label>
                        <input
                          type="email"
                          name="guest_email"
                          required
                          value={formData.guest_email}
                          onChange={handleChange}
                          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Stay Details */}
                  <div className="space-y-4">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 border-b pb-2">Stay Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                          <Calendar size={14} className="text-yellow-600" /> Check-in Date
                        </label>
                        <input
                          type="date"
                          name="check_in_date"
                          required
                          value={formData.check_in_date}
                          onChange={handleChange}
                          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                          <Calendar size={14} className="text-yellow-600" /> Check-out Date
                        </label>
                        <input
                          type="date"
                          name="check_out_date"
                          required
                          value={formData.check_out_date}
                          onChange={handleChange}
                          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                          <Users size={14} className="text-yellow-600" /> Guests
                        </label>
                        <select
                          name="guest_count"
                          value={formData.guest_count}
                          onChange={handleChange}
                          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all"
                        >
                          <option value="1">1 Adult</option>
                          <option value="2">2 Adults</option>
                          <option value="3">3 Adults</option>
                          <option value="4">4 Adults</option>
                          <option value="family">Family (2A + 2C)</option>
                          <option value="group">Group (5+)</option>
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                          <CheckCircle size={14} className="text-yellow-600" /> Room Type
                        </label>
                        <select
                          name="room_type"
                          value={formData.room_type}
                          onChange={handleChange}
                          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all"
                        >
                          <option value="Deluxe Room">Deluxe Room</option>
                          <option value="Super Deluxe Room">Super Deluxe Room</option>
                          <option value="Royal Suite">Royal Suite</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                      <MessageSquare size={14} className="text-yellow-600" /> Special Requests (Optional)
                    </label>
                    <textarea
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all resize-none"
                      placeholder="Any specific requirements or questions..."
                    />
                  </div>

                  {/* WhatsApp Checkbox */}
                  <div className="flex items-center gap-3 p-3 bg-green-50 rounded-md border border-green-100">
                    <input
                      type="checkbox"
                      id="whatsapp-checkbox"
                      checked={sendToWhatsApp}
                      onChange={(e) => setSendToWhatsApp(e.target.checked)}
                      className="w-5 h-5 text-green-600 border-gray-300 rounded focus:ring-green-500 cursor-pointer"
                    />
                    <label htmlFor="whatsapp-checkbox" className="text-sm text-gray-700 flex items-center gap-2 cursor-pointer select-none">
                      <MessageCircle size={18} className="text-[#25D366]" fill="currentColor" color="white" />
                      <span className="font-medium">Send booking details via WhatsApp</span>
                    </label>
                  </div>

                  {status === 'error' && (
                    <div className="bg-red-50 text-red-600 p-3 rounded-md flex items-center gap-2 text-sm">
                      <AlertCircle size={16} />
                      Something went wrong. Please try again or contact us directly.
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white py-3 px-6 rounded-md uppercase tracking-widest font-medium transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-1 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {status === 'sending' ? (
                      <>Sending Request...</>
                    ) : (
                      <>Confirm Booking Request</>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
