// Gráficos do blog em SVG embutido (sem biblioteca, sem imagem externa). Entram no HTML do artigo.
// Cores pelas variáveis do tema (claro e escuro); texto sempre em cor de texto, nunca na cor da série.
// Regra: só valores publicados (bula e estudos). Onde o desenho é ilustrativo, a legenda diz.

type Barra = { rotulo: string; valor: number; texto: string; destaque?: boolean }

const fig = (titulo: string, svg: string, fonte: string) =>
  `<figure class="grafico"><figcaption>${titulo}</figcaption>${svg}<p class="grafico-fonte">${fonte}</p></figure>`

/** Barras horizontais com o valor escrito ao lado. Uma série, uma cor. */
export function graficoBarras(titulo: string, itens: Barra[], fonte: string): string {
  const max = Math.max(...itens.map((i) => i.valor))
  const linha = 42
  const h = itens.length * linha + 6
  const x0 = 132
  const larg = 120
  const corpo = itens
    .map((i, k) => {
      const y = k * linha + 8
      const w = Math.max(4, (i.valor / max) * larg)
      return `<text x="${x0 - 10}" y="${y + 19}" text-anchor="end" class="g-rot">${i.rotulo}</text><rect x="${x0}" y="${y}" width="${w.toFixed(1)}" height="28" rx="4" class="${i.destaque === false ? 'g-barra-neutra' : 'g-barra'}"/><text x="${(x0 + w + 8).toFixed(1)}" y="${y + 19}" class="g-val">${i.texto}</text>`
    })
    .join('')
  const alt = `${titulo}. ${itens.map((i) => `${i.rotulo}: ${i.texto}`).join('; ')}.`
  return fig(titulo, `<svg viewBox="0 0 360 ${h}" role="img" aria-label="${alt}">${corpo}</svg>`, fonte)
}

/** Escada de doses: uma coluna por etapa de 4 semanas. */
export function graficoEscada(titulo: string, etapas: { dose: string; quando: string; altura: number }[], fonte: string): string {
  const n = etapas.length
  const w = 360
  const col = (w - 20) / n
  const base = 150
  const corpo = etapas
    .map((e, k) => {
      const x = 10 + k * col
      const hBar = e.altura * 120
      return `<rect x="${(x + 3).toFixed(1)}" y="${(base - hBar).toFixed(1)}" width="${(col - 6).toFixed(1)}" height="${hBar.toFixed(1)}" rx="4" class="g-barra"/><text x="${(x + col / 2).toFixed(1)}" y="${(base - hBar - 7).toFixed(1)}" text-anchor="middle" class="g-val">${e.dose}</text><text x="${(x + col / 2).toFixed(1)}" y="${base + 17}" text-anchor="middle" class="g-rot-p">${e.quando}</text>`
    })
    .join('')
  const alt = `${titulo}. ${etapas.map((e) => `${e.quando}: ${e.dose}`).join('; ')}.`
  return fig(titulo, `<svg viewBox="0 0 ${w} 196" role="img" aria-label="${alt}">${corpo}<line x1="10" y1="${base}" x2="${w - 10}" y2="${base}" class="g-eixo"/><text x="${w / 2}" y="${base + 38}" text-anchor="middle" class="g-rot-p">semanas de tratamento</text></svg>`, fonte)
}

/** Desenho esquemático do nível do medicamento ao longo dos 7 dias de uma dose (não é medição). */
export function graficoSemana(): string {
  // curva ilustrativa: sobe até o pico entre o dia 1 e o 3 e cai devagar (meia-vida de cerca de 5 dias)
  const pts: [number, number][] = [[0, 0], [0.5, 0.55], [1, 0.85], [2, 1], [3, 0.93], [4, 0.82], [5, 0.72], [6, 0.63], [7, 0.55]]
  const X = (d: number) => 24 + d * 45
  const Y = (v: number) => 140 - v * 110
  const caminho = pts.map(([d, v], i) => `${i ? 'L' : 'M'}${X(d).toFixed(1)},${Y(v).toFixed(1)}`).join(' ')
  const dias = [1, 2, 3, 4, 5, 6, 7].map((d) => `<text x="${X(d)}" y="160" text-anchor="middle" class="g-rot-p">dia ${d}</text>`).join('')
  const svg = `<svg viewBox="0 0 360 170" role="img" aria-label="Desenho esquemático: o nível do medicamento sobe até o pico entre o primeiro e o terceiro dia e cai devagar até o sétimo dia."><rect x="${X(1)}" y="20" width="${X(3) - X(1)}" height="120" class="g-faixa"/><text x="${(X(1) + X(3)) / 2}" y="14" text-anchor="middle" class="g-rot-p">pico: 8 a 72 horas</text><path d="${caminho} L${X(7)},140 L${X(0)},140 Z" class="g-area"/><path d="${caminho}" class="g-linha"/><line x1="24" y1="140" x2="339" y2="140" class="g-eixo"/>${dias}</svg>`
  return fig('O nível de uma dose ao longo da semana', svg, 'Desenho esquemático, não é medição. Referências da bula: pico entre 8 e 72 horas e meia-vida de cerca de 5 dias.')
}

