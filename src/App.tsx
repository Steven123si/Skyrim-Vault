import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HistorialPersonajes } from './components/HistorialPersonajes';
import { CreadorPersonaje } from './components/CreadorPersonaje';
import { CatalogoRazas } from './components/CatalogoRazas';
import { FichaPersonajeModal } from './components/FichaPersonajeModal';
import { PersonajeDTO, RazaDTO, ApiResponse } from './types';
import { Shield, Sparkles, CheckCircle, AlertCircle, Info } from 'lucide-react';

export default function App() {
  const [vistaActual, setVistaActual] = useState<'vault' | 'creador' | 'razas'>('vault');
  const [personajes, setPersonajes] = useState<PersonajeDTO[]>([]);
  const [razas, setRazas] = useState<RazaDTO[]>([]);
  const [cargando, setCargando] = useState<boolean>(true);
  const [personajeAEditar, setPersonajeAEditar] = useState<PersonajeDTO | null>(null);
  const [personajeVer, setPersonajeVer] = useState<PersonajeDTO | null>(null);

  // Toast Notification State
  const [toast, setToast] = useState<{ mensaje: string; tipo: 'exito' | 'error' | 'info' } | null>(null);

  const mostrarToast = (mensaje: string, tipo: 'exito' | 'error' | 'info' = 'exito') => {
    setToast({ mensaje, tipo });
    setTimeout(() => setToast(null), 4000);
  };

  // Fetch Races from Backend API
  const cargarRazas = async () => {
    try {
      const res = await fetch('/api/razas');
      const data: ApiResponse<RazaDTO[]> = await res.json();
      if (data.exito && data.datos) {
        setRazas(data.datos);
      }
    } catch (err) {
      console.error('Error cargando razas de Skyrim:', err);
    }
  };

  // Fetch Characters from Backend Storage API
  const cargarPersonajes = async () => {
    setCargando(true);
    try {
      const res = await fetch('/api/personajes');
      const data: ApiResponse<PersonajeDTO[]> = await res.json();
      if (data.exito && data.datos) {
        setPersonajes(data.datos);
      }
    } catch (err) {
      console.error('Error cargando personajes del almacenamiento:', err);
      mostrarToast('Error al consultar los registros de la Bóveda', 'error');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarRazas();
    cargarPersonajes();
  }, []);

  // Save / Update Character
  const handleGuardarPersonaje = async (dto: PersonajeDTO) => {
    try {
      const isEdit = !!dto.id;
      const url = isEdit ? `/api/personajes/${dto.id}` : '/api/personajes';
      const method = isEdit ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dto),
      });

      const data: ApiResponse<PersonajeDTO> = await res.json();
      if (data.exito) {
        mostrarToast(
          isEdit
            ? `Ficha de "${dto.nombre}" actualizada en la Bóveda`
            : `Ficha de "${dto.nombre}" guardada correctamente`,
          'exito'
        );
        await cargarPersonajes();
        setPersonajeAEditar(null);
        setVistaActual('vault');
      } else {
        mostrarToast(data.mensaje || 'Error al guardar la ficha', 'error');
      }
    } catch (err: any) {
      mostrarToast('Error en la comunicación: ' + err?.message, 'error');
    }
  };

  // Delete Character
  const handleEliminarPersonaje = async (id: string) => {
    try {
      const res = await fetch(`/api/personajes/${id}`, { method: 'DELETE' });
      const data: ApiResponse<void> = await res.json();
      if (data.exito) {
        mostrarToast(`Ficha eliminada de los registros`, 'info');
        await cargarPersonajes();
      } else {
        mostrarToast(data.mensaje || 'Error al eliminar', 'error');
      }
    } catch (err: any) {
      mostrarToast('Error en la eliminación: ' + err?.message, 'error');
    }
  };

  // Duplicate Character
  const handleDuplicarPersonaje = async (personaje: PersonajeDTO) => {
    const copia: PersonajeDTO = {
      ...personaje,
      id: undefined,
      nombre: `${personaje.nombre} (Copia)`,
      creadoEn: undefined,
      actualizadoEn: undefined,
    };
    await handleGuardarPersonaje(copia);
  };

  // Import JSON Directly
  const handleImportarJSON = async (jsonString: string) => {
    try {
      const dto: PersonajeDTO = JSON.parse(jsonString);
      delete dto.id; // Generate new ID
      await handleGuardarPersonaje(dto);
    } catch (err: any) {
      mostrarToast('Formato de archivo inválido: ' + err?.message, 'error');
    }
  };

  // Generate Lore via AI API
  const handleGenerarLoreIA = async (reqData: Partial<PersonajeDTO>): Promise<string> => {
    try {
      const res = await fetch('/api/personajes/ia-lore', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(reqData),
      });
      const data: ApiResponse<string> = await res.json();
      if (data.exito && data.datos) {
        return data.datos;
      }
      return 'Error al obtener la crónica de los bardos.';
    } catch (err) {
      return 'No se pudo conectar con los bardos de las crónicas.';
    }
  };

  const handleSeleccionarRazaParaCrear = (raza: RazaDTO) => {
    setPersonajeAEditar({
      nombre: '',
      razaId: raza.id,
      razaNombre: raza.nombre,
      nivel: 1,
      faccion: 'Los Compañeros',
      piedraGuardian: 'Piedra del Guerrero',
      estiloJuego: raza.estiloSugerido[0] || 'Aventurero',
      salud: raza.atributosBase.salud,
      magia: raza.atributosBase.magia,
      aguante: raza.atributosBase.aguante,
      habilidades: {},
      armaPrincipal: 'Espada de Acero',
      armadura: 'Armadura de Cuero',
      gritoFavorito: 'Fus Ro Dah',
      historiaLore: '',
    });
    setVistaActual('creador');
  };

  return (
    <div className="min-h-screen bg-[#0b0a08] text-[#d9c5a0] font-body selection:bg-[#5c1d1d] selection:text-[#f2e3c9]">
      {/* Top Navbar */}
      <Navbar
        vistaActual={vistaActual}
        setVistaActual={(v) => {
          if (v === 'creador' && vistaActual !== 'creador') {
            setPersonajeAEditar(null);
          }
          setVistaActual(v);
        }}
        totalPersonajes={personajes.length}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Toast Alert Banner */}
        {toast && (
          <div
            className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 bg-[#171310] border-2 shadow-[0_8px_24px_rgba(0,0,0,0.95)] font-cinzel text-xs sm:text-sm animate-bounce ${
              toast.tipo === 'exito'
                ? 'border-emerald-700 text-emerald-200'
                : toast.tipo === 'error'
                ? 'border-red-800 text-red-200'
                : 'border-[#634e3a] text-[#e8d5b7]'
            }`}
          >
            {toast.tipo === 'exito' && <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />}
            {toast.tipo === 'error' && <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />}
            {toast.tipo === 'info' && <Info className="w-5 h-5 text-[#c4a478] shrink-0" />}
            <span>{toast.mensaje}</span>
          </div>
        )}


        {/* View Switcher */}
        {vistaActual === 'vault' && (
          <HistorialPersonajes
            personajes={personajes}
            razas={razas}
            cargando={cargando}
            onRefresh={cargarPersonajes}
            onVerPersonaje={(p) => setPersonajeVer(p)}
            onEditarPersonaje={(p) => {
              setPersonajeAEditar(p);
              setVistaActual('creador');
            }}
            onEliminarPersonaje={handleEliminarPersonaje}
            onDuplicarPersonaje={handleDuplicarPersonaje}
            onCrearNuevo={() => {
              setPersonajeAEditar(null);
              setVistaActual('creador');
            }}
            onImportarJSON={handleImportarJSON}
          />
        )}

        {vistaActual === 'creador' && (
          <CreadorPersonaje
            razas={razas}
            personajeAEditar={personajeAEditar}
            onGuardar={handleGuardarPersonaje}
            onCancelar={() => setVistaActual('vault')}
            onGenerarLoreIA={handleGenerarLoreIA}
          />
        )}

        {vistaActual === 'razas' && (
          <CatalogoRazas
            razas={razas}
            onSeleccionarParaCrear={handleSeleccionarRazaParaCrear}
          />
        )}

      </main>

      {/* Elder Scroll Detail Modal */}
      {personajeVer && (
        <FichaPersonajeModal
          personaje={personajeVer}
          raza={razas.find((r) => r.id === personajeVer.razaId)}
          onClose={() => setPersonajeVer(null)}
          onEditar={(p) => {
            setPersonajeAEditar(p);
            setVistaActual('creador');
          }}
        />
      )}

      {/* Dark Fantasy Medieval Footer */}
      <footer className="border-t-2 border-[#8a6b32]/40 bg-[#080605] py-8 text-center text-xs text-[#d2ba92] font-medieval space-y-2 mt-16">
        <div className="flex items-center justify-center gap-2 text-[#e5c158]">
          <Shield className="w-4 h-4" />
          <span className="font-cinzel font-bold tracking-widest">SKYRIM VAULT & CÓDICE DE HÉROES</span>
        </div>
        <p className="text-[#c5a059]">
          Registros inmutables guardados en los Pergaminos Antiguos de la Bóveda de Skyrim.
        </p>
        <p className="text-[10px] text-[#8a6b32]">
          The Elder Scrolls V: Skyrim es propiedad registrada de Bethesda Softworks LLC.
        </p>
      </footer>
    </div>
  );
}
