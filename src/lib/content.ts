import { getCollection, type CollectionEntry } from 'astro:content';

export const TIPOLOGIAS = ['casas', 'edificios', 'habitacao', 'comercial', 'institucional', 'urbanismo', 'interiores', 'design', 'concursos', 'filmes'] as const;
export const CATEGORIAS = ['estilos', 'edificios', 'arquitetos', 'elementos', 'conceitos', 'urbanismo', 'instituicoes'] as const;

export async function projetos() {
  return (await getCollection('projetos')).sort((a, b) => +b.data.data - +a.data.data);
}
export async function verbetes() {
  return (await getCollection('atlas')).sort((a, b) => a.data.titulo.localeCompare(b.data.titulo, 'pt'));
}
export async function artigos() {
  return (await getCollection('jornal')).sort((a, b) => +b.data.data - +a.data.data);
}
export async function assuntos() {
  return (await getCollection('assuntos')).sort((a, b) => a.data.ordem - b.data.ordem);
}

// "Citado por": quem aponta para este verbete (verbetes, projetos, artigos)
export async function citadoPor(slug: string) {
  const [v, p, j] = await Promise.all([getCollection('atlas'), getCollection('projetos'), getCollection('jornal')]);
  return {
    atlas: v.filter((x) => x.data.conexoes.includes(slug)),
    projetos: p.filter((x) => x.data.atlas.includes(slug)),
    jornal: j.filter((x) => x.data.atlas.includes(slug)),
  };
}

// Verbete do dia: muda a cada dia (calculado no navegador também, ver Home)
export function dayIndex(n: number, d = new Date()) {
  const start = Date.UTC(d.getUTCFullYear(), 0, 0);
  return Math.floor((+d - start) / 864e5) % n;
}

export type Projeto = CollectionEntry<'projetos'>;
export type Verbete = CollectionEntry<'atlas'>;

// Eras para a linha do tempo dos movimentos
export const ERAS = ['antiguidade', 'medieval', 'moderna', 'xix', 'xx', 'contemporanea', 'atemporal'] as const;
export function eraDe(v: Verbete) {
  if (v.data.era) return v.data.era;
  const y = v.data.periodo.inicio;
  return y < 476 ? 'antiguidade' : y < 1400 ? 'medieval' : y < 1750 ? 'moderna' : y < 1890 ? 'xix' : y < 1980 ? 'xx' : 'contemporanea';
}
