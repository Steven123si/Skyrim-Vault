import React from 'react';
import { Shield, PlusCircle, BookOpen, Scroll } from 'lucide-react';

interface NavbarProps {
  vistaActual: 'vault' | 'creador' | 'razas';
  setVistaActual: (vista: 'vault' | 'creador' | 'razas') => void;
  totalPersonajes: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  vistaActual,
  setVistaActual,
  totalPersonajes,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#0e0c0a]/95 backdrop-blur-md border-b-2 border-[#4a3b2c] shadow-[0_6px_24px_rgba(0,0,0,0.95)]">
      {/* Upper ornamental bar */}
      <div className="h-1 bg-gradient-to-r from-[#231b14] via-[#8c6e4e] to-[#231b14]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Brand / Title */}
        <div
          className="flex items-center gap-3.5 cursor-pointer group"
          onClick={() => setVistaActual('vault')}
        >
          <div className="relative flex items-center justify-center w-11 h-11 bg-[#1a1511] border-2 border-[#634e3a] shadow-inner group-hover:border-[#8c6e4e] transition-colors shrink-0">
            <Shield className="w-6 h-6 text-[#c4a478] group-hover:text-[#e8d5b7] transition-colors" />
            <div className="absolute inset-0 border border-[#2b2118] pointer-events-none" />
          </div>

          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2.5">
              <h1 className="text-xl sm:text-2xl font-cinzel font-bold tracking-widest text-[#e8d5b7] drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
                SKYRIM VAULT
              </h1>
              <span className="text-[10px] uppercase font-medieval tracking-widest px-2 py-0.5 bg-[#211a14] border border-[#544231] text-[#c4a478]">
                Códice de Tamriel
              </span>
            </div>
            <p className="text-xs text-[#a38c6c] font-body tracking-wide hidden md:block">
              Archivos Ancestrales & Registro Oficial de Héroes de Tamriel
            </p>
          </div>
        </div>

        {/* Clean, Organized Navigation Tabs */}
        <nav className="flex items-center gap-2">
          <button
            onClick={() => setVistaActual('vault')}
            className={`flex items-center gap-2 px-4 py-2 font-cinzel text-xs sm:text-sm tracking-wider transition-all border ${
              vistaActual === 'vault'
                ? 'bg-[#261f18] border-[#8c6e4e] text-[#f2e3c9] shadow-[inset_0_0_8px_rgba(0,0,0,0.8)]'
                : 'bg-[#14100d] border-[#3d3124] text-[#a38c6c] hover:text-[#e8d5b7] hover:border-[#634e3a]'
            }`}
          >
            <Scroll className="w-4 h-4 text-[#c4a478]" />
            <span>Bóveda</span>
            <span className="px-1.5 py-0.5 text-[11px] font-mono bg-[#110d0a] text-[#c4a478] border border-[#4a3b2c]">
              {totalPersonajes}
            </span>
          </button>

          <button
            onClick={() => setVistaActual('creador')}
            className={`flex items-center gap-2 px-4 py-2 font-cinzel text-xs sm:text-sm tracking-wider transition-all border ${
              vistaActual === 'creador'
                ? 'bg-[#261f18] border-[#8c6e4e] text-[#f2e3c9] shadow-[inset_0_0_8px_rgba(0,0,0,0.8)]'
                : 'bg-[#14100d] border-[#3d3124] text-[#a38c6c] hover:text-[#e8d5b7] hover:border-[#634e3a]'
            }`}
          >
            <PlusCircle className="w-4 h-4 text-[#c4a478]" />
            <span>Nuevo Personaje</span>
          </button>

          <button
            onClick={() => setVistaActual('razas')}
            className={`flex items-center gap-2 px-4 py-2 font-cinzel text-xs sm:text-sm tracking-wider transition-all border ${
              vistaActual === 'razas'
                ? 'bg-[#261f18] border-[#8c6e4e] text-[#f2e3c9] shadow-[inset_0_0_8px_rgba(0,0,0,0.8)]'
                : 'bg-[#14100d] border-[#3d3124] text-[#a38c6c] hover:text-[#e8d5b7] hover:border-[#634e3a]'
            }`}
          >
            <BookOpen className="w-4 h-4 text-[#c4a478]" />
            <span>Razas</span>
          </button>
        </nav>
      </div>

      {/* Sub-bar Status */}
      <div className="bg-[#080706] border-t border-[#382c21] py-1 px-4 text-[11px] font-body text-[#8c775d] flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
          <span>Bóveda Activa: <strong className="text-[#c4a478]">Sincronizada con los Pergaminos Antiguos</strong></span>
        </div>
      </div>
    </header>
  );
};

