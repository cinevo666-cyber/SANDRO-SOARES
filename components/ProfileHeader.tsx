import React from 'react';
import GlassCard from './GlassCard';

const ProfileHeader: React.FC = () => {
  return (
    <GlassCard className="p-8 flex flex-col items-center text-center relative overflow-hidden" delay={0.1}>
      {/* Decorative Gold Glow */}
      <div className="absolute top-[-50px] left-1/2 transform -translate-x-1/2 w-32 h-32 bg-[#D4AF37] opacity-20 blur-[60px] rounded-full pointer-events-none"></div>

      <div className="relative mb-4 group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-[#D4AF37] to-[#8a701e] rounded-full opacity-75 blur group-hover:opacity-100 transition duration-500"></div>
        <img 
          src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop" 
          alt="Sandro Soares" 
          className="relative w-32 h-32 rounded-full object-cover border-4 border-[#1a1a1a] shadow-2xl"
        />
      </div>

      <h1 className="text-2xl font-bold text-white tracking-wide mb-1">
        SANDRO SOARES
      </h1>
      
      <p className="text-[#D4AF37] font-semibold text-sm uppercase tracking-widest mb-4">
        Consultor de Veículos de Luxo
      </p>

      <p className="text-gray-300 text-sm leading-relaxed max-w-xs font-light">
        "Conectando você ao carro dos seus sonhos com atendimento exclusivo e personalizado."
      </p>
    </GlassCard>
  );
};

export default ProfileHeader;