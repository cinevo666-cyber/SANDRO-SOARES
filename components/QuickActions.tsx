import React from 'react';
import { MessageCircle, MapPin, Mail, Briefcase } from 'lucide-react';
import GlassCard from './GlassCard';

const QuickActions: React.FC = () => {
  const actions = [
    { 
      label: 'WhatsApp', 
      icon: <MessageCircle size={24} />, 
      onClick: () => window.open('https://wa.me/', '_blank') 
    },
    { 
      label: 'Localização', 
      icon: <MapPin size={24} />, 
      onClick: () => window.open('https://maps.google.com', '_blank') 
    },
    { 
      label: 'E-mail', 
      icon: <Mail size={24} />, 
      onClick: () => window.location.href = 'mailto:contato@sandrosoares.com' 
    },
    { 
      label: 'Portfólio', 
      icon: <Briefcase size={24} />, 
      onClick: () => window.open('#', '_blank') 
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 w-full">
      {actions.map((action, index) => (
        <GlassCard 
          key={index} 
          delay={0.2 + (index * 0.1)}
          className="p-4 flex flex-col items-center justify-center gap-3 hover:bg-white/10 transition-colors duration-300 cursor-pointer group border border-white/5 hover:border-[#D4AF37]/50"
          onClick={action.onClick}
        >
          <div className="text-[#D4AF37] group-hover:scale-110 transition-transform duration-300 drop-shadow-[0_0_8px_rgba(212,175,55,0.4)]">
            {action.icon}
          </div>
          <span className="text-sm font-medium text-gray-200 group-hover:text-white">
            {action.label}
          </span>
        </GlassCard>
      ))}
    </div>
  );
};

export default QuickActions;