// Posts 96 a 102 (novembro/2026): pautas da pesquisa de termos de 17/11.
import type { Post } from './posts'
import { FECHO } from './posts-3'

const PRATICA = (s: string) => `<div class="pratica"><strong>Na prática do consultório, com a Dra. Isabel Aragão:</strong> ${s}</div>`

export const POSTS_8: Post[] = [
  {
    slug: 'mounjaro-da-sono-e-cansaco',
    num: 96,
    title: 'Mounjaro Dá Sono e Cansaço? Por Que Acontece e O Que Ajuda',
    shortTitle: 'Mounjaro Dá Sono e Cansaço?',
    intro: 'Cansaço é uma reação relatada com o Mounjaro, mas muitas vezes a causa está no prato e no copo. Veja por que acontece, quanto costuma durar e quando avisar a médica.',
    category: 'Medicamentos',
    readTime: '5 min',
    date: 'Novembro 2026',
    metaDesc: 'Mounjaro pode dar cansaço: é reação relatada na bula. Comer pouco, pouca proteína e pouca água pioram. Costuma melhorar em semanas. Veja o que ajuda.',
    related: ['efeitos-colaterais-mounjaro-tirzepatida', 'o-que-comer-usando-mounjaro', 'mounjaro-da-dor-de-cabeca-e-tontura', 'perda-de-massa-muscular-com-canetas-como-evitar'],
    faq: [
      { q: 'Mounjaro dá sono?', a: 'Sonolência não aparece na bula como reação comum. O que é relatado é cansaço, ou fadiga, que algumas pessoas descrevem como sono durante o dia. Comer pouco e dormir mal costumam pesar junto.' },
      { q: 'É normal sentir cansaço com Mounjaro?', a: 'Pode acontecer, principalmente nas primeiras semanas e logo depois de um aumento de dose. Nos estudos, foi relatado por uma minoria dos participantes e em geral de forma leve.' },
      { q: 'Quanto tempo dura o cansaço do Mounjaro?', a: 'Costuma melhorar em poucas semanas, conforme o corpo se adapta à dose e a alimentação se ajusta. Cansaço que persiste ou piora precisa ser avaliado.' },
      { q: 'O que fazer para ter mais energia usando Mounjaro?', a: 'Não pular refeições, garantir proteína em todas elas, beber água ao longo do dia, dormir bem e manter atividade física. Se o cansaço continuar, avise a médica.' },
      { q: 'Cansaço com Mounjaro pode ser falta de vitamina?', a: 'Pode haver relação com a alimentação reduzida, como pouco ferro ou pouca vitamina B12, mas só os exames respondem. Não tome suplemento por conta própria: a médica avalia o que pedir.' },
      { q: 'Quem usa insulina e sente fraqueza deve se preocupar?', a: 'Sim. Fraqueza com tremor, suor frio e fome súbita pode ser glicose baixa, que é mais provável em quem usa insulina ou sulfonilureia junto. Avise a médica.' },
    ],
    content: `
<div class="resposta"><strong>Resposta rápida:</strong> sim, pode. <strong>Cansaço (fadiga) é uma reação relatada</strong> com o Mounjaro (tirzepatida), em geral leve e mais comum no início e após aumentos de dose. Muitas vezes a causa é indireta: <strong>comer pouco, pouca proteína, pouca água</strong> ou glicose baixa em quem usa outros remédios para diabetes. Costuma melhorar em semanas.</div>
<p>Sentir o corpo mais lento nas primeiras semanas assusta, porque a expectativa era ter mais disposição com o emagrecimento. Na maior parte dos casos há explicação, e ela costuma ter solução simples.</p>

<h2>Mounjaro dá sono e cansaço: o que diz a bula</h2>
<p>O cansaço aparece entre as reações relatadas nos estudos com a tirzepatida, junto com fraqueza e mal-estar. Foi relatado por uma minoria dos participantes. Já a sonolência, no sentido de vontade de dormir durante o dia, não é descrita como reação comum. O que muitas pessoas chamam de sono é, na verdade, falta de energia.</p>

<h2>Por que o cansaço acontece</h2>
<table>
  <thead><tr><th>Causa possível</th><th>Como costuma aparecer</th><th>O que ajuda</th></tr></thead>
  <tbody>
    <tr><td><strong>Comer pouco demais</strong></td><td>Fraqueza ao longo do dia, piora com refeições puladas</td><td>Refeições pequenas e regulares, mesmo sem fome</td></tr>
    <tr><td><strong>Pouca proteína</strong></td><td>Cansaço muscular, queda de rendimento no treino</td><td>Proteína em todas as refeições</td></tr>
    <tr><td><strong>Desidratação</strong></td><td>Boca seca, urina escura, dor de cabeça</td><td>Água ao longo do dia, mais ainda se houver diarreia ou vômito</td></tr>
    <tr><td><strong>Glicose baixa</strong></td><td>Tremor, suor frio, fome súbita, confusão</td><td>Avisar a médica; mais provável com insulina ou sulfonilureia</td></tr>
    <tr><td><strong>Adaptação à dose</strong></td><td>Dias seguintes à aplicação ou ao aumento</td><td>Costuma passar em uma a duas semanas</td></tr>
    <tr><td><strong>Sono ruim</strong></td><td>Refluxo ou estômago cheio à noite</td><td>Jantar mais leve e mais cedo</td></tr>
  </tbody>
</table>
<p>Esses mecanismos são plausíveis e frequentes, mas nem sempre dá para dizer qual deles pesa em cada pessoa. É isso que a consulta esclarece.</p>

<h2>O que fazer para melhorar o cansaço</h2>
<ul>
  <li><strong>Não pule refeições.</strong> Com pouca fome, é fácil passar o dia quase sem comer. O corpo sente.</li>
  <li><strong>Comece o prato pela proteína:</strong> ovos, carnes, frango, peixe, iogurte, queijos, feijão.</li>
  <li><strong>Beba água sem esperar a sede.</strong> A sede também diminui em algumas pessoas.</li>
  <li><strong>Mantenha a atividade física,</strong> mesmo que mais leve nos dias ruins. O treino de força protege o músculo.</li>
  <li><strong>Cuide do sono:</strong> horário regular e última refeição leve.</li>
</ul>
<p>Veja ideias de cardápio em <a href="/blog/o-que-comer-usando-mounjaro">o que comer usando Mounjaro</a>.</p>
<!--CTA-->

<h2>Quanto tempo dura</h2>
<p>Não existe um prazo igual para todo mundo. O mais comum é o cansaço aparecer nas primeiras semanas ou logo depois de um aumento de dose e diminuir conforme o corpo se adapta. O nível do medicamento se estabiliza em cerca de 4 semanas em cada dose. Se a falta de energia continua depois disso, o motivo provavelmente não é só a adaptação, e vale olhar com calma a alimentação, o sono e os exames.</p>

<h2>Cansaço e perda de músculo</h2>
<p>Quando o emagrecimento é rápido e a alimentação é pobre em proteína, parte do peso perdido é massa muscular. Menos músculo significa menos força e mais cansaço para as tarefas do dia. Por isso o acompanhamento inclui a composição corporal, e não só o número da balança. Veja <a href="/blog/perda-de-massa-muscular-com-canetas-como-evitar">como evitar a perda de massa muscular</a>.</p>

<h2>Quando falar com a médica</h2>
<ul>
  <li>Cansaço que impede o trabalho ou as atividades habituais</li>
  <li>Cansaço que dura mais de duas a três semanas na mesma dose</li>
  <li>Tontura ao levantar, desmaio ou palpitações</li>
  <li>Tremor, suor frio e confusão, principalmente em quem usa insulina ou sulfonilureia</li>
  <li>Vômito ou diarreia que não deixam você se hidratar</li>
  <li>Falta de ar, palidez ou tristeza persistente</li>
</ul>
<p>Nesses casos a médica pode rever a alimentação, pedir exames, manter a dose por mais tempo ou voltar um degrau. Não suspenda nem ajuste por conta própria. Conheça os demais <a href="/blog/efeitos-colaterais-mounjaro-tirzepatida">efeitos colaterais do Mounjaro</a>.</p>
${FECHO}
`,
  },
  {
    slug: 'mounjaro-da-dor-de-cabeca-e-tontura',
    num: 97,
    title: 'Mounjaro Dá Dor de Cabeça e Tontura? Causas e O Que Fazer',
    shortTitle: 'Mounjaro Dá Dor de Cabeça e Tontura?',
    intro: 'Tontura é uma reação relatada com o Mounjaro. A dor de cabeça costuma ter causas indiretas, como pouca água e pouca comida. Veja como diferenciar e quando é sinal de alerta.',
    category: 'Medicamentos',
    readTime: '5 min',
    date: 'Novembro 2026',
    metaDesc: 'Tontura é reação relatada com Mounjaro. Dor de cabeça costuma vir de pouca água, pouca comida ou menos cafeína. Veja o que ajuda e os sinais de alerta.',
    related: ['efeitos-colaterais-mounjaro-tirzepatida', 'mounjaro-da-sono-e-cansaco', 'mounjaro-pode-causar-hipoglicemia', 'o-que-comer-usando-mounjaro'],
    faq: [
      { q: 'Mounjaro dá dor de cabeça?', a: 'Dor de cabeça não está entre as reações mais comuns da bula do Mounjaro. Quando aparece, costuma estar ligada a desidratação, a longos períodos sem comer ou à redução do café. Dor forte ou diferente do habitual deve ser avaliada.' },
      { q: 'Mounjaro dá tontura?', a: 'Pode dar. Tontura é uma reação relatada com a tirzepatida, em uma minoria dos pacientes. É mais comum quando há pouca ingestão de líquidos, perda de peso rápida ou uso de remédios para pressão.' },
      { q: 'Tontura com Mounjaro pode ser pressão baixa?', a: 'Pode. Com o emagrecimento a pressão tende a cair, e quem toma remédio para pressão pode precisar de ajuste. Tontura ao levantar é um motivo para medir a pressão e avisar a médica.' },
      { q: 'Como saber se a tontura é hipoglicemia?', a: 'A glicose baixa costuma vir com tremor, suor frio, fome súbita, palpitação e confusão. É mais provável em quem usa insulina ou sulfonilureia junto com o Mounjaro. Quem tem glicosímetro deve medir.' },
      { q: 'Posso tomar remédio para dor de cabeça usando Mounjaro?', a: 'Não se automedique sem perguntar. A médica orienta o que é seguro para o seu caso, considerando o estômago e os outros remédios em uso.' },
      { q: 'Quanto tempo dura a dor de cabeça no início do Mounjaro?', a: 'Quando está ligada à adaptação, costuma melhorar em dias a poucas semanas, com hidratação e alimentação regular. Se persistir, avise a médica.' },
    ],
    content: `
<div class="resposta"><strong>Resposta rápida:</strong> <strong>tontura é uma reação relatada</strong> com o Mounjaro (tirzepatida), em uma minoria dos pacientes. <strong>Dor de cabeça não está entre as reações mais comuns da bula</strong> e costuma ter causa indireta: pouca água, pouca comida ou menos cafeína. Em quem usa insulina ou sulfonilureia, os dois sintomas podem indicar glicose baixa.</div>
<p>Os dois sintomas costumam aparecer no começo do tratamento ou logo depois de um aumento de dose. Na maioria das vezes são leves e passam com ajustes simples. O importante é reconhecer quando não são.</p>

<h2>Mounjaro dá tontura: o que diz a bula</h2>
<p>A tontura aparece entre as reações relatadas nos estudos com a tirzepatida, assim como a queda de pressão em algumas pessoas. Faz sentido: o peso cai, a pessoa come e bebe menos, e a pressão acompanha. Quem já toma remédio para pressão alta pode passar a ter doses altas demais para o novo peso.</p>

<h2>Mounjaro dá dor de cabeça?</h2>
<p>A dor de cabeça não figura entre as reações mais comuns da bula do Mounjaro. Isso não significa que ela não aconteça. Significa que, quando aparece, vale procurar primeiro as causas indiretas, que são frequentes em quem está comendo e bebendo menos.</p>

<h2>Causas mais comuns e como reconhecer</h2>
<table>
  <thead><tr><th>Causa possível</th><th>Pistas</th><th>O que ajuda</th></tr></thead>
  <tbody>
    <tr><td><strong>Desidratação</strong></td><td>Boca seca, urina escura, piora no calor ou após diarreia e vômito</td><td>Água ao longo do dia</td></tr>
    <tr><td><strong>Muitas horas sem comer</strong></td><td>Dor no fim da manhã ou da tarde, melhora ao comer</td><td>Refeições pequenas e regulares</td></tr>
    <tr><td><strong>Menos cafeína</strong></td><td>Você passou a tomar menos café por causa do enjoo</td><td>Reduzir aos poucos, não de uma vez</td></tr>
    <tr><td><strong>Pressão baixa</strong></td><td>Tontura ao levantar, vista escurecendo</td><td>Levantar devagar, medir a pressão, avisar a médica</td></tr>
    <tr><td><strong>Glicose baixa</strong></td><td>Tremor, suor frio, fome súbita, confusão</td><td>Medir a glicose se possível; avisar a médica</td></tr>
    <tr><td><strong>Sono ruim</strong></td><td>Dor ao acordar, cansaço durante o dia</td><td>Jantar leve e horário regular</td></tr>
  </tbody>
</table>
<p>São mecanismos plausíveis, e mais de um pode estar presente ao mesmo tempo.</p>
<!--CTA-->

<h2>O que fazer para aliviar</h2>
<ul>
  <li>Beba água em pequenos goles durante o dia, sem esperar a sede</li>
  <li>Não fique longos períodos em jejum, mesmo sem fome</li>
  <li>Inclua proteína e um pouco de carboidrato nas refeições</li>
  <li>Levante-se devagar da cama e da cadeira</li>
  <li>Evite álcool, que desidrata e pode baixar a glicose</li>
  <li>Anote quando o sintoma aparece: horário, o que comeu, dia da aplicação</li>
</ul>
<p>Veja sugestões de refeições em <a href="/blog/o-que-comer-usando-mounjaro">o que comer usando Mounjaro</a>. Se a tontura vem junto com falta de energia, leia também <a href="/blog/mounjaro-da-sono-e-cansaco">Mounjaro dá sono e cansaço?</a>.</p>

<h2>Atenção para quem usa insulina ou sulfonilureia</h2>
<p>Sozinho, o Mounjaro tem baixo risco de causar hipoglicemia. O risco aumenta quando ele é usado junto com insulina ou com sulfonilureias, como a glibenclamida e a gliclazida. Nessa combinação, a bula prevê que a dose desses remédios pode precisar ser reduzida. Quem está nesse grupo e sente tontura, tremor ou suor frio deve medir a glicose e falar com a médica. Entenda melhor em <a href="/blog/mounjaro-pode-causar-hipoglicemia">Mounjaro pode causar hipoglicemia?</a>.</p>

<h2>Quanto tempo dura</h2>
<p>Quando a causa é a adaptação, os sintomas costumam melhorar em dias ou em poucas semanas, com água e alimentação regular. Podem voltar de forma leve a cada aumento de dose.</p>

<h2>Sinais de alerta: quando procurar atendimento</h2>
<ul>
  <li>Dor de cabeça súbita e muito forte, diferente de todas as que você já teve</li>
  <li>Dor de cabeça com febre, rigidez na nuca, alteração da visão ou da fala</li>
  <li>Fraqueza ou formigamento em um lado do corpo</li>
  <li>Desmaio, ou tontura que não deixa ficar em pé</li>
  <li>Confusão, tremor e suor frio que não melhoram depois de comer</li>
  <li>Vômito persistente, sem conseguir tomar líquidos</li>
</ul>
<p>Fora dessas situações, avise a médica se o sintoma dura mais de alguns dias ou se repete toda semana. Pode ser preciso rever a dose, a alimentação ou os outros remédios.</p>
${FECHO}
`,
  },
  {
    slug: 'mounjaro-da-dor-no-corpo-e-nas-pernas',
    num: 98,
    title: 'Mounjaro Dá Dor no Corpo e nas Pernas? O Que Pode Ser',
    shortTitle: 'Mounjaro Dá Dor no Corpo e nas Pernas?',
    intro: 'Dor no corpo e nas pernas não é reação comum da bula do Mounjaro. Quando aparece, costuma ter causas indiretas. Veja quais são, o que ajuda e quando investigar.',
    category: 'Medicamentos',
    readTime: '5 min',
    date: 'Novembro 2026',
    metaDesc: 'Dor no corpo e nas pernas não é reação comum da bula do Mounjaro. Pode vir de desidratação, perda de sais, pouca proteína ou perda de músculo. Saiba mais.',
    related: ['efeitos-colaterais-mounjaro-tirzepatida', 'perda-de-massa-muscular-com-canetas-como-evitar', 'mounjaro-da-sono-e-cansaco', 'o-que-comer-usando-mounjaro'],
    faq: [
      { q: 'Mounjaro dá dor no corpo?', a: 'Dor no corpo não aparece na bula como reação comum. Quando ocorre durante o tratamento, as causas mais prováveis são indiretas: desidratação, perda de sais minerais, pouca proteína e perda de massa muscular.' },
      { q: 'Mounjaro dá dor nas pernas?', a: 'Não é uma reação comum descrita. Dor, peso ou cãibra nas pernas podem aparecer por pouca água, perda de sais após vômito ou diarreia, ou por perda de músculo. Dor em uma perna só, com inchaço, precisa de avaliação rápida.' },
      { q: 'Mounjaro dá cãibra?', a: 'Não é reação comum da bula, mas cãibras são relatadas por pessoas que estão bebendo pouca água ou que tiveram diarreia e vômito. Hidratação e alimentação adequada costumam ajudar.' },
      { q: 'Dor nas costas com Mounjaro é normal?', a: 'Dor muscular nas costas pode ter várias causas. Já uma dor forte e persistente na parte de cima da barriga que vai para as costas é sinal de alerta e deve ser avaliada com urgência.' },
      { q: 'Posso tomar magnésio ou potássio para a dor nas pernas?', a: 'Não por conta própria. Só os exames mostram se falta algum mineral, e o excesso também faz mal. A médica orienta o que repor.' },
      { q: 'Quanto tempo dura a dor no corpo?', a: 'Depende da causa. Quando é desidratação ou pouca comida, costuma melhorar em poucos dias com o ajuste. Se dura mais de uma a duas semanas, avise a médica.' },
    ],
    content: `
<div class="resposta"><strong>Resposta rápida:</strong> <strong>dor no corpo e nas pernas não é reação comum da bula</strong> do Mounjaro (tirzepatida). Quando aparece, as causas mais prováveis são indiretas: <strong>desidratação, perda de sais por vômito ou diarreia, pouca proteína e perda de massa muscular</strong>. Costuma melhorar com ajustes. Dor forte, em uma perna só ou com inchaço precisa ser investigada.</div>
<p>É uma queixa frequente nas buscas, e a resposta honesta é que o medicamento raramente é o responsável direto. O que muda é o contexto: a pessoa come menos, bebe menos e emagrece rápido.</p>

<h2>O que a bula diz sobre dor no corpo</h2>
<p>As reações mais comuns do Mounjaro são digestivas: náusea, diarreia, constipação, vômito e dor abdominal. Dor muscular generalizada, dor nas pernas e cãibras não fazem parte da lista de reações comuns. Por isso não é possível afirmar que o medicamento cause esses sintomas. O que existe são mecanismos indiretos plausíveis.</p>

<h2>Por que pode doer: causas possíveis</h2>
<table>
  <thead><tr><th>Causa possível</th><th>Como costuma se apresentar</th><th>O que ajuda</th></tr></thead>
  <tbody>
    <tr><td><strong>Desidratação</strong></td><td>Cãibras, corpo pesado, boca seca, urina escura</td><td>Água ao longo do dia</td></tr>
    <tr><td><strong>Perda de sais minerais</strong></td><td>Cãibras e fraqueza depois de dias com vômito ou diarreia</td><td>Reidratação e avaliação médica; exames se persistir</td></tr>
    <tr><td><strong>Pouca proteína</strong></td><td>Dor e cansaço muscular, recuperação lenta do treino</td><td>Proteína em todas as refeições</td></tr>
    <tr><td><strong>Perda de massa muscular</strong></td><td>Fraqueza para subir escada, pernas cansadas</td><td>Treino de força e acompanhamento da composição corporal</td></tr>
    <tr><td><strong>Treino novo ou mais intenso</strong></td><td>Dor um ou dois dias depois do exercício</td><td>Progressão gradual; costuma passar sozinha</td></tr>
    <tr><td><strong>Outra condição</strong></td><td>Dor que não combina com as anteriores</td><td>Investigação em consulta</td></tr>
  </tbody>
</table>

<h2>Dor nas pernas e perda de músculo</h2>
<p>Em qualquer emagrecimento, parte do peso perdido é massa magra. Quando a perda é rápida, a proteína é pouca e não há treino de força, essa parte aumenta. O resultado pode ser pernas fracas, cansadas e doloridas no fim do dia. A bioimpedância ajuda a ver se o peso que está saindo é gordura ou músculo. Veja <a href="/blog/perda-de-massa-muscular-com-canetas-como-evitar">como evitar a perda de massa muscular</a>.</p>
<!--CTA-->

<h2>O que ajuda no dia a dia</h2>
<ul>
  <li><strong>Água:</strong> pequenos goles durante o dia, mais ainda no calor e depois de exercício</li>
  <li><strong>Proteína:</strong> ovos, carnes, peixe, frango, laticínios, leguminosas</li>
  <li><strong>Frutas, verduras e legumes,</strong> que são fontes naturais de potássio e magnésio</li>
  <li><strong>Treino de força</strong> duas a três vezes por semana, com progressão gradual</li>
  <li><strong>Alongamento leve</strong> e caminhada nos dias de dor</li>
</ul>
<p>Evite tomar suplementos de minerais ou anti-inflamatórios por conta própria. Veja ideias de refeição em <a href="/blog/o-que-comer-usando-mounjaro">o que comer usando Mounjaro</a>.</p>

<h2>Quanto tempo dura</h2>
<p>Depende da causa, e por isso vale observar o que mudou na sua rotina nas últimas semanas. Quando a causa é hidratação ou alimentação, a melhora costuma vir em poucos dias depois do ajuste. A dor ligada à perda de músculo demora mais, porque depende de treino e de proteína por semanas. Se o cansaço acompanha a dor, leia <a href="/blog/mounjaro-da-sono-e-cansaco">Mounjaro dá sono e cansaço?</a>.</p>

<h2>Quando investigar</h2>
<p>Procure atendimento sem demora se houver:</p>
<ul>
  <li>Dor, inchaço, calor ou vermelhidão em <strong>uma perna só</strong>, principalmente na panturrilha</li>
  <li>Dor muscular intensa com urina muito escura</li>
  <li>Fraqueza que impede de andar ou de levantar</li>
  <li>Dor forte e persistente na barriga que vai para as costas</li>
  <li>Dor no peito ou falta de ar</li>
  <li>Febre junto com a dor no corpo</li>
</ul>
<p>E avise a médica na próxima oportunidade se:</p>
<ul>
  <li>A dor ou as cãibras duram mais de uma a duas semanas</li>
  <li>Você teve vários dias de vômito ou diarreia</li>
  <li>Está difícil comer proteína ou beber água</li>
  <li>Você usa diurético ou tem doença nos rins</li>
</ul>
<p>Nesses casos pode ser preciso pedir exames, rever a alimentação ou segurar o aumento de dose. Conheça os <a href="/blog/efeitos-colaterais-mounjaro-tirzepatida">efeitos colaterais do Mounjaro</a> descritos na bula.</p>
${FECHO}
`,
  },
  {
    slug: 'mounjaro-da-diarreia-o-que-fazer',
    num: 99,
    title: 'Mounjaro Dá Diarreia? O Que Fazer e Quando Avisar a Médica',
    shortTitle: 'Mounjaro Dá Diarreia? O Que Fazer',
    intro: 'Diarreia é uma das reações mais comuns do Mounjaro, em geral leve e passageira. Veja como se hidratar, o que comer, quanto costuma durar e quando avisar a médica.',
    category: 'Medicamentos',
    readTime: '5 min',
    date: 'Novembro 2026',
    metaDesc: 'Mounjaro pode dar diarreia: é reação comum da bula, mais no início e após aumento de dose. Hidrate-se, coma leve e avise a médica se durar. Veja os sinais.',
    related: ['efeitos-colaterais-mounjaro-tirzepatida', 'prisao-de-ventre-com-mounjaro', 'nausea-com-mounjaro-o-que-comer-e-o-que-evitar', 'o-que-comer-usando-mounjaro'],
    faq: [
      { q: 'Mounjaro dá diarreia?', a: 'Pode dar. Diarreia está entre as reações mais comuns da bula, junto com náusea e constipação. Na maioria dos casos é leve a moderada e aparece no início ou após aumento de dose.' },
      { q: 'Quanto tempo dura a diarreia do Mounjaro?', a: 'Costuma durar poucos dias e diminuir conforme o corpo se adapta à dose. Pode voltar de forma leve a cada aumento. Se passar de dois a três dias ou for intensa, avise a médica.' },
      { q: 'O que comer com diarreia usando Mounjaro?', a: 'Alimentos simples e com pouca gordura: arroz, batata, banana, maçã, frango, caldos, torrada. Evite frituras, doces, álcool e excesso de leite até melhorar.' },
      { q: 'Posso tomar remédio para diarreia?', a: 'Não por conta própria. Alguns remédios não são indicados em todos os tipos de diarreia. Fale com a médica antes de usar qualquer um.' },
      { q: 'Diarreia corta o efeito do anticoncepcional?', a: 'Diarreia intensa pode reduzir a absorção de remédios tomados pela boca, inclusive a pílula. Nesses dias, use preservativo e avise a médica.' },
      { q: 'Preciso parar o Mounjaro por causa da diarreia?', a: 'Na maioria das vezes, não. Mas a decisão é da médica, que pode manter a dose por mais tempo ou voltar um degrau. Não suspenda nem ajuste por conta própria.' },
    ],
    content: `
<div class="resposta"><strong>Resposta rápida:</strong> sim. <strong>Diarreia é uma reação comum</strong> do Mounjaro (tirzepatida), em geral leve a moderada, mais frequente no início e depois de cada aumento de dose. O principal cuidado é a <strong>hidratação</strong>. Coma leve e <strong>não tome remédio por conta própria</strong>. Se durar mais de dois a três dias ou vier com sinais de alerta, avise a médica.</div>
<p>Depois da náusea, o intestino é a queixa mais frequente de quem começa o tratamento. Algumas pessoas ficam com o intestino preso, outras com o intestino solto, e há quem alterne os dois.</p>

<h2>Mounjaro dá diarreia: o que diz a bula</h2>
<p>A diarreia aparece na bula entre as reações mais comuns. Nos estudos, a maior parte dos episódios foi leve ou moderada, aconteceu durante a fase de aumento de dose e diminuiu com o tempo. Poucas pessoas precisaram interromper o tratamento por esse motivo.</p>

<h2>Por que acontece</h2>
<p>O medicamento age em hormônios que regulam o estômago e o intestino. O esvaziamento do estômago fica mais lento e o ritmo do intestino muda. Além disso, refeições gordurosas, grandes volumes de comida, adoçantes em excesso e álcool são mais mal tolerados nessa fase e podem desencadear os episódios.</p>

<h2>O que fazer: passo a passo</h2>
<table>
  <thead><tr><th>Situação</th><th>O que fazer</th></tr></thead>
  <tbody>
    <tr><td><strong>Fezes amolecidas, uma a três vezes ao dia, sem outros sintomas</strong></td><td>Aumentar a água, comer leve e observar. Costuma passar em poucos dias.</td></tr>
    <tr><td><strong>Várias evacuações líquidas no dia</strong></td><td>Soro de reidratação oral em pequenos goles, alimentação simples e avisar a médica.</td></tr>
    <tr><td><strong>Diarreia por mais de dois a três dias</strong></td><td>Avisar a médica. Pode ser preciso rever a dose ou investigar outra causa.</td></tr>
    <tr><td><strong>Diarreia com vômito, sem conseguir tomar líquidos</strong></td><td>Procurar atendimento. O risco é desidratar.</td></tr>
    <tr><td><strong>Sangue nas fezes, febre ou dor forte na barriga</strong></td><td>Procurar atendimento no mesmo dia.</td></tr>
  </tbody>
</table>

<h2>Hidratação: o cuidado mais importante</h2>
<p>A bula alerta que vômito e diarreia podem levar à desidratação, e que a desidratação pode prejudicar os rins. Por isso a prioridade é repor líquidos:</p>
<ul>
  <li>Água em pequenos goles, várias vezes ao dia</li>
  <li>Soro de reidratação oral nos dias de evacuação líquida</li>
  <li>Água de coco e caldos leves como complemento</li>
  <li>Evitar refrigerante, suco muito doce e álcool, que podem piorar</li>
</ul>
<p>Sinais de que falta líquido: boca seca, pouca urina ou urina escura, tontura ao levantar e fraqueza.</p>
<!--CTA-->

<h2>O que comer e o que evitar</h2>
<ul>
  <li><strong>Prefira:</strong> arroz, batata, mandioquinha, banana, maçã, torrada, frango, peixe, ovos cozidos, caldos</li>
  <li><strong>Evite por alguns dias:</strong> frituras, carnes gordas, molhos cremosos, doces, adoçantes como sorbitol, comidas muito temperadas, álcool, excesso de café e de leite</li>
  <li><strong>Coma pouco de cada vez,</strong> em mais refeições</li>
</ul>
<p>Veja mais opções em <a href="/blog/o-que-comer-usando-mounjaro">o que comer usando Mounjaro</a>. Se o seu problema é o oposto, leia <a href="/blog/prisao-de-ventre-com-mounjaro">prisão de ventre com Mounjaro</a>.</p>

<h2>Posso tomar remédio para diarreia?</h2>
<p>Não por conta própria. Remédios que travam o intestino não são indicados em todas as situações e podem mascarar um quadro que precisa de avaliação, como uma infecção intestinal. A médica orienta se algum medicamento é adequado para o seu caso. O mesmo vale para probióticos e suplementos.</p>

<h2>Quanto tempo dura</h2>
<p>Em geral, poucos dias. O intestino costuma se ajustar em uma a duas semanas na mesma dose, e os episódios podem voltar, de forma mais leve, a cada aumento. Diarreia que persiste por semanas não é o esperado e deve ser investigada.</p>

<h2>Quando avisar a médica</h2>
<ul>
  <li>Diarreia por mais de dois a três dias</li>
  <li>Sinais de desidratação</li>
  <li>Sangue ou muco nas fezes, ou febre</li>
  <li>Dor forte e persistente na barriga, que pode ir para as costas</li>
  <li>Você usa remédio para pressão, diurético, insulina ou tem doença nos rins</li>
  <li>Você usa anticoncepcional oral: diarreia intensa pode reduzir o efeito da pílula</li>
</ul>
<p>Conforme o caso, a médica pode manter a dose atual por mais tempo ou voltar ao degrau anterior. Conheça os outros <a href="/blog/efeitos-colaterais-mounjaro-tirzepatida">efeitos colaterais do Mounjaro</a> e veja também <a href="/blog/nausea-com-mounjaro-o-que-comer-e-o-que-evitar">o que comer quando há náusea</a>.</p>
${FECHO}
`,
  },
  {
    slug: 'mounjaro-causa-pancreatite-sinais-de-alerta',
    num: 100,
    title: 'Mounjaro Causa Pancreatite? Sinais de Alerta e Quem Tem Mais Risco',
    shortTitle: 'Mounjaro Causa Pancreatite?',
    intro: 'Casos de pancreatite foram relatados com os medicamentos dessa classe. É raro, mas a bula orienta suspender se houver suspeita. Veja os sintomas e quem precisa de mais cuidado.',
    category: 'Medicamentos',
    readTime: '5 min',
    date: 'Novembro 2026',
    metaDesc: 'Pancreatite com Mounjaro é rara, mas foi relatada. Dor forte e persistente na barriga, que vai para as costas, pede suspender e procurar atendimento.',
    related: ['quem-nao-pode-tomar-mounjaro', 'efeitos-colaterais-mounjaro-tirzepatida', 'mounjaro-causa-pedra-na-vesicula', 'mounjaro-e-alcool-pode-beber'],
    faq: [
      { q: 'Mounjaro causa pancreatite?', a: 'Casos de pancreatite aguda foram relatados com a tirzepatida e com outros medicamentos da mesma classe. É um evento raro, e os estudos não permitem afirmar que o medicamento seja a causa em todos os casos. Por precaução, a bula traz o alerta.' },
      { q: 'Quais são os sintomas de pancreatite?', a: 'Dor forte e persistente na parte de cima da barriga, que pode ir para as costas, com ou sem vômito. É uma dor que não passa e que costuma piorar depois de comer.' },
      { q: 'O que fazer se eu suspeitar de pancreatite?', a: 'Não aplique a próxima dose e procure atendimento de urgência. A bula orienta suspender o medicamento na suspeita. Avise que você usa tirzepatida.' },
      { q: 'Quem já teve pancreatite pode tomar Mounjaro?', a: 'O medicamento não foi estudado em pessoas com histórico de pancreatite. A decisão é individual e médica, pesando riscos e benefícios.' },
      { q: 'Preciso fazer exame de amilase e lipase todo mês?', a: 'Não há recomendação de dosar essas enzimas de rotina em quem não tem sintomas. Elas podem subir um pouco com o medicamento sem significar pancreatite. Os exames são pedidos quando há suspeita.' },
      { q: 'Depois de uma pancreatite posso voltar a usar?', a: 'Pela bula, se a pancreatite for confirmada, o medicamento não deve ser reiniciado.' },
    ],
    content: `
<div class="resposta"><strong>Resposta rápida:</strong> casos de <strong>pancreatite aguda foram relatados</strong> com o Mounjaro (tirzepatida) e com outros medicamentos da classe. É <strong>raro</strong>. O sinal de alerta é <strong>dor forte e persistente na barriga, que pode ir para as costas</strong>, com ou sem vômito. Na suspeita, a bula orienta suspender o medicamento e procurar atendimento.</div>
<p>A pancreatite é o alerta que mais preocupa quem pesquisa sobre o tratamento. Vale entender o tamanho real do risco e, principalmente, reconhecer os sintomas a tempo.</p>

<h2>O que é pancreatite</h2>
<p>É a inflamação do pâncreas, o órgão que produz enzimas da digestão e hormônios como a insulina. Na forma aguda, a inflamação aparece de repente e exige avaliação médica rápida. As causas mais comuns na população em geral são pedra na vesícula e consumo de álcool, seguidas de triglicerídeos muito altos.</p>

<h2>Mounjaro causa pancreatite: o que diz a bula</h2>
<p>A bula informa que pancreatite aguda foi relatada em pacientes tratados com tirzepatida e com agonistas do receptor de GLP-1. Nos estudos, os casos foram poucos. Não é possível afirmar relação direta de causa em todos eles, mas o alerta existe e deve ser levado a sério. A bula também registra que as enzimas do pâncreas, amilase e lipase, podem subir um pouco durante o tratamento. Sem sintomas, essa elevação isolada não significa pancreatite.</p>
<p>Há ainda uma ligação indireta: emagrecimento rápido aumenta a chance de pedra na vesícula, e pedra na vesícula é uma causa conhecida de pancreatite. Veja <a href="/blog/mounjaro-causa-pedra-na-vesicula">Mounjaro causa pedra na vesícula?</a>.</p>

<h2>Sintomas: como diferenciar do desconforto comum</h2>
<table>
  <thead><tr><th></th><th>Desconforto digestivo comum</th><th>Suspeita de pancreatite</th></tr></thead>
  <tbody>
    <tr><td><strong>Intensidade</strong></td><td>Leve a moderada</td><td>Forte, difícil de suportar</td></tr>
    <tr><td><strong>Duração</strong></td><td>Vai e volta, melhora em horas</td><td>Contínua, não passa</td></tr>
    <tr><td><strong>Local</strong></td><td>Estômago cheio, cólica, gases</td><td>Parte de cima da barriga, podendo ir para as costas</td></tr>
    <tr><td><strong>Depois de comer</strong></td><td>Sensação de estufamento</td><td>A dor costuma piorar</td></tr>
    <tr><td><strong>Outros sinais</strong></td><td>Náusea leve, arrotos</td><td>Vômitos repetidos, febre, barriga dolorida ao toque</td></tr>
  </tbody>
</table>
<p>Na dúvida, trate como suspeita. É melhor uma avaliação que não confirma do que um atraso.</p>

<h2>O que fazer na suspeita</h2>
<ul>
  <li><strong>Não aplique a próxima dose</strong></li>
  <li><strong>Procure um pronto atendimento</strong> no mesmo dia</li>
  <li>Informe que você usa tirzepatida, a dose e o dia da última aplicação</li>
  <li>Avise a médica que acompanha o tratamento</li>
  <li>Não tome remédio para dor por conta própria para esperar passar</li>
</ul>
<p>O diagnóstico é feito com avaliação clínica, exames de sangue e, quando necessário, exame de imagem. Pela bula, se a pancreatite for confirmada, o medicamento não deve ser reiniciado.</p>
<!--CTA-->

<h2>Quem tem mais risco</h2>
<p>Independentemente do medicamento, o risco de pancreatite é maior em quem tem:</p>
<ul>
  <li>Pedra na vesícula</li>
  <li>Consumo frequente ou elevado de álcool</li>
  <li>Triglicerídeos muito altos</li>
  <li>Pancreatite anterior</li>
</ul>
<p>Por isso a avaliação antes da receita inclui perguntas sobre esses pontos e, quando indicado, exames. Sobre bebida, veja <a href="/blog/mounjaro-e-alcool-pode-beber">Mounjaro e álcool</a>.</p>

<h2>Quem já teve pancreatite pode usar?</h2>
<p>O Mounjaro não foi estudado em pessoas com histórico de pancreatite. Isso não é uma proibição automática, mas é uma situação de cautela: a decisão é tomada em consulta, considerando a causa do episódio anterior, se ela foi resolvida e as alternativas de tratamento. Veja a lista completa em <a href="/blog/quem-nao-pode-tomar-mounjaro">quem não pode tomar Mounjaro</a>.</p>

<h2>Dá para prevenir?</h2>
<p>Não existe uma medida que elimine o risco, e ter medo do sintoma não deve impedir um tratamento bem indicado. O que faz diferença é contar todo o histórico na consulta, evitar excesso de álcool, tratar triglicerídeos altos, respeitar o ritmo de aumento de dose e conhecer os sinais de alerta. Quem reconhece a dor cedo e procura atendimento tem o quadro tratado mais rápido.</p>
<p>Conheça os demais <a href="/blog/efeitos-colaterais-mounjaro-tirzepatida">efeitos colaterais do Mounjaro</a>.</p>
${FECHO}
`,
  },
  {
    slug: 'mounjaro-causa-pedra-na-vesicula',
    num: 101,
    title: 'Mounjaro Causa Pedra na Vesícula? Risco, Sintomas e Cuidados',
    shortTitle: 'Mounjaro Causa Pedra na Vesícula?',
    intro: 'Emagrecer rápido aumenta o risco de pedra na vesícula, e os medicamentos dessa classe trazem esse alerta na bula. Veja os sintomas e o que muda para quem já tem pedra.',
    category: 'Medicamentos',
    readTime: '5 min',
    date: 'Novembro 2026',
    metaDesc: 'Emagrecimento rápido e os remédios da classe do Mounjaro aumentam o risco de pedra na vesícula. Veja os sintomas, quem tem mais risco e quando procurar ajuda.',
    related: ['quem-nao-pode-tomar-mounjaro', 'mounjaro-causa-pancreatite-sinais-de-alerta', 'efeitos-colaterais-mounjaro-tirzepatida', 'perda-de-peso-saudavel-quantos-kg-por-mes'],
    faq: [
      { q: 'Mounjaro causa pedra na vesícula?', a: 'Problemas de vesícula, como pedra e inflamação, foram relatados com a tirzepatida e com a classe. Parte do risco vem do próprio emagrecimento rápido, que por si só favorece a formação de pedras.' },
      { q: 'Quais são os sintomas de pedra na vesícula?', a: 'Dor na parte de cima da barriga, do lado direito ou no meio, que pode ir para as costas ou para o ombro direito, muitas vezes depois de refeição gordurosa. Pode vir com náusea e vômito. Muitas pedras não dão sintoma nenhum.' },
      { q: 'Quem tem pedra na vesícula pode tomar Mounjaro?', a: 'É uma situação de cuidado, decidida caso a caso, muitas vezes junto com o gastroenterologista ou o cirurgião. A médica pesa riscos e benefícios com a paciente.' },
      { q: 'Quem tirou a vesícula pode tomar Mounjaro?', a: 'A retirada da vesícula não é uma contraindicação da bula. A médica avalia o conjunto do histórico em consulta. Algumas pessoas sem vesícula têm o intestino mais solto, o que merece atenção.' },
      { q: 'Preciso fazer ultrassom antes de começar?', a: 'Não é uma exigência da bula para todos. A médica decide conforme o histórico, os sintomas e os fatores de risco de cada paciente.' },
      { q: 'Pele amarelada usando Mounjaro é sinal de quê?', a: 'Pele ou olhos amarelados, urina escura e fezes claras podem indicar obstrução da via biliar. É sinal de alerta: procure atendimento.' },
    ],
    content: `
<div class="resposta"><strong>Resposta rápida:</strong> <strong>emagrecer rápido favorece a formação de pedras na vesícula</strong>, e a bula do Mounjaro (tirzepatida) traz o alerta de doença da vesícula, relatada com a classe. A maioria das pessoas não terá o problema. O sinal de atenção é <strong>dor forte na parte de cima da barriga, do lado direito</strong>, com náusea, febre ou pele amarelada.</div>
<p>A vesícula guarda a bile, que ajuda a digerir a gordura. Quando a composição da bile muda ou a vesícula se esvazia pouco, formam-se cristais que viram pedras. Emagrecimento é um dos momentos em que isso acontece com mais frequência.</p>

<h2>Por que emagrecer rápido aumenta o risco de pedra na vesícula</h2>
<ul>
  <li><strong>Mais colesterol na bile:</strong> durante a perda de gordura, o fígado elimina mais colesterol pela bile, o que facilita a formação de cristais</li>
  <li><strong>Vesícula mais parada:</strong> comendo pouco e com pouca gordura, a vesícula se contrai menos e a bile fica mais tempo armazenada</li>
  <li><strong>Ritmo da perda:</strong> quanto mais rápido o emagrecimento, maior o risco. Isso é conhecido de dietas muito restritivas e da cirurgia bariátrica</li>
</ul>
<p>Ou seja, uma parte do risco não é do medicamento em si, e sim do resultado que ele produz. Veja qual é um ritmo razoável em <a href="/blog/perda-de-peso-saudavel-quantos-kg-por-mes">perda de peso saudável: quantos kg por mês</a>.</p>

<h2>Mounjaro causa pedra na vesícula: o que diz a bula</h2>
<p>A bula inclui a doença aguda da vesícula entre as advertências. Pedra na vesícula (colelitíase) e inflamação da vesícula (colecistite) foram relatadas nos estudos com tirzepatida e com agonistas do receptor de GLP-1, em uma minoria dos participantes. A orientação é investigar quando houver suspeita.</p>

<h2>Sintomas de pedra na vesícula</h2>
<table>
  <thead><tr><th>Quadro</th><th>Como costuma se apresentar</th><th>O que fazer</th></tr></thead>
  <tbody>
    <tr><td><strong>Pedra sem sintoma</strong></td><td>Descoberta por acaso em ultrassom</td><td>Contar à médica; a conduta é individual</td></tr>
    <tr><td><strong>Cólica biliar</strong></td><td>Dor forte na parte de cima da barriga, à direita ou no meio, que pode ir para as costas ou para o ombro direito, muitas vezes após refeição gordurosa; dura de minutos a horas</td><td>Avisar a médica e investigar</td></tr>
    <tr><td><strong>Inflamação da vesícula</strong></td><td>Dor que não passa, febre, náusea e vômito</td><td>Pronto atendimento no mesmo dia</td></tr>
    <tr><td><strong>Obstrução da via biliar</strong></td><td>Pele e olhos amarelados, urina escura, fezes claras</td><td>Pronto atendimento no mesmo dia</td></tr>
  </tbody>
</table>
<p>Uma pedra também pode causar pancreatite. Veja os sinais em <a href="/blog/mounjaro-causa-pancreatite-sinais-de-alerta">Mounjaro causa pancreatite?</a>.</p>
<!--CTA-->

<h2>Quem tem mais risco</h2>
<ul>
  <li>Mulheres</li>
  <li>Pessoas com obesidade</li>
  <li>Quem tem histórico familiar de pedra na vesícula</li>
  <li>Quem já teve pedra ou cólica biliar</li>
  <li>Quem perde peso muito rápido ou passa longos períodos em jejum</li>
  <li>Quem tem mais de 40 anos ou teve várias gestações</li>
</ul>

<h2>Já tenho pedra na vesícula: posso usar Mounjaro?</h2>
<p>Não há uma resposta única. Depende de a pedra dar sintomas, do tamanho, do histórico e do quanto o tratamento do peso é necessário. Em muitos casos a decisão envolve o gastroenterologista ou o cirurgião.</p>
${PRATICA('o Mounjaro tem sido um ótimo recurso no tratamento da obesidade e do sobrepeso, mas depende de dois combinados: comer bem mesmo com pouca fome, para nutrir o corpo, e fazer atividade física. Sem isso, não é o ideal. Em quem tem sarcopenia (pouca massa muscular), prefiro esperar a paciente firmar a atividade física antes de começar. Em quem tem pedra na vesícula, o ideal é resolver a vesícula antes, ou decidir junto com a paciente e o gastroenterologista, pesando riscos e benefícios.')}

<h2>O que ajuda a reduzir o risco</h2>
<ul>
  <li><strong>Evitar perda de peso rápida demais:</strong> o ritmo é acompanhado em consulta, e a dose não precisa subir se o peso já está caindo bem</li>
  <li><strong>Não pular refeições</strong> nem ficar longos períodos sem comer</li>
  <li><strong>Não cortar toda a gordura:</strong> pequenas porções de gordura boa, como azeite, ajudam a vesícula a se esvaziar</li>
  <li><strong>Contar o histórico</strong> de vesícula, seu e da família, antes de começar</li>
</ul>
<p>Nenhuma dessas medidas elimina o risco, mas elas fazem parte de um emagrecimento mais seguro.</p>

<h2>Quando procurar atendimento</h2>
<ul>
  <li>Dor forte na parte de cima da barriga que dura mais de algumas horas</li>
  <li>Dor com febre ou calafrios</li>
  <li>Pele ou olhos amarelados, urina escura ou fezes claras</li>
  <li>Vômitos que não param</li>
</ul>
<p>Nessas situações, não aplique a próxima dose antes de ser avaliada e avise a médica. Veja também <a href="/blog/quem-nao-pode-tomar-mounjaro">quem não pode tomar Mounjaro</a>.</p>
${FECHO}
`,
  },
  {
    slug: 'azia-gases-e-arrotos-com-mounjaro',
    num: 102,
    title: 'Azia, Gases e Arrotos com Mounjaro: É Normal? O Que Fazer',
    shortTitle: 'Azia, Gases e Arrotos com Mounjaro',
    intro: 'Azia, refluxo, arrotos e gases são reações relatadas com o Mounjaro e têm relação com o estômago mais lento. Veja o que comer, o que evitar e quando avisar a médica.',
    category: 'Medicamentos',
    readTime: '5 min',
    date: 'Novembro 2026',
    metaDesc: 'Azia, refluxo, arrotos e gases são reações relatadas com o Mounjaro, pelo estômago mais lento. Comer menos por vez e evitar gordura ajuda. Veja as dicas.',
    related: ['nausea-com-mounjaro-o-que-comer-e-o-que-evitar', 'efeitos-colaterais-mounjaro-tirzepatida', 'o-que-comer-usando-mounjaro', 'prisao-de-ventre-com-mounjaro'],
    faq: [
      { q: 'Mounjaro dá azia?', a: 'Pode dar. Má digestão (dispepsia) e refluxo estão entre as reações relatadas na bula. São mais comuns no início e depois de aumentos de dose, e costumam melhorar com ajustes na alimentação.' },
      { q: 'Por que o Mounjaro dá arroto com gosto ruim?', a: 'O medicamento faz o estômago esvaziar mais devagar. A comida fica mais tempo ali e pode fermentar, o que gera arrotos com cheiro ou gosto forte. Refeições menores e menos gordurosas costumam reduzir.' },
      { q: 'Mounjaro dá gases e barriga inchada?', a: 'Gases e distensão abdominal são reações relatadas. Têm relação com a digestão mais lenta e, muitas vezes, com o intestino preso.' },
      { q: 'O que comer para melhorar a azia com Mounjaro?', a: 'Refeições pequenas, com pouca gordura, mastigando devagar. Evite frituras, bebidas com gás, álcool, café em excesso e deitar logo depois de comer.' },
      { q: 'Posso tomar antiácido ou remédio para gases?', a: 'Converse com a médica antes. Ela avalia se há necessidade e qual opção é adequada, considerando seus outros remédios.' },
      { q: 'Quanto tempo duram a azia e os gases?', a: 'Costumam diminuir em uma a duas semanas na mesma dose e podem voltar de forma leve a cada aumento. Se persistirem, a médica pode rever a dose.' },
    ],
    content: `
<div class="resposta"><strong>Resposta rápida:</strong> sim, é esperado em parte das pessoas. <strong>Má digestão, refluxo, arrotos e gases são reações relatadas</strong> com o Mounjaro (tirzepatida), porque o estômago esvazia mais devagar. Costumam ser leves e mais frequentes no início e após aumentos de dose. <strong>Comer menos por vez, com pouca gordura, e não deitar após as refeições</strong> ajuda bastante.</div>
<p>São sintomas que incomodam mais do que preocupam. Na maioria das vezes dá para reduzir bastante com mudanças na forma de comer, sem mexer no tratamento.</p>

<h2>Azia, arrotos e gases com Mounjaro: o que diz a bula</h2>
<p>A bula lista entre as reações digestivas a dispepsia (má digestão), o refluxo, a eructação (arrotos), a flatulência (gases) e a distensão abdominal. Nos estudos, foram relatadas por uma minoria dos participantes, em geral de forma leve a moderada, e concentradas na fase de aumento de dose.</p>

<h2>Por que acontece</h2>
<p>Um dos efeitos do medicamento é atrasar o esvaziamento do estômago. É parte do que aumenta a saciedade. O outro lado é que a comida fica mais tempo parada: o estômago cheio pressiona a passagem para o esôfago, o que favorece o refluxo, e o alimento pode fermentar, gerando arrotos e gases. Esse efeito é mais forte depois das primeiras doses e de cada aumento.</p>

<h2>Cada sintoma e o que costuma ajudar</h2>
<table>
  <thead><tr><th>Sintoma</th><th>O que costuma piorar</th><th>O que costuma ajudar</th></tr></thead>
  <tbody>
    <tr><td><strong>Azia e refluxo</strong></td><td>Refeição grande, gordura, álcool, café em excesso, deitar após comer</td><td>Porções menores, jantar cedo, cabeceira elevada</td></tr>
    <tr><td><strong>Arrotos com gosto ou cheiro forte</strong></td><td>Frituras, carnes gordas, ovos em excesso, refeições pesadas à noite</td><td>Refeições leves, mastigar bem, intervalo maior antes de dormir</td></tr>
    <tr><td><strong>Gases e barriga inchada</strong></td><td>Bebidas com gás, adoçantes, comer rápido, intestino preso</td><td>Comer devagar, caminhar, tratar a constipação</td></tr>
    <tr><td><strong>Estômago pesado por horas</strong></td><td>Grande volume de comida, líquidos junto com a refeição</td><td>Dividir em mais refeições, beber água entre elas</td></tr>
  </tbody>
</table>

<h2>O que comer e o que evitar</h2>
<ul>
  <li><strong>Prefira:</strong> carnes magras, frango, peixe, ovos cozidos, arroz, batata, legumes cozidos, frutas, iogurte natural</li>
  <li><strong>Reduza:</strong> frituras, embutidos, molhos gordurosos, chocolate, comidas muito condimentadas</li>
  <li><strong>Evite nos dias piores:</strong> refrigerante e água com gás, álcool, excesso de café, chiclete e balas com adoçante</li>
  <li><strong>Observe os alimentos que fermentam mais em você,</strong> como repolho, couve-flor, brócolis e feijão. Não precisa cortar: ajuste a quantidade</li>
</ul>
<p>Veja mais em <a href="/blog/o-que-comer-usando-mounjaro">o que comer usando Mounjaro</a> e em <a href="/blog/nausea-com-mounjaro-o-que-comer-e-o-que-evitar">náusea com Mounjaro: o que comer e o que evitar</a>.</p>
<!--CTA-->

<h2>Como reduzir no dia a dia</h2>
<ul>
  <li>Coma devagar e pare ao primeiro sinal de saciedade, mesmo com comida no prato</li>
  <li>Faça refeições menores e mais frequentes</li>
  <li>Espere duas a três horas depois de comer antes de deitar</li>
  <li>Eleve a cabeceira da cama se a azia aparece à noite</li>
  <li>Beba água entre as refeições, não em grande volume junto com elas</li>
  <li>Caminhe um pouco depois de comer</li>
  <li>Evite roupas apertadas na cintura</li>
</ul>

<h2>Gases e intestino preso andam juntos</h2>
<p>Quando o intestino funciona menos, os gases se acumulam e a barriga estufa. Tratar a constipação costuma aliviar os dois problemas ao mesmo tempo. Veja <a href="/blog/prisao-de-ventre-com-mounjaro">prisão de ventre com Mounjaro</a>.</p>

<h2>Quanto tempo dura</h2>
<p>Em geral, os sintomas diminuem em uma a duas semanas na mesma dose, conforme o corpo se adapta. Podem voltar, mais leves, a cada aumento. Se continuam atrapalhando a alimentação, a médica pode manter a dose por mais tempo ou voltar um degrau.</p>

<h2>Posso tomar remédio para azia ou gases?</h2>
<p>Fale com a médica antes. Ela avalia se há indicação e qual medicamento combina com o seu caso e com os outros remédios que você usa. Usar antiácido todos os dias por conta própria pode esconder um problema que precisa ser examinado.</p>

<h2>Quando avisar a médica</h2>
<ul>
  <li>Azia diária que não melhora com as medidas acima</li>
  <li>Dificuldade ou dor para engolir</li>
  <li>Vômitos repetidos, ou vômito de alimento ingerido muitas horas antes</li>
  <li>Dor forte e persistente na barriga, que pode ir para as costas</li>
  <li>Fezes muito escuras ou vômito com sangue</li>
  <li>Dor no peito: procure atendimento, porque nem toda dor no peito é azia</li>
</ul>
<p>Conheça os demais <a href="/blog/efeitos-colaterais-mounjaro-tirzepatida">efeitos colaterais do Mounjaro</a>.</p>
${FECHO}
`,
  },
]
