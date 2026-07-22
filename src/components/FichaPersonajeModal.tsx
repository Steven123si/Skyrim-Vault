import React from 'react';
import { Shield, Sword, Sparkles, Printer, Edit, X, Flame, Heart, Droplet, Zap, UserCheck } from 'lucide-react';
import { PersonajeDTO, RazaDTO } from '../types';

interface FichaPersonajeModalProps {
  personaje: PersonajeDTO | null;
  raza?: RazaDTO;
  onClose: () => void;
  onEditar: (personaje: PersonajeDTO) => void;
}

export const FichaPersonajeModal: React.FC<FichaPersonajeModalProps> = ({
  personaje,
  raza,
  onClose,
  onEditar,
}) => {
  if (!personaje) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto animate-fadeIn">
      {/* Modal Scroll Canvas */}
      <div className="relative w-full max-w-3xl bg-[#14110e] border-2 border-[#544231] p-6 sm:p-8 shadow-[0_0_50px_rgba(0,0,0,0.95)] my-8">
        {/* Top Ornamental Corners */}
        <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-[#8c6e4e]" />
        <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-[#8c6e4e]" />
        <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-[#8c6e4e]" />
        <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-[#8c6e4e]" />

        {/* Modal Action Controls Header */}
        <div className="flex items-center justify-between border-b border-[#3d3124] pb-4 mb-6">
          <div className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-[#c4a478]" />
            <h2 className="text-xl sm:text-2xl font-cinzel font-bold text-[#e8d5b7]">
              Ficha del Pergamino Antiguo
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="p-2 bg-[#1d1712] border border-[#3d3124] text-[#a38c6c] hover:text-[#e8d5b7]"
              title="Imprimir Ficha"
            >
              <Printer className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                onClose();
                onEditar(personaje);
              }}
              className="px-3 py-1.5 bg-[#362a1f] border border-[#8c6e4e] text-[#f2e3c9] font-cinzel font-bold text-xs hover:bg-[#4a3a2c]"
            >
              Editar Ficha
            </button>

            <button
              onClick={onClose}
              className="p-2 text-[#8c775d] hover:text-white text-lg font-bold"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scroll Content Body */}
        <div className="space-y-6">
          {/* Header Banner */}
          <div className="text-center space-y-2 border-b border-[#3d3124] pb-4">
            <span className="inline-block text-xs font-medieval uppercase tracking-widest px-3 py-1 bg-[#211a14] border border-[#4a3b2c] text-[#c4a478]">
              RAZA: {personaje.razaNombre || personaje.razaId}
            </span>
            <h1 className="text-3xl sm:text-4xl font-cinzel font-extrabold text-[#e8d5b7]">
              {personaje.nombre}
            </h1>
            {personaje.titulo && (
              <p className="text-sm italic font-body text-[#a38c6c]">"{personaje.titulo}"</p>
            )}
            <p className="text-xs font-body text-[#a38c6c]">
              Nivel <strong className="text-[#c4a478]">{personaje.nivel}</strong> | {personaje.estiloJuego}
            </p>
          </div>

          {/* Core Stat Bars */}
          <div className="grid grid-cols-3 gap-3 bg-[#090807] p-4 border border-[#3d3124] text-center">
            <div className="space-y-1">
              <div className="text-xs font-body text-red-400 flex items-center justify-center gap-1">
                <Heart className="w-3.5 h-3.5 text-red-500" />
                Salud
              </div>
              <div className="text-xl font-cinzel font-bold text-white">{personaje.salud}</div>
            </div>

            <div className="space-y-1">
              <div className="text-xs font-body text-sky-400 flex items-center justify-center gap-1">
                <Droplet className="w-3.5 h-3.5 text-sky-500" />
                Magia
              </div>
              <div className="text-xl font-cinzel font-bold text-white">{personaje.magia}</div>
            </div>

            <div className="space-y-1">
              <div className="text-xs font-body text-emerald-400 flex items-center justify-center gap-1">
                <Zap className="w-3.5 h-3.5 text-emerald-500" />
                Aguante
              </div>
              <div className="text-xl font-cinzel font-bold text-white">{personaje.aguante}</div>
            </div>
          </div>

          {/* Key Identifiers Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-body text-[#d9c5a0]">
            <div className="bg-[#090807] p-3 border border-[#2d241a] space-y-2">
              <div>
                <strong className="text-[#c4a478]">Ficción / Gremio:</strong> {personaje.faccion}
              </div>
              <div>
                <strong className="text-[#c4a478]">Piedra Guardiana:</strong> {personaje.piedraGuardian}
              </div>
              <div>
                <strong className="text-[#c4a478]">Grito Favorito:</strong> {personaje.gritoFavorito}
              </div>
            </div>

            <div className="bg-[#090807] p-3 border border-[#2d241a] space-y-2">
              <div>
                <strong className="text-[#c4a478]">Arma Principal:</strong> {personaje.armaPrincipal}
              </div>
              {personaje.armaSecundaria && (
                <div>
                  <strong className="text-[#c4a478]">Arma Sec.:</strong> {personaje.armaSecundaria}
                </div>
              )}
              <div>
                <strong className="text-[#c4a478]">Armadura:</strong> {personaje.armadura}
              </div>
            </div>
          </div>

          {/* Racial Traits info */}
          {raza && (
            <div className="bg-[#090807] p-4 border border-[#3d3124] space-y-2">
              <h4 className="text-xs uppercase font-cinzel tracking-widest text-[#c4a478]">
                Rasgos Raciales de {raza.nombre}:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-body">
                <div>
                  <span className="text-[#c4a478] font-bold">⚡ Poder Diario: {raza.poderRacial.nombre}</span>
                  <p className="text-[#a38c6c]">{raza.poderRacial.efecto}</p>
                </div>
                <div>
                  <span className="text-[#c4a478] font-bold">🛡️ Pasiva: {raza.pasiva.nombre}</span>
                  <p className="text-[#a38c6c]">{raza.pasiva.efecto}</p>
                </div>
              </div>
            </div>
          )}

          {/* Skills Breakdown */}
          {personaje.habilidades && Object.keys(personaje.habilidades).length > 0 && (
            <div className="space-y-2">
              <h4 className="text-xs uppercase font-cinzel tracking-widest text-[#c4a478]">
                Matriz de Habilidades Desarrolladas:
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {Object.entries(personaje.habilidades).map(([skill, val]) => (
                  <div
                    key={skill}
                    className="flex items-center justify-between px-3 py-1.5 bg-[#090807] border border-[#2d241a] text-xs font-body"
                  >
                    <span className="text-[#a38c6c] truncate">{skill}</span>
                    <span className="font-cinzel text-[#c4a478] font-bold">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Backstory / Lore */}
          {personaje.historiaLore && (
            <div className="space-y-2">
              <h4 className="text-xs uppercase font-cinzel tracking-widest text-[#c4a478]">
                Crónica de Transfondo (Lore):
              </h4>
              <div className="p-4 bg-[#090807] border border-[#3d3124] text-xs sm:text-sm text-[#e8d5b7] font-body leading-relaxed whitespace-pre-line">
                {personaje.historiaLore}
              </div>
            </div>
          )}

          {/* Footer Metadata */}
          <div className="text-[10px] font-medieval text-[#8c775d] text-right pt-2 border-t border-[#2d241a]">
            ID: {personaje.id} | Registrado en: {personaje.creadoEn ? new Date(personaje.creadoEn).toLocaleString() : 'Reciente'}
          </div>
        </div>
      </div>
    </div>
  );
};
