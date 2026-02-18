import React, { useState } from 'react';
import { UserPlus, Check } from 'lucide-react';

const SaveContactButton: React.FC = () => {
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    // Simulate vCard download or contact saving
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <button 
      onClick={handleSave}
      className="w-full relative group overflow-hidden rounded-xl animate-fade-in-up"
      style={{ animationDelay: '0.5s' }}
    >
      <div className={`absolute inset-0 w-full h-full transition-all duration-300 ${saved ? 'bg-green-600' : 'bg-[#D4AF37] hover:bg-[#b5952f]'}`}></div>
      
      <div className="relative px-6 py-4 flex items-center justify-center gap-3 transition-colors duration-300">
        {saved ? (
          <>
            <Check size={24} className="text-white" />
            <span className="font-bold text-white tracking-wide">SALVO COM SUCESSO</span>
          </>
        ) : (
          <>
            <UserPlus size={24} className="text-black group-hover:scale-110 transition-transform duration-300" />
            <span className="font-bold text-black tracking-wide">SALVAR CONTATO</span>
          </>
        )}
      </div>
      
      {/* Shine Effect */}
      {!saved && (
        <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shine" />
      )}
    </button>
  );
};

export default SaveContactButton;