import React from 'react';
import { Bot, Database, Sparkles, Cpu, Layers, Target } from 'lucide-react';

interface BannerCompactProps {
  category: string;
  title: string;
  description: string;
  icon?: 'bot' | 'database' | 'sparkles' | 'cpu' | 'layers' | 'target';
}

export const BannerCompact: React.FC<BannerCompactProps> = ({
  category,
  title,
  description,
  icon = 'bot'
}) => {
  const renderIcon = () => {
    switch (icon) {
      case 'database': return <Database className="w-5 h-5 text-[#1351B4]" />;
      case 'sparkles': return <Sparkles className="w-5 h-5 text-[#1351B4]" />;
      case 'cpu': return <Cpu className="w-5 h-5 text-[#1351B4]" />;
      case 'layers': return <Layers className="w-5 h-5 text-[#1351B4]" />;
      case 'target': return <Target className="w-5 h-5 text-[#1351B4]" />;
      default: return <Bot className="w-5 h-5 text-[#1351B4]" />;
    }
  };

  return (
    <div className="w-full bg-[#EDF5FF] border border-[#C5D4EB]/60 rounded-2xl p-6 sm:p-8 relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
      
      {/* Left: Text & Badge */}
      <div className="relative z-10 max-w-2xl">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-9 h-9 rounded-full bg-white shadow-sm flex items-center justify-center">
            {renderIcon()}
          </div>
          <span className="font-rawline font-bold text-xs uppercase tracking-wider text-[#71767A]">
            {category}
          </span>
        </div>

        <h1 className="font-rawline font-bold text-2xl sm:text-3xl text-[#071D41] tracking-tight mb-2">
          {title}
        </h1>

        <p className="font-rawline text-sm sm:text-base text-[#071D41]/90 leading-relaxed">
          {description}
        </p>
      </div>

      {/* Right: Mascote Arara & AI Hologram Visual */}
      <div className="relative shrink-0 flex items-center justify-end w-full md:w-auto">
        <div className="relative w-48 h-36 flex items-center justify-center">
          {/* Subtle glowing halo */}
          <div className="absolute inset-0 bg-blue-300/30 rounded-full blur-xl" />
          
          {/* SVG Composition of Macaw Mascot with Headset & Tech Icons */}
          <svg className="w-full h-full relative z-10" viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Tech grid & floating icons */}
            <rect x="20" y="25" width="24" height="24" rx="6" fill="white" fillOpacity="0.9" filter="drop-shadow(0px 2px 4px rgba(0,0,0,0.05))"/>
            <path d="M28 37H36M32 33V41" stroke="#1351B4" strokeWidth="2" strokeLinecap="round"/>

            <rect x="50" y="8" width="28" height="28" rx="8" fill="#1351B4" fillOpacity="0.9"/>
            <circle cx="64" cy="22" r="5" stroke="#FFCD07" strokeWidth="2"/>
            <path d="M64 14V17M64 27V30M56 22H59M69 22H72" stroke="#FFCD07" strokeWidth="1.5" strokeLinecap="round"/>

            <rect x="15" y="70" width="30" height="30" rx="8" fill="white" fillOpacity="0.9"/>
            <path d="M22 80H38M22 85H34M22 90H30" stroke="#2670E8" strokeWidth="2" strokeLinecap="round"/>

            {/* Blue Macaw Head & Beak Silhouette */}
            <path d="M125 15C100 15 85 35 90 65C92 78 88 95 80 110C95 118 120 115 138 105C155 95 170 75 168 50C165 25 145 15 125 15Z" fill="#1351B4"/>
            <path d="M110 38C105 38 100 45 102 55C104 62 112 68 120 65C128 62 130 52 128 45C125 40 118 38 110 38Z" fill="#FCFCFC"/>
            <circle cx="114" cy="50" r="4.5" fill="#071D41"/>
            <circle cx="112" cy="48" r="1.5" fill="white"/>

            {/* Yellow / Black Beak */}
            <path d="M88 55C75 58 60 70 65 92C78 90 92 82 98 70L88 55Z" fill="#071D41"/>
            <path d="M92 72C80 82 72 88 78 95C85 92 95 85 98 78L92 72Z" fill="#FFCD07"/>

            {/* Headset with Mic */}
            <path d="M100 32C105 20 125 18 140 25C150 30 155 42 153 58" stroke="#1B1B1B" strokeWidth="4" strokeLinecap="round"/>
            <rect x="145" y="45" width="12" height="22" rx="6" fill="#1B1B1B"/>
            <path d="M150 65C148 78 135 88 120 92" stroke="#1B1B1B" strokeWidth="2.5" strokeLinecap="round"/>
            <circle cx="118" cy="92" r="3" fill="#155BCB"/>

            {/* Digital Tablet glowing */}
            <rect x="90" y="105" width="80" height="40" rx="6" fill="#071D41" stroke="#2670E8" strokeWidth="2"/>
            <rect x="98" y="112" width="40" height="4" rx="2" fill="#EDF5FF"/>
            <rect x="98" y="120" width="24" height="4" rx="2" fill="#FFCD07"/>
            <circle cx="155" cy="122" r="6" fill="#155BCB"/>
          </svg>
        </div>
      </div>

    </div>
  );
};
