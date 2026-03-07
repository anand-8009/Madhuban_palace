import { useState } from 'react';
import { Calendar, Users, Search } from 'lucide-react';

interface BookingWidgetProps {
  onBookNow: (data: any) => void;
}

export default function BookingWidget({ onBookNow }: BookingWidgetProps) {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onBookNow({
      checkIn,
      checkOut,
      guests
    });
  };

  return (
    <div id="booking-widget" className="relative z-20 -mt-24 container mx-auto px-4 md:px-8">
      <div className="bg-white shadow-2xl rounded-lg p-6 md:p-8 flex flex-col md:flex-row gap-4 items-center justify-between border-t-4 border-yellow-500">
        <form onSubmit={handleSubmit} className="w-full grid grid-cols-1 md:grid-cols-4 gap-6">
          
          {/* Check-in */}
          <div className="flex flex-col gap-2 relative group">
            <label className="text-xs uppercase tracking-widest text-gray-500 font-semibold mb-1 flex items-center gap-2">
              <Calendar size={14} className="text-yellow-600" /> Check-in
            </label>
            <input
              type="date"
              className="w-full border-b-2 border-gray-200 focus:border-yellow-500 outline-none py-2 text-gray-800 font-medium bg-transparent transition-colors"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              required
            />
          </div>

          {/* Check-out */}
          <div className="flex flex-col gap-2 relative group">
            <label className="text-xs uppercase tracking-widest text-gray-500 font-semibold mb-1 flex items-center gap-2">
              <Calendar size={14} className="text-yellow-600" /> Check-out
            </label>
            <input
              type="date"
              className="w-full border-b-2 border-gray-200 focus:border-yellow-500 outline-none py-2 text-gray-800 font-medium bg-transparent transition-colors"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              required
            />
          </div>

          {/* Guests */}
          <div className="flex flex-col gap-2 relative group">
            <label className="text-xs uppercase tracking-widest text-gray-500 font-semibold mb-1 flex items-center gap-2">
              <Users size={14} className="text-yellow-600" /> Guests
            </label>
            <select
              className="w-full border-b-2 border-gray-200 focus:border-yellow-500 outline-none py-2 text-gray-800 font-medium bg-transparent transition-colors appearance-none"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
            >
              <option value="1">1 Adult</option>
              <option value="2">2 Adults</option>
              <option value="3">3 Adults</option>
              <option value="4">4 Adults</option>
              <option value="family">Family (2A + 2C)</option>
            </select>
          </div>

          {/* Submit Button */}
          <div className="flex items-end">
            <button
              type="submit"
              className="w-full bg-slate-900 hover:bg-slate-800 text-white py-4 px-6 rounded-sm uppercase tracking-widest font-medium transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <Search size={18} />
              Check Availability
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
