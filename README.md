# 🗡️ Skyrim Vault — Archivos Ancestrales & Códice de Tamriel

Un gestor de fichas de personajes y códice interactivo de Skyrim con estética **Dark Fantasy / Pergamino Medieval**, construido con **React 19**, **TypeScript**, **Express** y **Tailwind CSS**.

---

## 📜 Características Principales

- **🏰 Bóveda de Personajes:** Registra, consulta, edita y elimina fichas de personajes con filtrado por facción, búsqueda en tiempo real y ordenamiento por nivel o fecha.
- **🛡️ Creador de Fichas en 5 Pasos:** Interfaz para definir estadísticas (Salud, Magia, Aguante), facción/gremio, armas, armadura, grito favorito y trasfondo (Lore). Incluye botón para guardar cambios al instante.
- **📚 Códice de Razas de Tamriel:** Explora las 10 razas jugables de Skyrim (*Nórdico, Breton, Dunmer, Altmer, Argoniano, Khajiit, etc.*), sus poderes raciales, bonificaciones de habilidad iniciales y pasivas únicas.
- **📜 Ficha de Pergamino:** Modal detallado para visualizar cada ficha con formato de pergamino antiguo y opción para imprimir.
- **💾 Persistencia de Datos:** API backend construida con Express y almacenamiento persistente en memoria / archivo local JSON.

---

## 🛠️ Tecnologías Utilizadas

- **Frontend:** React 19, TypeScript, Tailwind CSS v4, Lucide React (Iconografía), Motion.
- **Backend:** Node.js, Express, TSX.
- **Build Tools:** Vite 6, Esbuild.

---

## 🚀 Requisitos Previos

Asegúrate de tener instalado en tu sistema:
- **Node.js** (Versión 18 o superior recomendada) -> [Descargar Node.js](https://nodejs.org/)
- **npm** (Viene incluido con Node.js)

---

## 📦 Instalación y Ejecución Local

1. **Clonar o extraer el proyecto** e ingresar a la carpeta raíz:
   ```bash
   cd skyrim-vault
   ```

2. **Instalar las dependencias:**
   ```bash
   npm install
   ```

3. **Iniciar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```

4. Abre tu navegador e ingresa a: **`http://localhost:3000`**

---

## ⚠️ Solución al Error de Ejecución en PowerShell (VS Code)

Si al ejecutar `npm run dev` en Visual Studio Code recibes el siguiente error:

> `npm : No se puede cargar el archivo ... porque la ejecución de scripts está deshabilitada en este sistema.`

Esto sucede porque la política de ejecución de PowerShell en Windows bloquea scripts no firmados. 

### 🔧 Solución Recomendada (Opción A):
Abre **PowerShell como Administrador** o en la terminal de VS Code y ejecuta:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

Presiona `S` (Sí) para confirmar. Luego regresa a la terminal de VS Code y vuelve a ejecutar:

```bash
npm run dev
```

### 💻 Opción B (Cambiar la terminal en VS Code):
1. En VS Code, presiona `Ctrl + Shift + P`.
2. Escribe **`Terminal: Select Default Profile`**.
3. Selecciona **Command Prompt (`cmd`)** o **Git Bash** en lugar de PowerShell.
4. Abre una nueva terminal y ejecuta `npm run dev`.

---

## 🏗️ Comandos Disponibles

| Comando | Descripción |
| :--- | :--- |
| `npm run dev` | Inicia el servidor de desarrollo en `http://localhost:3000` |
| `npm run build` | Compila la aplicación frontend con Vite y el servidor backend con Esbuild |
| `npm start` | Ejecuta la versión compilada de producción desde `dist/server.cjs` |
| `npm run lint` | Verifica la calidad de código y errores de tipo con TypeScript (`tsc`) |

---

## 📂 Estructura del Proyecto

```text
├── src/
│   ├── components/       # Componentes de la interfaz (Navbar, Bóveda, Creador, Códice)
│   ├── server/           # Lógica de almacenamiento y API backend
│   ├── types.ts          # Definiciones de tipos e interfaces TypeScript
│   ├── App.tsx           # Componente principal de la aplicación
│   └── main.tsx          # Punto de entrada de React
├── server.ts             # Servidor de Express y middleware de Vite
├── package.json          # Dependencias y scripts del proyecto
└── README.md             # Documentación del proyecto
```

---

*¡Que los Nueve Divinos guíen tus pasos en Skyrim!* 🗡️🛡️
