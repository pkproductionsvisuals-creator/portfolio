# PK Productions — Portfólio

Site em **React + Vite**. Imagens otimizadas automaticamente (AVIF/WebP, várias larguras, lazy loading).

## Correr no VS Code

Precisa do [Node.js](https://nodejs.org) 20 ou mais recente.

```bash
npm install      # só na primeira vez
npm run dev      # abre em http://localhost:5173 e atualiza ao gravar
```

Outros comandos:

| Comando           | O que faz                                          |
| ----------------- | -------------------------------------------------- |
| `npm run build`   | gera a versão final em `dist/`                     |
| `npm run preview` | mostra a versão de `dist/` como ficará online      |

## Onde mexer

```
src/
├── data/
│   ├── projects.js   ← trabalhos e vídeos do portfólio
│   └── site.js       ← nome, textos, contactos, redes, serviços
├── assets/
│   ├── projects/     ← imagens dos trabalhos (e capas de vídeo)
│   ├── profile/      ← fotos do topo e da secção "Sobre"
│   └── tools/        ← ícones dos serviços
├── components/       ← um componente React por secção (Hero, Services, About, Portfolio…)
└── styles/global.css ← cores, tipografia e botões
public/videos/        ← vídeos .mp4 alojados no próprio site (opcional)
```

As cores principais estão no topo de `src/styles/global.css` (`--red`, `--ink`…).

## Adicionar um trabalho (imagem)

1. Copie a imagem para `src/assets/projects/` (PNG ou JPG, idealmente 1080 px de largura ou mais).
2. Em `src/data/projects.js`, acrescente:

```js
{
  type: 'image',
  title: 'Campanha de Verão',
  client: 'Nome do cliente',
  category: 'social',          // 'social' | 'branding' | 'video' (ou crie outra em `categories`)
  image: 'campanha-verao.png', // nome exato do ficheiro
  featured: true,              // opcional: aparece primeiro
},
```

Pronto. Não precisa de converter nem redimensionar nada: no `npm run build` o Vite cria
versões AVIF e WebP em 360, 720 e 1080 px, e o browser descarrega só a que precisa.

> O nome do ficheiro é sensível a maiúsculas. Se a imagem não aparecer, o `npm run dev`
> mostra um aviso na consola do browser com o nome em falta.

## Adicionar um vídeo (secção Vídeos)

Em `src/data/videos.js`, acrescente o ID do Vimeo (o número no fim de `vimeo.com/1251320239`):

```js
{ vimeoId: '1251320239', title: 'Nome do vídeo', client: 'Cliente' },
```

Os vídeos tocam sozinhos, sem som e em loop, só quando estão visíveis. Cada um tem um botão de
som; ligar o som de um silencia os outros. Para vídeos horizontais use `ratio: '16 / 9'`.

> Cada vídeo em autoplay gasta dados. O site só carrega o player quando o vídeo se aproxima
> do ecrã e pausa-o quando sai, mas não exagere na quantidade (6 a 9 é razoável).

## Adicionar fotos a uma galeria (Design Editorial, Streetculture…)

Basta copiar as imagens para a pasta da galeria. Aparecem sozinhas, por ordem alfabética:

```
src/assets/galleries/editorial/       → Design Editorial
src/assets/galleries/streetculture/   → Streetculture Art & Photography
```

Use prefixos como `08-`, `09-` para controlar a ordem. Legendas (opcionais) e novas galerias
configuram-se em `src/data/galleries.js`. Prefira JPG até ~2400 px no lado maior: o site gera
as versões leves automaticamente, mas ficheiros enormes tornam o repositório lento.

## Publicar

O build usa caminhos relativos, por isso `dist/` funciona em qualquer alojamento.

O site está no **Netlify** (projeto `pkpro`). A configuração está em `netlify.toml`
(build `npm run build`, pasta `dist`), por isso cada merge em `main` publica sozinho e cada PR
recebe um link de pré-visualização.

## Formulário de contacto

Usa o EmailJS com as mesmas chaves do site antigo (em `src/data/site.js`). São chaves públicas,
mas convém limitar os domínios autorizados no painel do EmailJS para evitar abuso.
