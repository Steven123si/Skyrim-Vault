import React, { useState } from 'react';
import { BookOpen, Sparkles, Shield, Zap, Search, ChevronRight, Flame } from 'lucide-react';
import { RazaDTO } from '../types';

interface CatalogoRazasProps {
  razas: RazaDTO[];
  onSeleccionarParaCrear: (raza: RazaDTO) => void;
}

export const CatalogoRazas: React.FC<CatalogoRazasProps> = ({
  razas,
  onSeleccionarParaCrear,
}) => {
  const [busqueda, setBusqueda] = useState('');
  const [filtroEstilo, setFiltroEstilo] = useState<string>('todos');
  const [razaExpandida, setRazaExpandida] = useState<string | null>(razas[0]?.id || null);

  const razasFiltradas = razas.filter((r) => {
    const matchTexto =
      r.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      r.origen.toLowerCase().includes(busqueda.toLowerCase()) ||
      r.descripcion.toLowerCase().includes(busqueda.toLowerCase());

    const matchEstilo =
      filtroEstilo === 'todos' ||
      r.estiloSugerido.some((e) => e.toLowerCase().includes(filtroEstilo.toLowerCase()));

    return matchTexto && matchEstilo;
  });

  return (
    <div className="space-y-6">
      {/* Codex Header */}
      <div className="relative overflow-hidden bg-[#14110e] border-2 border-[#4a3b2c] p-6 shadow-[0_8px_24px_rgba(0,0,0,0.9)]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <BookOpen className="w-6 h-6 text-[#c4a478]" />
              <h2 className="text-2xl sm:text-3xl font-cinzel font-bold text-[#e8d5b7]">
                Códice Arcano de Razas de Skyrim
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#a38c6c] font-body max-w-2xl">
              Explora las 10 razas jugables de Tamriel, sus orígenes territoriales, poderes raciales únicos, habilidades pasivas y afinidades mágicas o de combate.
            </p>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-[#120f0c] border border-[#3d3124] p-4 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-lg">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8c775d]" />
          <input
            type="text"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar raza por nombre u origen..."
            className="w-full pl-9 pr-3 py-2 bg-[#090807] border border-[#3d3124] text-[#e8d5b7] placeholder-[#6b5844] text-xs sm:text-sm font-body focus:outline-none focus:border-[#8c6e4e]"
          />
        </div>

        {/* Playstyle Filter */}
        <div className="flex flex-wrap items-center gap-2">
          {['todos', 'Mago', 'Arquero', 'Guerrero', 'Ladrón', 'Asesino'].map((estilo) => (
            <button
              key={estilo}
              onClick={() => setFiltroEstilo(estilo)}
              className={`px-3 py-1.5 text-xs font-cinzel capitalize transition-all ${
                filtroEstilo === estilo
                  ? 'bg-[#362a1f] border border-[#8c6e4e] text-[#f2e3c9] font-bold'
                  : 'bg-[#1d1712] text-[#a38c6c] hover:text-[#e8d5b7] border border-[#3d3124]'
              }`}
            >
              {estilo}
            </button>
          ))}
        </div>
      </div>

      {/* Races Grid / Accordion */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {razasFiltradas.map((raza) => {
          const isExpanded = razaExpandida === raza.id;

          return (
            <div
              key={raza.id}
              className={`border transition-all duration-200 overflow-hidden ${
                isExpanded
                  ? 'bg-[#14110e] border-2 border-[#8c6e4e] shadow-[0_6px_18px_rgba(0,0,0,0.85)]'
                  : 'bg-[#120f0c] border border-[#3d3124] hover:border-[#634e3a]'
              }`}
            >
              {/* Header Bar */}
              <div
                onClick={() => setRazaExpandida(isExpanded ? null : raza.id)}
                className="p-5 cursor-pointer flex items-center justify-between gap-3 border-b border-[#2d241a]"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medieval uppercase text-[#c4a478] bg-[#211a14] px-2 py-0.5 border border-[#4a3b2c]">
                      {raza.origen}
                    </span>
                    <span className="text-xs text-[#8c775d] font-body">({raza.nombreIngles})</span>
                  </div>
                  <h3 className="text-xl font-cinzel font-bold text-[#e8d5b7] mt-1">{raza.nombre}</h3>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSeleccionarParaCrear(raza);
                    }}
                    className="px-3 py-1.5 bg-[#362a1f] border border-[#8c6e4e] text-[#f2e3c9] font-cinzel font-bold text-xs hover:bg-[#4a3a2c]"
                  >
                    Crear Ficha
                  </button>
                  <ChevronRight
                    className={`w-5 h-5 text-[#c4a478] transition-transform duration-300 ${
                      isExpanded ? 'rotate-90' : ''
                    }`}
                  />
                </div>
              </div>

              {/* Race Body */}
              <div className="p-5 space-y-4">
                <p className="text-xs sm:text-sm text-[#d9c5a0] font-body leading-relaxed">
                  {raza.descripcion}
                </p>

                {/* Racial Power & Passive */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="bg-[#090807] p-3 border border-[#3d3124] space-y-1">
                    <div className="text-xs font-cinzel font-bold text-[#c4a478] flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      Poder Racial: {raza.poderRacial.nombre}
                    </div>
                    <p className="text-xs text-[#a38c6c] font-body">{raza.poderRacial.efecto}</p>
                    <span className="inline-block text-[10px] text-[#ba986e] font-medieval">
                      Recarga: {raza.poderRacial.recarga}
                    </span>
                  </div>

                  <div className="bg-[#090807] p-3 border border-[#3d3124] space-y-1">
                    <div className="text-xs font-cinzel font-bold text-[#c4a478] flex items-center gap-1.5">
                      <Shield className="w-3.5 h-3.5" />
                      Pasiva Racial: {raza.pasiva.nombre}
                    </div>
                    <p className="text-xs text-[#a38c6c] font-body">{raza.pasiva.efecto}</p>
                  </div>
                </div>

                {/* Skill Bonuses Pill Badges */}
                <div className="space-y-1.5">
                  <h4 className="text-xs font-cinzel font-bold text-[#e8d5b7]">Bonificaciones de Habilidad Iniciales:</h4>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(raza.bonificaciones).map(([skill, bonus]) => (
                      <span
                        key={skill}
                        className={`text-xs font-body px-2.5 py-1 border ${
                          bonus === 10
                            ? 'bg-[#211a14] border-[#8c6e4e] text-[#f2e3c9] font-bold'
                            : 'bg-[#120f0c] border-[#3d3124] text-[#a38c6c]'
                        }`}
                      >
                        {skill} (+{bonus})
                      </span>
                    ))}
                  </div>
                </div>

                {/* Starting Spells & Recommended Styles */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-2 border-t border-[#2d241a] text-xs font-body text-[#a38c6c]">
                  <div>
                    <strong>Hechizo Inicial:</strong> <span className="text-[#e8d5b7]">{raza.hechizoInicial}</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {raza.estiloSugerido.map((s) => (
                      <span key={s} className="px-2 py-0.5 bg-[#090807] border border-[#2d241a] text-[10px] text-[#c4a478]">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
