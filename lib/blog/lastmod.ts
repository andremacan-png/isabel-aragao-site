// Datas ISO (YYYY-MM-DD) por post, usadas no sitemap (lastmod) e no JSON-LD (datePublished/dateModified).
// Regra: lastmod precisa ser REAL e ESTÁVEL. Sitemap com lastmod = "agora" em tudo faz o Google ignorar o campo
// (foi o caso até 09/09/2026: post de 2.000 impressões/mês ficou 6 semanas sem recrawl).
// - PUBLICADO: data do commit que adicionou o post (fallback: 1º dia do mês do campo `date`).
// - ATUALIZADO: só quando o CONTEÚDO mudou de verdade (não conta mudança de template/sidebar).
// Ao editar o conteúdo de um post, atualize ATUALIZADO[slug]. Post novo: entra sozinho pelo fallback.

const PUBLICADO: Record<string, string> = {
  // pautas sensíveis, escritas pela bula (17/11/2026)
  'mounjaro-5-mg-em-quanto-tempo-faz-efeito': '2026-11-17',
  'quem-nao-pode-tomar-mounjaro': '2026-11-17',
  'como-aumentar-a-dose-do-mounjaro': '2026-11-17',
  'da-para-ficar-na-dose-de-2-5-ou-5-mg-de-mounjaro': '2026-11-17',
  'parar-o-mounjaro-o-peso-volta': '2026-11-17',
  'mounjaro-anticoncepcional-e-gravidez': '2026-11-17',
  'mounjaro-antes-de-cirurgia-endoscopia-e-anestesia': '2026-11-17',
  'mounjaro-15-mg-para-quem-e-a-dose-maxima': '2026-11-17',
  'trocar-ozempic-ou-wegovy-por-mounjaro': '2026-11-17',
  'sibutramina-ou-caneta-emagrecedora-o-que-muda': '2026-11-17',
  'dieta-para-lipedema-o-que-tem-evidencia': '2026-11-17',
  'mounjaro-ajuda-no-lipedema': '2026-11-17',
  'pre-diabetes-e-peso-quando-tratar': '2026-11-17',
  // ondas 2, 3 e 4 do plano de conteúdo (09/11/2026)
  'esqueci-a-dose-do-mounjaro-o-que-fazer': '2026-11-09',
  'onde-aplicar-o-mounjaro-barriga-coxa-ou-braco': '2026-11-09',
  'como-guardar-o-mounjaro-geladeira-viagem-aviao': '2026-11-09',
  'mounjaro-e-alcool-pode-beber': '2026-11-09',
  'nausea-com-mounjaro-o-que-comer-e-o-que-evitar': '2026-11-09',
  'prisao-de-ventre-com-mounjaro': '2026-11-09',
  'queda-de-cabelo-emagrecimento-canetas': '2026-11-09',
  'o-que-comer-usando-mounjaro': '2026-11-09',
  'perda-de-massa-muscular-com-canetas-como-evitar': '2026-11-09',
  'mounjaro-ou-wegovy-qual-a-diferenca': '2026-11-09',
  'em-quanto-tempo-o-ozempic-faz-efeito': '2026-11-09',
  'em-quanto-tempo-o-wegovy-faz-efeito': '2026-11-09',
  'lipedema-sintomas-como-saber-se-voce-tem': '2026-11-09',
  'lipedema-nas-pernas-e-nos-bracos-estagios': '2026-11-09',
  'bioimpedancia-preparo-jejum-o-que-atrapalha': '2026-11-09',
  'bioimpedancia-valores-de-referencia-gordura-e-musculo': '2026-11-09',
  'gordura-visceral-niveis-na-bioimpedancia': '2026-11-09',
  'plato-no-emagrecimento-por-que-o-peso-para': '2026-11-09',
  'obesidade-grau-1-2-e-3-o-que-muda-no-tratamento': '2026-11-09',
  // onda 1 do plano de conteúdo (09/11/2026)
  'uma-dose-de-mounjaro-faz-efeito-por-quantos-dias': '2026-11-09',
  'primeira-dose-mounjaro-o-que-esperar': '2026-11-09',
  'mounjaro-em-quantas-horas-faz-efeito': '2026-11-09',
  'tomei-mounjaro-e-nao-senti-nada': '2026-11-09',
  'como-o-mounjaro-age-no-organismo': '2026-11-09',
  'mounjaro-tira-a-fome-em-quanto-tempo': '2026-11-09',
  'remedio-para-emagrecer-em-comprimido-orforglipron-semaglutida-oral': '2026-10-29',
  'resistencia-a-insulina-ganho-de-peso': '2026-10-29',
  'gordura-visceral-o-que-e-como-reduzir': '2026-10-29',
  'mounjaro-parou-de-funcionar': '2026-10-29',
  'mounjaro-sao-jose-sc': '2026-10-29',
  'retatrutida-o-que-e-quando-chega': '2026-10-29',
  'canetas-emagrecedoras-registro-anvisa': '2026-10-29',
  'semaglutida-generica-o-que-muda': '2026-10-29',
  'quanto-custa-tratamento-mounjaro-tirzepatida': '2026-10-29',
  'bioimpedancia-o-que-e': '2026-10-29', // resposta rápida + FAQ (padrão 2.0)
  'bioimpedancia-sao-jose-sc': '2026-07-15',
  'como-escolher-medico-emagrecimento': '2026-07-15',
  'como-funciona-acompanhamento-medico-emagrecimento': '2026-07-15',
  'emagrecimento-apos-40-anos': '2026-10-29', // resposta rápida + FAQ (padrão 2.0)
  'endocrinologista-nutrologo-medico-emagrecimento': '2026-07-15',
  'glp1-medicamentos-injetaveis-emagrecer': '2026-07-15',
  'hormonios-ganho-de-peso': '2026-10-29', // resposta rápida + FAQ (padrão 2.0)
  'medica-emagrecimento-sao-jose': '2026-07-15',
  'obesidade-e-uma-doenca': '2026-07-15',
  'perda-de-peso-saudavel-quantos-kg-por-mes': '2026-07-15',
  'por-que-dieta-sozinha-falha': '2026-10-29', // resposta rápida + FAQ (padrão 2.0)
  'primeira-consulta-medica-emagrecimento': '2026-07-15',
  'quando-procurar-medico-para-emagrecer': '2026-07-15',
  'aplicacao-injecao-emagrecer-sao-jose': '2026-07-16',
  'clinica-emagrecimento-sao-jose-sc': '2026-07-16',
  'lipedema-florianopolis-tratamento': '2026-10-29', // expansão 2.0
  'mounjaro-florianopolis': '2026-07-16',
  'ozempic-florianopolis-prescricao': '2026-07-16',
  'tirzepatida-florianopolis': '2026-07-16',
  'efeitos-colaterais-mounjaro-tirzepatida': '2026-07-23',
  'lipedema-ou-gordura-localizada': '2026-07-23',
  'mounjaro-ou-ozempic-qual-escolher': '2026-07-23',
  'quanto-tempo-mounjaro-faz-efeito': '2026-07-23',
  'wegovy-florianopolis': '2026-07-23',
  'aplicacao-tirzepatida-biguacu': '2026-08-11',
  'aplicacao-tirzepatida-florianopolis': '2026-08-11',
  'aplicacao-tirzepatida-palhoca': '2026-08-11',
  'aplicacao-tirzepatida-sao-jose': '2026-08-11',
  'medica-emagrecimento-biguacu': '2026-08-11',
  'medica-emagrecimento-florianopolis': '2026-08-11',
  'medica-emagrecimento-palhoca': '2026-08-11',
  'quanto-emagrece-com-injetavel': '2026-08-12',
  'como-ler-resultado-bioimpedancia': '2026-09-03',
  'compulsao-alimentar-noite': '2026-09-03',
  'efeito-sanfona-por-que-o-peso-volta': '2026-09-03',
  'menopausa-ganho-de-peso': '2026-09-03',
  'metabolismo-lento-existe': '2026-09-03',
  'precisa-de-receita-mounjaro-tirzepatida': '2026-09-03',
}

