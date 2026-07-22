import { GoogleGenAI } from '@google/genai';
import { GenerarLoreRequest } from '../types';

export async function generarLoreSkyrim(reqData: GenerarLoreRequest): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (apiKey && apiKey !== 'MY_GEMINI_API_KEY') {
    try {
      const ai = new GoogleGenAI({ apiKey });
      const prompt = `Eres un bardo y cronista legendario de Skyrim (Elder Scrolls V).
Crea un transfondo e historia épica, inmersiva y detallada (de 2 a 3 párrafos en español) para un héroe de Skyrim con las siguientes características:

- Nombre: ${reqData.nombre}
- Raza: ${reqData.razaNombre}
- Nivel: ${reqData.nivel}
- Ficción/Gremio principal: ${reqData.faccion}
- Estilo de juego / Arquetipo: ${reqData.estiloJuego}
- Piedra Guardiana: ${reqData.piedraGuardian}
- Arma Principal: ${reqData.armaPrincipal}
- Grito de Dragón Favorito: ${reqData.gritoFavorito}

Instrucciones de tono: Usa nombres reales de lugares de Skyrim (Carruncho, Viento Gris, Soledad, Lucero del Alba, Cuenca, Paraje de Ivar, etc.), detalles del lore de Tamriel (Guerra Civil, Alduin, Daedra, Thalmor) y un lenguaje épico medieval de fantasía oscura. No añadas encabezados ni listas, solo los párrafos narrativos.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      if (response.text) {
        return response.text.trim();
      }
    } catch (err) {
      console.warn('Error llamando a Gemini API para lore, usando generador procedimental de respaldo:', err);
    }
  }

  // Generador procedimental de transfondo de Skyrim en español
  return generarLoreProcedimental(reqData);
}

function generarLoreProcedimental(req: GenerarLoreRequest): string {
  const lugares = ['los picos gélidos de La Garganta del Mundo', 'las sombras de la Cuenca', 'las calles de piedra de Soledad', 'las ruinas antiguas de Saarthal', 'las fortalezas abandonadas de Markarth'];
  const rivales = ['los agentes Thalmor que acechan en las sombras', 'los cultistas de Miraak en Solstheim', 'los señores vampiros de Volkihar', 'los renegados de la Cuenca'];

  const lugarInicial = lugares[Math.floor(Math.random() * lugares.length)];
  const rival = rivales[Math.floor(Math.random() * rivales.length)];

  return `En la era de las turbulencias en Skyrim, ${req.nombre}, perteneciente a la noble estirpe de los ${req.razaNombre}s, comenzó su viaje desde ${lugarInicial}. Orientado bajo la bendición astral de la ${req.piedraGuardian}, afinó su maestría como ${req.estiloJuego}, empuñando con destreza inquebrantable su ${req.armaPrincipal}.

Alcanzando el nivel ${req.nivel}, se unió a las filas de ${req.faccion}, convirtiéndose en una figura clave en la balanza de poder de las comarcas. Aquellos que han sido testigos de su furia cuentan cómo resonó en los valles el poder de su grito '${req.gritoFavorito}', disipando a sus enemigos y enfrentando directamente a ${rival}.

Hoy en día, las canciones en las tabernas de Viento Gris a la luz de la hidromiel narran sus hazañas. La leyenda de ${req.nombre} apenas comienza a escribirse en las páginas de las Antiguas Escrituras (Elder Scrolls).`;
}
