# BHS Arquitetura e Urbanismo — site

Site estático (Astro + Tailwind) publicado de graça no GitHub Pages:
**https://brunohsabiao.github.io/bhs-arquitetura/**

Tudo o que aparece no site está em arquivos dentro de `src/content/` — um arquivo por projeto, verbete, imagem, documento, tutorial, evento ou artigo. Não há banco de dados nem painel: você edita os arquivos e o site se atualiza sozinho.

> Conteúdo marcado com **[EXEMPLO]** é fictício e deve ser substituído.

---

## Como adicionar um projeto novo

1. **Fotos** — coloque as fotos (JPG, de preferência com até 2000 px de largura) na pasta
   `src/assets/img/`. Use nomes simples, sem espaços nem acentos, por exemplo `casa-aurora-1.jpg`.
   O site gera sozinho as versões leves em AVIF e WebP.
2. **Arquivo do projeto** — copie `src/content/projetos/casa-do-jardim.md` (é o modelo comentado)
   e renomeie, por exemplo, para `src/content/projetos/casa-aurora.md`.
   O nome do arquivo vira o endereço: `/pt-br/projetos/casa-aurora/`.
3. **Edite o arquivo**:
   - `titulo`, `cidade`, `area` (m², só o número), `ano`, `data` (para ordenar);
   - `tipologia`: uma ou mais de `casas, edificios, habitacao, comercial, institucional, urbanismo, interiores, design, concursos`;
   - `capa` e `fotos`: use o nome da foto **sem** `.jpg` (ex.: `casa-aurora-1`);
   - `legenda` de cada foto no formato acadêmico: *Título, Autor, Local, Ano* — o crédito vai em `credito`;
   - `video`: link de *embed* do YouTube (`https://www.youtube-nocookie.com/embed/ID`) ou Vimeo (`https://player.vimeo.com/video/ID`);
   - `atlas`: nomes dos verbetes relacionados (ex.: `[ordem-dorica, travertino]`);
   - o texto abaixo do segundo `---` é o **memorial descritivo** em português;
   - `traducoes` (opcional): `en`, `es`, `it`, `fr`, `el` com `titulo`, `resumo` e `corpo`.
     Idioma sem tradução mostra o texto em português com o aviso "Conteúdo disponível apenas em português".
4. **Desenhos** (plantas, cortes, detalhes) — salve como SVG em `src/assets/desenhos/` usando
   `stroke="currentColor"` para que o traço mude de cor nos temas claro e escuro, e liste em `desenhos:`.

Os outros conteúdos seguem a mesma lógica:

| O quê | Pasta | Modelo para copiar |
|---|---|---|
| Verbete de Estilos (movimento, elemento, conceito) | `src/content/atlas/` (a pasta mantém o nome antigo) | `gotico.md` — use `categoria: estilos` e `era` para entrar em “Todos os movimentos” |
| Imagem da Biblioteca | `src/content/biblioteca/` | `arcos-do-coliseu.json` |
| Obra digitalizada do Acervo | `src/content/acervo/` | `vignola-regola.md` |
| Documento público do Acervo (lei, norma, mapa, link) | `src/content/documentos.json` | um item com `grupo`, `titulo`, `fonte`, `url`; arquivos para baixar (ex.: DXF) vão em `public/acervo/` com `tipo: download` |
| Tutorial | `src/content/tutoriais/` | `ordens-classicas.md` |
| Assunto da página Aprender | `src/content/assuntos/` | `iluminacao.md` (com `topicos`, `referencias` e `estilos`) |
| Artigo do Jornal | `src/content/jornal/` | `por-que-desenhar-colunas.md` |
| Edição temática | `src/content/edicoes/` | `01-ordens.json` |

As **Conexões** e o **Citado por** dos verbetes são gerados sozinhos a partir dos campos
`conexoes` (verbetes) e `atlas` (projetos e artigos).

## Como o site se atualiza

1. Salve as mudanças e envie para o GitHub (`git add .`, `git commit -m "Novo projeto"`, `git push`)
   — ou edite/arraste arquivos direto no site do GitHub.
2. A cada *push* na branch `main`, o GitHub Actions (`.github/workflows/deploy.yml`) instala, gera o site,
   cria o índice de busca (Pagefind) e publica. Leva de 2 a 4 minutos.
3. Acompanhe na aba **Actions** do repositório. Se ficar vermelho, abra o erro: quase sempre é um
   nome de foto errado ou um campo obrigatório faltando no arquivo.

Para testar no computador antes de publicar (precisa do Node.js 22 ou mais novo):

```
npm install
npm run dev      # abre em http://localhost:4321/bhs-arquitetura/
```

## Configurações

- **Dados do escritório, endereço, redes e formulários**: `src/config/site.ts`.
- **Formulários de contato e newsletter** (gratuito, sem servidor): crie uma conta em
  [formspree.io](https://formspree.io) com o e-mail de destino, crie dois formulários e cole os IDs em
  `forms.contactFormspreeId` e `forms.newsletterFormspreeId`. Enquanto o ID for `SEU_ID`, o site mostra um aviso.
- **Textos da interface nos 6 idiomas**: `src/i18n/ui.ts`.
- **Cores dos temas claro/escuro**: `src/styles/global.css` (variáveis `--bg`, `--fg`, `--accent`…).

## Domínio próprio (ex.: bhsarquitetura.com.br)

Quando tiver o domínio:

1. Crie o arquivo `public/CNAME` contendo apenas uma linha: `bhsarquitetura.com.br`.
2. Em `astro.config.mjs`, troque:
   ```js
   site: 'https://bhsarquitetura.com.br',
   base: '/',
   ```
3. No registro do domínio (Registro.br), crie os registros DNS apontando para o GitHub Pages
   (A: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`; e CNAME `www` → `brunohsabiao.github.io`).
4. No GitHub: **Settings → Pages → Custom domain** → `bhsarquitetura.com.br` e marque **Enforce HTTPS**.

Como todos os links do site passam pela função `url()` (`src/lib/util.ts`), nada mais precisa mudar.

## Créditos das imagens

- **Estilos:** fotos do Wikimedia Commons; autor e licença aparecem na legenda de cada verbete.
- **Projetos [EXEMPLO]:** imagens ilustrativas de arquitetura tradicional (Wikimedia Commons), usadas só como
  referência de linguagem; cada página avisa que **não são obras da BHS**. Troque pelas fotos reais dos seus projetos.
- **Mirassol:** fotos reais do Wikimedia Commons (licenças livres).
- **Mapas DXF e mapas do site:** © colaboradores do OpenStreetMap (ODbL).
- **Normas ABNT e obras de Niemeyer** têm direitos autorais: o Acervo só aponta para as fontes oficiais.
- Desenhos em linha: BHS Arquitetura. Fontes EB Garamond e Inter (SIL Open Font License), auto-hospedadas via Fontsource.
