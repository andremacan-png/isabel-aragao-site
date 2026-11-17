// Posts 74 a 86 (novembro/2026): pautas sensíveis do Plano de Conteúdo, escritas a partir da bula e dos estudos.
// Publicadas direto por decisão do André (17/11); a Dra. Isabel revisa por amostra.
// Mesmas regras de texto do posts-3.ts. Sem ovário policístico (regra do blog).
import type { Post } from './posts'
import { FECHO } from './posts-3'
import { G_ESCADA_MOUNJARO, G_SURMOUNT1, G_SURMOUNT4 } from './graficos'

const PRATICA = (s: string) => `<div class="pratica"><strong>Na prática do consultório, com a Dra. Isabel Aragão:</strong> ${s}</div>`

export const POSTS_6: Post[] = [
  {
    slug: 'mounjaro-5-mg-em-quanto-tempo-faz-efeito',
    num: 74,
    title: 'Mounjaro 5 mg: Em Quanto Tempo Faz Efeito e O Que Muda em Relação ao 2,5',
    shortTitle: 'Mounjaro 5 mg',
    intro: 'A dose de 5 mg é a primeira considerada de tratamento. Veja quando ela costuma ser iniciada, em quanto tempo faz efeito e o que esperar de diferente da dose de 2,5 mg.',
    category: 'Medicamentos',
    readTime: '5 min',
    date: 'Novembro 2026',
    metaDesc: 'Mounjaro 5 mg costuma entrar após 4 semanas de 2,5 mg. O apetite fica mais estável em 1 a 2 semanas e a balança responde nas seguintes. Veja o que muda.',
    related: ['quanto-tempo-mounjaro-faz-efeito', 'como-aumentar-a-dose-do-mounjaro', 'da-para-ficar-na-dose-de-2-5-ou-5-mg-de-mounjaro', 'quanto-emagrece-com-injetavel'],
    faq: [
      { q: 'Em quanto tempo o Mounjaro 5 mg faz efeito?', a: 'O pico de cada aplicação acontece entre 8 e 72 horas. O efeito sobre o apetite costuma ficar mais estável em uma a duas semanas na nova dose, e a perda de peso tende a ficar mais consistente nas semanas seguintes. Cada caso é avaliado em consulta.' },
      { q: 'Quando passar de 2,5 para 5 mg?', a: 'Cada caso é um caso. Usualmente, conforme a bula, depois de 4 semanas em 2,5 mg. A médica pode manter a dose inicial por mais tempo conforme a tolerância e a resposta.' },
      { q: 'Mounjaro 5 mg emagrece quantos quilos?', a: 'No estudo SURMOUNT-1, a perda média com 5 mg foi de cerca de 15% do peso em 72 semanas. É média de grupo, não promessa individual.' },
      { q: 'Os efeitos colaterais voltam ao subir para 5 mg?', a: 'Podem voltar por alguns dias, de forma leve, e costumam passar em uma a duas semanas. Muitas pessoas não sentem nada na troca.' },
      { q: 'Posso ficar sempre em 5 mg?', a: 'Pode ser uma dose de manutenção, segundo a bula. A decisão depende do controle da fome e da evolução do peso, avaliados em consulta.' },
    ],
    content: `
<div class="resposta"><strong>Resposta rápida:</strong> cada caso é um caso, mas usualmente, conforme a bula, a dose de <strong>5 mg começa depois de 4 semanas em 2,5 mg</strong>. É a primeira dose considerada de tratamento. O apetite costuma ficar mais estável em <strong>uma a duas semanas</strong> e a perda de peso fica mais consistente nas semanas seguintes. A resposta é individual e não é promessa de resultado.</div>
<p>Depois do primeiro mês de adaptação, muita gente sente que o tratamento começa de verdade nos 5 mg. É também quando aparecem as dúvidas sobre o que deve mudar.</p>

<h2>2,5 mg e 5 mg: o que muda</h2>
<table>
  <thead><tr><th></th><th>2,5 mg</th><th>5 mg</th></tr></thead>
  <tbody>
    <tr><td><strong>Papel</strong></td><td>Adaptação do organismo</td><td>Primeira dose de tratamento; pode ser de manutenção</td></tr>
    <tr><td><strong>Período usual (bula)</strong></td><td>Semanas 1 a 4</td><td>A partir da semana 5, por pelo menos 4 semanas</td></tr>
    <tr><td><strong>Apetite</strong></td><td>Reduz para muitos, com oscilação no fim da semana</td><td>Controle mais estável entre uma aplicação e outra</td></tr>
    <tr><td><strong>Balança</strong></td><td>Muda pouco</td><td>Perda mais consistente</td></tr>
  </tbody>
</table>

<h2>Em quanto tempo o 5 mg faz efeito</h2>
<p>Cada aplicação atinge o pico entre 8 e 72 horas, como em qualquer dose. O que muda é o acúmulo: o nível do medicamento se estabiliza depois de algumas aplicações na dose nova. Por isso a diferença costuma ser percebida entre a primeira e a segunda semana em 5 mg, e a balança responde nas semanas seguintes.</p>
${PRATICA('ao passar para 5 mg, o mais comum é não ter mais efeito colateral, só menos fome. Antes de aumentar a dose eu olho duas coisas: a perda de peso e a fome. Não adianta aumentar se a paciente está sem comer. Quando ela come muito pouco, o metabolismo fica mais lento e o peso para de cair mesmo assim. Primeiro ela precisa voltar a comer. Peso parado, sozinho, não é motivo para subir a dose.')}
<!--CTA-->

<h2>Quanto se perde com 5 mg</h2>
${G_SURMOUNT1}
<p>No estudo, quem ficou em 5 mg teve perda média de 15% do peso em 72 semanas. Parte dos participantes perdeu mais, parte menos. Veja em quilos em <a href="/blog/quanto-emagrece-com-injetavel">Mounjaro emagrece quantos quilos</a>.</p>

<h2>E depois dos 5 mg?</h2>
<p>Conforme a bula, a dose pode subir em passos de 2,5 mg, a cada 4 semanas no mínimo, até 15 mg. Não é obrigatório: 5 mg, 10 mg e 15 mg são doses de manutenção previstas. Veja <a href="/blog/como-aumentar-a-dose-do-mounjaro">como funciona o aumento de dose</a> e <a href="/blog/da-para-ficar-na-dose-de-2-5-ou-5-mg-de-mounjaro">se dá para ficar em 2,5 ou 5 mg</a>.</p>
${FECHO}
`,
  },
  {
    slug: 'quem-nao-pode-tomar-mounjaro',
    num: 75,
    title: 'Quem Não Pode Tomar Mounjaro: Contraindicações e Casos de Cuidado',
    shortTitle: 'Quem Não Pode Tomar Mounjaro',
    intro: 'O Mounjaro não é para todo mundo. Veja as contraindicações da bula, as situações que pedem cuidado e por que a avaliação médica vem antes da receita.',
    category: 'Medicamentos',
    readTime: '6 min',
    date: 'Novembro 2026',
    metaDesc: 'Quem não pode tomar Mounjaro: alergia à tirzepatida, gestação, histórico de alguns tumores de tireoide. Pancreatite e vesícula pedem cuidado. Veja a lista.',
    related: ['efeitos-colaterais-mounjaro-tirzepatida', 'precisa-de-receita-mounjaro-tirzepatida', 'mounjaro-anticoncepcional-e-gravidez', 'como-o-mounjaro-age-no-organismo'],
    faq: [
      { q: 'Quem não pode tomar Mounjaro?', a: 'Pela bula, quem tem alergia à tirzepatida ou aos componentes da fórmula. O uso também não é indicado na gestação e exige avaliação cuidadosa em quem tem histórico pessoal ou familiar de carcinoma medular de tireoide ou de neoplasia endócrina múltipla tipo 2.' },
      { q: 'Quem tem pedra na vesícula pode tomar?', a: 'É uma situação de cuidado. A perda rápida de peso e os medicamentos dessa classe aumentam o risco de problemas na vesícula. A conduta é definida caso a caso, muitas vezes em conjunto com o gastroenterologista.' },
      { q: 'Quem já teve pancreatite pode usar?', a: 'O medicamento não foi estudado em pessoas com histórico de pancreatite, e a bula recomenda cautela. A decisão é individual e médica.' },
      { q: 'Grávida ou amamentando pode tomar?', a: 'Não. O uso não é recomendado na gestação, e durante a amamentação a decisão deve ser discutida com a médica, pois faltam dados.' },
      { q: 'Menor de 18 anos pode usar?', a: 'A segurança e a eficácia em menores de 18 anos não foram estabelecidas na bula.' },
      { q: 'Quem tem diabetes tipo 1 pode usar?', a: 'O Mounjaro não é indicado para diabetes tipo 1.' },
    ],
    content: `
<div class="resposta"><strong>Resposta rápida:</strong> pela bula, o Mounjaro (tirzepatida) é contraindicado para quem tem <strong>alergia à substância ou aos componentes</strong>. Não é recomendado na <strong>gestação</strong> e pede avaliação cuidadosa em quem tem <strong>histórico de alguns tumores de tireoide, pancreatite, doença da vesícula ou problema grave de esvaziamento do estômago</strong>. Cada caso é avaliado em consulta.</div>
<p>Antes de falar em dose, a consulta responde a uma pergunta anterior: este medicamento é seguro para esta pessoa? A lista abaixo resume o que a bula orienta.</p>

<h2>Contraindicações e situações de cuidado</h2>
<table>
  <thead><tr><th>Situação</th><th>O que a bula orienta</th></tr></thead>
  <tbody>
    <tr><td><strong>Alergia à tirzepatida ou aos componentes</strong></td><td>Contraindicado.</td></tr>
    <tr><td><strong>Gestação</strong></td><td>Não recomendado. Suspender se houver gravidez.</td></tr>
    <tr><td><strong>Amamentação</strong></td><td>Faltam dados. Decisão discutida com a médica.</td></tr>
    <tr><td><strong>Carcinoma medular de tireoide ou neoplasia endócrina múltipla tipo 2</strong>, na pessoa ou na família</td><td>Alerta em bula para a classe. Avaliação médica antes de qualquer uso.</td></tr>
    <tr><td><strong>Histórico de pancreatite</strong></td><td>Não estudado nesse grupo. Cautela.</td></tr>
    <tr><td><strong>Doença grave do estômago</strong>, como gastroparesia grave</td><td>Não recomendado.</td></tr>
    <tr><td><strong>Retinopatia diabética</strong></td><td>Cautela e acompanhamento oftalmológico.</td></tr>
    <tr><td><strong>Menores de 18 anos</strong></td><td>Segurança e eficácia não estabelecidas.</td></tr>
    <tr><td><strong>Diabetes tipo 1</strong></td><td>Não indicado.</td></tr>
  </tbody>
</table>

<h2>Situações que pedem ajuste, não proibição</h2>
<ul>
  <li><strong>Uso de insulina ou sulfonilureia:</strong> risco maior de hipoglicemia; as doses costumam ser revistas.</li>
  <li><strong>Anticoncepcional oral:</strong> a absorção pode ser reduzida no início e a cada aumento de dose. Veja <a href="/blog/mounjaro-anticoncepcional-e-gravidez">Mounjaro, anticoncepcional e gravidez</a>.</li>
  <li><strong>Cirurgia ou exame com sedação:</strong> a equipe precisa saber do uso. Veja <a href="/blog/mounjaro-antes-de-cirurgia-endoscopia-e-anestesia">Mounjaro antes de cirurgia e endoscopia</a>.</li>
  <li><strong>Doença renal:</strong> vômito e diarreia intensos podem desidratar e piorar a função dos rins.</li>
</ul>
${PRATICA('o Mounjaro tem sido um ótimo recurso no tratamento da obesidade e do sobrepeso, mas depende de dois combinados: comer bem mesmo com pouca fome, para nutrir o corpo, e fazer atividade física. Sem isso, não é o ideal. Em quem tem sarcopenia (pouca massa muscular), prefiro esperar a paciente firmar a atividade física antes de começar. Em quem tem pedra na vesícula, o ideal é resolver a vesícula antes, ou decidir junto com a paciente e o gastroenterologista, pesando riscos e benefícios.')}
<!--CTA-->

<h2>Para quem o medicamento é indicado</h2>
<p>No tratamento do peso, a indicação da bula é para adultos com obesidade (IMC a partir de 30) ou com sobrepeso (IMC a partir de 27) e pelo menos uma condição associada ao peso, sempre junto com alimentação adequada e atividade física. Veja <a href="/blog/obesidade-grau-1-2-e-3-o-que-muda-no-tratamento">o que muda em cada grau de obesidade</a>.</p>

<h2>Por que a consulta vem antes</h2>
<p>Boa parte dessas situações só aparece quando alguém pergunta: histórico familiar de tireoide, crises antigas de pancreatite, pedra na vesícula sem sintomas, remédios em uso. É isso que a avaliação inicial faz, com exames quando necessário. Comprar e aplicar por conta própria pula justamente essa etapa.</p>

<h2>Sinais para interromper e procurar atendimento</h2>
<ul>
  <li>Dor forte e persistente na barriga, que pode ir para as costas</li>
  <li>Inchaço no rosto, na língua ou na garganta, ou falta de ar</li>
  <li>Vômitos que não param</li>
  <li>Pele ou olhos amarelados</li>
  <li>Caroço ou inchaço no pescoço, rouquidão persistente ou dificuldade para engolir</li>
</ul>
${FECHO}
`,
  },
  {
    slug: 'como-aumentar-a-dose-do-mounjaro',
    num: 76,
    title: 'Como Aumentar a Dose do Mounjaro: de 2,5 a 15 mg',
    shortTitle: 'Como Aumentar a Dose do Mounjaro',
    intro: 'O aumento de dose do Mounjaro segue passos de 2,5 mg, com pelo menos 4 semanas em cada um. Veja o esquema da bula e o que a médica avalia antes de cada passo.',
    category: 'Medicamentos',
    readTime: '5 min',
    date: 'Novembro 2026',
    metaDesc: 'Pela bula, a dose do Mounjaro sobe 2,5 mg a cada 4 semanas no mínimo: 2,5, 5, 7,5, 10, 12,5 e 15 mg. Veja o cronograma e o que é avaliado antes de cada aumento.',
    related: ['mounjaro-5-mg-em-quanto-tempo-faz-efeito', 'mounjaro-15-mg-para-quem-e-a-dose-maxima', 'da-para-ficar-na-dose-de-2-5-ou-5-mg-de-mounjaro', 'quanto-tempo-mounjaro-faz-efeito'],
    faq: [
      { q: 'De quanto em quanto tempo aumenta a dose do Mounjaro?', a: 'Cada caso é um caso, avaliado em consulta. Usualmente, conforme a bula, os aumentos são de 2,5 mg a cada 4 semanas no mínimo.' },
      { q: 'Qual é o cronograma de doses do Mounjaro?', a: 'O esquema de referência da bula é 2,5 mg por 4 semanas, depois 5 mg, e a partir daí aumentos de 2,5 mg até o máximo de 15 mg, sempre com pelo menos 4 semanas em cada dose.' },
      { q: 'Sou obrigada a subir a dose todo mês?', a: 'Não. A bula define o intervalo mínimo, não uma obrigação. A médica pode manter a dose por mais tempo se a fome está controlada e o peso evolui.' },
      { q: 'Posso pular de 5 para 10 mg?', a: 'Não é o que a bula prevê. Os aumentos são em passos de 2,5 mg, para reduzir os efeitos digestivos.' },
      { q: 'Dá para voltar para uma dose menor?', a: 'Sim. Se a dose nova não for bem tolerada, a médica pode voltar ao degrau anterior.' },
    ],
    content: `
<div class="resposta"><strong>Resposta rápida:</strong> cada caso é um caso: o ritmo depende do histórico, da tolerância e da resposta, avaliados em consulta. Usualmente, conforme a bula, o Mounjaro (tirzepatida) começa com <strong>2,5 mg por 4 semanas</strong> e sobe em <strong>passos de 2,5 mg, a cada 4 semanas no mínimo</strong>, até o máximo de 15 mg. Esse é o ritmo mais rápido previsto, não uma obrigação.</div>
<p>A subida de dose é a parte do tratamento que mais gera ansiedade: uns querem acelerar, outros têm medo do próximo degrau. A lógica é simples e existe para proteger o estômago.</p>

<h2>O cronograma de referência</h2>
${G_ESCADA_MOUNJARO}
<table>
  <thead><tr><th>Dose semanal</th><th>Período mínimo de referência</th><th>Papel</th></tr></thead>
  <tbody>
    <tr><td>2,5 mg</td><td>Semanas 1 a 4</td><td>Adaptação</td></tr>
    <tr><td>5 mg</td><td>Semanas 5 a 8</td><td>Tratamento; dose de manutenção possível</td></tr>
    <tr><td>7,5 mg</td><td>Semanas 9 a 12</td><td>Degrau intermediário</td></tr>
    <tr><td>10 mg</td><td>Semanas 13 a 16</td><td>Dose de manutenção possível</td></tr>
    <tr><td>12,5 mg</td><td>Semanas 17 a 20</td><td>Degrau intermediário</td></tr>
    <tr><td>15 mg</td><td>A partir da semana 21</td><td>Dose máxima</td></tr>
  </tbody>
</table>

<h2>O que é avaliado antes de cada aumento</h2>
<ul>
  <li><strong>A fome:</strong> está controlada ou volta com força antes da próxima aplicação?</li>
  <li><strong>O peso e a composição corporal:</strong> a perda é de gordura?</li>
  <li><strong>A tolerância:</strong> náusea, intestino, cansaço</li>
  <li><strong>A alimentação:</strong> a paciente está conseguindo comer o suficiente?</li>
</ul>
<p>Quando a fome está controlada e o peso evolui, não há motivo para subir. Quando a paciente mal consegue comer, subir piora o quadro. Veja o que a Dra. Isabel observa nessa hora em <a href="/blog/mounjaro-5-mg-em-quanto-tempo-faz-efeito">Mounjaro 5 mg</a>.</p>
<!--CTA-->

<h2>Por que não acelerar</h2>
<p>Subir antes das 4 semanas ou pular degraus não antecipa o resultado. O que aumenta é a chance de náusea, vômito e de abandonar o tratamento. O nível do medicamento leva cerca de 4 semanas para se estabilizar em cada dose, e só então dá para saber como o corpo responde a ela.</p>

<h2>Quando segurar ou voltar um degrau</h2>
<ul>
  <li>Efeitos digestivos que atrapalham a alimentação</li>
  <li>Perda de peso rápida demais</li>
  <li>Fome ausente a ponto de pular refeições</li>
  <li>Períodos de doença, viagem ou cirurgia</li>
</ul>

<h2>Depois de uma pausa</h2>
<p>Quem ficou semanas sem aplicar não deve retomar direto na dose alta. A retomada é definida pela médica. Veja <a href="/blog/esqueci-a-dose-do-mounjaro-o-que-fazer">o que fazer se esqueceu a dose</a>.</p>
${FECHO}
`,
  },
  {
    slug: 'da-para-ficar-na-dose-de-2-5-ou-5-mg-de-mounjaro',
    num: 77,
    title: 'Dá para Ficar na Dose de 2,5 ou 5 mg de Mounjaro?',
    shortTitle: 'Ficar em 2,5 ou 5 mg de Mounjaro',
    intro: 'Nem todo mundo precisa chegar à dose máxima. Entenda o que a bula diz sobre as doses de manutenção e quando faz sentido permanecer em uma dose baixa.',
    category: 'Medicamentos',
    readTime: '4 min',
    date: 'Novembro 2026',
    metaDesc: 'Pela bula, 2,5 mg é dose de início e as doses de manutenção são 5, 10 e 15 mg. Ficar em 5 mg é possível com a fome controlada. Veja o que pesa na decisão.',
    related: ['como-aumentar-a-dose-do-mounjaro', 'mounjaro-5-mg-em-quanto-tempo-faz-efeito', 'mounjaro-15-mg-para-quem-e-a-dose-maxima', 'quanto-custa-tratamento-mounjaro-tirzepatida'],
    faq: [
      { q: 'Posso ficar só no Mounjaro 2,5 mg?', a: 'Pela bula, 2,5 mg é a dose de início, não de manutenção. Na prática, a médica pode manter a dose inicial por mais tempo em casos específicos, quando a resposta é boa ou a tolerância é baixa. A decisão é individual.' },
      { q: 'Posso ficar no Mounjaro 5 mg para sempre?', a: 'A bula prevê 5 mg como uma das doses de manutenção. É possível permanecer nela enquanto a fome estiver controlada e o peso evoluir ou se mantiver.' },
      { q: 'Ficar em dose baixa dá menos resultado?', a: 'Na média dos estudos, doses maiores levaram a perdas maiores. Mas a resposta é individual: há quem responda bem a doses baixas e quem precise de mais.' },
      { q: 'Dose menor tem menos efeito colateral?', a: 'Em geral, sim. Os efeitos digestivos são mais frequentes nas doses mais altas e logo após os aumentos.' },
      { q: 'Dá para reduzir a dose depois de emagrecer?', a: 'É uma estratégia possível na fase de manutenção, definida caso a caso. Não há um esquema único estabelecido.' },
    ],
    content: `
<div class="resposta"><strong>Resposta rápida:</strong> pela bula, <strong>2,5 mg é a dose de início</strong>, feita para adaptação, e as <strong>doses de manutenção são 5, 10 e 15 mg</strong>. Ficar em 5 mg é possível quando a fome está controlada e o peso evolui. Permanecer em 2,5 mg por mais tempo é uma decisão individual, tomada em consulta. A menor dose que funciona é a meta.</div>
<p>A pergunta costuma vir de dois lugares: quem está bem e não quer mexer, e quem pensa no custo do tratamento. Nos dois casos a resposta passa pelos mesmos critérios.</p>

<h2>O que a bula prevê</h2>
<table>
  <thead><tr><th>Dose</th><th>Papel na bula</th></tr></thead>
  <tbody>
    <tr><td><strong>2,5 mg</strong></td><td>Início do tratamento, por 4 semanas. Não é dose de manutenção.</td></tr>
    <tr><td><strong>5 mg</strong></td><td>Dose de manutenção.</td></tr>
    <tr><td><strong>7,5 mg e 12,5 mg</strong></td><td>Degraus intermediários.</td></tr>
    <tr><td><strong>10 mg e 15 mg</strong></td><td>Doses de manutenção.</td></tr>
  </tbody>
</table>

<h2>Quando faz sentido ficar em dose baixa</h2>
<ul>
  <li>A fome está controlada de uma aplicação a outra</li>
  <li>O peso está caindo em ritmo saudável, ou já estabilizou onde se queria</li>
  <li>A bioimpedância mostra gordura em queda e músculo preservado</li>
  <li>Doses maiores causaram efeitos que não compensaram</li>
</ul>

<h2>Quando costuma ser preciso subir</h2>
<ul>
  <li>A fome volta com força antes da próxima aplicação, toda semana</li>
  <li>O peso parou por várias semanas com alimentação e rotina adequadas</li>
  <li>O controle do apetite, que era bom, diminuiu com o tempo</li>
</ul>
<p>Peso parado sozinho não decide. Se a paciente está comendo muito pouco, o caminho é ajustar a alimentação antes de mexer na dose.</p>
<!--CTA-->

<h2>Dose e resultado</h2>
<p>No estudo SURMOUNT-1, a perda média em 72 semanas foi de 15% com 5 mg, 19,5% com 10 mg e 20,9% com 15 mg. A diferença entre 10 e 15 mg foi pequena. São médias: a sua resposta a cada dose só aparece no acompanhamento.</p>

<h2>E o custo?</h2>
<p>A dose pesa no bolso, e isso entra na conversa de forma legítima. A meta clínica, a menor dose que controla o apetite com efeitos toleráveis, costuma ser também a mais econômica. Veja <a href="/blog/quanto-custa-tratamento-mounjaro-tirzepatida">o que compõe o custo do tratamento</a>.</p>
<p>Veja também <a href="/blog/como-aumentar-a-dose-do-mounjaro">como funciona o aumento de dose</a>.</p>
${FECHO}
`,
  },
  {
    slug: 'parar-o-mounjaro-o-peso-volta',
    num: 78,
    title: 'Parar o Mounjaro: O Peso Volta? Como é a Retirada',
    shortTitle: 'Parar o Mounjaro: O Peso Volta?',
    intro: 'O que acontece quando o tratamento é interrompido? Veja o que o estudo de retirada mostrou, por que a fome volta e o que ajuda a manter o resultado.',
    category: 'Medicamentos',
    readTime: '5 min',
    date: 'Novembro 2026',
    metaDesc: 'Ao parar o Mounjaro, a fome tende a voltar em cerca de um mês. No estudo SURMOUNT-4, quem parou recuperou em média 14% do peso em um ano. Veja como planejar.',
    related: ['efeito-sanfona-por-que-o-peso-volta', 'uma-dose-de-mounjaro-faz-efeito-por-quantos-dias', 'plato-no-emagrecimento-por-que-o-peso-para', 'perda-de-massa-muscular-com-canetas-como-evitar'],
    faq: [
      { q: 'Se eu parar o Mounjaro, o peso volta?', a: 'Tende a voltar em parte. No estudo SURMOUNT-4, quem trocou o medicamento por placebo recuperou em média 14% do peso em 52 semanas, enquanto quem continuou perdeu mais 5,5%. É média de grupo; o resultado individual varia.' },
      { q: 'Em quanto tempo a fome volta depois de parar?', a: 'O medicamento leva cerca de um mês para sair do organismo. A fome costuma voltar aos poucos ao longo dessas semanas.' },
      { q: 'Preciso tomar para sempre?', a: 'A obesidade é uma doença crônica, e o tratamento é pensado em longo prazo. A duração e a forma de manutenção são definidas caso a caso, em consulta.' },
      { q: 'Pode parar de uma vez ou precisa reduzir aos poucos?', a: 'A bula não exige redução gradual. Na prática, muitas médicas preferem planejar a retirada, com redução de dose ou espaçamento, para acompanhar a fome e o peso. Não há esquema único estabelecido.' },
      { q: 'Tem sintoma de abstinência?', a: 'Não há síndrome de abstinência descrita. O que se percebe é o retorno gradual do apetite.' },
    ],
    content: `
<div class="resposta"><strong>Resposta rápida:</strong> ao parar o Mounjaro (tirzepatida), o medicamento sai do organismo em cerca de um mês e <strong>a fome tende a voltar</strong>. No estudo de retirada, quem parou <strong>recuperou em média 14% do peso em um ano</strong>. Não é uma sentença: a retirada pode ser planejada, e hábitos e massa muscular fazem diferença. Cada caso é avaliado em consulta.</div>
<p>É a pergunta que quase todo mundo faz antes de começar. A resposta honesta envolve entender que o medicamento trata uma condição crônica enquanto está em uso, como acontece com remédios para pressão.</p>

<h2>O que o estudo de retirada mostrou</h2>
<p>No SURMOUNT-4, todos os participantes usaram tirzepatida por 36 semanas e perderam, em média, cerca de 21% do peso. Depois, metade continuou com o medicamento e metade passou a receber placebo, sem saber.</p>
${G_SURMOUNT4}
<p>Mesmo com a recuperação, o grupo que parou terminou o estudo abaixo do peso em que começou. E a variação foi grande: parte das pessoas manteve a maior parte da perda.</p>

<h2>Por que o peso tende a voltar</h2>
<ul>
  <li><strong>A fome volta:</strong> o efeito sobre o apetite depende do medicamento em circulação</li>
  <li><strong>O corpo defende o peso anterior:</strong> gasta menos energia e aumenta os sinais de fome</li>
  <li><strong>Menos músculo, menos gasto:</strong> quem perdeu massa muscular no processo tem mais dificuldade para manter</li>
</ul>
<p>Veja <a href="/blog/efeito-sanfona-por-que-o-peso-volta">por que o peso volta</a>.</p>
<!--CTA-->

<h2>O que ajuda a manter</h2>
<ul>
  <li><strong>Treino de força</strong> durante todo o tratamento, para chegar à retirada com músculo preservado</li>
  <li><strong>Proteína e alimentação estruturada</strong>, que não dependam só da falta de fome</li>
  <li><strong>Sono e rotina</strong></li>
  <li><strong>Acompanhamento</strong> nos meses seguintes, com bioimpedância</li>
  <li><strong>Plano de manutenção</strong> definido antes de parar, não depois</li>
</ul>

<h2>Como a retirada costuma ser conduzida</h2>
<p>Não existe um esquema único. As opções incluem manter a menor dose eficaz por tempo prolongado, reduzir a dose em degraus ou interromper com acompanhamento próximo. A escolha depende de quanto peso foi perdido, das doenças associadas, da tolerância e do custo. É uma decisão tomada em consulta.</p>

<h2>Quando a interrupção é necessária</h2>
<p>Gravidez ou planejamento de gravidez, efeitos colaterais importantes e algumas cirurgias pedem suspensão. Veja <a href="/blog/mounjaro-anticoncepcional-e-gravidez">Mounjaro e gravidez</a> e <a href="/blog/mounjaro-antes-de-cirurgia-endoscopia-e-anestesia">Mounjaro antes de cirurgia</a>.</p>
${FECHO}
`,
  },
  {
    slug: 'mounjaro-anticoncepcional-e-gravidez',
    num: 79,
    title: 'Mounjaro, Anticoncepcional e Gravidez: O Que a Bula Orienta',
    shortTitle: 'Mounjaro, Anticoncepcional e Gravidez',
    intro: 'O Mounjaro pode reduzir a absorção do anticoncepcional oral e não deve ser usado na gestação. Veja os cuidados com a pílula, o planejamento da gravidez e a amamentação.',
    category: 'Medicamentos',
    readTime: '5 min',
    date: 'Novembro 2026',
    metaDesc: 'O Mounjaro pode reduzir o efeito da pílula: a bula orienta método de barreira ou não oral por 4 semanas após iniciar e após cada aumento. Não usar na gestação.',
    related: ['quem-nao-pode-tomar-mounjaro', 'como-aumentar-a-dose-do-mounjaro', 'parar-o-mounjaro-o-peso-volta', 'efeitos-colaterais-mounjaro-tirzepatida'],
    faq: [
      { q: 'Mounjaro corta o efeito do anticoncepcional?', a: 'Pode reduzir a absorção do anticoncepcional oral, porque atrasa o esvaziamento do estômago. A bula orienta usar um método de barreira ou trocar para um método não oral por 4 semanas após o início e por 4 semanas após cada aumento de dose.' },
      { q: 'O cuidado vale para DIU, implante e injeção?', a: 'Não. A orientação é para anticoncepcionais tomados pela boca. Métodos não orais não dependem da absorção no estômago.' },
      { q: 'Posso usar Mounjaro grávida?', a: 'Não. O uso não é recomendado na gestação. Se houver gravidez durante o tratamento, o medicamento deve ser suspenso e a médica avisada.' },
      { q: 'Quanto tempo antes de engravidar devo parar?', a: 'O medicamento leva cerca de um mês para sair do organismo, e a referência usada é suspender pelo menos um mês antes de tentar engravidar. O planejamento deve ser feito com a médica.' },
      { q: 'É verdade que emagrecer aumenta a chance de engravidar?', a: 'A perda de peso pode melhorar a ovulação em algumas mulheres. Somado à possível redução do efeito da pílula, isso explica relatos de gestações não planejadas durante o tratamento.' },
      { q: 'Posso usar amamentando?', a: 'Faltam dados sobre a passagem para o leite. A decisão deve ser discutida com a médica.' },
    ],
    content: `
<div class="resposta"><strong>Resposta rápida:</strong> o Mounjaro (tirzepatida) pode <strong>reduzir a absorção do anticoncepcional oral</strong>. A bula orienta usar <strong>método de barreira ou trocar para um método não oral por 4 semanas após iniciar e por 4 semanas após cada aumento de dose</strong>. O medicamento <strong>não deve ser usado na gestação</strong>. Planejamento de gravidez e amamentação são discutidos em consulta.</div>
<p>É um dos pontos mais importantes da bula para mulheres em idade fértil, e um dos menos conhecidos.</p>

<h2>Por que a pílula pode falhar</h2>
<p>O medicamento atrasa o esvaziamento do estômago, e esse efeito é maior depois da primeira dose e logo após cada aumento. Com isso, remédios tomados pela boca podem ser absorvidos de forma diferente. Para o anticoncepcional oral, a bula recomenda cuidado extra justamente nesses períodos.</p>

<h2>O que fazer em cada caso</h2>
<table>
  <thead><tr><th>Método</th><th>Orientação</th></tr></thead>
  <tbody>
    <tr><td><strong>Pílula anticoncepcional</strong></td><td>Somar preservativo, ou trocar para método não oral, por 4 semanas após o início e por 4 semanas após cada aumento de dose.</td></tr>
    <tr><td><strong>DIU, implante, injeção, adesivo ou anel</strong></td><td>Não dependem da absorção no estômago. Sem ajuste específico.</td></tr>
    <tr><td><strong>Vômito ou diarreia intensa</strong></td><td>Podem reduzir o efeito da pílula por si só. Usar preservativo e avisar a médica.</td></tr>
  </tbody>
</table>
<p>Como a dose costuma subir por vários meses, esse cuidado se estende por boa parte do início do tratamento. Por isso muitas mulheres preferem conversar com o ginecologista sobre um método não oral.</p>
<!--CTA-->

<h2>Gravidez</h2>
<ul>
  <li>O uso não é recomendado na gestação</li>
  <li>Se a gravidez acontecer, suspender e avisar a médica</li>
  <li>Para quem planeja engravidar, a referência é suspender pelo menos um mês antes, tempo aproximado para o medicamento sair do organismo</li>
</ul>
<p>A perda de peso pode melhorar a ovulação. Quem não deseja engravidar precisa de um método confiável durante o tratamento.</p>

<h2>Amamentação</h2>
<p>Não há dados suficientes sobre a passagem da tirzepatida para o leite materno. A decisão entre amamentar e usar o medicamento é individual e tomada com a médica.</p>

<h2>O que contar na consulta</h2>
<ul>
  <li>Qual método contraceptivo você usa</li>
  <li>Se pretende engravidar nos próximos meses</li>
  <li>Se está amamentando</li>
  <li>Atrasos menstruais durante o tratamento</li>
</ul>
<p>Veja também <a href="/blog/quem-nao-pode-tomar-mounjaro">quem não pode tomar Mounjaro</a>.</p>
${FECHO}
`,
  },
  {
    slug: 'mounjaro-antes-de-cirurgia-endoscopia-e-anestesia',
    num: 80,
    title: 'Mounjaro Antes de Cirurgia, Endoscopia e Anestesia: O Que Avisar',
    shortTitle: 'Mounjaro Antes de Cirurgia e Endoscopia',
    intro: 'Como o Mounjaro deixa o estômago esvaziar mais devagar, a equipe de anestesia precisa saber do uso. Entenda o risco e como a conduta costuma ser definida.',
    category: 'Medicamentos',
    readTime: '4 min',
    date: 'Novembro 2026',
    metaDesc: 'Vai operar ou fazer endoscopia e usa Mounjaro? Avise o cirurgião e o anestesista. O estômago pode ter resíduo mesmo em jejum. Veja como a conduta é definida.',
    related: ['quem-nao-pode-tomar-mounjaro', 'como-o-mounjaro-age-no-organismo', 'esqueci-a-dose-do-mounjaro-o-que-fazer', 'parar-o-mounjaro-o-peso-volta'],
    faq: [
      { q: 'Preciso parar o Mounjaro antes de uma cirurgia?', a: 'Depende do procedimento e da avaliação da equipe. Algumas orientam suspender a dose da semana anterior; outras mantêm o medicamento com cuidados extras no jejum. Quem decide é a equipe de anestesia, junto com a médica que acompanha o tratamento.' },
      { q: 'Por que o anestesista precisa saber?', a: 'Porque o medicamento atrasa o esvaziamento do estômago. Mesmo com o jejum habitual, pode haver resíduo de alimento, o que aumenta o risco de aspiração durante a sedação ou a anestesia.' },
      { q: 'Vale para endoscopia e colonoscopia?', a: 'Sim. Qualquer exame com sedação exige que a equipe saiba do uso. Na endoscopia, resíduo no estômago também atrapalha o exame.' },
      { q: 'E em procedimentos com anestesia local?', a: 'Em geral não há a mesma preocupação, mas vale informar sempre.' },
      { q: 'Quando posso voltar a aplicar depois da cirurgia?', a: 'Quando a equipe liberar, em geral após a retomada da alimentação normal. Depois de uma pausa longa, a dose de retorno é definida pela médica.' },
    ],
    content: `
<div class="resposta"><strong>Resposta rápida:</strong> quem usa Mounjaro (tirzepatida) e vai fazer <strong>cirurgia ou exame com sedação deve avisar o cirurgião e o anestesista</strong>. O medicamento atrasa o esvaziamento do estômago, e pode haver resíduo de alimento mesmo com o jejum habitual. A conduta, que pode incluir <strong>suspender uma dose ou ajustar o jejum</strong>, é definida pela equipe, caso a caso.</div>
<p>É uma informação simples de dar e que muda a segurança do procedimento. Nunca omita o uso, mesmo que ninguém pergunte.</p>

<h2>Qual é o risco</h2>
<p>Durante a sedação ou a anestesia geral, os reflexos que protegem a via respiratória ficam reduzidos. Se houver conteúdo no estômago, ele pode voltar e ser aspirado para os pulmões. Por isso existe o jejum antes de procedimentos. Com medicamentos dessa classe, o estômago pode demorar mais do que o esperado para esvaziar.</p>

<h2>Como a conduta costuma ser definida</h2>
<table>
  <thead><tr><th>O que a equipe avalia</th><th>Por quê</th></tr></thead>
  <tbody>
    <tr><td><strong>Tipo de procedimento e de anestesia</strong></td><td>O cuidado é maior com anestesia geral e sedação profunda.</td></tr>
    <tr><td><strong>Fase do tratamento</strong></td><td>O efeito no estômago é maior no início e logo após aumentos de dose.</td></tr>
    <tr><td><strong>Sintomas</strong></td><td>Náusea, vômito, estômago cheio e refluxo indicam esvaziamento lento.</td></tr>
    <tr><td><strong>Dia da última aplicação</strong></td><td>Ajuda a decidir entre suspender uma dose ou manter.</td></tr>
  </tbody>
</table>
<p>As orientações das sociedades médicas mudaram nos últimos anos e variam entre serviços. Entre as medidas possíveis estão suspender a aplicação da semana anterior, fazer dieta líquida na véspera, ampliar o jejum ou avaliar o estômago antes de anestesiar. Siga a orientação que a sua equipe der.</p>
<!--CTA-->

<h2>O que fazer na prática</h2>
<ul>
  <li>Informe o uso na consulta pré-operatória e no dia do procedimento</li>
  <li>Diga a dose e o dia da última aplicação</li>
  <li>Conte se teve náusea, vômito ou refluxo nos últimos dias</li>
  <li>Avise a médica que acompanha o tratamento sobre a data</li>
  <li>Não suspenda nem mantenha por conta própria</li>
</ul>

<h2>Depois do procedimento</h2>
<p>A retomada é combinada com a equipe. Se a pausa passar de duas semanas, a dose de retorno pode precisar ser menor. Veja <a href="/blog/esqueci-a-dose-do-mounjaro-o-que-fazer">como retomar depois de uma pausa</a>.</p>

<h2>Cirurgias plásticas e bariátrica</h2>
<p>Quem planeja uma cirurgia plástica depois de emagrecer deve incluir o medicamento no planejamento, junto com a estabilidade do peso e o estado nutricional. Em qualquer cirurgia eletiva, o melhor momento para falar do assunto é na primeira consulta com o cirurgião.</p>
${FECHO}
`,
  },
  {
    slug: 'mounjaro-15-mg-para-quem-e-a-dose-maxima',
    num: 81,
    title: 'Mounjaro 15 mg: Para Quem é a Dose Máxima',
    shortTitle: 'Mounjaro 15 mg',
    intro: 'A dose de 15 mg é a maior prevista na bula do Mounjaro. Veja quando ela é alcançada, o que os estudos mostraram e por que nem todo mundo precisa chegar lá.',
    category: 'Medicamentos',
    readTime: '4 min',
    date: 'Novembro 2026',
    metaDesc: 'Mounjaro 15 mg é a dose máxima da bula, alcançada a partir da 21ª semana no esquema mais rápido. Média de 20,9% de perda em 72 semanas. Veja para quem é.',
    related: ['como-aumentar-a-dose-do-mounjaro', 'da-para-ficar-na-dose-de-2-5-ou-5-mg-de-mounjaro', 'quanto-emagrece-com-injetavel', 'tomei-mounjaro-e-nao-senti-nada'],
    faq: [
      { q: 'Mounjaro 15 mg é a dose máxima?', a: 'Sim. A bula prevê 15 mg por semana como dose máxima.' },
      { q: 'Em quanto tempo se chega a 15 mg?', a: 'No esquema mais rápido previsto na bula, a partir da 21ª semana, depois de pelo menos 4 semanas em cada dose anterior. Na prática, cada caso é avaliado em consulta e o caminho pode ser mais longo.' },
      { q: 'Mounjaro 15 mg emagrece quantos quilos?', a: 'No estudo SURMOUNT-1, a perda média com 15 mg foi de 20,9% do peso em 72 semanas, contra 19,5% com 10 mg. É média de grupo, não promessa individual.' },
      { q: 'Todo mundo precisa chegar a 15 mg?', a: 'Não. Muitas pessoas controlam a fome e evoluem bem em doses menores. A dose sobe quando a fome continua e a tolerância permite.' },
      { q: 'Posso tomar mais que 15 mg?', a: 'Não. Doses acima de 15 mg por semana não estão previstas na bula.' },
    ],
    content: `
<div class="resposta"><strong>Resposta rápida:</strong> <strong>15 mg por semana é a dose máxima</strong> prevista na bula do Mounjaro (tirzepatida). No esquema mais rápido, ela é alcançada a partir da 21ª semana. É indicada para quem ainda tem fome e precisa de mais efeito, com boa tolerância às doses anteriores. Nem todo mundo precisa chegar a ela, e a decisão é tomada em consulta.</div>
<p>A dose máxima costuma ser vista como o objetivo do tratamento. Não é. O objetivo é controlar a fome com a menor dose possível.</p>

<h2>O que os estudos mostraram</h2>
${G_SURMOUNT1}
<p>A diferença média entre 10 mg e 15 mg foi pequena. Para algumas pessoas, o degrau extra faz diferença; para outras, traz mais efeito colateral sem ganho proporcional.</p>

<h2>Para quem a dose máxima costuma ser considerada</h2>
<ul>
  <li>Quem continua com fome nas doses anteriores</li>
  <li>Quem teve o peso parado por várias semanas, com alimentação e rotina adequadas</li>
  <li>Quem tolerou bem cada degrau até ali</li>
</ul>
${PRATICA('os resultados mais expressivos dos estudos foram com as doses mais altas. Por isso, se a fome continua, a dose vai subindo aos poucos. Só dá para dizer que o medicamento não funcionou quando a paciente ficou 8 semanas na dose máxima sem perder peso.')}
<!--CTA-->

<h2>Efeitos colaterais nas doses altas</h2>
<p>Náusea, diarreia e constipação são mais frequentes nas doses maiores e logo após os aumentos. Se a dose de 15 mg não for bem tolerada, voltar para 12,5 ou 10 mg é uma opção. Veja <a href="/blog/efeitos-colaterais-mounjaro-tirzepatida">os efeitos colaterais do Mounjaro</a>.</p>

<h2>Na dose máxima e sem resultado</h2>
<p>Depois de 8 semanas em 15 mg sem resposta, a médica reavalia o conjunto: alimentação, sono, outros medicamentos, condições associadas e alternativas de tratamento. Veja <a href="/blog/mounjaro-parou-de-funcionar">Mounjaro parou de funcionar</a>.</p>
<p>Veja também <a href="/blog/como-aumentar-a-dose-do-mounjaro">como funciona o aumento de dose</a>.</p>
${FECHO}
`,
  },
  {
    slug: 'trocar-ozempic-ou-wegovy-por-mounjaro',
    num: 82,
    title: 'Trocar Ozempic ou Wegovy por Mounjaro: Como é a Transição',
    shortTitle: 'Trocar Ozempic por Mounjaro',
    intro: 'Não existe tabela de equivalência entre semaglutida e tirzepatida. Entenda como a troca costuma ser feita, por onde a dose começa e o que esperar nas primeiras semanas.',
    category: 'Medicamentos',
    readTime: '4 min',
    date: 'Novembro 2026',
    metaDesc: 'Trocar Ozempic ou Wegovy por Mounjaro: não há equivalência de dose. Usualmente o Mounjaro começa em 2,5 mg, no dia da próxima aplicação. Veja como é.',
    related: ['mounjaro-ou-ozempic-qual-escolher', 'mounjaro-ou-wegovy-qual-a-diferenca', 'primeira-dose-mounjaro-o-que-esperar', 'como-aumentar-a-dose-do-mounjaro'],
    faq: [
      { q: 'Posso trocar Ozempic por Mounjaro?', a: 'Sim, com orientação médica. São substâncias diferentes, e a troca precisa de dose de início e ritmo definidos em consulta.' },
      { q: 'Qual dose de Mounjaro equivale à minha dose de Ozempic?', a: 'Não existe equivalência oficial. Cada caso é um caso: depende da dose anterior, do tempo de uso e das reações. Usualmente, conforme a bula, o Mounjaro inicia com 2,5 mg por 4 semanas.' },
      { q: 'Preciso esperar um tempo entre um e outro?', a: 'Em geral a primeira aplicação do novo medicamento é feita no dia em que seria a próxima dose do anterior, sem usar os dois juntos. A médica define o melhor momento.' },
      { q: 'Posso usar os dois ao mesmo tempo?', a: 'Não. Os dois agem no receptor de GLP-1 e não devem ser combinados.' },
      { q: 'Vou perder o efeito na troca?', a: 'Algumas pessoas sentem a fome voltar um pouco nas primeiras semanas, porque recomeçam em dose baixa. Costuma ser transitório.' },
    ],
    content: `
<div class="resposta"><strong>Resposta rápida:</strong> a troca é possível, mas <strong>não existe tabela de equivalência</strong> entre semaglutida (Ozempic, Wegovy) e tirzepatida (Mounjaro). Cada caso é um caso: depende da dose anterior, do tempo de uso e das reações, avaliados em consulta. Usualmente, conforme a bula, o Mounjaro <strong>inicia com 2,5 mg por 4 semanas</strong>, sem usar os dois ao mesmo tempo.</div>
<p>Os motivos para trocar variam: resposta abaixo do esperado, efeitos colaterais, disponibilidade na farmácia ou custo. Em todos eles, a transição pede planejamento.</p>

<h2>Por que não há equivalência</h2>
<p>São moléculas diferentes. A semaglutida age no receptor de GLP-1; a tirzepatida age em GIP e GLP-1. As doses não se convertem uma na outra, e os estudos que testaram os medicamentos começaram do início do esquema de cada um.</p>

<h2>Como a troca costuma ser feita</h2>
<table>
  <thead><tr><th>Passo</th><th>O que acontece</th></tr></thead>
  <tbody>
    <tr><td><strong>1. Avaliação</strong></td><td>Motivo da troca, dose atual, tempo de uso, tolerância e exames.</td></tr>
    <tr><td><strong>2. Última dose do medicamento atual</strong></td><td>Aplicada normalmente.</td></tr>
    <tr><td><strong>3. Primeira dose do novo</strong></td><td>Em geral no dia em que seria a próxima aplicação, cerca de uma semana depois.</td></tr>
    <tr><td><strong>4. Dose de início</strong></td><td>Usualmente a dose inicial da bula. Em quem vinha de doses altas e tolerava bem, a médica pode avaliar outra conduta.</td></tr>
    <tr><td><strong>5. Ajuste</strong></td><td>Aumentos a cada 4 semanas no mínimo, conforme a fome e a tolerância.</td></tr>
  </tbody>
</table>
<!--CTA-->

<h2>O que esperar nas primeiras semanas</h2>
<ul>
  <li>A fome pode voltar um pouco, por recomeçar em dose baixa</li>
  <li>Os efeitos digestivos podem reaparecer, mesmo em quem já estava adaptado</li>
  <li>O peso pode ficar estável por algumas semanas antes de voltar a cair</li>
</ul>
<p>Veja <a href="/blog/primeira-dose-mounjaro-o-que-esperar">o que esperar da primeira dose de Mounjaro</a>.</p>

<h2>Erros a evitar</h2>
<ul>
  <li>Usar os dois medicamentos na mesma semana</li>
  <li>Começar o novo em dose alta por conta própria</li>
  <li>Trocar sem avisar a médica</li>
  <li>Comprar de fontes sem registro na Anvisa</li>
</ul>

<h2>Vale a pena trocar?</h2>
<p>Depende do motivo. Na comparação direta entre os dois, a perda média foi maior com tirzepatida, mas quem está respondendo bem e tolerando bem a semaglutida nem sempre tem razão para mudar. Veja <a href="/blog/mounjaro-ou-ozempic-qual-escolher">Mounjaro ou Ozempic</a> e <a href="/blog/mounjaro-ou-wegovy-qual-a-diferenca">Mounjaro ou Wegovy</a>.</p>
${FECHO}
`,
  },
  {
    slug: 'sibutramina-ou-caneta-emagrecedora-o-que-muda',
    num: 83,
    title: 'Sibutramina ou Caneta Emagrecedora: O Que Muda',
    shortTitle: 'Sibutramina ou Caneta',
    intro: 'A sibutramina é um comprimido antigo e controlado; as canetas são injetáveis semanais mais recentes. Compare como agem, o resultado médio e para quem cada um não serve.',
    category: 'Medicamentos',
    readTime: '5 min',
    date: 'Novembro 2026',
    metaDesc: 'Sibutramina ou caneta emagrecedora? Compare como agem, a perda média nos estudos, os efeitos e para quem cada um não serve.',
    related: ['mounjaro-ou-ozempic-qual-escolher', 'glp1-medicamentos-injetaveis-emagrecer', 'remedio-para-emagrecer-em-comprimido-orforglipron-semaglutida-oral', 'quem-nao-pode-tomar-mounjaro'],
    faq: [
      { q: 'Qual a diferença entre sibutramina e as canetas?', a: 'A sibutramina é um comprimido diário que age no cérebro, aumentando a saciedade. As canetas, como semaglutida e tirzepatida, são injetáveis semanais que imitam hormônios do intestino.' },
      { q: 'Qual emagrece mais?', a: 'Nos estudos, a perda média com sibutramina ficou em torno de 4% a 5% acima do placebo em um ano. Com as canetas mais recentes, as médias ficaram entre 15% e 21%. São médias de grupos, não previsão individual.' },
      { q: 'A sibutramina é perigosa?', a: 'É contraindicada para quem tem doença cardiovascular, pressão alta não controlada e algumas outras condições, porque pode elevar a pressão e a frequência cardíaca. Em pessoas sem essas condições, pode ser usada com acompanhamento.' },
      { q: 'Precisa de receita?', a: 'Os dois precisam. A sibutramina é um medicamento controlado, com receita especial e termo de responsabilidade.' },
      { q: 'Dá para usar os dois juntos?', a: 'A associação não é rotina e só pode ser avaliada pela médica, caso a caso.' },
    ],
    content: `
<div class="resposta"><strong>Resposta rápida:</strong> a <strong>sibutramina</strong> é um comprimido diário, controlado, que age no cérebro aumentando a saciedade. As <strong>canetas</strong> (semaglutida e tirzepatida) são injetáveis semanais que imitam hormônios do intestino. Nos estudos, a perda média foi bem maior com as canetas. A sibutramina é contraindicada para quem tem doença do coração. A escolha é médica e individual.</div>
<p>A sibutramina está há décadas no mercado e ainda é muito procurada, principalmente pelo custo. Vale entender o que cada opção oferece.</p>

<h2>Lado a lado</h2>
<table>
  <thead><tr><th></th><th>Sibutramina</th><th>Canetas (semaglutida, tirzepatida)</th></tr></thead>
  <tbody>
    <tr><td><strong>Forma de uso</strong></td><td>Comprimido, uma vez ao dia</td><td>Injeção sob a pele, uma vez por semana</td></tr>
    <tr><td><strong>Como age</strong></td><td>No cérebro, sobre noradrenalina e serotonina</td><td>Imitam hormônios intestinais da saciedade</td></tr>
    <tr><td><strong>Perda média nos estudos</strong></td><td>Cerca de 4% a 5% acima do placebo em um ano</td><td>De 15% a 21% em pouco mais de um ano</td></tr>
    <tr><td><strong>Efeitos mais comuns</strong></td><td>Boca seca, insônia, constipação, aumento da pressão e dos batimentos</td><td>Náusea, diarreia, constipação</td></tr>
    <tr><td><strong>Receita</strong></td><td>Controlada, com termo de responsabilidade</td><td>Receita médica</td></tr>
  </tbody>
</table>
<p>Os números são médias de grupos em estudos, com dieta e atividade física associadas. Não são previsão individual.</p>

<h2>Para quem a sibutramina não serve</h2>
<ul>
  <li>Doença do coração ou histórico de AVC</li>
  <li>Pressão alta não controlada</li>
  <li>Arritmias</li>
  <li>Alguns transtornos psiquiátricos e alimentares</li>
  <li>Uso de certos antidepressivos</li>
  <li>Gestação e amamentação</li>
</ul>
<p>Um grande estudo em pessoas com doença cardiovascular mostrou aumento de eventos como infarto e AVC não fatais com o medicamento. Por isso ele foi retirado em vários países e, no Brasil, segue com venda controlada.</p>
<!--CTA-->

<h2>Para quem as canetas não servem</h2>
<p>As contraindicações são outras: gestação, histórico de alguns tumores de tireoide e cautela em quem teve pancreatite. Veja <a href="/blog/quem-nao-pode-tomar-mounjaro">quem não pode tomar Mounjaro</a>.</p>

<h2>Como a escolha é feita</h2>
<ul>
  <li>Quanto peso há para perder e quais doenças estão associadas</li>
  <li>Saúde cardiovascular</li>
  <li>Medicamentos em uso e saúde emocional</li>
  <li>Tratamentos anteriores e como foi a resposta</li>
  <li>Custo ao longo dos meses</li>
</ul>
<p>Nenhum dos dois funciona sozinho: alimentação, atividade física e acompanhamento fazem parte do tratamento em qualquer cenário. Veja também <a href="/blog/glp1-medicamentos-injetaveis-emagrecer">como funcionam os injetáveis para emagrecer</a>.</p>
${FECHO}
`,
  },
  {
    slug: 'dieta-para-lipedema-o-que-tem-evidencia',
    num: 84,
    title: 'Dieta para Lipedema: O Que Tem Evidência',
    shortTitle: 'Dieta para Lipedema',
    intro: 'Não existe uma dieta que cure o lipedema, mas a alimentação ajuda a controlar inflamação, dor e peso. Veja o que os estudos sustentam e o que ainda é promessa.',
    category: 'Saúde',
    readTime: '5 min',
    date: 'Novembro 2026',
    metaDesc: 'Dieta para lipedema: não há dieta que cure, mas padrão anti-inflamatório, tipo mediterrâneo, e controle do peso ajudam nos sintomas. Veja o que tem evidência.',
    related: ['lipedema-sintomas-como-saber-se-voce-tem', 'lipedema-nas-pernas-e-nos-bracos-estagios', 'mounjaro-ajuda-no-lipedema', 'lipedema-florianopolis-tratamento'],
    faq: [
      { q: 'Qual a melhor dieta para lipedema?', a: 'Não há uma dieta única comprovada. O padrão com mais respaldo é o anti-inflamatório, semelhante ao mediterrâneo: comida de verdade, vegetais, azeite, peixes e pouco ultraprocessado.' },
      { q: 'Dieta cetogênica funciona para lipedema?', a: 'Estudos pequenos com dietas de baixo carboidrato e cetogênicas mostraram redução de dor e de peso em algumas mulheres. A evidência ainda é limitada e a dieta não serve para todas. Deve ser feita com acompanhamento.' },
      { q: 'Preciso cortar glúten e lactose?', a: 'Não há comprovação de que cortar glúten ou lactose trate o lipedema. Algumas mulheres relatam melhora de inchaço; a retirada só faz sentido com orientação e se houver benefício percebido.' },
      { q: 'Emagrecer reduz o lipedema?', a: 'Perder peso reduz a gordura comum e alivia sintomas, mas a gordura do lipedema responde menos. Mesmo assim, evitar o ganho de peso é uma das medidas mais importantes para frear a progressão.' },
      { q: 'O que evitar?', a: 'Ultraprocessados, açúcar e bebidas adoçadas, álcool em excesso e muito sal, que favorecem inflamação e retenção.' },
    ],
    content: `
<div class="resposta"><strong>Resposta rápida:</strong> não existe dieta que cure o lipedema. O que tem mais respaldo é um <strong>padrão anti-inflamatório, parecido com o mediterrâneo</strong>, somado ao <strong>controle do peso</strong>. Dietas de baixo carboidrato mostraram redução de dor em estudos pequenos, com evidência ainda limitada. O plano alimentar é individual e definido em consulta.</div>
<p>Quem recebe o diagnóstico logo encontra listas de alimentos proibidos e protocolos milagrosos. A ciência é mais modesta, e mais útil.</p>

<h2>O que a evidência sustenta</h2>
<table>
  <thead><tr><th>Abordagem</th><th>O que se sabe</th></tr></thead>
  <tbody>
    <tr><td><strong>Padrão mediterrâneo ou anti-inflamatório</strong></td><td>Base mais segura e sustentável. Ajuda no peso e nos marcadores de inflamação.</td></tr>
    <tr><td><strong>Baixo carboidrato e cetogênica</strong></td><td>Estudos pequenos mostraram menos dor e perda de peso. Evidência limitada; exige acompanhamento.</td></tr>
    <tr><td><strong>Controle do peso</strong></td><td>Não elimina a gordura do lipedema, mas alivia sintomas e freia a progressão.</td></tr>
    <tr><td><strong>Retirada de glúten e lactose</strong></td><td>Sem comprovação como tratamento. Relatos individuais de menos inchaço.</td></tr>
    <tr><td><strong>Suplementos</strong></td><td>Evidência fraca. Repor apenas o que os exames mostrarem em falta.</td></tr>
  </tbody>
</table>

<h2>O que colocar no prato</h2>
<ul>
  <li>Verduras, legumes e frutas variados</li>
  <li>Proteína em todas as refeições: peixes, ovos, aves, leguminosas</li>
  <li>Azeite de oliva, castanhas e abacate</li>
  <li>Grãos integrais em porções moderadas</li>
  <li>Água ao longo do dia</li>
</ul>

<h2>O que reduzir</h2>
<ul>
  <li>Ultraprocessados e embutidos</li>
  <li>Açúcar, doces e bebidas adoçadas</li>
  <li>Álcool</li>
  <li>Excesso de sal</li>
  <li>Farinhas refinadas em grande quantidade</li>
</ul>
<!--CTA-->

<h2>Por que só a dieta não resolve</h2>
<p>A gordura do lipedema se comporta de forma diferente da gordura comum e responde menos à restrição de calorias. Por isso é frequente a mulher emagrecer no tronco e pouco nas pernas. Isso não é falha dela nem da dieta. O tratamento combina alimentação, atividade física adequada, compressão e drenagem quando indicadas, e acompanhamento.</p>

<h2>Cuidado com restrições extremas</h2>
<p>Dietas muito restritivas levam à perda de músculo e ao efeito sanfona, e cada ciclo de reganho pode piorar o quadro. O melhor plano é o que dá para manter por anos.</p>
<p>Veja <a href="/blog/lipedema-sintomas-como-saber-se-voce-tem">os sintomas do lipedema</a>, <a href="/blog/lipedema-nas-pernas-e-nos-bracos-estagios">os estágios</a> e se o <a href="/blog/mounjaro-ajuda-no-lipedema">Mounjaro ajuda no lipedema</a>.</p>
${FECHO}
`,
  },
  {
    slug: 'mounjaro-ajuda-no-lipedema',
    num: 85,
    title: 'Mounjaro Ajuda no Lipedema? O Que se Sabe Até Agora',
    shortTitle: 'Mounjaro Ajuda no Lipedema?',
    intro: 'O Mounjaro não é aprovado para tratar lipedema, mas muitas mulheres com a condição também têm obesidade. Entenda o que o medicamento pode e o que não pode fazer.',
    category: 'Saúde',
    readTime: '4 min',
    date: 'Novembro 2026',
    metaDesc: 'Mounjaro não é aprovado para lipedema e não há estudos conclusivos. Pode ajudar quando há obesidade associada, reduzindo peso e inflamação. Veja o que se sabe.',
    related: ['lipedema-sintomas-como-saber-se-voce-tem', 'dieta-para-lipedema-o-que-tem-evidencia', 'lipedema-florianopolis-tratamento', 'quem-nao-pode-tomar-mounjaro'],
    faq: [
      { q: 'Mounjaro trata lipedema?', a: 'Não há aprovação nem estudos conclusivos para essa finalidade. O medicamento é indicado para obesidade e sobrepeso com condições associadas, e para diabetes tipo 2.' },
      { q: 'Então por que se fala em Mounjaro para lipedema?', a: 'Porque muitas mulheres com lipedema também têm obesidade, e tratar o excesso de peso alivia sintomas e ajuda a frear a progressão. Há relatos de melhora de dor e inchaço, ainda sem comprovação em estudos grandes.' },
      { q: 'A gordura do lipedema diminui com o medicamento?', a: 'A gordura comum responde bem. A do lipedema tende a responder menos, e a desproporção entre pernas e tronco pode continuar.' },
      { q: 'Quem tem lipedema e peso normal pode usar?', a: 'Sem obesidade ou sobrepeso com condições associadas, não há indicação em bula. A avaliação é individual.' },
      { q: 'Quais cuidados são importantes?', a: 'Preservar a massa muscular, com proteína e treino de força, e evitar perda de peso muito rápida.' },
    ],
    content: `
<div class="resposta"><strong>Resposta rápida:</strong> o Mounjaro (tirzepatida) <strong>não é aprovado para tratar lipedema</strong>, e ainda não há estudos conclusivos. Ele pode ajudar <strong>quando existe obesidade ou sobrepeso associado</strong>, porque reduzir o peso alivia sintomas e ajuda a frear a progressão. A gordura do lipedema tende a responder menos do que a gordura comum. A indicação é avaliada em consulta.</div>
<p>O assunto ganhou espaço nas redes, com relatos animadores. Vale separar o que é observação do que é comprovação.</p>

<h2>O que se sabe e o que não se sabe</h2>
<table>
  <thead><tr><th>Pergunta</th><th>Situação atual</th></tr></thead>
  <tbody>
    <tr><td>É aprovado para lipedema?</td><td>Não.</td></tr>
    <tr><td>Há estudos grandes em lipedema?</td><td>Ainda não. Existem relatos de casos e pesquisas em andamento.</td></tr>
    <tr><td>Ajuda quando há obesidade junto?</td><td>Sim, no peso e nas doenças associadas.</td></tr>
    <tr><td>Reduz a gordura do lipedema?</td><td>Tende a reduzir menos que a gordura comum.</td></tr>
    <tr><td>Alivia dor e inchaço?</td><td>Há relatos de melhora, sem comprovação definitiva.</td></tr>
  </tbody>
</table>

<h2>Por que pode ajudar</h2>
<ul>
  <li><strong>Menos peso sobre as pernas</strong>, com alívio de dor e mais mobilidade</li>
  <li><strong>Menos inflamação</strong> associada ao excesso de gordura</li>
  <li><strong>Freio na progressão</strong>, já que o ganho de peso piora o lipedema</li>
  <li><strong>Melhora de glicose, pressão e fígado</strong>, quando alterados</li>
</ul>

<h2>O que ele não faz</h2>
<ul>
  <li>Não cura o lipedema</li>
  <li>Não corrige a desproporção entre pernas e tronco</li>
  <li>Não substitui compressão, atividade física e os demais cuidados</li>
</ul>
<!--CTA-->

<h2>Cuidados específicos</h2>
<p>Perder peso rápido demais leva músculo junto, e as pernas dependem de força para manter a mobilidade. Proteína suficiente, treino de força e bioimpedância por segmentos ajudam a acompanhar se a perda está vindo do lugar certo. Veja <a href="/blog/perda-de-massa-muscular-com-canetas-como-evitar">como evitar a perda de massa muscular</a>.</p>

<h2>Como a decisão é tomada</h2>
<p>A médica avalia o IMC, a composição corporal, as doenças associadas e as contraindicações. Quando há indicação pelo peso, o medicamento entra como parte do plano, junto com a <a href="/blog/dieta-para-lipedema-o-que-tem-evidencia">alimentação</a> e os demais cuidados. Veja <a href="/blog/lipedema-florianopolis-tratamento">como funciona o tratamento do lipedema</a>.</p>
${FECHO}
`,
  },
  {
    slug: 'pre-diabetes-e-peso-quando-tratar',
    num: 86,
    title: 'Pré-diabetes e Peso: Valores dos Exames e Quando Tratar',
    shortTitle: 'Pré-diabetes e Peso',
    intro: 'O pré-diabetes é o aviso de que a glicose está subindo, e o peso é o principal fator que dá para mudar. Veja os valores dos exames e o que realmente reduz o risco.',
    category: 'Saúde',
    readTime: '5 min',
    date: 'Novembro 2026',
    metaDesc: 'Pré-diabetes: glicemia de jejum de 100 a 125 mg/dL ou hemoglobina glicada de 5,7% a 6,4%. Perder 5% a 7% do peso reduz o risco de diabetes. Veja quando tratar.',
    related: ['resistencia-a-insulina-ganho-de-peso', 'gordura-visceral-o-que-e-como-reduzir', 'obesidade-grau-1-2-e-3-o-que-muda-no-tratamento', 'quando-procurar-medico-para-emagrecer'],
    faq: [
      { q: 'Quais valores indicam pré-diabetes?', a: 'Glicemia de jejum entre 100 e 125 mg/dL, hemoglobina glicada entre 5,7% e 6,4%, ou glicemia entre 140 e 199 mg/dL duas horas após o teste de tolerância à glicose.' },
      { q: 'Pré-diabetes tem cura?', a: 'Em muitas pessoas a glicose volta à faixa normal com perda de peso, alimentação e atividade física. O acompanhamento continua, porque o risco pode retornar.' },
      { q: 'Quanto preciso emagrecer?', a: 'No principal estudo de prevenção, perder cerca de 7% do peso e fazer 150 minutos de atividade física por semana reduziu em 58% o risco de evoluir para diabetes.' },
      { q: 'Pré-diabetes precisa de remédio?', a: 'Nem sempre. A base é a mudança de estilo de vida. Medicamentos podem ser indicados conforme o risco, o peso e as condições associadas, em decisão individual.' },
      { q: 'Pré-diabetes dá sintoma?', a: 'Na maioria das vezes, não. Por isso o diagnóstico depende de exames, principalmente em quem tem excesso de peso ou histórico familiar.' },
    ],
    content: `
<div class="resposta"><strong>Resposta rápida:</strong> pré-diabetes é glicemia de jejum entre <strong>100 e 125 mg/dL</strong> ou hemoglobina glicada entre <strong>5,7% e 6,4%</strong>. Costuma não dar sintoma. Perder de <strong>5% a 7% do peso</strong>, com atividade física, reduz bastante o risco de evoluir para diabetes. Quando e como tratar depende do conjunto, avaliado em consulta.</div>
<p>É um resultado de exame que muita gente recebe e guarda na gaveta. É também uma das melhores oportunidades de mudar o rumo da saúde.</p>

<h2>Os valores dos exames</h2>
<table>
  <thead><tr><th>Exame</th><th>Normal</th><th>Pré-diabetes</th><th>Diabetes</th></tr></thead>
  <tbody>
    <tr><td><strong>Glicemia de jejum</strong></td><td>Abaixo de 100 mg/dL</td><td>100 a 125 mg/dL</td><td>126 mg/dL ou mais</td></tr>
    <tr><td><strong>Hemoglobina glicada</strong></td><td>Abaixo de 5,7%</td><td>5,7% a 6,4%</td><td>6,5% ou mais</td></tr>
    <tr><td><strong>Glicemia 2 horas após o teste de tolerância</strong></td><td>Abaixo de 140 mg/dL</td><td>140 a 199 mg/dL</td><td>200 mg/dL ou mais</td></tr>
  </tbody>
</table>
<p>O diagnóstico é confirmado pela médica, que pode pedir a repetição do exame.</p>

<h2>O que o peso tem a ver</h2>
<p>O excesso de gordura, principalmente a visceral, dificulta a ação da insulina. O pâncreas compensa produzindo mais, até não dar conta. É a <a href="/blog/resistencia-a-insulina-ganho-de-peso">resistência à insulina</a>, que vem antes do pré-diabetes. Reduzir a <a href="/blog/gordura-visceral-o-que-e-como-reduzir">gordura visceral</a> é o que mais melhora esse quadro.</p>

<h2>O que reduz o risco</h2>
<ul>
  <li><strong>Perder de 5% a 7% do peso.</strong> No principal estudo de prevenção, isso reduziu em 58% a evolução para diabetes.</li>
  <li><strong>150 minutos de atividade física por semana</strong>, com exercício de força incluído</li>
  <li><strong>Menos açúcar líquido e ultraprocessados</strong></li>
  <li><strong>Sono adequado</strong></li>
  <li><strong>Acompanhamento com exames periódicos</strong></li>
</ul>
<!--CTA-->

<h2>Quando o medicamento entra</h2>
<p>A base é o estilo de vida. Medicamentos podem ser considerados quando há obesidade associada, risco alto ou quando as mudanças não foram suficientes. Em estudo de três anos com pessoas com obesidade e pré-diabetes, o tratamento com tirzepatida reduziu de forma importante a evolução para diabetes tipo 2. A indicação é individual e depende de avaliação médica.</p>

<h2>Quem deve fazer os exames</h2>
<ul>
  <li>Adultos com sobrepeso ou obesidade</li>
  <li>Quem tem pais ou irmãos com diabetes</li>
  <li>Mulheres que tiveram diabetes na gestação</li>
  <li>Quem tem pressão alta, colesterol ou triglicerídeos alterados</li>
  <li>Quem tem cintura aumentada</li>
</ul>

<h2>Quando tratar</h2>
<p>Agora. O pré-diabetes já aumenta o risco cardiovascular, e é a fase em que a reversão é mais provável. Veja <a href="/blog/quando-procurar-medico-para-emagrecer">quando procurar um médico para emagrecer</a>.</p>
${FECHO}
`,
  },
]
