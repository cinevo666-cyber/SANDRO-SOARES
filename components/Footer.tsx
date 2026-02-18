import React from 'react';
import { Instagram, Linkedin, Facebook } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full py-8 flex flex-col items-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
      <div className="flex gap-6">
        {[
            { icon: <Instagram size={20} />, href: "#" },
            { icon: <Linkedin size={20} />, href: "#" },
            { icon: <Facebook size={20} />, href: "#" }
        ].map((social, idx) => (
            <a 
                key={idx}
                href={social.href}
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-gray-400 hover:text-[#D4AF37] hover:border-[#D4AF37] hover:bg-white/5 transition-all duration-300"
            >
                {social.icon}
            </a>
        ))}
      </div>
      <p className="text-xs text-gray-500 font-light tracking-wide">
        © 2025 Consultor Sandro Soares.
      </p>
    </footer>
  );
};

export default Footer;