export const G_ESCADA_MOUNJARO = graficoEscada(
  'Esquema de referência da bula: aumento de dose a cada 4 semanas, no mínimo',
  [
    { dose: '2,5 mg', quando: '1 a 4', altura: 0.17 },
    { dose: '5 mg', quando: '5 a 8', altura: 0.33 },
    { dose: '7,5 mg', quando: '9 a 12', altura: 0.5 },
    { dose: '10 mg', quando: '13 a 16', altura: 0.67 },
    { dose: '12,5 mg', quando: '17 a 20', altura: 0.83 },
    { dose: '15 mg', quando: '21+', altura: 1 },
  ],
  'Fonte: bula do Mounjaro (tirzepatida). É o ritmo mais rápido previsto; na prática a médica pode manter cada dose por mais tempo ou parar antes da dose máxima.',
)

export const G_ESCADA_WEGOVY = graficoEscada(
  'Esquema de referência da bula do Wegovy',
  [
    { dose: '0,25 mg', quando: '1 a 4', altura: 0.15 },
    { dose: '0,5 mg', quando: '5 a 8', altura: 0.28 },
    { dose: '1,0 mg', quando: '9 a 12', altura: 0.48 },
    { dose: '1,7 mg', quando: '13 a 16', altura: 0.74 },
    { dose: '2,4 mg', quando: '17+', altura: 1 },
  ],
  'Fonte: bula do Wegovy (semaglutida 2,4 mg). A médica pode alongar as etapas conforme a tolerância.',
)

export const G_SURMOUNT1 = graficoBarras(
  'Perda média de peso em 72 semanas, por dose',
  [
    { rotulo: 'Placebo', valor: 3.1, texto: '3,1%', destaque: false },
    { rotulo: 'Mounjaro 5 mg', valor: 15, texto: '15,0%' },
    { rotulo: 'Mounjaro 10 mg', valor: 19.5, texto: '19,5%' },
    { rotulo: 'Mounjaro 15 mg', valor: 20.9, texto: '20,9%' },
  ],
  'Fonte: estudo SURMOUNT-1 (NEJM, 2022), adultos com obesidade sem diabetes, todos com orientação de alimentação e atividade física. Média de grupo, não previsão individual.',
)

export const G_SURMOUNT5 = graficoBarras(
  'Perda média de peso em 72 semanas, na comparação direta',
  [
    { rotulo: 'Semaglutida', valor: 13.7, texto: '13,7%', destaque: false },
    { rotulo: 'Tirzepatida', valor: 20.2, texto: '20,2%' },
  ],
  'Fonte: estudo SURMOUNT-5 (NEJM, 2025), adultos com obesidade sem diabetes, nas doses máximas toleradas. Média de grupo, não previsão individual.',
)

export const G_SURMOUNT4 = graficoBarras(
  'O que aconteceu com o peso nas 52 semanas seguintes',
  [
    { rotulo: 'Continuou o uso', valor: 5.5, texto: 'perdeu mais 5,5%' },
    { rotulo: 'Trocou por placebo', valor: 14, texto: 'recuperou 14%', destaque: false },
  ],
  'Fonte: estudo SURMOUNT-4 (JAMA, 2024). Todos usaram tirzepatida por 36 semanas antes; depois, metade continuou e metade passou a placebo. Média de grupo.',
)

export const G_STEP1 = graficoBarras(
  'Perda média de peso em 68 semanas',
  [
    { rotulo: 'Placebo', valor: 2.4, texto: '2,4%', destaque: false },
    { rotulo: 'Semaglutida 2,4 mg', valor: 14.9, texto: '14,9%' },
  ],
  'Fonte: estudo STEP 1 (NEJM, 2021), adultos com sobrepeso ou obesidade sem diabetes, com orientação de alimentação e atividade física. Média de grupo.',
)

export const CSS_GRAFICOS = `
  .bp-content .grafico{margin:20px 0 24px;padding:16px 16px 12px;background:var(--surface);border:1px solid var(--border);border-radius:12px;}
  .bp-content .grafico figcaption{font-size:14px;font-weight:800;color:var(--text);margin-bottom:10px;line-height:1.35;}
  .bp-content .grafico svg{display:block;width:100%;max-width:470px;height:auto;margin:0 auto;}
  .bp-content .grafico .g-barra{fill:var(--ambar);}
  .bp-content .grafico .g-barra-neutra{fill:var(--muted);opacity:.55;}
  .bp-content .grafico .g-rot{font-size:13px;fill:var(--text-body);font-weight:600;}
  .bp-content .grafico .g-rot-p{font-size:12px;fill:var(--muted);font-weight:600;}
  .bp-content .grafico .g-val{font-size:13px;fill:var(--text);font-weight:800;}
  .bp-content .grafico .g-eixo{stroke:var(--border);stroke-width:1.5;}
  .bp-content .grafico .g-linha{fill:none;stroke:var(--ambar);stroke-width:3;stroke-linejoin:round;stroke-linecap:round;}
  .bp-content .grafico .g-area{fill:var(--ambar);opacity:.14;}
  .bp-content .grafico .g-faixa{fill:var(--muted);opacity:.12;}
  .bp-content .grafico-fonte{font-size:12px;color:var(--muted);margin:10px 0 0;line-height:1.45;}
`
