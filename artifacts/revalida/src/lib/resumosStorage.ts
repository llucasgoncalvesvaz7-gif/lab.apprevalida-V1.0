// Tipos e helpers puros do módulo de Resumos.
// O armazenamento foi migrado para Supabase; use src/lib/resumosService.ts para CRUD.

export type ResumoBlockType = "titulo" | "texto" | "imagem";

export type ResumoBlock = {
  id: string;
  type: ResumoBlockType;
  content: string;
  alt?: string;
};

export type Resumo = {
  id: string;
  titulo: string;
  area: string;
  subarea: string;
  blocks: ResumoBlock[];
  video_url?: string;
  createdAt: string;
  updatedAt: string;
};

export const RESUMO_AREAS = [
  "Clínica médica",
  "Cirurgia",
  "Pediatria",
  "GO",
  "MFC",
] as const;

function generateId() {
  return typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : Math.random().toString(36).substring(2, 9);
}

export function newResumo(): Resumo {
  return {
    id: generateId(),
    titulo: "",
    area: "Clínica médica",
    subarea: "",
    blocks: [],
    video_url: "",
    createdAt: "",
    updatedAt: "",
  };
}

export function newBlock(type: ResumoBlockType): ResumoBlock {
  return { id: generateId(), type, content: "" };
}

/** Extrai embed URL de YouTube ou Vimeo a partir de qualquer formato de link. */
export function parseVideoUrl(raw: string): string | null {
  const url = raw.trim();
  if (!url) return null;

  // YouTube: watch?v=, youtu.be/, /embed/
  const ytWatch = url.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
  if (ytWatch) return `https://www.youtube.com/embed/${ytWatch[1]}`;

  const ytShort = url.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/);
  if (ytShort) return `https://www.youtube.com/embed/${ytShort[1]}`;

  const ytEmbed = url.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/);
  if (ytEmbed) return `https://www.youtube.com/embed/${ytEmbed[1]}`;

  // Vimeo
  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}`;

  return null;
}
