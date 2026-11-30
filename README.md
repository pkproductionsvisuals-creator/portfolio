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

## Adicionar um vídeo

**Recomendado: Vimeo ou YouTube.** O vídeo não pesa no site e só carrega quando alguém clica.

```js
{ type: 'video', title: 'Reel institucional', client: 'Cliente', category: 'video', vimeoId: '1165194020' }
{ type: 'video', title: 'Making of', category: 'video', youtubeId: 'ID_DO_VIDEO' }
```

O ID é o número/código no fim do link (`vimeo.com/1165194020`, `youtube.com/watch?v=ID_DO_VIDEO`).
A capa vem automaticamente do Vimeo/YouTube. Para usar uma capa sua (melhor qualidade e mais rápida),
coloque a imagem em `src/assets/projects/` e adicione `poster: 'capa.jpg'`.

**Vídeo no próprio site** (só para vídeos curtos, < 20 MB): copie o `.mp4` para `public/videos/` e use
`src: 'videos/ficheiro.mp4'` com um `poster`. O GitHub recusa ficheiros acima de 100 MB e vídeos grandes
deixam o repositório lento, por isso prefira o Vimeo.

## Publicar

O build usa caminhos relativos, por isso `dist/` funciona em qualquer alojamento.

- **GitHub Pages (já configurado):** em *Settings → Pages → Source* escolha **GitHub Actions**.
  Cada push para `main` publica o site em `https://pkproductionsvisuals-creator.github.io/portfolio/`.
- **Netlify / Vercel:** importar o repositório; build `npm run build`, pasta `dist`.

## Formulário de contacto

Usa o EmailJS com as mesmas chaves do site antigo (em `src/data/site.js`). São chaves públicas,
mas convém limitar os domínios autorizados no painel do EmailJS para evitar abuso.
