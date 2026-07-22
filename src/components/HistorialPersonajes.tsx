import React, { useState } from 'react';
import {
  Search,
  Filter,
  Eye,
  Edit,
  Trash2,
  Copy,
  Download,
  Upload,
  PlusCircle,
  Sword,
  Shield,
  Zap,
  Sparkles,
  RefreshCw,
  Flame,
  UserCheck,
  Feather,
  FileJson
} from 'lucide-react';
import { PersonajeDTO, RazaDTO } from '../types';

interface HistorialPersonajesProps {
  personajes: PersonajeDTO[];
  razas: RazaDTO[];
  cargando: boolean;
  onRefresh: () => void;
  onVerPersonaje: (personaje: PersonajeDTO) => void;
  onEditarPersonaje: (personaje: PersonajeDTO) => void;
  onEliminarPersonaje: (id: string) => void;
  onDuplicarPersonaje: (personaje: PersonajeDTO) => void;
  onCrearNuevo: () => void;
  onImportarJSON: (jsonString: string) => void;
}

export const HistorialPersonajes: React.FC<HistorialPersonajesProps> = ({
  personajes,
  razas,
  cargando,
  onRefresh,
  onVerPersonaje,
  onEditarPersonaje,
  onEliminarPersonaje,
  onDuplicarPersonaje,
  onCrearNuevo,
  onImportarJSON,
}) => {
  const [busqueda, setBusqueda] = useState('');
  const [razaFiltro, setRazaFiltro] = useState<string>('todas');
  const [faccionFiltro, setFaccionFiltro] = useState<string>('todas');
  const [orden, setOrden] = useState<'fecha-desc' | 'fecha-asc' | 'nivel-desc' | 'nombre-asc'>('fecha-desc');
  const [modalImportar, setModalImportar] = useState(false);
  const [personajeAEliminar, setPersonajeAEliminar] = useState<PersonajeDTO | null>(null);
  const [jsonInput, setJsonInput] = useState('');
  const [errorImport, setErrorImport] = useState<string | null>(null);

  // Filter & Sort Logic
  const personajesFiltrados = personajes.filter((p) => {
    const textoMatch =
      p.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      (p.titulo && p.titulo.toLowerCase().includes(busqueda.toLowerCase())) ||
      p.estiloJuego.toLowerCase().includes(busqueda.toLowerCase()) ||
      p.armaPrincipal.toLowerCase().includes(busqueda.toLowerCase()) ||
      p.gritoFavorito.toLowerCase().includes(busqueda.toLowerCase());

    const razaMatch = razaFiltro === 'todas' || p.razaId.toLowerCase() === razaFiltro.toLowerCase();
    const faccionMatch = faccionFiltro === 'todas' || p.faccion.toLowerCase().includes(faccionFiltro.toLowerCase());

    return textoMatch && razaMatch && faccionMatch;
  }).sort((a, b) => {
    if (orden === 'fecha-desc') {
      return new Date(b.creadoEn || 0).getTime() - new Date(a.creadoEn || 0).getTime();
    }
    if (orden === 'fecha-asc') {
      return new Date(a.creadoEn || 0).getTime() - new Date(b.creadoEn || 0).getTime();
    }
    if (orden === 'nivel-desc') {
      return b.nivel - a.nivel;
    }
    if (orden === 'nombre-asc') {
      return a.nombre.localeCompare(b.nombre);
    }
    return 0;
  });

  const handleConfirmarImportacion = () => {
    try {
      setErrorImport(null);
      const parsed = JSON.parse(jsonInput);
      if (!parsed.nombre || !parsed.razaId) {
        throw new Error('El JSON debe contener al menos los campos "nombre" y "razaId".');
      }
      onImportarJSON(jsonInput);
      setModalImportar(false);
      setJsonInput('');
    } catch (err: any) {
      setErrorImport(err.message || 'Error analizando la estructura JSON.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Vault Header Banner */}
      <div className="relative overflow-hidden bg-[#14110e] border-2 border-[#4a3b2c] p-6 shadow-[0_8px_24px_rgba(0,0,0,0.9)]">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-5 h-5 text-[#c4a478]" />
              <h2 className="text-2xl sm:text-3xl font-cinzel font-bold text-[#e8d5b7]">
                Historial de Personajes
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#a38c6c] font-body max-w-2xl">
              Fichas de héroes y campeones de Skyrim resguardadas en los Pergaminos Antiguos de la Bóveda del Reino.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={onRefresh}
              className="flex items-center gap-2 px-3 py-2 bg-[#1d1712] border border-[#544231] text-[#c4a478] text-xs font-cinzel hover:bg-[#2b2118] hover:border-[#8c6e4e] transition-all"
              title="Sincronizar con la Bóveda"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-[#c4a478] ${cargando ? 'animate-spin' : ''}`} />
              <span>Sincronizar</span>
            </button>

            <button
              onClick={() => setModalImportar(true)}
              className="flex items-center gap-2 px-3 py-2 bg-[#1d1712] border border-[#544231] text-[#c4a478] text-xs font-cinzel hover:bg-[#2b2118] hover:border-[#8c6e4e] transition-all"
            >
              <Upload className="w-3.5 h-3.5 text-[#c4a478]" />
              <span>Importar Pergamino</span>
            </button>

            <button
              onClick={onCrearNuevo}
              className="flex items-center gap-2 px-4 py-2 bg-[#362a1f] border-2 border-[#8c6e4e] text-[#f2e3c9] font-cinzel font-semibold text-xs sm:text-sm hover:bg-[#4a3a2c] hover:border-[#ba986e] transition-all shadow-[0_0_10px_rgba(0,0,0,0.8)]"
            >
              <PlusCircle className="w-4 h-4 text-[#c4a478]" />
              <span>Crear Ficha</span>
            </button>
          </div>
        </div>
      </div>

      {/* Search and Filters Bar */}
      <div className="bg-[#120f0c] border border-[#3d3124] p-4 space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {/* Search Input */}
          <div className="md:col-span-2 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8c775d]" />
            <input
              type="text"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar por nombre, título, arma o grito..."
              className="w-full pl-9 pr-3 py-2 bg-[#090807] border border-[#3d3124] text-[#e8d5b7] placeholder-[#6b5844] text-xs sm:text-sm font-body focus:outline-none focus:border-[#8c6e4e]"
            />
          </div>

          {/* Race Filter */}
          <div>
            <select
              value={razaFiltro}
              onChange={(e) => setRazaFiltro(e.target.value)}
              className="w-full px-3 py-2 bg-[#090807] border border-[#3d3124] text-[#e8d5b7] text-xs sm:text-sm font-body focus:outline-none focus:border-[#8c6e4e]"
            >
              <option value="todas">Todas las Razas ({personajes.length})</option>
              {razas.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.nombre}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Order */}
          <div>
            <select
              value={orden}
              onChange={(e) => setOrden(e.target.value as any)}
              className="w-full px-3 py-2 bg-[#090807] border border-[#3d3124] text-[#e8d5b7] text-xs sm:text-sm font-body focus:outline-none focus:border-[#8c6e4e]"
            >
              <option value="fecha-desc">Más Recientes Primero</option>
              <option value="fecha-asc">Más Antiguos Primero</option>
              <option value="nivel-desc">Mayor Nivel</option>
              <option value="nombre-asc">Nombre (A - Z)</option>
            </select>
          </div>
        </div>

        {/* Active Filters Summary */}
        <div className="flex flex-wrap items-center justify-between text-xs text-[#8c775d] pt-2 border-t border-[#2d241a]">
          <span>
            Mostrando <strong>{personajesFiltrados.length}</strong> de <strong>{personajes.length}</strong> personajes registrados.
          </span>
          {(busqueda || razaFiltro !== 'todas' || faccionFiltro !== 'todas') && (
            <button
              onClick={() => {
                setBusqueda('');
                setRazaFiltro('todas');
                setFaccionFiltro('todas');
              }}
              className="text-[#c4a478] hover:underline"
            >
              Limpiar Filtros
            </button>
          )}
        </div>
      </div>

      {/* Cards Grid / Empty State */}
      {cargando ? (
        <div className="flex flex-col items-center justify-center py-16 text-[#a38c6c] font-body space-y-3">
          <RefreshCw className="w-8 h-8 text-[#c4a478] animate-spin" />
          <p>Abriendo los pergaminos de la Bóveda...</p>
        </div>
      ) : personajesFiltrados.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 px-4 bg-[#14110e] border border-dashed border-[#4a3b2c] text-center space-y-4">
          <div className="p-4 bg-[#1d1712] border border-[#544231]">
            <Feather className="w-10 h-10 text-[#c4a478]" />
          </div>
          <h3 className="text-xl font-cinzel text-[#e8d5b7]">No se encontraron fichas de personaje</h3>
          <p className="text-xs sm:text-sm text-[#a38c6c] font-body max-w-md">
            {busqueda || razaFiltro !== 'todas'
              ? 'No hay registros que coincidan con los criterios de búsqueda seleccionados.'
              : 'Aún no has creado ninguna ficha. ¡Genera el primer héroe de Skyrim para registrarlo en el gran códice!'}
          </p>
          <button
            onClick={onCrearNuevo}
            className="px-5 py-2.5 bg-[#362a1f] border-2 border-[#8c6e4e] text-[#f2e3c9] font-cinzel font-bold text-sm hover:bg-[#4a3a2c] transition-all"
          >
            Crear Ficha Ahora
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {personajesFiltrados.map((personaje) => (
            <div
              key={personaje.id}
              className="group relative flex flex-col justify-between bg-[#14110e] border-2 border-[#3d3124] hover:border-[#8c6e4e] transition-all duration-200 shadow-[0_6px_18px_rgba(0,0,0,0.85)] overflow-hidden"
            >
              {/* Top Accent Bar */}
              <div className="h-1 bg-[#5c4733] group-hover:bg-[#8c6e4e] transition-colors" />

              <div className="p-5 space-y-4">
                {/* Header Info */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-block text-[10px] font-medieval uppercase tracking-widest px-2 py-0.5 bg-[#211a14] border border-[#4a3b2c] text-[#c4a478] mb-1">
                      {personaje.razaNombre || personaje.razaId}
                    </span>
                    <h3 className="text-lg font-cinzel font-bold text-[#e8d5b7] group-hover:text-white transition-colors leading-tight">
                      {personaje.nombre}
                    </h3>
                    {personaje.titulo && (
                      <p className="text-xs italic text-[#a38c6c] font-body">"{personaje.titulo}"</p>
                    )}
                  </div>

                  {/* Level Badge */}
                  <div className="flex flex-col items-center justify-center w-11 h-11 bg-[#090807] border border-[#4a3b2c]">
                    <span className="text-[9px] uppercase font-medieval text-[#8c775d]">NIV</span>
                    <span className="text-sm font-cinzel font-bold text-[#c4a478]">{personaje.nivel}</span>
                  </div>
                </div>

                {/* Stat Bars (Health, Magicka, Stamina) */}
                <div className="grid grid-cols-3 gap-2 bg-[#090807] p-2.5 border border-[#2d241a]">
                  {/* Salud */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[10px] font-body text-red-300">
                      <span>Salud</span>
                      <span className="font-bold">{personaje.salud}</span>
                    </div>
                    <div className="h-1.5 w-full bg-[#200a0a]">
                      <div
                        className="h-full bg-red-800"
                        style={{ width: `${Math.min(100, (personaje.salud / 400) * 100)}%` }}
                      />
                    </div>
                  </div>

                  {/* Magia */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[10px] font-body text-sky-300">
                      <span>Magia</span>
                      <span className="font-bold">{personaje.magia}</span>
                    </div>
                    <div className="h-1.5 w-full bg-[#0a1826]">
                      <div
                        className="h-full bg-sky-700"
                        style={{ width: `${Math.min(100, (personaje.magia / 400) * 100)}%` }}
                      />
                    </div>
                  </div>

                  {/* Aguante */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[10px] font-body text-emerald-300">
                      <span>Aguante</span>
                      <span className="font-bold">{personaje.aguante}</span>
                    </div>
                    <div className="h-1.5 w-full bg-[#0a2012]">
                      <div
                        className="h-full bg-emerald-700"
                        style={{ width: `${Math.min(100, (personaje.aguante / 400) * 100)}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Key Attributes Grid */}
                <div className="text-xs space-y-1.5 font-body text-[#d9c5a0]">
                  <div className="flex items-center gap-2">
                    <Sword className="w-3.5 h-3.5 text-[#c4a478] shrink-0" />
                    <span className="truncate">
                      <strong>Arma:</strong> {personaje.armaPrincipal}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Shield className="w-3.5 h-3.5 text-[#c4a478] shrink-0" />
                    <span className="truncate">
                      <strong>Armadura:</strong> {personaje.armadura}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Flame className="w-3.5 h-3.5 text-[#c4a478] shrink-0" />
                    <span className="truncate">
                      <strong>Grito:</strong> {personaje.gritoFavorito}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-[11px] text-[#8c775d] pt-1">
                    <UserCheck className="w-3.5 h-3.5 text-[#ba986e] shrink-0" />
                    <span className="truncate">Ficción: {personaje.faccion}</span>
                  </div>
                </div>

                {/* Lore snippet */}
                {personaje.historiaLore && (
                  <p className="text-xs italic text-[#b8a486] line-clamp-2 bg-[#090807] p-2 border border-[#2d241a]">
                    "{personaje.historiaLore}"
                  </p>
                )}
              </div>

              {/* Card Footer Action Bar */}
              <div className="bg-[#090807] border-t border-[#2d241a] p-3 flex items-center justify-between gap-1">
                <button
                  onClick={() => onVerPersonaje(personaje)}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[#211a14] border border-[#4a3b2c] text-[#e8d5b7] text-xs font-cinzel hover:bg-[#33281f] transition-all"
                  title="Ver Ficha Completa"
                >
                  <Eye className="w-3.5 h-3.5 text-[#c4a478]" />
                  <span>Ver Ficha</span>
                </button>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => onEditarPersonaje(personaje)}
                    className="p-1.5 hover:bg-[#211a14] text-[#a38c6c] hover:text-[#e8d5b7] transition-colors"
                    title="Editar Ficha"
                  >
                    <Edit className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => onDuplicarPersonaje(personaje)}
                    className="p-1.5 hover:bg-[#211a14] text-[#a38c6c] hover:text-[#e8d5b7] transition-colors"
                    title="Duplicar Personaje"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => setPersonajeAEliminar(personaje)}
                    className="p-1.5 hover:bg-[#2e0e0e] text-red-400 hover:text-red-300 transition-colors"
                    title="Eliminar Registro"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal for Importing JSON */}
      {modalImportar && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-xl bg-[#14110e] border-2 border-[#544231] p-6 shadow-[0_0_30px_rgba(0,0,0,0.95)] space-y-4">
            <div className="flex items-center justify-between border-b border-[#3d3124] pb-3">
              <div className="flex items-center gap-2">
                <FileJson className="w-5 h-5 text-[#c4a478]" />
                <h3 className="text-xl font-cinzel font-bold text-[#e8d5b7]">Importar Ficha de Personaje</h3>
              </div>
              <button
                onClick={() => setModalImportar(false)}
                className="text-[#8c775d] hover:text-white text-lg font-bold"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-[#a38c6c] font-body">
              Pega la estructura de la ficha de personaje de Skyrim para registrarla directamente en los anales del reino.
            </p>

            <textarea
              rows={8}
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
              placeholder={`{\n  "nombre": "Gormlaith la Intrépida",\n  "razaId": "nord",\n  "nivel": 30,\n  "salud": 250,\n  "magia": 100,\n  "aguante": 200,\n  "faccion": "Capas de la Tormenta",\n  "armaPrincipal": "Hacha de Guerra",\n  "armadura": "Armadura de Acero"\n}`}
              className="w-full p-3 bg-[#090807] border border-[#3d3124] text-[#e8d5b7] font-mono text-xs focus:outline-none focus:border-[#8c6e4e]"
            />

            {errorImport && (
              <div className="p-3 bg-[#200a0a] border border-red-800 text-red-200 text-xs font-body">
                {errorImport}
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setModalImportar(false)}
                className="px-4 py-2 bg-[#1d1712] border border-[#3d3124] text-[#a38c6c] text-xs font-cinzel hover:bg-[#2b2118]"
              >
                Cancelar
              </button>
              <button
                onClick={handleConfirmarImportacion}
                className="px-4 py-2 bg-[#362a1f] border border-[#8c6e4e] text-[#f2e3c9] font-cinzel font-bold text-xs hover:bg-[#4a3a2c]"
              >
                Registrar Ficha
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Modal for Deleting Character */}
      {personajeAEliminar && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-md bg-[#14110e] border-2 border-red-900/60 p-6 shadow-[0_0_40px_rgba(0,0,0,0.95)] space-y-4 text-center">
            <div className="flex items-center justify-center w-12 h-12 mx-auto bg-[#2e0e0e] border border-red-800 text-red-400 rounded-full">
              <Trash2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-cinzel font-bold text-[#e8d5b7]">
              ¿Eliminar Ficha de Personaje?
            </h3>
            <p className="text-xs text-[#a38c6c] font-body leading-relaxed">
              ¿Estás seguro de que deseas eliminar permanentemente la ficha de <strong className="text-[#e8d5b7]">"{personajeAEliminar.nombre}"</strong>? Esta acción borrará sus registros de la Bóveda del Reino.
            </p>
            <div className="flex items-center justify-center gap-3 pt-3">
              <button
                onClick={() => setPersonajeAEliminar(null)}
                className="px-4 py-2 bg-[#1d1712] border border-[#3d3124] text-[#a38c6c] text-xs font-cinzel hover:bg-[#2b2118]"
              >
                Cancelar
              </button>
              <button
                onClick={() => {
                  if (personajeAEliminar.id) {
                    onEliminarPersonaje(personajeAEliminar.id);
                  }
                  setPersonajeAEliminar(null);
                }}
                className="px-4 py-2 bg-red-950 border border-red-700 text-red-200 font-cinzel font-bold text-xs hover:bg-red-900 transition-colors"
              >
                Sí, Eliminar Ficha
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
