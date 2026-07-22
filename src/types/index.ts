export interface PoderRacial {
  nombre: string;
  efecto: string;
  recarga: string;
}

export interface PasivaRacial {
  nombre: string;
  efecto: string;
}

export interface AtributosBase {
  salud: number;
  magia: number;
  aguante: number;
}

export interface RazaDTO {
  id: string;
  nombre: string;
  nombreIngles: string;
  origen: string;
  descripcion: string;
  historia: string;
  poderRacial: PoderRacial;
  pasiva: PasivaRacial;
  hechizoInicial: string;
  bonificaciones: Record<string, number>;
  atributosBase: AtributosBase;
  estiloSugerido: string[];
}

export interface PersonajeDTO {
  id?: string;
  nombre: string;
  titulo?: string;
  razaId: string;
  razaNombre?: string;
  nivel: number;
  faccion: string;
  piedraGuardian: string;
  estiloJuego: string;
  
  // Atributos
  salud: number;
  magia: number;
  aguante: number;

  // Habilidades (ej. { "Aquería": 85, "Sigilo": 90 })
  habilidades: Record<string, number>;

  // Equipamiento
  armaPrincipal: string;
  armaSecundaria?: string;
  armadura: string;
  gritoFavorito: string;

  // Lore / Transfondo
  historiaLore: string;

  // Metadata de tiempo
  creadoEn?: string;
  actualizadoEn?: string;
}

export interface ApiResponse<T> {
  exito: boolean;
  mensaje: string;
  datos?: T;
  timestamp: string;
}

export interface GenerarLoreRequest {
  nombre: string;
  razaNombre: string;
  faccion: string;
  estiloJuego: string;
  piedraGuardian: string;
  nivel: number;
  gritoFavorito: string;
  armaPrincipal: string;
}
