import React from 'react';
import { ChevronRight, Zap } from 'lucide-react';
import GlassCard from './GlassCard';

const FeaturedCar: React.FC = () => {
  return (
    <GlassCard className="w-full overflow-hidden group cursor-pointer border border-white/10 hover:border-[#D4AF37]/50 transition-all duration-300" delay={0.6}>
      <div className="relative h-48 overflow-hidden">
        <div className="absolute top-3 right-3 bg-[#D4AF37] text-black text-xs font-bold px-3 py-1 rounded-full z-10 flex items-center gap-1">
          <Zap size={12} fill="black" />
          DESTAQUE DO MÊS
        </div>
        <img 
          src="https://images.unsplash.com/photo-1621135802920-133df287f89c?q=80&w=800&auto=format&fit=crop" 
          alt="Lamborghini Revuelto" 
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90"></div>
        
        <div className="absolute bottom-3 left-4">
          <h3 className="text-white font-bold text-lg drop-shadow-md">Lamborghini Revuelto</h3>
          <p className="text-[#D4AF37] font-semibold text-sm">2025 • Híbrido V12</p>
        </div>
      </div>
      
      <div className="p-4 flex items-center justify-between bg-black/20">
        <div>
          <p className="text-xs text-gray-400 uppercase tracking-wider">Investimento</p>
          <p className="text-xl font-bold text-white">MZN 74.375.000</p>
        </div>
        <button className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white group-hover:bg-[#D4AF37] group-hover:text-black transition-colors duration-300">
          <ChevronRight size={20} />
        </button>
      </div>
    </GlassCard>
  );
};

export default FeaturedCar;