# Studio Corte & Cor — demo motion site

One-pager **fictício** para salão + barbearia, feito como produto animado e interativo (não é site institucional comum). Mobile-first **360px**, performance leve para **4G fraco**.

## Como rodar

```bash
cd studio-corte-cor
python3 -m http.server 8000
# abra http://localhost:8000
```

Não depende de build, npm nem internet — GSAP, fonte e fotos são locais.

## Seções

1. **Hero** — foto grande (sem texto sobreposto) + título + 1 botão WhatsApp
2. **Marquee** — fita infinita de serviços
3. **Serviços** — corte masculino R$ 45 · corte + barba R$ 70 · barba R$ 35 · corte feminino R$ 80 · escova R$ 60 (preços com contagem ao rolar)
4. **Agendamento em 3 passos**
5. **Depoimento** curto
6. **Endereço e horário** (Asa Sul, Brasília — ilustrativo)
7. **Rodapé** + **botão WhatsApp fixo no rodapé no celular**

## Regras de UX aplicadas

- Base 360px, sem texto sobreposto às fotos, sem título cortado (reveals por palavra com máscara generosa)
- **Um botão principal por tela**: no celular, o botão fixo do rodapé assume as demais telas (CTAs de seção ficam só no desktop)
- Pouco texto, CTAs apontam para `wa.me` (número ilustrativo `+55 61 99999-9999`)

## Motion (GSAP 3.12 + ScrollTrigger, locais)

- Reveal ao rolar (batch) e títulos com stagger palavra a palavra
- Parallax leve nas fotos (scrub)
- Marquee infinito com leve skew pela velocidade do scroll
- Botão magnético (só ponteiro fino + ≥1025px)
- Cursor customizado com `mix-blend-mode: difference` (só desktop)
- **`prefers-reduced-motion: reduce`** → nada anima; conteúdo fica 100% visível (classe `anim` nem é adicionada)
- Falha elegante: se o GSAP não carregar, um timeout remove a classe `anim` e tudo aparece

## Performance (4G fraco)

- Fotos reais Unsplash convertidas para **WebP** (hero com `srcset` 800/1600w, resto `loading="lazy"`)
- Fonte Anton (woff2 latin, 19 KB) com `preload` + `font-display: swap`
- GSAP + ScrollTrigger self-hosted (~115 KB brutos / ~40 KB gzip)
- Carga inicial mobile ≈ 240 KB; sem frameworks, sem build

## Estrutura

```
studio-corte-cor/
├── index.html
├── css/styles.css
├── js/main.js
├── vendor/gsap.min.js, ScrollTrigger.min.js
├── fonts/anton-latin.woff2
└── img/*.webp  (hero, serviços, passos, avatar, fachada)
```

## Créditos e avisos

- **Fotos**: Unsplash (livres para uso) — barbearia/salon interiors, barba, coloração, fachada e retrato; recortes e otimização feitos para o demo.
- **Marca, endereço, telefone e depoimento são fictícios** — demo ilustrativo.
- ícone do WhatsApp: marca do próprio serviço, usado apenas como indicador de canal.

## Publicar no GitHub (repo `natanaellevy`)

O repositório local já está com branch `main` e commit. Sem credenciais no ambiente atual, o push fica para você:

```bash
cd studio-corte-cor
git remote add origin https://github.com/natanaellevy/studio-corte-cor.git
git push -u origin main
```

(Ou cole um Personal Access Token / conecte a conta quando quiser que eu tente o push por aqui.)
