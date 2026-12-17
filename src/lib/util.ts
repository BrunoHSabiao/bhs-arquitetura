import type { ImageMetadata } from 'astro';
import { marked } from 'marked';
import { LANGS, LANG_META, type Lang } from '../i18n/ui';

// ---------------------------------------------------------------
// Base path: TODOS os links internos passam por url() para
// respeitar o "/bhs-arquitetura" do GitHub Pages.
// ---------------------------------------------------------------
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export function url(path = '/'): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  let p = path.startsWith('/') ? path : '/' + path;
  if (!p.includes('#') && !p.includes('?') && !/\.[a-z0-9]+$/i.test(p) && !p.endsWith('/')) p += '/';
  return BASE + p;
}

export const lurl = (lang: Lang, path = '/') => url(`/${lang}${path.startsWith('/') ? path : '/' + path}`);

// Troca o prefixo de idioma de um caminho (usado pelo seletor de idioma).
export function swapLang(pathname: string, to: Lang): string {
  const rest = pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname;
  const parts = rest.split('/').filter(Boolean);
  if (parts.length && (LANGS as readonly string[]).includes(parts[0])) parts.shift();
  return url('/' + [to, ...parts].join('/') + '/');
}

// ---------------------------------------------------------------
// Imagens: todas em src/assets/img/. No conteúdo, use só o nome do
// arquivo sem extensão (ex.: "casa-jardim-1").
// ---------------------------------------------------------------
const IMGS = import.meta.glob<{ default: ImageMetadata }>('/src/assets/img/*.{jpg,jpeg,png,webp,avif}', { eager: true });

export function img(name: string): ImageMetadata {
  const key = Object.keys(IMGS).find((k) => k.split('/').pop()!.replace(/\.[^.]+$/, '') === name);
  if (!key) throw new Error(`Imagem não encontrada em src/assets/img: "${name}"`);
  return IMGS[key].default;
}

// ---------------------------------------------------------------
// Traduções de conteúdo
// Cada arquivo tem o texto em PT-BR (corpo) e, opcionalmente,
// "traducoes: { en: { titulo, resumo, corpo }, ... }".
// ---------------------------------------------------------------
export type Tr = { titulo?: string; resumo?: string; corpo?: string; [k: string]: unknown };

export function localize<T extends { titulo: string; resumo?: string; traducoes?: Record<string, Tr> }>(data: T, lang: Lang) {
  const tr = lang === 'pt-br' ? undefined : data.traducoes?.[lang];
  const langs: Lang[] = ['pt-br', ...(Object.keys(data.traducoes ?? {}) as Lang[])].filter((l) => LANGS.includes(l));
  return {
    ...data,
    titulo: tr?.titulo ?? data.titulo,
    resumo: tr?.resumo ?? data.resumo,
    corpoHtml: tr?.corpo ? (marked.parse(tr.corpo) as string) : null,
    translated: lang === 'pt-br' || !!tr,
    langs,
  };
}

// Campos curtos multilíngues { pt: '...', en: '...' } — volta ao PT se faltar.
export type Ml = string | Partial<Record<'pt' | 'en' | 'es' | 'it' | 'fr' | 'el', string>>;
export function tx(v: Ml | undefined, lang: Lang): string {
  if (!v) return '';
  if (typeof v === 'string') return v;
  const k = lang === 'pt-br' ? 'pt' : lang;
  return (v as any)[k] ?? v.pt ?? '';
}

// ---------------------------------------------------------------
// Formatação por idioma
// ---------------------------------------------------------------
export const fmtNum = (n: number, lang: Lang) => new Intl.NumberFormat(LANG_META[lang].intl).format(n);

export function fmtDate(d: Date, lang: Lang, withTime = false) {
  return new Intl.DateTimeFormat(LANG_META[lang].intl, {
    day: 'numeric', month: 'long', year: 'numeric',
    ...(withTime ? { hour: '2-digit', minute: '2-digit' } : {}),
    timeZone: 'America/Sao_Paulo',
  }).format(d);
}

export function fmtYear(y: number, lang: Lang) {
  const suffix: Record<Lang, [string, string]> = {
    'pt-br': ['a.C.', 'd.C.'], en: ['BC', 'AD'], es: ['a. C.', 'd. C.'], it: ['a.C.', 'd.C.'], fr: ['av. J.-C.', 'apr. J.-C.'], el: ['π.Χ.', 'μ.Χ.'],
  };
  if (y < 0) return `${Math.abs(y)} ${suffix[lang][0]}`;
  if (y < 500) return `${y} ${suffix[lang][1]}`;
  return String(y);
}

export function readingTime(text: string) {
  return Math.max(1, Math.round(text.split(/\s+/).length / 200));
}

export const pageTitle = (page: string) => `${page} | BHS Arquitetura e Urbanismo | Mirassol – SP`;
