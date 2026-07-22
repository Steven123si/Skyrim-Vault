import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import {
  obtenerTodasLasRazas,
  obtenerRazaPorId,
  listarPersonajes,
  obtenerPersonajePorId,
  guardarPersonaje,
  eliminarPersonaje,
  asegurarDirectorioStorage,
} from './src/server/storage';
import { generarLoreSkyrim } from './src/server/loreGenerator';
import { PersonajeDTO } from './src/types';

async function startServer() {
  await asegurarDirectorioStorage();

  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // CORS headers
  app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    if (req.method === 'OPTIONS') {
      return res.sendStatus(200);
    }
    next();
  });

  // --- API ROUTES ---
  app.get('/api/health', (req, res) => {
    res.json({
      exito: true,
      mensaje: 'Skyrim Vault Operativo',
      timestamp: new Date().toISOString(),
    });
  });

  // GET /api/razas
  app.get('/api/razas', async (req, res) => {
    const razas = await obtenerTodasLasRazas();
    res.json({
      exito: true,
      mensaje: 'Razas recuperadas con éxito',
      datos: razas,
      timestamp: new Date().toISOString(),
    });
  });

  // GET /api/razas/:id
  app.get('/api/razas/:id', async (req, res) => {
    const raza = await obtenerRazaPorId(req.params.id);
    if (!raza) {
      return res.status(404).json({
        exito: false,
        mensaje: `No se encontró la raza con ID: ${req.params.id}`,
        timestamp: new Date().toISOString(),
      });
    }
    res.json({
      exito: true,
      mensaje: 'Raza encontrada',
      datos: raza,
      timestamp: new Date().toISOString(),
    });
  });

  // GET /api/personajes
  app.get('/api/personajes', async (req, res) => {
    const personajes = await listarPersonajes();
    res.json({
      exito: true,
      mensaje: 'Fichas de personajes recuperadas de la Bóveda',
      datos: personajes,
      timestamp: new Date().toISOString(),
    });
  });

  // GET /api/personajes/:id
  app.get('/api/personajes/:id', async (req, res) => {
    const personaje = await obtenerPersonajePorId(req.params.id);
    if (!personaje) {
      return res.status(404).json({
        exito: false,
        mensaje: `No se encontró la ficha con ID: ${req.params.id}`,
        timestamp: new Date().toISOString(),
      });
    }
    res.json({
      exito: true,
      mensaje: 'Ficha recuperada',
      datos: personaje,
      timestamp: new Date().toISOString(),
    });
  });

  // POST /api/personajes
  app.post('/api/personajes', async (req, res) => {
    try {
      const dto: PersonajeDTO = req.body;
      if (!dto.nombre || !dto.razaId) {
        return res.status(400).json({
          exito: false,
          mensaje: 'El nombre y la raza son obligatorios.',
          timestamp: new Date().toISOString(),
        });
      }

      const guardado = await guardarPersonaje(dto);
      res.status(201).json({
        exito: true,
        mensaje: 'Ficha de personaje guardada correctamente en la Bóveda',
        datos: guardado,
        timestamp: new Date().toISOString(),
      });
    } catch (error: any) {
      res.status(500).json({
        exito: false,
        mensaje: 'Error guardando personaje: ' + error?.message,
        timestamp: new Date().toISOString(),
      });
    }
  });

  // PUT /api/personajes/:id
  app.put('/api/personajes/:id', async (req, res) => {
    try {
      const id = req.params.id;
      const existe = await obtenerPersonajePorId(id);
      if (!existe) {
        return res.status(404).json({
          exito: false,
          mensaje: 'No se puede actualizar. Personaje inexistente.',
          timestamp: new Date().toISOString(),
        });
      }

      const dto: PersonajeDTO = { ...req.body, id };
      const actualizado = await guardarPersonaje(dto);

      res.json({
        exito: true,
        mensaje: 'Ficha actualizada con éxito',
        datos: actualizado,
        timestamp: new Date().toISOString(),
      });
    } catch (error: any) {
      res.status(500).json({
        exito: false,
        mensaje: 'Error al actualizar personaje: ' + error?.message,
        timestamp: new Date().toISOString(),
      });
    }
  });

  // DELETE /api/personajes/:id
  app.delete('/api/personajes/:id', async (req, res) => {
    const id = req.params.id;
    const ok = await eliminarPersonaje(id);
    if (ok) {
      res.json({
        exito: true,
        mensaje: `Ficha ${id} eliminada del almacenamiento`,
        timestamp: new Date().toISOString(),
      });
    } else {
      res.status(404).json({
        exito: false,
        mensaje: `No se encontró el archivo del personaje con ID: ${id}`,
        timestamp: new Date().toISOString(),
      });
    }
  });

  // POST /api/personajes/ia-lore
  app.post('/api/personajes/ia-lore', async (req, res) => {
    try {
      const lore = await generarLoreSkyrim(req.body);
      res.json({
        exito: true,
        mensaje: 'Lore generado con éxito',
        datos: lore,
        timestamp: new Date().toISOString(),
      });
    } catch (error: any) {
      res.status(500).json({
        exito: false,
        mensaje: 'Error al generar lore: ' + error?.message,
        timestamp: new Date().toISOString(),
      });
    }
  });

  // --- VITE / STATIC SERVING ---
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Skyrim Vault] Servidor escuchando en http://0.0.0.0:${PORT}`);
  });
}

startServer();
