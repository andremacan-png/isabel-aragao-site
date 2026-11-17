// Chamada para o WhatsApp por tipo de leitor (plano de conteúdo, 17/11/2026).
// Quem lê "esqueci a dose" já usa o medicamento; quem lê "quanto tempo faz efeito" está decidindo;
// quem lê página local quer consulta presencial. Cada grupo recebe um convite e uma mensagem próprios.
// Regras: sem promessa de resultado, sem preço, sem travessão. Consulta online liberada para o Brasil todo.

export type Chamada = {
  tipo: 'uso' | 'decisao' | 'local' | 'lipedema' | 'bioimpedancia' | 'geral'
  olho: string
  titulo: string
  texto: string
  botao: string
  fimTitulo: string
  fimTexto: string
  barraTitulo: string
  barraSub: string
  /** Primeira mensagem do WhatsApp, já preenchida. */
  mensagem: string
}

const USO = [
  'uma-dose-de-mounjaro-faz-efeito-por-quantos-dias', 'primeira-dose-mounjaro-o-que-esperar', 'mounjaro-em-quantas-horas-faz-efeito',
  'tomei-mounjaro-e-nao-senti-nada', 'mounjaro-tira-a-fome-em-quanto-tempo', 'esqueci-a-dose-do-mounjaro-o-que-fazer',
  'onde-aplicar-o-mounjaro-barriga-coxa-ou-braco', 'como-guardar-o-mounjaro-geladeira-viagem-aviao', 'mounjaro-e-alcool-pode-beber',
  'nausea-com-mounjaro-o-que-comer-e-o-que-evitar', 'prisao-de-ventre-com-mounjaro', 'queda-de-cabelo-emagrecimento-canetas',
  'o-que-comer-usando-mounjaro', 'perda-de-massa-muscular-com-canetas-como-evitar', 'efeitos-colaterais-mounjaro-tirzepatida',
  'mounjaro-parou-de-funcionar', 'plato-no-emagrecimento-por-que-o-peso-para',
]

