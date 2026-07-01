import React, { useState } from 'react';
import { 
  Coffee, Sparkles, Building, MapPin, DollarSign, Activity, 
  Flame, Heart, Calendar, Clock, Smile, Droplets, CheckCircle, 
  Scissors, Star, ShoppingBag, Plus, Minus, ArrowRight, ShieldCheck 
} from 'lucide-react';

interface MockupProps {
  isActive: boolean;
}

// 1. Cafe Website Mockup (Coffee theme, warm lighting)
export const CafeMockup: React.FC<MockupProps> = ({ isActive }) => {
  const [activeTab, setActiveTab] = useState<'coffee' | 'pastries' | 'beans'>('coffee');
  const [orderedItem, setOrderedItem] = useState<string | null>(null);

  const menu = {
    coffee: [
      { name: 'Gold-Flake Latte', price: '$8.50', desc: 'Espresso with steamed oat milk & 24k gold leaf.' },
      { name: 'Cold Brew Elixir', price: '$7.00', desc: '24-hour slow drip infused with organic vanilla bean.' },
    ],
    pastries: [
      { name: 'Saffron Croissant', price: '$9.00', desc: 'Flaky pastry layered with premium Persian saffron.' },
      { name: 'Pistachio Cruffin', price: '$8.50', desc: 'Pistachio-crust croissant muffin with rose glaze.' },
    ],
    beans: [
      { name: 'Ethiopian Geisha', price: '$45.00', desc: 'Rare single-origin beans with jasmine & peach notes.' },
      { name: 'Sumatran Velvet', price: '$38.00', desc: 'Rich, full-bodied roast with dark chocolate undertones.' },
    ]
  };

  return (
    <div className="w-full h-full bg-[#1c140e] text-[#fbf7f0] p-4 flex flex-col font-sans select-none overflow-hidden relative">
      {/* Decorative Golden Ambient Lighting */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 blur-2xl rounded-full" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-amber-600/15 blur-3xl rounded-full" />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-amber-500/10 pb-2 mb-3">
        <div className="flex items-center gap-1.5">
          <Coffee className="w-4 h-4 text-amber-400" />
          <span className="font-semibold text-xs tracking-widest uppercase text-amber-200">ORUM STUDIO</span>
        </div>
        <span className="text-[10px] text-amber-400/60 bg-amber-500/5 px-2 py-0.5 rounded-full border border-amber-500/20">
          Est. 2026
        </span>
      </div>

      {/* Hero Banner */}
      <div className="bg-amber-950/20 border border-amber-500/10 rounded-xl p-3 mb-3 text-center relative overflow-hidden">
        <h3 className="text-sm font-serif text-amber-100 mb-1">Alchemy in a Cup</h3>
        <p className="text-[10px] text-amber-200/70 max-w-xs mx-auto">
          Sourcing rare, award-winning micro-lots roasted with absolute thermodynamic precision.
        </p>
        <div className="absolute top-1 left-2 flex gap-1">
          <span className="w-1 h-1 rounded-full bg-amber-400/40 animate-ping" />
        </div>
      </div>

      {/* Menu Tabs */}
      <div className="flex gap-1.5 mb-3 bg-black/20 p-0.5 rounded-lg border border-white/5">
        {(['coffee', 'pastries', 'beans'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 text-center py-1 rounded-md text-[10px] font-medium transition-all duration-300 capitalize ${
              activeTab === tab 
                ? 'bg-amber-500/20 text-amber-200 border border-amber-500/30' 
                : 'text-amber-100/60 hover:text-amber-100 hover:bg-white/5'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Menu List */}
      <div className="flex-1 space-y-2 overflow-y-auto pr-1">
        {menu[activeTab].map((item) => (
          <div 
            key={item.name}
            className="p-2 rounded-lg bg-amber-950/10 hover:bg-amber-950/30 border border-amber-500/5 hover:border-amber-500/20 transition-all duration-300 flex items-center justify-between group"
          >
            <div className="flex-1 pr-3">
              <div className="flex items-center justify-between mb-0.5">
                <span className="font-serif text-xs text-amber-100 font-medium group-hover:text-amber-400 transition-colors">
                  {item.name}
                </span>
                <span className="text-xs font-mono text-amber-400">{item.price}</span>
              </div>
              <p className="text-[9px] text-[#fbf7f0]/60 line-clamp-1">{item.desc}</p>
            </div>
            <button
              onClick={() => {
                setOrderedItem(item.name);
                setTimeout(() => setOrderedItem(null), 2000);
              }}
              className="px-2 py-1 rounded bg-amber-500/20 hover:bg-amber-500 text-[9px] text-amber-100 hover:text-black font-semibold tracking-wider uppercase transition-all duration-300 whitespace-nowrap active:scale-95 cursor-pointer"
            >
              {orderedItem === item.name ? 'Added ✔' : 'Order'}
            </button>
          </div>
        ))}
      </div>

      {/* Footer Alert */}
      <div className="text-[8px] text-center text-amber-400/40 mt-2 flex items-center justify-center gap-1">
        <Sparkles className="w-2.5 h-2.5" /> Luxury Coffee Craftsmanship
      </div>
    </div>
  );
};

// 2. Real Estate Website Mockup (Modern buildings, property cards)
export const RealEstateMockup: React.FC<MockupProps> = ({ isActive }) => {
  const [selectedProperty, setSelectedProperty] = useState(0);
  const [tourScheduled, setTourScheduled] = useState(false);

  const properties = [
    {
      name: 'Horizon Glasshouse',
      location: 'Amalfi Coast, Italy',
      price: '$18,400,000',
      beds: '5 Beds',
      baths: '6 Baths',
      area: '8,200 sqft',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=500&q=80',
    },
    {
      name: 'Azure Cliff Manor',
      location: 'Santorini, Greece',
      price: '$14,200,000',
      beds: '4 Beds',
      baths: '5 Baths',
      area: '6,400 sqft',
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=500&q=80',
    },
    {
      name: 'Emerald Canopy Villa',
      location: 'Ubud, Bali',
      price: '$9,800,000',
      beds: '6 Beds',
      baths: '7 Baths',
      area: '11,000 sqft',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=500&q=80',
    }
  ];

  const prop = properties[selectedProperty];

  return (
    <div className="w-full h-full bg-[#0a0d14] text-slate-100 p-4 flex flex-col font-sans select-none overflow-hidden relative">
      {/* Background Cyber Blue Glow */}
      <div className="absolute -top-12 -left-12 w-32 h-32 bg-blue-500/10 blur-3xl rounded-full" />
      <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-indigo-500/10 blur-3xl rounded-full" />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-3">
        <div className="flex items-center gap-1.5">
          <Building className="w-4 h-4 text-blue-400" />
          <span className="font-bold text-xs tracking-wider text-white">NEXUS ESTATE</span>
        </div>
        <span className="text-[9px] bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded-full font-mono border border-blue-500/20">
          LUXE ONLY
        </span>
      </div>

      {/* Property Showcase Image */}
      <div className="relative h-28 rounded-xl overflow-hidden border border-white/10 mb-3 group">
        <img 
          src={prop.image} 
          alt={prop.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out scale-105 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        
        {/* Info overlay */}
        <div className="absolute bottom-2 left-3 right-3 flex items-end justify-between">
          <div>
            <div className="flex items-center gap-1 text-slate-300 text-[8px] mb-0.5">
              <MapPin className="w-2.5 h-2.5 text-blue-400" />
              {prop.location}
            </div>
            <h4 className="text-xs font-semibold text-white tracking-wide">{prop.name}</h4>
          </div>
          <div className="bg-blue-500/90 text-white text-[10px] font-mono font-bold px-2 py-0.5 rounded-lg shadow-lg">
            {prop.price}
          </div>
        </div>
      </div>

      {/* Selector Dots/Miniatures */}
      <div className="flex gap-2 mb-3">
        {properties.map((p, idx) => (
          <button
            key={p.name}
            onClick={() => {
              setSelectedProperty(idx);
              setTourScheduled(false);
            }}
            className={`flex-1 text-[9px] px-2 py-1.5 rounded-lg border text-left transition-all duration-300 ${
              selectedProperty === idx 
                ? 'bg-blue-950/40 border-blue-500/50 text-white' 
                : 'bg-black/20 border-white/5 text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <div className="truncate font-medium">{p.name}</div>
          </button>
        ))}
      </div>

      {/* Property Attributes */}
      <div className="grid grid-cols-3 gap-2 bg-slate-900/30 p-2 rounded-xl border border-white/5 text-center mb-3 text-[10px]">
        <div>
          <div className="text-[9px] text-slate-400 uppercase tracking-widest mb-0.5">Beds</div>
          <div className="font-mono font-bold text-white text-xs">{prop.beds}</div>
        </div>
        <div className="border-x border-white/5">
          <div className="text-[9px] text-slate-400 uppercase tracking-widest mb-0.5">Baths</div>
          <div className="font-mono font-bold text-white text-xs">{prop.baths}</div>
        </div>
        <div>
          <div className="text-[9px] text-slate-400 uppercase tracking-widest mb-0.5">Area</div>
          <div className="font-mono font-bold text-white text-xs">{prop.area}</div>
        </div>
      </div>

      {/* CTA Trigger */}
      <button
        onClick={() => setTourScheduled(true)}
        disabled={tourScheduled}
        className={`w-full py-2 rounded-xl text-xs font-semibold tracking-wide flex items-center justify-center gap-1.5 transition-all duration-300 ${
          tourScheduled 
            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' 
            : 'bg-white text-slate-950 hover:bg-blue-400 hover:text-slate-950 active:scale-98 cursor-pointer'
        }`}
      >
        {tourScheduled ? (
          <>
            <CheckCircle className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            Private Jet Tour Reserved
          </>
        ) : (
          <>
            <Calendar className="w-3.5 h-3.5" />
            Request Private Viewing
          </>
        )}
      </button>
    </div>
  );
};

// 3. Gym Website Mockup (Dark neon fitness style)
export const GymMockup: React.FC<MockupProps> = ({ isActive }) => {
  const [caloriesBurned, setCaloriesBurned] = useState(420);
  const [workoutActive, setWorkoutActive] = useState(false);

  const toggleWorkout = () => {
    setWorkoutActive(!workoutActive);
  };

  React.useEffect(() => {
    let interval: NodeJS.Timeout;
    if (workoutActive) {
      interval = setInterval(() => {
        setCaloriesBurned(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [workoutActive]);

  return (
    <div className="w-full h-full bg-[#030303] text-zinc-100 p-4 flex flex-col font-sans select-none overflow-hidden relative">
      {/* Background Neon Glows */}
      <div className="absolute top-1/4 right-0 w-24 h-24 bg-lime-500/10 blur-3xl rounded-full" />
      <div className="absolute bottom-1/4 left-0 w-24 h-24 bg-lime-600/10 blur-3xl rounded-full" />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-900 pb-2 mb-3">
        <div className="flex items-center gap-1.5">
          <Activity className="w-4 h-4 text-lime-400" />
          <span className="font-extrabold text-xs tracking-wider text-white">VIGOR.LAB</span>
        </div>
        <span className="flex items-center gap-1 text-[8px] bg-red-500/10 text-red-400 px-1.5 py-0.5 rounded font-bold border border-red-500/20">
          <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-ping" /> LIVE STATS
        </span>
      </div>

      {/* Status Card (Fitness Track) */}
      <div className="bg-zinc-950 border border-zinc-900 rounded-xl p-3 mb-3 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-1 text-zinc-400 text-[9px] mb-0.5">
            <Flame className="w-3 h-3 text-orange-500 animate-pulse" />
            Active Session
          </div>
          <h4 className="text-sm font-black text-white tracking-tight">KINETIC ENGINE</h4>
          <p className="text-[9px] text-zinc-500 mt-0.5">Push your limits to 110% HRV</p>
        </div>

        <div className="text-right">
          <div className="text-[9px] text-zinc-400 uppercase font-bold">KCal Burned</div>
          <div className="text-lg font-mono font-black text-lime-400">{caloriesBurned}</div>
        </div>
      </div>

      {/* Interactive Workout Presets */}
      <h5 className="text-[9px] text-zinc-400 uppercase tracking-widest mb-2 font-bold">Lab Presets</h5>
      <div className="grid grid-cols-2 gap-2 mb-3">
        <div className="p-2.5 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-lime-400/40 transition-colors group cursor-pointer">
          <div className="flex justify-between items-start mb-1">
            <span className="text-[10px] font-bold text-zinc-100 group-hover:text-lime-400">HYPERTROPHY</span>
            <span className="text-[8px] font-mono text-zinc-500">85% Max</span>
          </div>
          <p className="text-[8px] text-zinc-400 leading-tight">60-Min pure strength protocol.</p>
        </div>
        <div className="p-2.5 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-lime-400/40 transition-colors group cursor-pointer">
          <div className="flex justify-between items-start mb-1">
            <span className="text-[10px] font-bold text-zinc-100 group-hover:text-lime-400">METABOLIC VO2</span>
            <span className="text-[8px] font-mono text-zinc-500">HIIT</span>
          </div>
          <p className="text-[8px] text-zinc-400 leading-tight">High-intensity dynamic threshold.</p>
        </div>
      </div>

      {/* Live Active Panel */}
      <button
        onClick={toggleWorkout}
        className={`w-full py-2 rounded-xl text-xs font-black tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer ${
          workoutActive 
            ? 'bg-red-500 text-white shadow-lg shadow-red-500/20' 
            : 'bg-lime-400 text-black hover:bg-white hover:scale-98 active:scale-95'
        }`}
      >
        {workoutActive ? 'PAUSE PROTOCOL' : 'BOOT WORKOUT ENG'}
      </button>

      <p className="text-[8px] text-zinc-600 text-center mt-2.5 font-mono">
        BIOMETRIC SYNCHRONICITY ACTIVE
      </p>
    </div>
  );
};

// 4. Dental Clinic Website Mockup (Clean medical UI)
export const DentalClinicMockup: React.FC<MockupProps> = ({ isActive }) => {
  const [selectedService, setSelectedService] = useState<'laser' | 'align' | 'implants'>('laser');
  const [appointmentBooked, setAppointmentBooked] = useState(false);

  const services = {
    laser: { title: 'Laser Cleanse Pro', price: '$149', time: '30 mins', desc: 'Precision high-frequency laser plaque removal with zero sensitivity.' },
    align: { title: '3D Invisible Aligners', price: '$2,400', time: 'Consultation', desc: 'Custom medical-grade aligners modeled with dynamic AI simulation.' },
    implants: { title: 'Titanium Micro-Implants', price: '$1,800', time: '60 mins', desc: 'Premium ceramic-veneered tooth reconstruction with lifelong guarantee.' }
  };

  return (
    <div className="w-full h-full bg-slate-50 text-slate-800 p-4 flex flex-col font-sans select-none overflow-hidden relative">
      {/* Soft teal glow in background */}
      <div className="absolute top-0 right-0 w-28 h-28 bg-emerald-100/40 blur-2xl rounded-full" />
      <div className="absolute bottom-0 left-0 w-28 h-28 bg-sky-100/40 blur-2xl rounded-full" />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-3">
        <div className="flex items-center gap-1.5">
          <Smile className="w-4 h-4 text-emerald-500" />
          <span className="font-semibold text-xs tracking-wider text-slate-900">AURA.DENT</span>
        </div>
        <span className="text-[8px] bg-emerald-500/10 text-emerald-600 px-2 py-0.5 rounded-full font-bold">
          BOARD CERTIFIED
        </span>
      </div>

      {/* Core Message */}
      <div className="mb-3 text-center">
        <h4 className="text-sm font-semibold text-slate-900">Redesigning Your Smile</h4>
        <p className="text-[9px] text-slate-500 max-w-[220px] mx-auto mt-0.5 leading-snug">
          Where ultra-precise modern technology meets peaceful wellness comfort.
        </p>
      </div>

      {/* Interactive Tabs */}
      <div className="flex gap-1.5 mb-3 bg-slate-200/50 p-0.5 rounded-lg border border-slate-200">
        {(['laser', 'align', 'implants'] as const).map((svc) => (
          <button
            key={svc}
            onClick={() => {
              setSelectedService(svc);
              setAppointmentBooked(false);
            }}
            className={`flex-1 py-1 rounded-md text-[9px] font-medium capitalize transition-all duration-200 ${
              selectedService === svc
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            {svc}
          </button>
        ))}
      </div>

      {/* Service Details Panel */}
      <div className="flex-1 bg-white border border-slate-200 rounded-xl p-3 flex flex-col justify-between mb-3 shadow-sm relative">
        <div>
          <div className="flex justify-between items-start mb-1">
            <h5 className="text-xs font-semibold text-slate-900">
              {services[selectedService].title}
            </h5>
            <span className="text-xs font-bold text-emerald-600">
              {services[selectedService].price}
            </span>
          </div>
          <div className="flex items-center gap-2 text-[8px] text-slate-400 mb-2 font-mono">
            <span className="flex items-center gap-0.5"><Clock className="w-2.5 h-2.5" /> {services[selectedService].time}</span>
            <span>•</span>
            <span className="text-emerald-500 font-bold">99.8% Comfort Rating</span>
          </div>
          <p className="text-[9px] text-slate-600 leading-relaxed">
            {services[selectedService].desc}
          </p>
        </div>

        <button
          onClick={() => setAppointmentBooked(true)}
          disabled={appointmentBooked}
          className={`w-full py-1.5 rounded-lg text-[10px] font-semibold tracking-wide flex items-center justify-center gap-1 transition-all duration-300 ${
            appointmentBooked 
              ? 'bg-emerald-100 text-emerald-700 border border-emerald-200 cursor-default' 
              : 'bg-emerald-600 hover:bg-slate-900 text-white active:scale-95 cursor-pointer'
          }`}
        >
          {appointmentBooked ? (
            <>
              <CheckCircle className="w-3 h-3 text-emerald-600" />
              Appointment Reserved!
            </>
          ) : (
            'Book 1-Click Consultation'
          )}
        </button>
      </div>

      {/* Doctor review line */}
      <div className="text-[8px] text-center text-slate-400 flex items-center justify-center gap-1">
        <ShieldCheck className="w-3 h-3 text-emerald-500" /> Fully sterile surgical suites.
      </div>
    </div>
  );
};

// 5. Dairy Website Mockup (Milk splash animation concept)
export const DairyMockup: React.FC<MockupProps> = ({ isActive }) => {
  const [creaminess, setCreaminess] = useState(85);

  return (
    <div className="w-full h-full bg-[#f4f7f6] text-sky-950 p-4 flex flex-col font-sans select-none overflow-hidden relative">
      {/* Decorative Sky Theme clouds / milk splashes */}
      <div className="absolute top-1/4 -right-10 w-24 h-24 bg-white/80 rounded-full blur-xl border border-sky-200/20" />
      <div className="absolute bottom-1/3 -left-10 w-24 h-24 bg-sky-200/40 rounded-full blur-xl" />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-sky-950/5 pb-2 mb-3">
        <div className="flex items-center gap-1.5">
          <Droplets className="w-4 h-4 text-sky-500" />
          <span className="font-extrabold text-xs tracking-wider text-sky-900">PURE.CRÈME</span>
        </div>
        <span className="text-[8px] bg-sky-100 text-sky-600 px-2 py-0.5 rounded-full font-bold">
          100% ORGANIC
        </span>
      </div>

      {/* Hero Visual Block */}
      <div className="flex-1 flex flex-col justify-between relative z-10">
        <div className="text-center mb-1">
          <h4 className="text-sm font-bold text-sky-950">A2 Heritage Pastures</h4>
          <p className="text-[9px] text-sky-600/80 mt-0.5">Grass-fed heirloom Jersey cows producing premium fats.</p>
        </div>

        {/* Dynamic Interactive Bottle Block */}
        <div className="relative h-20 flex items-center justify-center my-1">
          {/* Wave effect representation based on Creaminess state */}
          <div className="w-12 h-16 bg-white border-2 border-sky-200 rounded-lg relative overflow-hidden flex flex-col justify-end shadow-md">
            <div 
              className="w-full bg-sky-100/60 border-t border-sky-300 transition-all duration-500"
              style={{ height: `${creaminess}%` }}
            />
            {/* Liquid contents indicator */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-[8px] text-sky-950/80 font-bold font-mono">
              <div>CRÈME</div>
              <div>{creaminess}%</div>
            </div>
          </div>
          
          <div className="absolute -right-2 top-0 bg-white border border-sky-100 rounded-lg p-1.5 shadow-sm text-center">
            <div className="text-[7px] text-sky-500 font-bold uppercase">FAT RATING</div>
            <div className="text-xs font-extrabold text-sky-900">A++ Class</div>
          </div>
        </div>

        {/* Creaminess Slider */}
        <div className="bg-white/80 border border-sky-100 rounded-xl p-2.5 shadow-sm">
          <div className="flex justify-between items-center text-[9px] text-sky-900 font-bold mb-1">
            <span>Creaminess Density</span>
            <span className="font-mono">{creaminess}% fat</span>
          </div>
          <input 
            type="range" 
            min="30" 
            max="95" 
            value={creaminess} 
            onChange={(e) => setCreaminess(Number(e.target.value))}
            className="w-full accent-sky-500 h-1 bg-sky-100 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-[7px] text-sky-400 font-semibold mt-1">
            <span>Standard Whole Milk</span>
            <span>Double Crème Gold</span>
          </div>
        </div>
      </div>

      <p className="text-[7px] text-center text-sky-400 font-mono mt-2">
        ZERO ADDITIVES • COLD PRESSED • RAW SOURCE
      </p>
    </div>
  );
};

// 6. Salon Website Mockup (Luxury beauty UI)
export const SalonMockup: React.FC<MockupProps> = ({ isActive }) => {
  const [selectedCare, setSelectedCare] = useState<number | null>(null);

  const programs = [
    { name: 'Balayage Artistry', price: '$350', time: '120 min', rate: '5.0' },
    { name: 'Hydro-Facial Glow', price: '$180', time: '60 min', rate: '4.9' },
    { name: 'Gold Dust Pedicure', price: '$95', time: '45 min', rate: '4.8' },
  ];

  return (
    <div className="w-full h-full bg-[#171312] text-[#f7f5f2] p-4 flex flex-col font-sans select-none overflow-hidden relative">
      {/* Warm Rose-Gold lighting ambient */}
      <div className="absolute top-0 left-0 w-24 h-24 bg-rose-500/10 blur-2xl rounded-full" />
      <div className="absolute bottom-0 right-0 w-24 h-24 bg-amber-500/10 blur-2xl rounded-full" />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-rose-500/10 pb-2 mb-3">
        <div className="flex items-center gap-1.5">
          <Scissors className="w-4 h-4 text-rose-300" />
          <span className="font-semibold text-xs tracking-widest uppercase text-rose-100">MAISON GLOW</span>
        </div>
        <span className="text-[8px] border border-rose-500/20 text-rose-300 bg-rose-500/5 px-2 py-0.5 rounded-full font-serif italic">
          Haute Couture
        </span>
      </div>

      {/* Branding Message */}
      <div className="text-center mb-3">
        <h4 className="font-serif text-sm text-rose-100 italic">Unveil Your Divine Beauty</h4>
        <p className="text-[9px] text-[#f7f5f2]/60 mt-0.5">Bespoke cosmetic treatments meticulously crafted by international artists.</p>
      </div>

      {/* Treatment Offerings */}
      <div className="flex-1 space-y-2 overflow-y-auto">
        {programs.map((prog, idx) => (
          <div
            key={prog.name}
            onClick={() => setSelectedCare(idx)}
            className={`p-2.5 rounded-xl border transition-all duration-300 cursor-pointer flex items-center justify-between ${
              selectedCare === idx
                ? 'bg-rose-500/15 border-rose-400/50 text-white'
                : 'bg-black/10 border-white/5 text-rose-100/70 hover:border-white/10'
            }`}
          >
            <div>
              <div className="text-xs font-medium text-rose-50">{prog.name}</div>
              <div className="flex items-center gap-2 text-[8px] text-rose-300/60 mt-0.5">
                <span>{prog.time}</span>
                <span>•</span>
                <span className="flex items-center gap-0.5 text-amber-300"><Star className="w-2 h-2 fill-amber-300" /> {prog.rate}</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs font-bold text-rose-300 font-mono">{prog.price}</div>
              <span className="text-[7px] text-rose-100/40 uppercase tracking-widest font-semibold block mt-0.5">
                {selectedCare === idx ? 'Selected ✓' : 'Select'}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Book CTA */}
      <button
        className="w-full mt-3 py-2 rounded-xl text-xs font-semibold tracking-wider uppercase bg-rose-300 hover:bg-rose-400 text-neutral-950 transition-all duration-300 active:scale-95 cursor-pointer"
      >
        Proceed with {selectedCare !== null ? programs[selectedCare].name.split(' ')[0] : 'Consultation'}
      </button>
    </div>
  );
};

// 7. E-commerce Website Mockup (Floating product cards)
export const EcommerceMockup: React.FC<MockupProps> = ({ isActive }) => {
  const [cartCount, setCartCount] = useState(0);
  const [selectedColor, setSelectedColor] = useState<'gold' | 'black' | 'silver'>('gold');

  const products = {
    gold: { name: 'Aura Gilded Speaker', price: '$899', image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=300&q=80' },
    black: { name: 'Aura Obsidian Speaker', price: '$849', image: 'https://images.unsplash.com/photo-1608248597481-496100c80836?auto=format&fit=crop&w=300&q=80' },
    silver: { name: 'Aura Platinum Speaker', price: '$879', image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=300&q=80' }
  };

  const product = products[selectedColor];

  return (
    <div className="w-full h-full bg-[#121212] text-[#f3f4f6] p-4 flex flex-col font-sans select-none overflow-hidden relative">
      {/* Ambient gradient circles */}
      <div className="absolute top-1/3 left-1/4 w-28 h-28 bg-yellow-500/10 blur-2xl rounded-full" />
      <div className="absolute bottom-0 right-0 w-24 h-24 bg-zinc-800/20 blur-xl rounded-full" />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-3">
        <span className="font-bold text-xs tracking-widest text-white">VOLT.ACOUSTIC</span>
        
        {/* Interactive Shopping Bag Counter */}
        <div className="relative cursor-pointer hover:scale-105 active:scale-95 transition-transform" onClick={() => setCartCount(0)}>
          <ShoppingBag className="w-4 h-4 text-white" />
          {cartCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 bg-yellow-500 text-black text-[7px] font-bold rounded-full w-3.5 h-3.5 flex items-center justify-center animate-bounce">
              {cartCount}
            </span>
          )}
        </div>
      </div>

      {/* Product Card Container */}
      <div className="flex-1 bg-neutral-950/40 border border-white/5 rounded-xl p-3 flex flex-col justify-between relative overflow-hidden shadow-lg">
        {/* Sale Tag */}
        <span className="absolute top-2 left-2 bg-yellow-500/10 border border-yellow-500/30 text-yellow-500 text-[8px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">
          Limited Drop
        </span>

        {/* Product Visual */}
        <div className="h-20 flex items-center justify-center mb-2 relative">
          <div className="w-16 h-16 bg-neutral-900 border border-white/10 rounded-full flex items-center justify-center relative shadow-md group overflow-hidden">
            <span className="w-12 h-12 rounded-full border border-yellow-500/20 absolute animate-ping duration-1000" />
            <span className="w-10 h-10 rounded-full border-2 border-yellow-500/30 absolute animate-pulse" />
            {/* Symbol for premium speaker design */}
            <Droplets className="w-5 h-5 text-yellow-400 rotate-180" />
          </div>
        </div>

        {/* Product Info */}
        <div className="text-center mb-2">
          <h4 className="text-xs font-semibold text-white truncate">{product.name}</h4>
          <div className="text-xs font-mono font-bold text-yellow-400 mt-0.5">{product.price}</div>
        </div>

        {/* Color variants */}
        <div className="flex justify-center gap-3 mb-2.5">
          <button 
            onClick={() => setSelectedColor('gold')} 
            className={`w-3.5 h-3.5 rounded-full bg-yellow-500 border transition-all ${selectedColor === 'gold' ? 'border-white scale-125' : 'border-transparent opacity-60'}`} 
          />
          <button 
            onClick={() => setSelectedColor('black')} 
            className={`w-3.5 h-3.5 rounded-full bg-zinc-900 border transition-all ${selectedColor === 'black' ? 'border-white scale-125' : 'border-transparent opacity-60'}`} 
          />
          <button 
            onClick={() => setSelectedColor('silver')} 
            className={`w-3.5 h-3.5 rounded-full bg-zinc-400 border transition-all ${selectedColor === 'silver' ? 'border-white scale-125' : 'border-transparent opacity-60'}`} 
          />
        </div>

        {/* Add To Cart */}
        <button
          onClick={() => setCartCount(c => c + 1)}
          className="w-full py-1.5 rounded-lg bg-white text-black hover:bg-yellow-400 font-bold text-[10px] tracking-wider uppercase transition-all duration-300 active:scale-95 cursor-pointer"
        >
          Add to Cart
        </button>
      </div>

      <div className="text-[7px] text-center text-zinc-500 mt-2 font-mono">
        FREE GLOBAL EXPRESS COURIER
      </div>
    </div>
  );
};
