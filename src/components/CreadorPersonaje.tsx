import React, { useState, useEffect } from 'react';
import {
  Shield,
  User,
  Sword,
  Sparkles,
  Zap,
  Flame,
  Wand2,
  Save,
  ArrowLeft,
  ArrowRight,
  Check,
  RefreshCw,
  Heart,
  Droplet,
  Feather
} from 'lucide-react';
import { PersonajeDTO, RazaDTO } from '../types';

interface CreadorPersonajeProps {
  razas: RazaDTO[];
  personajeAEditar?: PersonajeDTO | null;
  onGuardar: (personaje: PersonajeDTO) => Promise<void>;
  onCancelar: () => void;
  onGenerarLoreIA: (dto: Partial<PersonajeDTO>) => Promise<string>;
}

// 18 Skyrim Skills grouped by archetype
const HABILIDADES_SKYRIM = {
  combate: ['A Una Mano', 'A Dos Manos', 'Arquería', 'Armadura Pesada', 'Bloqueo', 'Herrería'],
  magia: ['Alteración', 'Conjuración', 'Destrucción', 'Encantamiento', 'Ilusión', 'Restauración'],
  sigilo: ['Alquimia', 'Armadura Ligera', 'Elocuencia', 'Ganzúa', 'Robo', 'Sigilo'],
};

const PIEDRAS_GUARDIANAS = [
  'Piedra del Guerrero (+20% avance habilidades combate)',
  'Piedra del Mago (+20% avance habilidades mágicas)',
  'Piedra del Ladrón (+20% avance habilidades sigilo)',
  'Piedra del Amante (+15% avance en todas las habilidades)',
  'Piedra del Atronach (+50 Magia, +50% Absorción Hechizos, -50% Reg. Magia)',
  'Piedra del Señor (+50 Res. Armadura, +25% Res. Mágica)',
  'Piedra del Ritual (Reanima todos los cadáveres cercanos 1 vez al día)',
  'Piedra de la Sombra (Invisibilidad durante 60s 1 vez al día)',
  'Piedra del Corcel (+100 Capacidad de Carga, Armadura no pesa)',
  'Piedra de la Serpiente (Paraliza y envenena a distancia)',
  'Piedra de la Torre (Abre cerraduras Expertas o inferiores automáticamente)',
  'Piedra del Aprendiz (100% Reg. Magia, 100% Debilidad Mágica)',
  'Piedra de la Dama (+25% Reg. Salud y Aguante)',
];

const FACCIONES_SKYRIM = [
  'Los Compañeros (Jorrvaskr - Carrera de la Blanca)',
  'Gremiode Ladrónes (Riften)',
  'Hermandad Oscura (Santuario de Falkreath)',
  'Colegio de Winterhold (Artes Arcanas)',
  'Capas de la Tormenta (Liberación de Skyrim)',
  'Legión Imperial (Fuerzas del Imperio)',
  'Los Barbas Grises (Garganta del Mundo)',
  'Guardia del Alba (Dawnguard - Cazadores de Vampiros)',
  'Tribunal Volkihar (Señores Vampiros)',
  'Independiente / Mercenario de Skyrim',
];

const GRITOS_DRAGON = [
  'Fus Ro Dah (Fuerza Implacable)',
  'Yol Toor Shul (Llama del Dragón)',
  'Iiz Slen Nus (Forma de Hielo)',
  'Feim Zii Gron (Volverse Etéreo)',
  'Wuld Nah Kest (Torbellino Arrollador)',
  'Strun Bah Qo (Invocación de Tormenta)',
  'Tiid Klo Ul (Lentitud de Tiempo)',
  'Od Ah Viing (Invocación de Odahviing)',
  'Lok Vah Koor (Cielo Despejado)',
  'Joor Zah Frul (Desgarro de Dragones)',
];