const ATUALIZADO: Record<string, string> = {
  // 13/11: bloco "na prática do consultório" (respostas da Dra. Isabel)
  'primeira-dose-mounjaro-o-que-esperar': '2026-11-13',
  'tomei-mounjaro-e-nao-senti-nada': '2026-11-13',
  'mounjaro-tira-a-fome-em-quanto-tempo': '2026-11-13',
  'uma-dose-de-mounjaro-faz-efeito-por-quantos-dias': '2026-11-13',
  'o-que-comer-usando-mounjaro': '2026-11-13',
  'perda-de-massa-muscular-com-canetas-como-evitar': '2026-11-13',
  'compulsao-alimentar-noite': '2026-10-29', // expansão 2.0
  'quanto-emagrece-com-injetavel': '2026-11-17', // molde 3.0 (quilos por peso, mês e dose); antes: resposta rápida + FAQ (padrão 2.0)
  'aplicacao-tirzepatida-biguacu': '2026-10-29', // resposta rápida + FAQ (padrão 2.0)
  'aplicacao-tirzepatida-palhoca': '2026-10-29', // resposta rápida + FAQ (padrão 2.0)
  'aplicacao-tirzepatida-florianopolis': '2026-10-29', // resposta rápida + FAQ (padrão 2.0)
  'medica-emagrecimento-biguacu': '2026-10-29', // resposta rápida + FAQ (padrão 2.0)
  'medica-emagrecimento-palhoca': '2026-10-29', // resposta rápida + FAQ (padrão 2.0)
  'medica-emagrecimento-florianopolis': '2026-10-29', // resposta rápida + FAQ (padrão 2.0)
  'lipedema-ou-gordura-localizada': '2026-10-29', // resposta rápida + FAQ (padrão 2.0)
  'wegovy-florianopolis': '2026-10-29', // resposta rápida + FAQ (padrão 2.0)
  'efeitos-colaterais-mounjaro-tirzepatida': '2026-10-29', // resposta rápida + FAQ (padrão 2.0)
  'mounjaro-ou-ozempic-qual-escolher': '2026-10-29', // resposta rápida + FAQ (padrão 2.0)
  'lipedema-florianopolis-tratamento': '2026-10-29', // expansão 2.0
  'ozempic-florianopolis-prescricao': '2026-10-29', // resposta rápida + FAQ (padrão 2.0)
  'mounjaro-florianopolis': '2026-10-29', // resposta rápida + FAQ (padrão 2.0)
  'tirzepatida-florianopolis': '2026-10-29', // resposta rápida + FAQ (padrão 2.0)
  'como-escolher-medico-emagrecimento': '2026-10-29', // resposta rápida + FAQ (padrão 2.0)
  'quando-procurar-medico-para-emagrecer': '2026-10-29', // resposta rápida + FAQ (padrão 2.0)
  'primeira-consulta-medica-emagrecimento': '2026-10-29', // resposta rápida + FAQ (padrão 2.0)
  'glp1-medicamentos-injetaveis-emagrecer': '2026-10-29', // resposta rápida + FAQ (padrão 2.0)
  'como-funciona-acompanhamento-medico-emagrecimento': '2026-10-29', // resposta rápida + FAQ (padrão 2.0)
  'endocrinologista-nutrologo-medico-emagrecimento': '2026-10-29', // resposta rápida + FAQ (padrão 2.0)
  'obesidade-e-uma-doenca': '2026-10-29', // resposta rápida + FAQ (padrão 2.0)
  'medica-emagrecimento-sao-jose': '2026-10-09', // resposta rápida + onde fica + FAQ (São José)
  'aplicacao-tirzepatida-sao-jose': '2026-10-09', // resposta rápida + onde fica + FAQ (São José)
  'clinica-emagrecimento-sao-jose-sc': '2026-10-09', // resposta rápida + onde fica + FAQ (São José)
  'bioimpedancia-sao-jose-sc': '2026-10-09', // resposta rápida + onde fica + FAQ (São José)
  'aplicacao-injecao-emagrecer-sao-jose': '2026-10-09', // resposta rápida + onde fica + FAQ (São José)
  'perda-de-peso-saudavel-quantos-kg-por-mes': '2026-11-17', // molde 3.0: 3/4/5 kg em 1 mês, 3 e 6 meses, gordura; // expansão 2.0: tabela por peso, com/sem medicação, sinais, FAQ 7
  'quanto-tempo-mounjaro-faz-efeito': '2026-11-17', // 17/11 gráficos; // 13/11 bloco de consultório; 3.0: quadro horas/dias/semanas, seções por família de busca (horas, 1ª dose, duração da dose, tirzepatida), FAQ 9
  'bioimpedancia-o-que-e': '2026-10-29', // resposta rápida + FAQ (padrão 2.0)
  'emagrecimento-apos-40-anos': '2026-10-29', // resposta rápida + FAQ (padrão 2.0)
  'por-que-dieta-sozinha-falha': '2026-10-29', // resposta rápida + FAQ (padrão 2.0)
  'hormonios-ganho-de-peso': '2026-10-29', // resposta rápida + FAQ (padrão 2.0)
}

const MESES: Record<string, string> = {
  janeiro: '01', fevereiro: '02', março: '03', marco: '03', abril: '04', maio: '05', junho: '06',
  julho: '07', agosto: '08', setembro: '09', outubro: '10', novembro: '11', dezembro: '12',
}

/** Converte "Setembro 2026" → "2026-09-01" (fallback quando o slug não está em PUBLICADO). */
function mesParaIso(date: string): string {
  const m = date.trim().toLowerCase().match(/^([a-zç]+)\s+(\d{4})$/)
  const mes = m ? MESES[m[1]] : undefined
  return m && mes ? `${m[2]}-${mes}-01` : '2026-07-15'
}

export function publicadoEm(p: { slug: string; date: string }): string {
  return PUBLICADO[p.slug] ?? mesParaIso(p.date)
}

export function atualizadoEm(p: { slug: string; date: string }): string {
  const pub = publicadoEm(p)
  const upd = ATUALIZADO[p.slug]
  return upd && upd > pub ? upd : pub
}
