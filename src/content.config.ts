// =====================================================================
// COLEÇÕES DE CONTEÚDO — um arquivo por item, dentro de src/content/
// =====================================================================
import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

// Texto curto em vários idiomas: "texto" ou { pt: "...", en: "..." }
const ml = z.union([
  z.string(),
  z.object({ pt: z.string(), en: z.string().optional(), es: z.string().optional(), it: z.string().optional(), fr: z.string().optional(), el: z.string().optional() }),
]);

// Traduções de um item: { en: { titulo, resumo, corpo (markdown) }, es: {...} }
const traducoes = z.record(z.string(), z.object({
  titulo: z.string().optional(),
  resumo: z.string().optional(),
  corpo: z.string().optional(),
})).optional();

const projetos = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projetos' }),
  schema: z.object({
    titulo: z.string(),
    tipologia: z.array(z.enum(['casas', 'edificios', 'habitacao', 'comercial', 'institucional', 'urbanismo', 'interiores', 'design', 'concursos'])),
    cidade: z.string(),
    uf: z.string().default('SP'),
    area: z.number(),                 // m²
    ano: z.number(),
    status: ml.optional(),
    data: z.coerce.date(),            // usada para ordenar (mais recente primeiro)
    destaque: z.boolean().default(false),
    capa: z.string(),                 // nome do arquivo em src/assets/img (sem extensão)
    fotos: z.array(z.object({ imagem: z.string(), legenda: ml, credito: z.string() })),
    desenhos: z.array(z.object({ desenho: z.string(), legenda: ml })).default([]),
    equipe: z.array(z.string()).default([]),
    fotografo: z.string().optional(),
    fornecedores: z.array(z.string()).default([]),
    materiais: z.array(ml).default([]),
    video: z.string().optional(),     // URL de embed do YouTube/Vimeo
    atlas: z.array(z.string()).default([]),
    lugar: z.object({ lat: z.number(), lng: z.number() }).optional(),
    resumo: z.string(),
    traducoes,
  }),
});

const atlas = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/atlas' }),
  schema: z.object({
    titulo: z.string(),
    // termo original + língua (chave: grego, latim, frances, portugues, italiano, alemao, ingles, japones, espanhol) + significado traduzido
    original: z.object({ termo: z.string(), lingua: z.enum(['grego', 'latim', 'frances', 'portugues', 'italiano', 'alemao', 'ingles', 'japones', 'espanhol']), significado: ml.optional() }).optional(),
    categoria: z.enum(['estilos', 'edificios', 'arquitetos', 'elementos', 'conceitos', 'urbanismo', 'instituicoes']),
    periodo: z.object({ inicio: z.number(), fim: z.number().optional() }),
    era: z.enum(['antiguidade', 'medieval', 'moderna', 'xix', 'xx', 'contemporanea', 'atemporal']).optional(), // calculada pelo período se faltar
    regiao: ml.optional(),            // onde o movimento surgiu (só para movimentos)
    obras: z.array(z.string()).default([]), // obras-chave (nomes próprios, sem tradução)
    lugar: z.object({ nome: ml, lat: z.number(), lng: z.number() }).optional(),
    autor: z.string().optional(),
    imagem: z.string().optional(),
    desenho: z.string().optional(),   // desenho em linha (src/assets/desenhos)
    legenda: ml.optional(),
    credito: z.string().default('Unsplash'),   // autor e licença da foto
    palavras: z.array(z.string()).default([]),
    linha: z.array(z.object({ ano: z.number(), texto: ml })).default([]),
    fatos: z.array(z.object({ texto: ml, fonte: z.string() })).default([]),
    conexoes: z.array(z.string()).default([]),
    resumo: z.string(),
    traducoes,
  }),
});

const biblioteca = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/biblioteca' }),
  schema: z.object({
    titulo: ml,
    imagem: z.string(),
    elemento: ml, material: ml, periodo: ml, estilo: ml, tecnica: ml,
    local: z.string(), ano: z.string(), autor: z.string(), fonte: z.string(),
  }),
});

const acervo = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/acervo' }),
  schema: z.object({
    titulo: z.string(),
    autor: z.string(),
    editor: z.string(),
    cidade: z.string(),
    ano: z.number(),
    idioma: ml,
    paginas: z.array(z.object({ imagem: z.string().optional(), desenho: z.string().optional(), legenda: ml })),
    resumo: z.string(),
    traducoes,
  }),
});

// Documentos públicos do Acervo: leis, normas, mapas CAD, acervos e tratados.
// tipo "link" abre o site oficial; "download" aponta para um arquivo em public/.
const documentos = defineCollection({
  loader: file('src/content/documentos.json'),
  schema: z.object({
    grupo: z.enum(['mapas', 'leis', 'municipal', 'normas', 'patrimonio', 'projetos', 'tratados']),
    titulo: ml,
    fonte: z.string(),
    url: z.string(),
    tipo: z.enum(['link', 'download']).default('link'),
    formato: z.string().optional(),
    ano: z.number().optional(),
    nota: ml.optional(),
  }),
});

const tutoriais = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/tutoriais' }),
  schema: z.object({
    titulo: z.string(),
    ordem: z.number(),
    desenho: z.string(),
    passos: z.array(z.object({ titulo: ml, texto: ml, desenho: z.string().optional() })),
    resumo: z.string(),
    traducoes,
  }),
});

// Assuntos da página Aprender (planejamento urbano, restauração, iluminação...)
const assuntos = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/assuntos' }),
  schema: z.object({
    titulo: z.string(),
    ordem: z.number(),
    desenho: z.string(),
    topicos: z.array(ml).default([]),       // subtemas, em vários idiomas
    referencias: z.array(z.string()).default([]), // normas, leis e livros
    estilos: z.array(z.string()).default([]),     // verbetes de Estilos relacionados
    resumo: z.string(),
    traducoes,
  }),
});

const jornal = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/jornal' }),
  schema: z.object({
    titulo: z.string(),
    tipo: z.enum(['artigo', 'entrevista', 'ensaio', 'noticia']),
    autor: z.string(),
    data: z.coerce.date(),
    capa: z.string(),
    edicao: z.string().optional(),
    atlas: z.array(z.string()).default([]),
    resumo: z.string(),
    traducoes,
  }),
});

const edicoes = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/edicoes' }),
  schema: z.object({ numero: z.number(), titulo: ml, descricao: ml, capa: z.string(), data: z.coerce.date() }),
});

export const collections = { projetos, atlas, biblioteca, acervo, tutoriais, assuntos, documentos, jornal, edicoes };
