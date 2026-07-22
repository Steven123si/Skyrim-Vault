import fs from 'fs/promises';
import path from 'path';
import { PersonajeDTO, RazaDTO } from '../types';

const RAZAS_PATH = path.join(process.cwd(), 'razas.json');
const STORAGE_DIR = path.join(process.cwd(), 'storage', 'personajes');

export async function asegurarDirectorioStorage() {
  try {
    await fs.mkdir(STORAGE_DIR, { recursive: true });
  } catch (error) {
    console.error('Error al verificar directorio storage:', error);
  }
}

export async function obtenerTodasLasRazas(): Promise<RazaDTO[]> {
  try {
    const data = await fs.readFile(RAZAS_PATH, 'utf-8');
    return JSON.parse(data) as RazaDTO[];
  } catch (error) {
    console.error('Error leyendo razas.json:', error);
    return [];
  }
}

export async function obtenerRazaPorId(id: string): Promise<RazaDTO | null> {
  const razas = await obtenerTodasLasRazas();
  return razas.find((r) => r.id.toLowerCase() === id.toLowerCase()) || null;
}

export async function listarPersonajes(): Promise<PersonajeDTO[]> {
  await asegurarDirectorioStorage();
  try {
    const archivos = await fs.readdir(STORAGE_DIR);
    const jsonFiles = archivos.filter((f) => f.endsWith('.json'));

    const personajes: PersonajeDTO[] = [];
    for (const file of jsonFiles) {
      try {
        const filePath = path.join(STORAGE_DIR, file);
        const content = await fs.readFile(filePath, 'utf-8');
        const personaje = JSON.parse(content) as PersonajeDTO;
        personajes.push(personaje);
      } catch (err) {
        console.error(`Error al leer personaje ${file}:`, err);
      }
    }

    // Sort by created timestamp descending
    personajes.sort((a, b) => {
      const dateA = a.creadoEn ? new Date(a.creadoEn).getTime() : 0;
      const dateB = b.creadoEn ? new Date(b.creadoEn).getTime() : 0;
      return dateB - dateA;
    });

    return personajes;
  } catch (error) {
    console.error('Error leyendo directorio de personajes:', error);
    return [];
  }
}

export async function obtenerPersonajePorId(id: string): Promise<PersonajeDTO | null> {
  await asegurarDirectorioStorage();
  const filePath = path.join(STORAGE_DIR, `${id}.json`);
  try {
    const content = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(content) as PersonajeDTO;
  } catch (error) {
    return null;
  }
}

export async function guardarPersonaje(dto: PersonajeDTO): Promise<PersonajeDTO> {
  await asegurarDirectorioStorage();
  const now = new Date().toISOString();

  let id = dto.id;
  if (!id || id.trim() === '') {
    id = `personaje-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    dto.id = id;
    dto.creadoEn = now;
  }
  dto.actualizadoEn = now;

  // Resolve race name if missing
  if (dto.razaId) {
    const raza = await obtenerRazaPorId(dto.razaId);
    if (raza) {
      dto.razaNombre = raza.nombre;
    }
  }

  const filePath = path.join(STORAGE_DIR, `${id}.json`);
  await fs.writeFile(filePath, JSON.stringify(dto, null, 2), 'utf-8');
  return dto;
}

export async function eliminarPersonaje(id: string): Promise<boolean> {
  await asegurarDirectorioStorage();
  const filePath = path.join(STORAGE_DIR, `${id}.json`);
  try {
    await fs.unlink(filePath);
    return true;
  } catch (error) {
    return false;
  }
}