const CHAMADAS: Record<Chamada['tipo'], Omit<Chamada, 'tipo' | 'mensagem'>> = {
  uso: {
    olho: 'Para quem já está em tratamento',
    titulo: 'Está usando sem acompanhamento de perto?',
    texto: 'A Dra. Isabel acompanha quem já usa o medicamento: revisão da dose, dos efeitos e da alimentação. Presencial em São José/SC ou por consulta online, de qualquer lugar do Brasil.',
    botao: '💬 Quero acompanhamento',
    fimTitulo: 'Acompanhamento com a Dra. Isabel',
    fimTexto: 'Para quem já usa e quer ajustar dose, efeitos e alimentação. Presencial em São José/SC ou online.',
    barraTitulo: 'Usa e quer acompanhamento?',
    barraSub: 'Presencial em São José/SC ou online',
  },
  decisao: {
    olho: 'Para quem está pensando em começar',
    titulo: 'Quer saber se o tratamento serve para o seu caso?',
    texto: 'Na consulta, a Dra. Isabel avalia histórico, exames e composição corporal antes de indicar qualquer medicamento. Presencial em São José/SC ou online, de qualquer lugar do Brasil.',
    botao: '💬 Quero uma avaliação',
    fimTitulo: 'Avaliação com a Dra. Isabel',
    fimTexto: 'Histórico, exames e plano individual antes de qualquer receita. Presencial em São José/SC ou online.',
    barraTitulo: 'Serve para o seu caso?',
    barraSub: 'Avaliação presencial ou online',
  },
  local: {
    olho: 'Dra. Isabel Aragão · São José/SC',
    titulo: 'Agende sua consulta em São José/SC',
    texto: 'Consulta presencial no Kennedy Towers, bairro Campinas, com bioimpedância na hora e plano individual. A equipe responde pelo WhatsApp e explica como funciona.',
    botao: '💬 Agendar pelo WhatsApp',
    fimTitulo: 'Agende sua avaliação com a Dra. Isabel',
    fimTexto: 'Consulta presencial em São José/SC. Bioimpedância, avaliação completa e plano individualizado.',
    barraTitulo: 'Consulta com a Dra. Isabel',
    barraSub: 'Kennedy Towers · São José/SC',
  },
  lipedema: {
    olho: 'Suspeita de lipedema',
    titulo: 'Reconheceu esses sinais em você?',
    texto: 'O diagnóstico do lipedema é feito em consulta, com exame físico e avaliação da composição corporal. A Dra. Isabel atende em São José/SC e orienta o tratamento caso a caso.',
    botao: '💬 Quero ser avaliada',
    fimTitulo: 'Avaliação de lipedema com a Dra. Isabel',
    fimTexto: 'Exame físico, bioimpedância por segmentos e plano de cuidado. Presencial em São José/SC.',
    barraTitulo: 'Suspeita de lipedema?',
    barraSub: 'Avaliação em São José/SC',
  },
  bioimpedancia: {
    olho: 'Bioimpedância na consulta',
    titulo: 'Quer entender o que o seu corpo mostra?',
    texto: 'Na clínica, a bioimpedância é feita na consulta e o resultado é explicado pela Dra. Isabel, com um plano a partir dele. Atendimento em São José/SC.',
    botao: '💬 Agendar com bioimpedância',
    fimTitulo: 'Consulta com bioimpedância',
    fimTexto: 'Exame feito na hora e resultado explicado pela médica. Presencial em São José/SC.',
    barraTitulo: 'Bioimpedância na consulta',
    barraSub: 'Dra. Isabel · São José/SC',
  },
  geral: {
    olho: 'Dra. Isabel Aragão · São José/SC',
    titulo: 'Quer saber se o tratamento médico é para você?',
    texto: 'A primeira conversa é sem compromisso. A equipe explica como funciona a avaliação, presencial em São José/SC ou online, e tira as suas dúvidas.',
    botao: '💬 Conversar no WhatsApp',
    fimTitulo: 'Agende sua avaliação com a Dra. Isabel',
    fimTexto: 'Presencial em São José/SC ou online. Avaliação completa e plano individualizado.',
    barraTitulo: 'Consulta com a Dra. Isabel',
    barraSub: 'São José/SC ou online',
  },
}

const MENSAGENS: Record<Chamada['tipo'], (titulo: string) => string> = {
  uso: (t) => `Olá! Li o artigo "${t}". Já estou em tratamento e gostaria de saber como funciona o acompanhamento com a Dra. Isabel.`,
  decisao: (t) => `Olá! Li o artigo "${t}" e gostaria de saber como funciona a avaliação com a Dra. Isabel.`,
  local: (t) => `Olá! Li o artigo "${t}" e gostaria de agendar uma consulta em São José.`,
  lipedema: (t) => `Olá! Li o artigo "${t}" e gostaria de uma avaliação de lipedema com a Dra. Isabel.`,
  bioimpedancia: (t) => `Olá! Li o artigo "${t}" e gostaria de agendar uma consulta com bioimpedância.`,
  geral: (t) => `Olá! Li o artigo "${t}" e gostaria de saber mais.`,
}

export function tipoDeLeitor(slug: string, tema?: string): Chamada['tipo'] {
  if (USO.includes(slug)) return 'uso'
  if (tema === 'lipedema') return 'lipedema'
  if (tema === 'bioimpedancia') return 'bioimpedancia'
  if (tema === 'grande-florianopolis' || /(sao-jose|florianopolis|palhoca|biguacu)/.test(slug)) return 'local'
  if (tema === 'tirzepatida-mounjaro' || tema === 'semaglutida') return 'decisao'
  return 'geral'
}

export function chamadaDoPost(post: { slug: string; title: string }, tema?: string): Chamada {
  const tipo = tipoDeLeitor(post.slug, tema)
  return { tipo, ...CHAMADAS[tipo], mensagem: MENSAGENS[tipo](post.title) }
}