export const CreadorPersonaje: React.FC<CreadorPersonajeProps> = ({
  razas,
  personajeAEditar,
  onGuardar,
  onCancelar,
  onGenerarLoreIA,
}) => {
  const [paso, setPaso] = useState<number>(1);
  const [guardando, setGuardando] = useState(false);
  const [generandoLore, setGenerandoLore] = useState(false);

  // Form State
  const [nombre, setNombre] = useState(personajeAEditar?.nombre || '');
  const [titulo, setTitulo] = useState(personajeAEditar?.titulo || '');
  const [razaSeleccionada, setRazaSeleccionada] = useState<RazaDTO>(
    razas.find((r) => r.id === personajeAEditar?.razaId) || razas[0] || {}
  );
  const [nivel, setNivel] = useState<number>(personajeAEditar?.nivel || 1);
  const [faccion, setFaccion] = useState(personajeAEditar?.faccion || FACCIONES_SKYRIM[0]);
  const [piedraGuardian, setPiedraGuardian] = useState(personajeAEditar?.piedraGuardian || PIEDRAS_GUARDIANAS[0]);
  const [estiloJuego, setEstiloJuego] = useState(
    personajeAEditar?.estiloJuego || 'Guerro Vanguardia'
  );

  // Attributes
  const [salud, setSalud] = useState<number>(personajeAEditar?.salud || 100);
  const [magia, setMagia] = useState<number>(personajeAEditar?.magia || 100);
  const [aguante, setAguante] = useState<number>(personajeAEditar?.aguante || 100);

  // Skills Map
  const [habilidades, setHabilidades] = useState<Record<string, number>>(
    personajeAEditar?.habilidades || {
      'A Una Mano': 20,
      'A Dos Manos': 15,
      Arquería: 15,
      'Armadura Pesada': 20,
      Bloqueo: 15,
      Herrería: 20,
      Destrucción: 15,
      Conjuración: 15,
      Sigilo: 15,
    }
  );

  // Equipment & Shouts
  const [armaPrincipal, setArmaPrincipal] = useState(personajeAEditar?.armaPrincipal || 'Espada de Acero de las Sombras');
  const [armaSecundaria, setArmaSecundaria] = useState(personajeAEditar?.armaSecundaria || 'Escudo de Hierro Forjado');
  const [armadura, setArmadura] = useState(personajeAEditar?.armadura || 'Armadura de Cuero y Malla de Acero');
  const [gritoFavorito, setGritoFavorito] = useState(personajeAEditar?.gritoFavorito || GRITOS_DRAGON[0]);

  // Lore / Backstory
  const [historiaLore, setHistoriaLore] = useState(personajeAEditar?.historiaLore || '');

  // When race changes, update base attributes if level is 1
  useEffect(() => {
    if (razaSeleccionada && razaSeleccionada.atributosBase && !personajeAEditar) {
      setSalud(razaSeleccionada.atributosBase.salud);
      setMagia(razaSeleccionada.atributosBase.magia);
      setAguante(razaSeleccionada.atributosBase.aguante);

      // Auto set initial skills based on race bonuses
      const initialSkills: Record<string, number> = {};
      Object.keys(HABILIDADES_SKYRIM).forEach((cat) => {
        (HABILIDADES_SKYRIM as any)[cat].forEach((sk: string) => {
          const bonus = razaSeleccionada.bonificaciones?.[sk] || 0;
          initialSkills[sk] = 15 + bonus;
        });
      });
      setHabilidades(initialSkills);
    }
  }, [razaSeleccionada]);

  const handleHabilidadChange = (nombreSkill: string, valor: number) => {
    setHabilidades((prev) => ({
      ...prev,
      [nombreSkill]: Math.min(100, Math.max(15, valor)),
    }));
  };

  const handleGenerarLore = async () => {
    setGenerandoLore(true);
    try {
      const loreGenerado = await onGenerarLoreIA({
        nombre: nombre || 'Héroe Anónimo',
        razaNombre: razaSeleccionada.nombre,
        nivel,
        faccion,
        estiloJuego,
        piedraGuardian,
        armaPrincipal,
        gritoFavorito,
      });
      setHistoriaLore(loreGenerado);
    } catch (e) {
      console.error('Error generando lore:', e);
    } finally {
      setGenerandoLore(false);
    }
  };

  const handleEnviarFormulario = async (e: React.FormEvent) => {
    e.preventDefault();
    setGuardando(true);

    const dto: PersonajeDTO = {
      id: personajeAEditar?.id,
      nombre: nombre.trim() || 'Campeón de Skyrim',
      titulo: titulo.trim() || undefined,
      razaId: razaSeleccionada.id,
      razaNombre: razaSeleccionada.nombre,
      nivel,
      faccion,
      piedraGuardian,
      estiloJuego,
      salud,
      magia,
      aguante,
      habilidades,
      armaPrincipal,
      armaSecundaria,
      armadura,
      gritoFavorito,
      historiaLore,
    };

    try {
      await onGuardar(dto);
    } catch (err) {
      console.error('Error al guardar personaje:', err);
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#3d3124] pb-4 gap-3">
        <div>
          <h2 className="text-2xl sm:text-3xl font-cinzel font-bold text-[#e8d5b7]">
            {personajeAEditar ? 'Editar Ficha de Personaje' : 'Creador de Fichas de Skyrim'}
          </h2>
          <p className="text-xs sm:text-sm text-[#a38c6c] font-body">
            {personajeAEditar
              ? 'Realiza cualquier cambio y presiona "Guardar Cambios" para actualizar los registros al instante'
              : 'Sigue los pasos arcanos para forjar tu héroe y guardarlo en la Bóveda del Códice'}
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={(e) => handleEnviarFormulario(e as any)}
            disabled={guardando}
            className="flex items-center gap-2 px-4 py-2 bg-[#362a1f] border-2 border-[#8c6e4e] text-[#f2e3c9] font-cinzel font-bold text-xs sm:text-sm hover:bg-[#4a3a2c] transition-all shadow-[0_2px_10px_rgba(0,0,0,0.8)]"
            title="Guardar ficha inmediatamente"
          >
            {guardando ? (
              <RefreshCw className="w-4 h-4 animate-spin text-[#c4a478]" />
            ) : (
              <Save className="w-4 h-4 text-[#c4a478]" />
            )}
            <span>{personajeAEditar ? 'Guardar Cambios' : 'Guardar Ficha'}</span>
          </button>

          <button
            type="button"
            onClick={onCancelar}
            className="flex items-center gap-1.5 px-3 py-2 bg-[#1a1511] border border-[#4a3b2c] text-[#c4a478] text-xs font-cinzel hover:bg-[#2b2118]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Volver</span>
          </button>
        </div>
      </div>

      {/* Step Wizard Indicator */}
      <div className="grid grid-cols-5 gap-2 bg-[#14110e] p-2 border border-[#3d3124]">
        {[
          { num: 1, label: '1. Raza' },
          { num: 2, label: '2. Datos' },
          { num: 3, label: '3. Atributos' },
          { num: 4, label: '4. Equipo' },
          { num: 5, label: '5. Lore' },
        ].map((s) => (
          <button
            key={s.num}
            onClick={() => setPaso(s.num)}
            className={`py-2 px-1 text-center text-xs font-cinzel transition-all ${
              paso === s.num
                ? 'bg-[#261f18] border border-[#8c6e4e] text-[#f2e3c9] font-bold shadow-[inset_0_0_8px_rgba(0,0,0,0.8)]'
                : paso > s.num
                ? 'bg-[#1a1511] text-[#a38c6c] border border-[#3d3124]'
                : 'bg-[#090807] text-[#6b5844] border border-transparent'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Main Layout: Form Wizard + Live Preview Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form Controls Column (Span 2) */}
        <div className="lg:col-span-2 bg-[#14110e] border border-[#3d3124] p-6 shadow-xl space-y-6">
          <form onSubmit={handleEnviarFormulario}>
            {/* STEP 1: Select Race */}
            {paso === 1 && (
              <div className="space-y-4 animate-fadeIn">
                <h3 className="text-lg font-cinzel font-bold text-[#e8d5b7] flex items-center gap-2">
                  <User className="w-5 h-5 text-[#c4a478]" />
                  1. Selecciona la Raza de Tamriel
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {razas.map((raza) => (
                    <div
                      key={raza.id}
                      onClick={() => setRazaSeleccionada(raza)}
                      className={`cursor-pointer p-4 border transition-all duration-200 ${
                        razaSeleccionada.id === raza.id
                          ? 'bg-[#211a14] border-[#8c6e4e] shadow-inner'
                          : 'bg-[#090807] border-[#3d3124] hover:border-[#634e3a] hover:bg-[#1a1511]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-cinzel font-bold text-sm text-[#e8d5b7]">{raza.nombre}</h4>
                        <span className="text-[10px] text-[#8c775d] font-medieval">{raza.origen}</span>
                      </div>
                      <p className="text-xs text-[#a38c6c] line-clamp-2 font-body mb-2">{raza.descripcion}</p>

                      <div className="text-[11px] space-y-1 bg-[#090807] p-2 border border-[#2d241a]">
                        <div className="text-[#c4a478] font-semibold">⚡ {raza.poderRacial.nombre}:</div>
                        <div className="text-[#a38c6c]">{raza.poderRacial.efecto}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 2: General Hero Info */}
            {paso === 2 && (
              <div className="space-y-4 animate-fadeIn">
                <h3 className="text-lg font-cinzel font-bold text-[#e8d5b7] flex items-center gap-2">
                  <Shield className="w-5 h-5 text-[#c4a478]" />
                  2. Datos e Identidad del Héroe
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-body text-[#c4a478] mb-1">Nombre del Personaje *</label>
                    <input
                      type="text"
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value)}
                      placeholder="Ej. Ulfrich Sangre de Hielo"
                      className="w-full px-3 py-2 bg-[#090807] border border-[#3d3124] text-[#e8d5b7] text-sm focus:outline-none focus:border-[#8c6e4e]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-body text-[#c4a478] mb-1">Título de Leyenda</label>
                    <input
                      type="text"
                      value={titulo}
                      onChange={(e) => setTitulo(e.target.value)}
                      placeholder="Ej. El Sangre de Dragón"
                      className="w-full px-3 py-2 bg-[#090807] border border-[#3d3124] text-[#e8d5b7] text-sm focus:outline-none focus:border-[#8c6e4e]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-body text-[#c4a478] mb-1">Nivel del Personaje (1 - 252)</label>
                    <input
                      type="number"
                      min={1}
                      max={252}
                      value={nivel}
                      onChange={(e) => setNivel(parseInt(e.target.value) || 1)}
                      className="w-full px-3 py-2 bg-[#090807] border border-[#3d3124] text-[#e8d5b7] text-sm focus:outline-none focus:border-[#8c6e4e]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-body text-[#c4a478] mb-1">Arquetipo / Estilo de Juego</label>
                    <input
                      type="text"
                      value={estiloJuego}
                      onChange={(e) => setEstiloJuego(e.target.value)}
                      placeholder="Ej. Arquero Furtivo, Mago de Batalla, Paladín"
                      className="w-full px-3 py-2 bg-[#090807] border border-[#3d3124] text-[#e8d5b7] text-sm focus:outline-none focus:border-[#8c6e4e]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-body text-[#c4a478] mb-1">Ficción o Gremio Principal</label>
                    <select
                      value={faccion}
                      onChange={(e) => setFaccion(e.target.value)}
                      className="w-full px-3 py-2 bg-[#090807] border border-[#3d3124] text-[#e8d5b7] text-sm focus:outline-none focus:border-[#8c6e4e]"
                    >
                      {FACCIONES_SKYRIM.map((f) => (
                        <option key={f} value={f}>
                          {f}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-body text-[#c4a478] mb-1">Piedra Guardiana</label>
                    <select
                      value={piedraGuardian}
                      onChange={(e) => setPiedraGuardian(e.target.value)}
                      className="w-full px-3 py-2 bg-[#090807] border border-[#3d3124] text-[#e8d5b7] text-sm focus:outline-none focus:border-[#8c6e4e]"
                    >
                      {PIEDRAS_GUARDIANAS.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: Attributes & Skills */}
            {paso === 3 && (
              <div className="space-y-6 animate-fadeIn">
                <h3 className="text-lg font-cinzel font-bold text-[#e8d5b7] flex items-center gap-2">
                  <Zap className="w-5 h-5 text-[#c4a478]" />
                  3. Atributos Principales y Habilidades de Skyrim
                </h3>

                {/* Primary Attributes */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-[#090807] p-4 border border-[#3d3124]">
                  {/* Salud */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-body font-bold text-red-300 flex items-center gap-1">
                        <Heart className="w-3.5 h-3.5 text-red-500" />
                        Salud: {salud}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={100}
                      max={600}
                      step={10}
                      value={salud}
                      onChange={(e) => setSalud(parseInt(e.target.value))}
                      className="w-full accent-red-700"
                    />
                  </div>

                  {/* Magia */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-body font-bold text-sky-300 flex items-center gap-1">
                        <Droplet className="w-3.5 h-3.5 text-sky-500" />
                        Magia: {magia}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={100}
                      max={600}
                      step={10}
                      value={magia}
                      onChange={(e) => setMagia(parseInt(e.target.value))}
                      className="w-full accent-sky-700"
                    />
                  </div>

                  {/* Aguante */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-body font-bold text-emerald-300 flex items-center gap-1">
                        <Zap className="w-3.5 h-3.5 text-emerald-500" />
                        Aguante: {aguante}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={100}
                      max={600}
                      step={10}
                      value={aguante}
                      onChange={(e) => setAguante(parseInt(e.target.value))}
                      className="w-full accent-emerald-700"
                    />
                  </div>
                </div>

                {/* 18 Skyrim Skills Category Sliders */}
                <div className="space-y-4">
                  <h4 className="text-xs uppercase font-cinzel tracking-widest text-[#c4a478]">
                    Nivel de Habilidades del Personaje (15 - 100)
                  </h4>

                  {Object.entries(HABILIDADES_SKYRIM).map(([categoria, listaSkills]) => (
                    <div key={categoria} className="bg-[#090807] p-3 border border-[#2d241a] space-y-2">
                      <h5 className="text-xs font-cinzel font-bold text-[#e8d5b7] capitalize">
                        Categoría: {categoria}
                      </h5>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {listaSkills.map((skill) => (
                          <div key={skill} className="flex items-center justify-between gap-2 text-xs font-body">
                            <span className="text-[#a38c6c] w-28 truncate">{skill}</span>
                            <input
                              type="range"
                              min={15}
                              max={100}
                              value={habilidades[skill] || 15}
                              onChange={(e) => handleHabilidadChange(skill, parseInt(e.target.value))}
                              className="w-full accent-[#8c6e4e]"
                            />
                            <span className="w-8 text-right font-cinzel text-[#c4a478] font-bold">
                              {habilidades[skill] || 15}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 4: Equipment & Shouts */}
            {paso === 4 && (
              <div className="space-y-4 animate-fadeIn">
                <h3 className="text-lg font-cinzel font-bold text-[#e8d5b7] flex items-center gap-2">
                  <Sword className="w-5 h-5 text-[#c4a478]" />
                  4. Equipamiento y Grito de Dragón Favorito
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-body text-[#c4a478] mb-1">Arma Principal *</label>
                    <input
                      type="text"
                      value={armaPrincipal}
                      onChange={(e) => setArmaPrincipal(e.target.value)}
                      placeholder="Ej. Mandoble de Hueso de Dragón"
                      className="w-full px-3 py-2 bg-[#090807] border border-[#3d3124] text-[#e8d5b7] text-sm focus:outline-none focus:border-[#8c6e4e]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-body text-[#c4a478] mb-1">Arma Secundaria / Escudo</label>
                    <input
                      type="text"
                      value={armaSecundaria}
                      onChange={(e) => setArmaSecundaria(e.target.value)}
                      placeholder="Ej. Escudo de Ébano / Arco de Cristal"
                      className="w-full px-3 py-2 bg-[#090807] border border-[#3d3124] text-[#e8d5b7] text-sm focus:outline-none focus:border-[#8c6e4e]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-body text-[#c4a478] mb-1">Set de Armadura *</label>
                    <input
                      type="text"
                      required
                      value={armadura}
                      onChange={(e) => setArmadura(e.target.value)}
                      placeholder="Ej. Armadura Escamada de Dragón Leyenda"
                      className="w-full px-3 py-2 bg-[#090807] border border-[#3d3124] text-[#e8d5b7] text-sm focus:outline-none focus:border-[#8c6e4e]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-body text-[#c4a478] mb-1">Grito de Dragón (Thu'um) Favorito</label>
                    <select
                      value={gritoFavorito}
                      onChange={(e) => setGritoFavorito(e.target.value)}
                      className="w-full px-3 py-2 bg-[#090807] border border-[#3d3124] text-[#e8d5b7] text-sm focus:outline-none focus:border-[#8c6e4e]"
                    >
                      {GRITOS_DRAGON.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 5: Backstory & AI Lore */}
            {paso === 5 && (
              <div className="space-y-4 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-cinzel font-bold text-[#e8d5b7] flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-[#c4a478]" />
                    5. Historia, Transfondo y Crónicas de Skyrim
                  </h3>

                  <button
                    type="button"
                    onClick={handleGenerarLore}
                    disabled={generandoLore}
                    className="flex items-center gap-2 px-3 py-1.5 bg-[#362a1f] border border-[#8c6e4e] text-[#f2e3c9] font-cinzel font-bold text-xs hover:bg-[#4a3a2c] disabled:opacity-50"
                  >
                    {generandoLore ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>Invocando a los Bardos...</span>
                      </>
                    ) : (
                      <>
                        <Wand2 className="w-3.5 h-3.5 text-[#c4a478]" />
                        <span>Invocación de Transfondo</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="text-xs text-[#a38c6c] font-body">
                  Redacta el lore histórico de tu héroe o presiona el botón superior para invocar la inspiración de los antiguos bardos que compondrán una crónica inmersiva basada en tu raza, armas y gremio.
                </p>

                <textarea
                  rows={8}
                  value={historiaLore}
                  onChange={(e) => setHistoriaLore(e.target.value)}
                  placeholder="Escribe aquí la historia de origen de tu personaje en Tamriel..."
                  className="w-full p-3 bg-[#090807] border border-[#3d3124] text-[#e8d5b7] font-body text-xs sm:text-sm focus:outline-none focus:border-[#8c6e4e]"
                />
              </div>
            )}

            {/* Navigation & Submit Buttons */}
            <div className="flex items-center justify-between border-t border-[#2d241a] pt-6 mt-6">
              <div>
                {paso > 1 && (
                  <button
                    type="button"
                    onClick={() => setPaso((p) => p - 1)}
                    className="flex items-center gap-1.5 px-4 py-2 bg-[#1d1712] border border-[#3d3124] text-[#a38c6c] text-xs font-cinzel hover:bg-[#2b2118]"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Anterior</span>
                  </button>
                )}
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={(e) => handleEnviarFormulario(e as any)}
                  disabled={guardando}
                  className="flex items-center gap-2 px-4 py-2 bg-[#2a1f17] border border-[#8c6e4e] text-[#f2e3c9] font-cinzel font-bold text-xs sm:text-sm hover:bg-[#3d2e22] transition-all"
                  title="Guardar ficha inmediatamente"
                >
                  {guardando ? (
                    <RefreshCw className="w-4 h-4 animate-spin text-[#c4a478]" />
                  ) : (
                    <Save className="w-4 h-4 text-[#c4a478]" />
                  )}
                  <span>{personajeAEditar ? 'Guardar Cambios' : 'Guardar Ficha'}</span>
                </button>

                {paso < 5 && (
                  <button
                    type="button"
                    onClick={() => setPaso((p) => p + 1)}
                    className="flex items-center gap-1.5 px-4 py-2 bg-[#362a1f] border border-[#8c6e4e] text-[#f2e3c9] font-cinzel font-bold text-xs sm:text-sm hover:bg-[#4a3a2c]"
                  >
                    <span>Siguiente Paso</span>
                    <ArrowRight className="w-4 h-4 text-[#c4a478]" />
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>

        {/* Live Card Preview Column */}
        <div className="space-y-4">
          <div className="sticky top-24 bg-[#14110e] border-2 border-[#3d3124] p-5 shadow-[0_8px_24px_rgba(0,0,0,0.9)] space-y-4">
            <div className="flex items-center justify-between border-b border-[#2d241a] pb-3">
              <span className="text-xs uppercase font-cinzel tracking-widest text-[#c4a478] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#c4a478]" />
                Previsualización en Tiempo Real
              </span>
              <span className="text-[10px] text-[#8c775d] font-medieval">Paso {paso}/5</span>
            </div>

            <div>
              <span className="inline-block text-[10px] font-medieval uppercase tracking-widest px-2 py-0.5 bg-[#211a14] border border-[#4a3b2c] text-[#c4a478] mb-1">
                {razaSeleccionada.nombre || 'Raza Desconocida'}
              </span>
              <h3 className="text-xl font-cinzel font-bold text-[#e8d5b7] truncate">
                {nombre || 'Nombre del Héroe'}
              </h3>
              <p className="text-xs italic text-[#a38c6c] font-body">
                "{titulo || 'Sin Título Oficial'}"
              </p>
            </div>

            {/* Level & Stats */}
            <div className="grid grid-cols-3 gap-2 bg-[#090807] p-2.5 border border-[#2d241a] text-center">
              <div>
                <span className="block text-[10px] font-body text-red-400">Salud</span>
                <span className="text-xs font-bold font-cinzel text-white">{salud}</span>
              </div>
              <div>
                <span className="block text-[10px] font-body text-sky-400">Magia</span>
                <span className="text-xs font-bold font-cinzel text-white">{magia}</span>
              </div>
              <div>
                <span className="block text-[10px] font-body text-emerald-400">Aguante</span>
                <span className="text-xs font-bold font-cinzel text-white">{aguante}</span>
              </div>
            </div>

            {/* Equipment Preview */}
            <div className="text-xs font-body space-y-1.5 text-[#d9c5a0] bg-[#090807] p-3 border border-[#2d241a]">
              <div><strong>Nivel:</strong> {nivel}</div>
              <div className="truncate"><strong>Arma:</strong> {armaPrincipal}</div>
              <div className="truncate"><strong>Armadura:</strong> {armadura}</div>
              <div className="truncate"><strong>Ficción:</strong> {faccion}</div>
              <div className="truncate"><strong>Grito:</strong> {gritoFavorito}</div>
            </div>

            {/* Racial Passive & Power */}
            {razaSeleccionada.poderRacial && (
              <div className="text-[11px] font-body space-y-1 bg-[#1a1511] p-2.5 border border-[#3d3124]">
                <div className="text-[#c4a478] font-bold">⚡ {razaSeleccionada.poderRacial.nombre}</div>
                <div className="text-[#a38c6c]">{razaSeleccionada.poderRacial.efecto}</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

};
