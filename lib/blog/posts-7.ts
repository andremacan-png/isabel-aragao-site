// Posts 87 a 95 (novembro/2026): pautas da pesquisa de termos de 17/11.
import type { Post } from './posts'
import { FECHO } from './posts-3'
import { G_ESCADA_WEGOVY, G_STEP1, G_SURMOUNT4, graficoSemana } from './graficos'

const PRATICA = (s: string) => `<div class="pratica"><strong>Na prática do consultório, com a Dra. Isabel Aragão:</strong> ${s}</div>`

export const POSTS_7: Post[] = [
  {
    slug: 'tirzepatida-em-quanto-tempo-comeca-a-fazer-efeito',
    num: 87,
    title: 'Tirzepatida: Em Quanto Tempo Começa a Fazer Efeito',
    shortTitle: 'Tirzepatida: Quando Faz Efeito',
    intro: 'A tirzepatida, substância do Mounjaro, começa a agir em horas, mas o que você sente e o que a balança mostra seguem ritmos diferentes. Veja o que esperar em horas, dias, semanas e meses.',
    category: 'Medicamentos',
    readTime: '5 min',
    date: 'Novembro 2026',
    metaDesc: 'A tirzepatida atinge o pico entre 8 e 72 horas após a aplicação. A fome costuma mudar nos primeiros dias ou semanas e a balança responde depois. Veja cada fase.',
    related: ['quanto-tempo-mounjaro-faz-efeito', 'mounjaro-em-quantas-horas-faz-efeito', 'a-partir-de-quantas-doses-o-mounjaro-faz-efeito', 'tomei-mounjaro-e-nao-senti-nada'],
    faq: [
      { q: 'Tirzepatida: quando começa a fazer efeito?', a: 'Cada caso é um caso: depende do histórico, de uso anterior e de reações, avaliados em consulta. Usualmente, conforme a bula e os estudos, o pico de cada aplicação ocorre entre 8 e 72 horas, a fome costuma mudar nos primeiros dias ou semanas e a perda de peso fica mais clara depois do primeiro mês.' },
      { q: 'Com quantas horas a tirzepatida começa a fazer efeito?', a: 'O medicamento começa a ser absorvido logo após a aplicação e atinge o pico entre 8 e 72 horas. Algumas pessoas percebem menos fome já nesse período; outras só nas semanas seguintes.' },
      { q: 'Com quantos dias a tirzepatida começa a fazer efeito?', a: 'Muitas pessoas notam a saciedade na primeira semana. Outras precisam de duas semanas ou mais, ou só sentem diferença depois do primeiro aumento de dose. As duas situações são esperadas.' },
      { q: 'Depois que aplica a tirzepatida, quanto tempo demora para emagrecer?', a: 'O primeiro mês, com 2,5 mg, é de adaptação e a balança costuma mudar pouco. A perda tende a ficar mais consistente a partir das doses de tratamento. Nos estudos, o resultado foi medido em 72 semanas.' },
      { q: 'Tirzepatida e Mounjaro são a mesma coisa?', a: 'Tirzepatida é o nome da substância. Mounjaro é o nome comercial do medicamento que a contém.' },
      { q: 'Não senti nada na primeira semana. Não funcionou?', a: 'Não dá para concluir isso. A dose inicial serve para adaptar o organismo, e a resposta costuma aparecer com o tempo e com o ajuste de dose, definido em consulta.' },
    ],
    content: `
<div class="resposta"><strong>Resposta rápida:</strong> cada caso é um caso: depende do histórico, de uso anterior e de reações, avaliados em consulta. Usualmente, conforme a bula e os estudos, a tirzepatida atinge o <strong>pico entre 8 e 72 horas</strong>, a fome muda nos <strong>primeiros dias ou semanas</strong> e a balança responde melhor <strong>depois do primeiro mês</strong>. Não é promessa de resultado.</div>
<p>Quem acabou de aplicar quer saber quando vai sentir alguma coisa. A resposta tem três relógios diferentes: o do medicamento no sangue, o da fome e o do peso.</p>

<h2>Tirzepatida é a substância do Mounjaro</h2>
<p>Tirzepatida é o nome do princípio ativo. Mounjaro é o nome comercial. Tudo o que a bula e os estudos dizem sobre o tempo de efeito do Mounjaro vale para a tirzepatida, porque é a mesma molécula: um medicamento semanal, aplicado sob a pele, que age nos receptores de GIP e de GLP-1. Veja <a href="/blog/como-o-mounjaro-age-no-organismo">como ela age no organismo</a>.</p>

<h2>Tirzepatida: com quantas horas começa a fazer efeito</h2>
<p>A absorção começa logo depois da aplicação. O nível no sangue sobe aos poucos e chega ao pico entre 8 e 72 horas. Depois cai devagar, porque a meia-vida é de cerca de 5 dias. Por isso uma aplicação por semana é suficiente.</p>
${graficoSemana()}
<p>Esse é o relógio do medicamento. Ele não diz, sozinho, quando você vai sentir menos fome.</p>

<h2>Com quantos dias a tirzepatida começa a fazer efeito: o quadro completo</h2>
<table>
  <thead><tr><th>Tempo</th><th>O que acontece com o medicamento</th><th>O que costuma ser percebido</th></tr></thead>
  <tbody>
    <tr><td><strong>Horas (8 a 72 h)</strong></td><td>O nível sobe até o pico.</td><td>Algumas pessoas sentem saciedade mais cedo. Muitas não sentem nada.</td></tr>
    <tr><td><strong>Dias (primeira semana)</strong></td><td>O nível cai devagar até a próxima aplicação.</td><td>Menos fome e, às vezes, enjoo leve ou intestino mais lento.</td></tr>
    <tr><td><strong>Semanas (2 a 4)</strong></td><td>O nível se estabiliza em cerca de 4 semanas.</td><td>Apetite mais previsível. Balança ainda muda pouco.</td></tr>
    <tr><td><strong>Semanas (5 em diante)</strong></td><td>Entram as doses de tratamento.</td><td>Perda de peso mais consistente.</td></tr>
    <tr><td><strong>Meses</strong></td><td>Dose ajustada conforme fome e tolerância.</td><td>Resultado acumulado. Nos estudos, foi medido em 72 semanas.</td></tr>
  </tbody>
</table>

<h2>Depois que aplica a tirzepatida, quanto tempo leva para tirar a fome</h2>
<p>É a parte que mais varia. Há quem perceba a saciedade na primeira semana e quem só note diferença depois de duas ou três aplicações, ou após o primeiro aumento de dose. Não sentir nada no começo não significa que o medicamento falhou.</p>
${PRATICA('algumas pacientes precisam de pelo menos 15 dias de medicação para sentir o efeito. Os resultados mais expressivos dos estudos foram com as doses mais altas. Por isso, se a fome continua, a dose vai subindo aos poucos. Só dá para dizer que o medicamento não funcionou quando a paciente ficou 8 semanas na dose máxima sem perder peso.')}
<!--CTA-->

<h2>Quando a tirzepatida começa a aparecer na balança</h2>
<p>Usualmente, conforme a bula, o tratamento inicia com 2,5 mg por 4 semanas. É uma dose de adaptação. A perda de peso tende a ganhar ritmo com as doses seguintes, que sobem 2,5 mg a cada 4 semanas no mínimo, até o máximo de 15 mg.</p>
<p>No estudo SURMOUNT-1, a perda média em 72 semanas ficou entre 15% e 20,9% do peso, conforme a dose. É média de grupo, não previsão individual. Veja o passo a passo em <a href="/blog/quanto-tempo-mounjaro-faz-efeito">quanto tempo o Mounjaro leva para fazer efeito</a>.</p>

<h2>O que atrapalha a percepção do efeito</h2>
<ul>
  <li><strong>Comparar com outras pessoas:</strong> a resposta à mesma dose varia bastante</li>
  <li><strong>Olhar só a balança:</strong> água e intestino mudam o peso de um dia para o outro</li>
  <li><strong>Comer muito pouco:</strong> o corpo economiza energia e o peso pode travar</li>
  <li><strong>Dormir mal e beber álcool:</strong> aumentam a fome e confundem a avaliação</li>
  <li><strong>Atrasar ou pular aplicações:</strong> o efeito depende da constância semanal</li>
</ul>

<h2>Quando falar com a médica</h2>
<ul>
  <li>A fome não mudou depois de algumas semanas de uso regular</li>
  <li>Você está sem conseguir comer, com náusea ou vômito frequentes</li>
  <li>A fome volta com força todo fim de semana de aplicação</li>
  <li>Surgiu dor forte e persistente na barriga: nesse caso, procure atendimento</li>
</ul>
<p>Nenhuma dessas situações se resolve aumentando a dose por conta própria. Veja também <a href="/blog/tomei-mounjaro-e-nao-senti-nada">tomei Mounjaro e não senti nada</a>.</p>
${FECHO}
`,
  },
  {
    slug: 'a-partir-de-quantas-doses-o-mounjaro-faz-efeito',
    num: 88,
    title: 'A Partir de Quantas Doses o Mounjaro Faz Efeito?',
    shortTitle: 'Quantas Doses para Fazer Efeito',
    intro: 'O Mounjaro age desde a primeira aplicação, mas o efeito se acumula. Veja o que costuma acontecer na dose 1, 2, 3, 4 e nas seguintes.',
    category: 'Medicamentos',
    readTime: '5 min',
    date: 'Novembro 2026',
    metaDesc: 'O Mounjaro age desde a 1ª dose, mas o nível só se estabiliza por volta da 4ª aplicação. Muitas pessoas sentem o efeito entre a 2ª e a 5ª dose. Veja cada etapa.',
    related: ['quanto-tempo-mounjaro-faz-efeito', 'primeira-dose-mounjaro-o-que-esperar', 'tirzepatida-em-quanto-tempo-comeca-a-fazer-efeito', 'como-aumentar-a-dose-do-mounjaro'],
    faq: [
      { q: 'A partir de quantas doses o Mounjaro faz efeito?', a: 'Cada caso é um caso: depende do histórico, de uso anterior e de reações, avaliados em consulta. Usualmente, conforme a bula e os estudos, o medicamento age desde a primeira dose, o nível se estabiliza em cerca de 4 semanas e a perda de peso fica mais consistente a partir das doses de tratamento.' },
      { q: 'A primeira dose de Mounjaro já faz efeito?', a: 'Já age, com pico entre 8 e 72 horas. Algumas pessoas sentem menos fome na primeira semana. Outras só percebem depois de mais aplicações.' },
      { q: 'Quantas doses até emagrecer?', a: 'Não há um número fixo. As quatro primeiras aplicações, de 2,5 mg, são de adaptação e a balança costuma mudar pouco. A perda tende a aparecer melhor nas semanas seguintes.' },
      { q: 'Tomei 4 doses e não emagreci. É normal?', a: 'Pode ser. A dose de 2,5 mg não é considerada dose de manutenção pela bula. A médica avalia a fome, a alimentação e a tolerância antes de decidir o próximo passo.' },
      { q: 'Quantas doses tem um mês de tratamento?', a: 'Quatro, uma por semana, sempre no mesmo dia.' },
      { q: 'Posso aplicar duas doses na semana para o efeito vir mais rápido?', a: 'Não. A bula prevê uma aplicação por semana, com pelo menos 3 dias entre duas doses. Aplicar mais aumenta os efeitos colaterais, não o resultado.' },
    ],
    content: `
<div class="resposta"><strong>Resposta rápida:</strong> cada caso é um caso: depende do histórico, de uso anterior e de reações, avaliados em consulta. Usualmente, conforme a bula e os estudos, o Mounjaro (tirzepatida) age <strong>desde a primeira dose</strong>, mas o nível só se estabiliza por volta da <strong>quarta aplicação</strong>. Muitas pessoas sentem o efeito entre a segunda e a quinta dose.</div>
<p>Contar as doses é uma forma natural de acompanhar o começo do tratamento. Ajuda a ter expectativas realistas para cada semana.</p>

<h2>Por que o efeito do Mounjaro depende de várias doses</h2>
<p>A meia-vida da tirzepatida é de cerca de 5 dias. Quando chega o dia da aplicação seguinte, ainda existe medicamento da dose anterior em circulação. As doses vão se somando até o nível ficar estável, o que leva cerca de 4 semanas em cada dose.</p>
<p>Além disso, a bula prevê um começo em dose baixa, justamente para o estômago se adaptar. O efeito completo não é esperado no primeiro mês.</p>

<h2>Dose 1, 2, 3, 4 e depois: o que esperar</h2>
<table>
  <thead><tr><th>Aplicação</th><th>Dose usual da bula</th><th>O que costuma acontecer</th></tr></thead>
  <tbody>
    <tr><td><strong>Dose 1</strong></td><td>2,5 mg</td><td>Pico entre 8 e 72 horas. Algumas pessoas sentem menos fome; muitas não sentem nada. Enjoo leve é possível.</td></tr>
    <tr><td><strong>Dose 2</strong></td><td>2,5 mg</td><td>O medicamento começa a se acumular. A saciedade tende a ficar mais perceptível.</td></tr>
    <tr><td><strong>Dose 3</strong></td><td>2,5 mg</td><td>Apetite mais previsível ao longo da semana. O intestino pode ficar mais lento.</td></tr>
    <tr><td><strong>Dose 4</strong></td><td>2,5 mg</td><td>Nível próximo do estável. Fim da fase de adaptação. A balança ainda pode ter mudado pouco.</td></tr>
    <tr><td><strong>Dose 5 em diante</strong></td><td>5 mg, se a médica indicar</td><td>Primeira dose de tratamento. A perda de peso costuma ficar mais consistente.</td></tr>
    <tr><td><strong>Meses seguintes</strong></td><td>Ajustes de 2,5 mg a cada 4 semanas no mínimo, até 15 mg</td><td>A dose é ajustada conforme a fome e a tolerância. Nem todos precisam chegar ao máximo.</td></tr>
  </tbody>
</table>
<p>A tabela mostra o esquema de referência da bula. Na prática, a médica pode manter uma dose por mais tempo.</p>

<h2>A primeira dose de Mounjaro já faz efeito?</h2>
<p>Faz, do ponto de vista do medicamento: ele está em circulação e agindo. O que varia é a percepção. Sentir pouca coisa na primeira semana é comum e não indica falha. Veja <a href="/blog/primeira-dose-mounjaro-o-que-esperar">o que esperar da primeira dose</a>.</p>
${PRATICA('algumas pacientes precisam de pelo menos 15 dias de medicação para sentir o efeito. Os resultados mais expressivos dos estudos foram com as doses mais altas. Por isso, se a fome continua, a dose vai subindo aos poucos. Só dá para dizer que o medicamento não funcionou quando a paciente ficou 8 semanas na dose máxima sem perder peso.')}
<!--CTA-->

<h2>Quantas doses até aparecer na balança</h2>
<p>Não existe um número que sirva para todo mundo. No estudo SURMOUNT-1, a perda média foi de 15% a 20,9% do peso em 72 semanas, conforme a dose. São mais de 70 aplicações, não quatro. É média de grupo, não previsão individual.</p>
<p>O peso do primeiro mês diz pouco sobre o resultado final. O que importa nessa fase é a tolerância e a mudança na fome.</p>

<h2>O que não acelera o efeito</h2>
<ul>
  <li><strong>Aplicar antes de completar a semana:</strong> o intervalo mínimo entre doses é de 3 dias, e a rotina é semanal</li>
  <li><strong>Pular degraus de dose:</strong> aumenta náusea e vômito</li>
  <li><strong>Usar frações ou medidas improvisadas da caneta:</strong> é uso fora da bula. A dose é definida em consulta</li>
  <li><strong>Parar de comer:</strong> leva à perda de músculo e pode travar o peso</li>
</ul>
<p>Veja <a href="/blog/como-aumentar-a-dose-do-mounjaro">como funciona o aumento de dose</a>.</p>

<h2>Quando falar com a médica</h2>
<ul>
  <li>Depois de 4 doses, a fome continua igual</li>
  <li>Você não consegue se alimentar por causa da náusea</li>
  <li>As fezes ficaram duras ou o intestino parou por vários dias</li>
  <li>Vômitos repetidos ou dor forte e persistente na barriga: procure atendimento</li>
</ul>
<p>Para o panorama completo, veja <a href="/blog/quanto-tempo-mounjaro-faz-efeito">quanto tempo o Mounjaro leva para fazer efeito</a>.</p>
${FECHO}
`,
  },
  {
    slug: 'rybelsus-para-que-serve-doses-e-se-emagrece',
    num: 89,
    title: 'Rybelsus: Para Que Serve, Doses de 3, 7 e 14 mg e Se Emagrece',
    shortTitle: 'Rybelsus: Para Que Serve',
    intro: 'O Rybelsus é a semaglutida em comprimido, indicada para diabetes tipo 2. Veja para que serve, como são as doses, como tomar e o que os estudos mostraram sobre o peso.',
    category: 'Medicamentos',
    readTime: '6 min',
    date: 'Novembro 2026',
    metaDesc: 'Rybelsus é semaglutida em comprimido para diabetes tipo 2. Doses de 3, 7 e 14 mg, em jejum, com pouca água. A perda de peso nos estudos foi modesta. Veja.',
    related: ['remedio-para-emagrecer-em-comprimido-orforglipron-semaglutida-oral', 'ozempic-emagrece-quantos-quilos', 'em-quanto-tempo-o-ozempic-faz-efeito', 'semaglutida-generica-o-que-muda'],
    faq: [
      { q: 'Rybelsus serve para quê?', a: 'Pela bula, para o tratamento do diabetes tipo 2 em adultos, junto com alimentação adequada e atividade física. Não é aprovado como medicamento para emagrecer.' },
      { q: 'Quais são as doses do Rybelsus?', a: 'Cada caso é um caso: depende do histórico, de uso anterior e de reações, avaliados em consulta. Usualmente, conforme a bula, inicia com 3 mg por 30 dias, passa para 7 mg e pode ir a 14 mg se for necessário.' },
      { q: 'Rybelsus emagrece?', a: 'Nos estudos em pessoas com diabetes tipo 2, houve perda de peso, mas modesta e menor do que a observada com a semaglutida injetável em dose para obesidade. É média de grupo, não previsão individual.' },
      { q: 'Como tomar o Rybelsus?', a: 'Em jejum, ao acordar, com pouca água, engolindo o comprimido inteiro. Depois é preciso esperar pelo menos 30 minutos para comer, beber ou tomar outros remédios.' },
      { q: 'Qual a diferença entre Rybelsus e Ozempic?', a: 'A substância é a mesma, a semaglutida. O Rybelsus é um comprimido diário; o Ozempic é uma injeção semanal. Os dois são indicados para diabetes tipo 2.' },
      { q: 'Posso tomar Rybelsus junto com Ozempic, Wegovy ou Mounjaro?', a: 'Não. São medicamentos que agem no mesmo receptor e não devem ser combinados.' },
    ],
    content: `
<div class="resposta"><strong>Resposta rápida:</strong> o Rybelsus é a <strong>semaglutida em comprimido</strong>, indicada na bula para <strong>diabetes tipo 2</strong>. Cada caso é um caso, mas usualmente inicia com 3 mg por 30 dias, passa para 7 mg e pode ir a 14 mg. Nos estudos, a perda de peso foi <strong>modesta</strong>. Não é aprovado para emagrecimento.</div>
<p>Por ser um comprimido, o Rybelsus desperta interesse de quem tem medo de agulha. Vale entender o que ele é e o que não é antes de pensar nele como alternativa às canetas.</p>

<h2>Rybelsus: para que serve</h2>
<p>O Rybelsus contém semaglutida, a mesma substância do Ozempic e do Wegovy, em forma de comprimido de uso diário. A indicação da bula é o controle da glicose em adultos com diabetes tipo 2, junto com alimentação e atividade física. Ele não é indicado para diabetes tipo 1.</p>
<p>A semaglutida imita o GLP-1, um hormônio do intestino. Ela estimula a liberação de insulina quando a glicose está alta, retarda o esvaziamento do estômago e aumenta a saciedade.</p>

<h2>Doses do Rybelsus: 3 mg, 7 mg e 14 mg</h2>
<p>Cada caso é um caso: depende do histórico, de uso anterior e de reações, avaliados em consulta. Usualmente, conforme a bula, o esquema é este:</p>
<table>
  <thead><tr><th>Dose diária</th><th>Período de referência</th><th>Papel</th></tr></thead>
  <tbody>
    <tr><td><strong>3 mg</strong></td><td>Primeiros 30 dias</td><td>Adaptação do organismo. Não é a dose de controle da glicose.</td></tr>
    <tr><td><strong>7 mg</strong></td><td>A partir do segundo mês</td><td>Dose de manutenção.</td></tr>
    <tr><td><strong>14 mg</strong></td><td>Depois de pelo menos 30 dias em 7 mg, se for necessário</td><td>Dose de manutenção mais alta.</td></tr>
  </tbody>
</table>
<p>O aumento gradual existe para reduzir náusea e desconforto digestivo. Quem decide se e quando subir é a médica.</p>

<h2>Como tomar o Rybelsus</h2>
<p>A forma de tomar é parte do tratamento. A semaglutida oral é pouco absorvida, e comida, bebida ou muita água reduzem ainda mais essa absorção.</p>
<ul>
  <li>Tome <strong>em jejum</strong>, ao acordar</li>
  <li>Use <strong>pouca água</strong>, só alguns goles</li>
  <li>Engula o comprimido <strong>inteiro</strong>, sem partir, esmagar ou mastigar</li>
  <li><strong>Espere pelo menos 30 minutos</strong> antes de comer, beber ou tomar outros remédios</li>
  <li>Se esquecer, pule a dose e tome a do dia seguinte. Não tome duas</li>
</ul>
<p>Quem usa outros remédios em jejum, como o da tireoide, deve combinar a rotina com a médica.</p>
<!--CTA-->

<h2>Rybelsus emagrece?</h2>
<p>Nos estudos do programa PIONEER, feitos em pessoas com diabetes tipo 2, o Rybelsus reduziu a glicose e também o peso. A perda foi modesta, maior com 14 mg do que com as doses menores, e menor do que a observada com a semaglutida injetável na dose usada para obesidade.</p>
<p>Por isso ele não é aprovado como tratamento do excesso de peso. Usar o Rybelsus só para emagrecer é uso fora da bula, e a decisão é médica e individual. Comprimidos com outras doses e outras moléculas foram estudados para obesidade. Veja <a href="/blog/remedio-para-emagrecer-em-comprimido-orforglipron-semaglutida-oral">o que existe em comprimido para emagrecer</a>.</p>

<h2>Diferença entre Rybelsus, Ozempic e Wegovy</h2>
<table>
  <thead><tr><th></th><th>Rybelsus</th><th>Ozempic</th><th>Wegovy</th></tr></thead>
  <tbody>
    <tr><td><strong>Substância</strong></td><td>Semaglutida</td><td>Semaglutida</td><td>Semaglutida</td></tr>
    <tr><td><strong>Forma de uso</strong></td><td>Comprimido, todo dia</td><td>Injeção, uma vez por semana</td><td>Injeção, uma vez por semana</td></tr>
    <tr><td><strong>Indicação da bula</strong></td><td>Diabetes tipo 2</td><td>Diabetes tipo 2</td><td>Obesidade e sobrepeso com condição associada</td></tr>
    <tr><td><strong>Doses de referência</strong></td><td>3, 7 e 14 mg</td><td>0,25 mg, 0,5 mg e 1 mg</td><td>De 0,25 mg até 2,4 mg</td></tr>
  </tbody>
</table>
<p>As doses em miligramas não se comparam entre comprimido e injeção, porque a absorção é muito diferente. Veja <a href="/blog/ozempic-emagrece-quantos-quilos">quanto se perde com Ozempic</a> e <a href="/blog/wegovy-emagrece-quantos-quilos">com Wegovy</a>.</p>

<h2>Efeitos colaterais e quando falar com a médica</h2>
<p>Os efeitos mais comuns são os da classe: náusea, diarreia, constipação, vômito e dor abdominal, principalmente no início e nos aumentos de dose. Procure atendimento se houver:</p>
<ul>
  <li>Dor forte e persistente na barriga, que pode ir para as costas</li>
  <li>Vômitos que não param ou sinais de desidratação</li>
  <li>Sintomas de hipoglicemia, mais prováveis em quem usa insulina ou sulfonilureia</li>
  <li>Piora da visão em quem tem retinopatia diabética</li>
</ul>
<p>O medicamento não deve ser usado na gestação.</p>
${FECHO}
`,
  },
  {
    slug: 'ozempic-emagrece-quantos-quilos',
    num: 90,
    title: 'Ozempic Emagrece Quantos Quilos? Por Semana e Por Mês',
    shortTitle: 'Ozempic Emagrece Quantos Quilos?',
    intro: 'O Ozempic é aprovado para diabetes tipo 2. O dado mais citado de emagrecimento com semaglutida vem do Wegovy, no estudo STEP 1. Veja o que isso representa em quilos, por semana e por mês.',
    category: 'Medicamentos',
    readTime: '5 min',
    date: 'Novembro 2026',
    metaDesc: 'Ozempic é aprovado para diabetes tipo 2. O dado de obesidade é do Wegovy: média de 15% do peso em 68 semanas, perto de 1 kg por mês para quem tem 100 kg.',
    related: ['wegovy-emagrece-quantos-quilos', 'em-quanto-tempo-o-ozempic-faz-efeito', 'mounjaro-ou-ozempic-qual-escolher', 'quanto-emagrece-com-injetavel'],
    faq: [
      { q: 'Ozempic emagrece quantos quilos?', a: 'O Ozempic é aprovado para diabetes tipo 2, não para emagrecimento. O dado de obesidade é da semaglutida 2,4 mg (Wegovy): perda média de cerca de 15% do peso em 68 semanas. É média de grupo, não previsão individual.' },
      { q: 'Ozempic emagrece quantos quilos por mês?', a: 'Usando a média do estudo STEP 1 como referência, uma pessoa de 100 kg perderia cerca de 1 kg por mês ao longo de 68 semanas. Na prática a perda não é uniforme e varia muito de pessoa para pessoa.' },
      { q: 'Ozempic emagrece quantos quilos por semana?', a: 'Pela mesma conta, a média fica em torno de 200 gramas por semana para quem começa com 100 kg. Há semanas com mais, semanas com menos e períodos de peso parado.' },
      { q: 'Ozempic 1 mg emagrece igual ao Wegovy?', a: 'Não é o esperado. A dose máxima de referência do Ozempic é menor que os 2,4 mg do Wegovy, e nos estudos em diabetes a perda média de peso foi menor.' },
      { q: 'Em quanto tempo o Ozempic começa a emagrecer?', a: 'Cada caso é um caso, avaliado em consulta. Usualmente, conforme a bula, as primeiras 4 semanas são de dose inicial, para adaptação, e a perda tende a aparecer aos poucos nos meses seguintes.' },
      { q: 'Posso usar Ozempic só para emagrecer?', a: 'É uso fora da indicação da bula. A decisão é médica e individual, e considera o peso, as doenças associadas e as alternativas aprovadas para obesidade.' },
    ],
    content: `
<div class="resposta"><strong>Resposta rápida:</strong> o Ozempic é aprovado para <strong>diabetes tipo 2</strong>, não para emagrecer. O dado de obesidade vem do <strong>Wegovy</strong>, a mesma semaglutida em dose maior: no estudo STEP 1, a perda média foi de cerca de <strong>15% do peso em 68 semanas</strong>. Para quem tem 100 kg, perto de 1 kg por mês. É média de grupo, não promessa.</div>
<p>A pergunta é uma das mais buscadas sobre o medicamento. Para respondê-la com honestidade, é preciso separar duas coisas que costumam ser misturadas: o Ozempic e o estudo de emagrecimento da semaglutida.</p>

<h2>Ozempic emagrece? O que a bula diz</h2>
<p>O Ozempic contém semaglutida e é indicado para o controle do diabetes tipo 2. Usualmente, conforme a bula, inicia com 0,25 mg por 4 semanas, passa para 0,5 mg e pode ir a 1 mg. A perda de peso aparece nos estudos em diabetes, mas como efeito adicional, e em média menor do que a vista nos estudos de obesidade.</p>
<p>O medicamento com semaglutida aprovado para obesidade é o Wegovy, que chega a 2,4 mg por semana. Veja <a href="/blog/wegovy-emagrece-quantos-quilos">quanto se perde com Wegovy</a>.</p>

<h2>De onde vem o número de 15%</h2>
<p>Do estudo STEP 1, com adultos com sobrepeso ou obesidade e sem diabetes. Eles usaram semaglutida 2,4 mg por semana, com orientação de alimentação e atividade física, por 68 semanas. A perda média foi de 14,9% do peso, contra 2,4% no grupo placebo.</p>
<p>Esse número não é do Ozempic. É a referência mais sólida para a substância, e é por isso que ele aparece aqui.</p>

<h2>Ozempic emagrece quantos quilos: tabela por peso inicial</h2>
<p>A tabela aplica 15%, o valor arredondado do STEP 1, a diferentes pesos de partida. As colunas por mês e por semana dividem o total pelo tempo do estudo.</p>
<table>
  <thead><tr><th>Peso inicial</th><th>15% do peso</th><th>Média por mês</th><th>Média por semana</th></tr></thead>
  <tbody>
    <tr><td>80 kg</td><td>12 kg</td><td>cerca de 0,8 kg</td><td>cerca de 180 g</td></tr>
    <tr><td>90 kg</td><td>13,5 kg</td><td>cerca de 0,9 kg</td><td>cerca de 200 g</td></tr>
    <tr><td>100 kg</td><td>15 kg</td><td>cerca de 1 kg</td><td>cerca de 220 g</td></tr>
    <tr><td>110 kg</td><td>16,5 kg</td><td>cerca de 1,1 kg</td><td>cerca de 240 g</td></tr>
    <tr><td>120 kg</td><td>18 kg</td><td>cerca de 1,2 kg</td><td>cerca de 260 g</td></tr>
  </tbody>
</table>
<p><strong>Não é promessa nem meta.</strong> É uma conta sobre a média de um grupo que usou 2,4 mg por semana. Parte das pessoas perdeu bem mais, parte perdeu bem menos. Com as doses do Ozempic, o esperado é ficar abaixo desses valores.</p>
<!--CTA-->

<h2>Ozempic emagrece quantos quilos por semana e por mês, na vida real</h2>
<p>A perda não acontece em linha reta. Alguns pontos ajudam a entender:</p>
<ul>
  <li><strong>O primeiro mês é de adaptação</strong>, com dose baixa. A balança costuma mudar pouco</li>
  <li><strong>O ritmo aumenta</strong> com as doses seguintes e depois desacelera</li>
  <li><strong>O peso se estabiliza</strong> depois de vários meses, mesmo com o uso mantido</li>
  <li><strong>Água e intestino</strong> fazem o peso oscilar de um dia para o outro</li>
</ul>
<p>Por isso olhar a média de várias semanas diz mais do que comparar uma pesagem com a anterior. Veja <a href="/blog/em-quanto-tempo-o-ozempic-faz-efeito">em quanto tempo o Ozempic faz efeito</a>.</p>

<h2>Por que algumas pessoas perdem mais e outras menos</h2>
<ul>
  <li><strong>Dose alcançada</strong> e tolerância aos efeitos digestivos</li>
  <li><strong>Diabetes tipo 2:</strong> nos estudos, pessoas com diabetes perderam em média menos peso</li>
  <li><strong>Alimentação e proteína</strong>, que protegem a massa muscular</li>
  <li><strong>Atividade física, sono e álcool</strong></li>
  <li><strong>Outros medicamentos</strong> que favorecem ganho de peso</li>
</ul>
<p>O que se perde também importa. O objetivo é perder gordura e preservar músculo, o que se acompanha com bioimpedância, não só com a balança.</p>

<h2>Quando falar com a médica</h2>
<ul>
  <li>Peso parado por várias semanas, com alimentação e rotina adequadas</li>
  <li>Perda rápida demais, com fraqueza ou queda de cabelo</li>
  <li>Náusea ou vômito que impedem a alimentação</li>
  <li>Dor forte e persistente na barriga: procure atendimento</li>
</ul>
<p>Se a meta é tratar o excesso de peso, vale conversar sobre as opções aprovadas para isso. Veja <a href="/blog/mounjaro-ou-ozempic-qual-escolher">Mounjaro ou Ozempic</a>.</p>
${FECHO}
`,
  },
  {
    slug: 'wegovy-emagrece-quantos-quilos',
    num: 91,
    title: 'Wegovy Emagrece Quantos Quilos? Por Semana e Por Mês',
    shortTitle: 'Wegovy Emagrece Quantos Quilos?',
    intro: 'O Wegovy é a semaglutida aprovada para obesidade. Veja o que o estudo STEP 1 mostrou, quanto isso representa em quilos por peso inicial e como a perda se distribui ao longo do tratamento.',
    category: 'Medicamentos',
    readTime: '5 min',
    date: 'Novembro 2026',
    metaDesc: 'No estudo STEP 1, a perda média com Wegovy foi de 14,9% do peso em 68 semanas: cerca de 15 kg para quem tem 100 kg, perto de 1 kg por mês. Média, não promessa.',
    related: ['ozempic-emagrece-quantos-quilos', 'em-quanto-tempo-o-wegovy-faz-efeito', 'mounjaro-ou-wegovy-qual-a-diferenca', 'wegovy-florianopolis'],
    faq: [
      { q: 'Wegovy emagrece quantos quilos?', a: 'No estudo STEP 1, a perda média foi de 14,9% do peso em 68 semanas, contra 2,4% com placebo. Para quem começa com 100 kg, são cerca de 15 kg. É média de grupo, não previsão individual.' },
      { q: 'Wegovy emagrece quantos quilos por mês?', a: 'Dividindo a média do estudo pelo tempo, uma pessoa de 100 kg perderia cerca de 1 kg por mês. Na prática a perda é irregular: menor no começo, maior no meio e estável no fim.' },
      { q: 'Wegovy emagrece quantos quilos por semana?', a: 'Pela mesma conta, em torno de 200 gramas por semana para quem começa com 100 kg. O peso oscila de uma semana para outra, e isso é esperado.' },
      { q: 'Quanto se perde no primeiro mês de Wegovy?', a: 'O primeiro mês usa a dose inicial de 0,25 mg, que serve para adaptação. A perda costuma ser pequena e varia bastante.' },
      { q: 'Em quanto tempo o Wegovy chega na dose máxima?', a: 'Cada caso é um caso, avaliado em consulta. Usualmente, conforme a bula, a dose sobe a cada 4 semanas e chega a 2,4 mg a partir da 17ª semana. A médica pode alongar as etapas.' },
      { q: 'Todo mundo perde 15% com Wegovy?', a: 'Não. É a média do grupo. No estudo, cerca de metade dos participantes perdeu 15% ou mais, e a outra metade perdeu menos.' },
    ],
    content: `
<div class="resposta"><strong>Resposta rápida:</strong> no estudo STEP 1, a perda média com Wegovy (semaglutida 2,4 mg) foi de <strong>14,9% do peso em 68 semanas</strong>, contra 2,4% com placebo. Para quem começa com 100 kg, são cerca de <strong>15 kg</strong>, perto de 1 kg por mês na média. É média de grupo, não previsão individual nem promessa.</div>
<p>O Wegovy é a apresentação da semaglutida aprovada para tratar obesidade e sobrepeso com condição associada. Os números abaixo vêm do principal estudo do medicamento.</p>

<h2>Wegovy emagrece quantos quilos: o que o estudo mostrou</h2>
<p>O STEP 1 acompanhou adultos com sobrepeso ou obesidade, sem diabetes, por 68 semanas. Todos receberam orientação de alimentação e atividade física. Metade usou semaglutida 2,4 mg por semana e metade usou placebo.</p>
${G_STEP1}
<p>Cerca de metade dos participantes do grupo da semaglutida perdeu 15% ou mais do peso. A outra metade perdeu menos. A média esconde uma variação grande.</p>

<h2>Wegovy em quilos, por peso inicial</h2>
<p>A tabela aplica a média de 14,9% a diferentes pesos de partida e divide o total pelo tempo do estudo.</p>
<table>
  <thead><tr><th>Peso inicial</th><th>14,9% do peso</th><th>Média por mês</th><th>Média por semana</th></tr></thead>
  <tbody>
    <tr><td>80 kg</td><td>cerca de 12 kg</td><td>cerca de 0,8 kg</td><td>cerca de 180 g</td></tr>
    <tr><td>90 kg</td><td>cerca de 13,5 kg</td><td>cerca de 0,9 kg</td><td>cerca de 200 g</td></tr>
    <tr><td>100 kg</td><td>cerca de 15 kg</td><td>cerca de 1 kg</td><td>cerca de 220 g</td></tr>
    <tr><td>110 kg</td><td>cerca de 16,5 kg</td><td>cerca de 1,1 kg</td><td>cerca de 240 g</td></tr>
    <tr><td>120 kg</td><td>cerca de 18 kg</td><td>cerca de 1,2 kg</td><td>cerca de 260 g</td></tr>
  </tbody>
</table>
<p>É uma conta de referência, não uma meta. O seu resultado pode ficar acima ou abaixo. O estudo também não mede o que acontece fora dele: os participantes tinham acompanhamento frequente e orientação de alimentação e de atividade física durante todo o período, o que faz parte do resultado.</p>

<h2>Wegovy por semana e por mês: como a perda se distribui por fase</h2>
<p>Cada caso é um caso: depende do histórico, de uso anterior e de reações, avaliados em consulta. Usualmente, conforme a bula, o Wegovy inicia com 0,25 mg e sobe a cada 4 semanas até 2,4 mg.</p>
${G_ESCADA_WEGOVY}
<table>
  <thead><tr><th>Fase</th><th>Dose de referência</th><th>O que costuma acontecer com o peso</th></tr></thead>
  <tbody>
    <tr><td><strong>Semanas 1 a 4</strong></td><td>0,25 mg</td><td>Adaptação. A perda costuma ser pequena.</td></tr>
    <tr><td><strong>Semanas 5 a 16</strong></td><td>0,5 mg, 1,0 mg e 1,7 mg</td><td>A fome diminui e a perda ganha ritmo.</td></tr>
    <tr><td><strong>Semana 17 em diante</strong></td><td>2,4 mg</td><td>Perda mais consistente, que desacelera com os meses.</td></tr>
    <tr><td><strong>Depois de cerca de um ano</strong></td><td>Dose de manutenção</td><td>O peso tende a se estabilizar.</td></tr>
  </tbody>
</table>
<p>Por isso a média de 1 kg por mês engana um pouco: o ritmo não é o mesmo do início ao fim.</p>
<!--CTA-->

<h2>O que influencia quantos quilos você perde</h2>
<ul>
  <li><strong>Dose alcançada</strong> e tolerância aos efeitos digestivos</li>
  <li><strong>Alimentação:</strong> comer pouco demais leva músculo embora e pode travar o peso</li>
  <li><strong>Treino de força</strong>, que ajuda a preservar a massa muscular</li>
  <li><strong>Sono, estresse e álcool</strong></li>
  <li><strong>Diabetes tipo 2</strong> e uso de outros medicamentos</li>
</ul>
<p>Mais importante do que o número na balança é a qualidade da perda. A bioimpedância mostra se o que saiu foi gordura. Veja <a href="/blog/perda-de-massa-muscular-com-canetas-como-evitar">como evitar a perda de massa muscular</a>.</p>

<h2>Wegovy ou Mounjaro: qual emagrece mais</h2>
<p>Na comparação direta do estudo SURMOUNT-5, a perda média foi de 20,2% com tirzepatida e de 13,7% com semaglutida. São médias, e a escolha considera também tolerância, doenças associadas e histórico. Veja <a href="/blog/mounjaro-ou-wegovy-qual-a-diferenca">Mounjaro ou Wegovy</a>.</p>

<h2>Quando falar com a médica</h2>
<ul>
  <li>Peso parado por várias semanas, já na dose de manutenção</li>
  <li>Perda muito rápida, com fraqueza, tontura ou queda de cabelo</li>
  <li>Náusea ou vômito que impedem você de comer</li>
  <li>Dor forte e persistente na barriga: procure atendimento</li>
</ul>
<p>Veja também <a href="/blog/em-quanto-tempo-o-wegovy-faz-efeito">em quanto tempo o Wegovy faz efeito</a>.</p>
${FECHO}
`,
  },
  {
    slug: 'mounjaro-kwikpen-como-funciona-quantas-doses',
    num: 92,
    title: 'Mounjaro KwikPen: Como Funciona, Quantas Doses Tem e Quanto Dura',
    shortTitle: 'Mounjaro KwikPen: Quantas Doses',
    intro: 'A KwikPen é a caneta multidose do Mounjaro. Entenda, em termos gerais, como ela funciona, quantas doses tem e quanto tempo dura uma caneta.',
    category: 'Medicamentos',
    readTime: '5 min',
    date: 'Novembro 2026',
    metaDesc: 'A Mounjaro KwikPen é uma caneta multidose com 4 doses semanais: dura um mês. Cada caneta tem uma dose fixa. Veja como funciona e por que seguir o folheto.',
    related: ['onde-aplicar-o-mounjaro-barriga-coxa-ou-braco', 'como-guardar-o-mounjaro-geladeira-viagem-aviao', 'esqueci-a-dose-do-mounjaro-o-que-fazer', 'como-aumentar-a-dose-do-mounjaro'],
    faq: [
      { q: 'Quantas doses tem a Mounjaro KwikPen?', a: 'Quatro doses, uma por semana. Cada caneta foi feita para um mês de tratamento.' },
      { q: 'Quanto tempo dura uma caneta de Mounjaro?', a: 'Quatro semanas, com uma aplicação por semana, no mesmo dia.' },
      { q: 'Como funciona a Mounjaro KwikPen?', a: 'É uma caneta multidose de dose fixa. A cada semana, coloca-se uma agulha nova, a caneta é preparada conforme o folheto e a dose é aplicada sob a pele. O passo a passo exato está nas instruções que acompanham a caneta.' },
      { q: 'Sobrou líquido depois da quarta dose. Posso usar?', a: 'Não. A caneta foi feita para quatro doses. O que sobra não é uma dose completa e a caneta deve ser descartada.' },
      { q: 'Dá para dividir a dose ou contar cliques para render mais?', a: 'Isso é uso fora da bula. A caneta não foi projetada para doses fracionadas, e a quantidade aplicada deixa de ser confiável. A dose é definida em consulta.' },
      { q: 'A mesma caneta serve quando a dose aumenta?', a: 'Não. Cada caneta entrega uma dose fixa. Quando a médica muda a dose, a receita passa a ser de outra caneta, com a nova dosagem.' },
    ],
    content: `
<div class="resposta"><strong>Resposta rápida:</strong> a Mounjaro KwikPen é a <strong>caneta multidose</strong> da tirzepatida. Cada caneta tem <strong>4 doses semanais</strong>, ou seja, dura <strong>um mês</strong>. A dose de cada aplicação é fixa, conforme a caneta receitada. O passo a passo está no folheto que acompanha o produto. Fracionar a dose é uso fora da bula.</div>
<p>Quem recebe a receita costuma ter as mesmas dúvidas no balcão da farmácia: quantas aplicações vêm ali, quanto tempo dura e como usar. As respostas gerais são simples.</p>

<h2>O que é a Mounjaro KwikPen</h2>
<p>KwikPen é o nome do dispositivo: uma caneta preenchida, de uso pessoal, que guarda mais de uma dose do medicamento. Ela é diferente das canetas de dose única, que são usadas uma vez e descartadas. O medicamento é o mesmo: a tirzepatida, aplicada sob a pele uma vez por semana.</p>

<h2>Quantas doses tem a KwikPen e quanto dura uma caneta</h2>
<table>
  <thead><tr><th>Dúvida</th><th>Resposta geral</th></tr></thead>
  <tbody>
    <tr><td><strong>Quantas doses tem</strong></td><td>4 doses por caneta.</td></tr>
    <tr><td><strong>Quanto dura</strong></td><td>4 semanas, com uma aplicação por semana.</td></tr>
    <tr><td><strong>Quanto vem em cada aplicação</strong></td><td>Uma dose fixa, a que está indicada na embalagem e na receita.</td></tr>
    <tr><td><strong>Quando a dose muda</strong></td><td>É preciso outra caneta, com a nova dosagem.</td></tr>
    <tr><td><strong>Depois da quarta dose</strong></td><td>A caneta é descartada, mesmo que reste um pouco de líquido.</td></tr>
    <tr><td><strong>Agulha</strong></td><td>Uma nova a cada aplicação. Nunca reutilizar nem compartilhar a caneta.</td></tr>
  </tbody>
</table>
<p>Em um tratamento que segue o esquema de referência da bula, com pelo menos 4 semanas em cada dose, cada degrau corresponde a uma caneta.</p>

<h2>Como funciona a Mounjaro KwikPen, em termos gerais</h2>
<p>Este resumo não substitui o folheto. Ele serve para você saber o que esperar.</p>
<ul>
  <li>Confira o nome, a dose e a validade na caneta</li>
  <li>Lave as mãos e coloque uma agulha nova</li>
  <li>Faça o preparo da caneta descrito nas instruções, antes de cada aplicação</li>
  <li>Selecione a dose como o folheto orienta</li>
  <li>Aplique sob a pele da barriga, da coxa ou da parte de trás do braço, e mantenha a caneta no lugar pelo tempo indicado</li>
  <li>Retire a agulha e descarte em recipiente rígido</li>
</ul>
<p>Os detalhes de cada etapa estão nas instruções de uso que vêm na caixa. Na dúvida, peça para a médica ou a enfermeira mostrar na primeira vez. Veja <a href="/blog/onde-aplicar-o-mounjaro-barriga-coxa-ou-braco">onde aplicar o Mounjaro</a>.</p>
<!--CTA-->

<h2>Dá para fazer a caneta render mais doses?</h2>
<p>Não é o que a bula prevê. Contar cliques, aplicar meia dose ou retirar o líquido com seringa é uso fora da bula. A caneta não foi feita para medir quantidades diferentes da dose fixa, e o resultado é uma dose incerta, para mais ou para menos. Há ainda o risco de contaminação.</p>
<p>O líquido que sobra depois da quarta aplicação também não é uma quinta dose. A dose e o ritmo de aumento são definidos em consulta. Se o custo ou a tolerância são um problema, o caminho é conversar com a médica. Veja <a href="/blog/como-aumentar-a-dose-do-mounjaro">como funciona o aumento de dose</a>.</p>

<h2>Como guardar a caneta entre as aplicações</h2>
<p>A caneta fica na geladeira, sem congelar, protegida da luz e sem a agulha acoplada. O tempo que ela pode ficar fora da geladeira depois de aberta está no folheto e deve ser respeitado. Veja <a href="/blog/como-guardar-o-mounjaro-geladeira-viagem-aviao">como guardar o Mounjaro em casa e em viagens</a>.</p>

<h2>Erros comuns com a caneta multidose</h2>
<ul>
  <li><strong>Perder a conta das doses:</strong> anote a data de cada aplicação na caixa</li>
  <li><strong>Deixar a agulha na caneta</strong> depois de aplicar</li>
  <li><strong>Reutilizar agulha</strong></li>
  <li><strong>Aplicar duas vezes na mesma semana</strong> para compensar um atraso</li>
  <li><strong>Usar caneta com líquido turvo, com partículas ou congelado</strong></li>
</ul>
<p>Se esqueceu uma aplicação, veja <a href="/blog/esqueci-a-dose-do-mounjaro-o-que-fazer">o que fazer</a>.</p>

<h2>Quando falar com a médica ou com a farmácia</h2>
<ul>
  <li>A caneta travou, vazou ou você não tem certeza de que a dose foi aplicada</li>
  <li>Você perdeu a conta das doses já usadas</li>
  <li>A caneta ficou fora da geladeira por tempo prolongado</li>
  <li>Surgiu dor, calor ou vermelhidão que aumenta no local da aplicação</li>
</ul>
<p>Na dúvida sobre uma dose, não repita a aplicação por conta própria. Pergunte antes.</p>
${FECHO}
`,
  },
  {
    slug: 'quanto-tempo-dura-o-tratamento-com-mounjaro',
    num: 93,
    title: 'Quanto Tempo Dura o Tratamento com Mounjaro?',
    shortTitle: 'Quanto Tempo Dura o Tratamento',
    intro: 'Não existe um prazo fixo. A obesidade é uma doença crônica e o tratamento passa por fases. Veja quanto costuma durar cada uma e o que os estudos mostram sobre parar.',
    category: 'Medicamentos',
    readTime: '5 min',
    date: 'Novembro 2026',
    metaDesc: 'O tratamento com Mounjaro não tem prazo fixo: obesidade é crônica. O peso costuma estabilizar entre 12 e 18 meses e depois vem a manutenção. Veja as fases.',
    related: ['parar-o-mounjaro-o-peso-volta', 'plato-no-emagrecimento-por-que-o-peso-para', 'como-aumentar-a-dose-do-mounjaro', 'obesidade-e-uma-doenca'],
    faq: [
      { q: 'Quanto tempo dura o tratamento com Mounjaro?', a: 'Cada caso é um caso, avaliado em consulta. Não há prazo fixo na bula. Usualmente, conforme os estudos, a perda de peso acontece ao longo de 12 a 18 meses, e depois vem a fase de manutenção, pensada em longo prazo.' },
      { q: 'Por quantos meses preciso tomar Mounjaro?', a: 'Depende do peso inicial, das doenças associadas, da resposta e da tolerância. A bula não define um número de meses. O plano é revisto em cada consulta.' },
      { q: 'Preciso tomar Mounjaro para sempre?', a: 'A obesidade é uma doença crônica, e os estudos mostram que parar tende a trazer parte do peso de volta. A duração e a forma da manutenção são decididas caso a caso.' },
      { q: 'Posso parar quando chegar no peso que eu quero?', a: 'A interrupção deve ser planejada com a médica. No estudo SURMOUNT-4, quem parou recuperou em média 14% do peso em 52 semanas. É média de grupo.' },
      { q: 'Quanto tempo leva para chegar na dose máxima?', a: 'Usualmente, conforme a bula, a dose sobe 2,5 mg a cada 4 semanas no mínimo, o que leva à dose de 15 mg a partir da 21ª semana no esquema mais rápido. Nem todos precisam chegar a ela.' },
      { q: 'Existe tempo máximo de uso?', a: 'A bula não estabelece um tempo máximo. O uso prolongado depende de benefício mantido, boa tolerância e acompanhamento médico regular.' },
    ],
    content: `
<div class="resposta"><strong>Resposta rápida:</strong> cada caso é um caso, avaliado em consulta. O tratamento com Mounjaro (tirzepatida) <strong>não tem prazo fixo</strong>, porque a obesidade é uma doença crônica. Usualmente, conforme os estudos, a perda acontece ao longo de <strong>12 a 18 meses</strong>, quando o peso tende a estabilizar. Depois vem a <strong>manutenção</strong>, pensada em longo prazo.</div>
<p>Muita gente começa imaginando um ciclo de alguns meses, como um antibiótico. O tratamento do peso funciona de outra forma, mais parecida com o da pressão alta.</p>

<h2>Por que o tratamento com Mounjaro não tem data para acabar</h2>
<p>A <a href="/blog/obesidade-e-uma-doenca">obesidade é uma doença crônica</a>. O corpo defende o peso mais alto: quando você emagrece, ele aumenta os sinais de fome e gasta menos energia. O medicamento age sobre esses sinais enquanto está em uso. Quando ele sai do organismo, o que leva cerca de um mês, a fome tende a voltar.</p>
<p>Isso não significa que todos usarão a mesma dose pelo resto da vida. Significa que parar é uma decisão clínica, não o fim natural de um ciclo.</p>

<h2>Quanto tempo dura cada fase do tratamento</h2>
<table>
  <thead><tr><th>Fase</th><th>Duração de referência</th><th>O que acontece</th></tr></thead>
  <tbody>
    <tr><td><strong>Adaptação</strong></td><td>Primeiras 4 semanas</td><td>Dose inicial de 2,5 mg. O corpo se acostuma. A balança muda pouco.</td></tr>
    <tr><td><strong>Ajuste de dose e perda de peso</strong></td><td>Do segundo mês em diante</td><td>A dose sobe em passos de 2,5 mg, a cada 4 semanas no mínimo, conforme a fome e a tolerância. É a fase de maior perda.</td></tr>
    <tr><td><strong>Estabilização</strong></td><td>Por volta de 12 a 18 meses</td><td>A perda desacelera e o peso se estabiliza em um novo patamar.</td></tr>
    <tr><td><strong>Manutenção</strong></td><td>Longo prazo, sem prazo fixo</td><td>Objetivo: manter o resultado com a menor dose eficaz, hábitos e acompanhamento.</td></tr>
  </tbody>
</table>
<p>Os prazos são referências. A médica pode alongar uma fase ou manter uma dose por mais tempo.</p>

<h2>Em quanto tempo o peso estabiliza</h2>
<p>No estudo SURMOUNT-1, os participantes foram acompanhados por 72 semanas, cerca de um ano e meio. A perda média ficou entre 15% e 20,9% do peso, conforme a dose, e foi desacelerando ao longo do tempo. É média de grupo, não previsão individual.</p>
<p>Chegar a um platô depois de muitos meses é o comportamento esperado, não um sinal de que o medicamento parou de funcionar. Veja <a href="/blog/plato-no-emagrecimento-por-que-o-peso-para">por que o peso para</a>.</p>
<!--CTA-->

<h2>O que acontece com quem para: o estudo SURMOUNT-4</h2>
<p>No SURMOUNT-4, todos usaram tirzepatida por 36 semanas. Depois, metade continuou e metade passou a receber placebo, sem saber, por mais 52 semanas.</p>
${G_SURMOUNT4}
<p>Quem continuou perdeu mais 5,5% do peso, em média. Quem parou recuperou 14%. É o principal motivo para o tratamento ser pensado em longo prazo. Veja <a href="/blog/parar-o-mounjaro-o-peso-volta">o que acontece ao parar o Mounjaro</a>.</p>

<h2>Como costuma ser a fase de manutenção</h2>
<p>Não existe um esquema único estabelecido. As possibilidades, sempre definidas em consulta, incluem:</p>
<ul>
  <li>Manter a dose que estabilizou o peso</li>
  <li>Buscar a menor dose que ainda controla a fome</li>
  <li>Planejar uma retirada, com acompanhamento próximo do peso e do apetite</li>
</ul>
<p>Em qualquer uma delas, o que sustenta o resultado é o conjunto: treino de força, proteína suficiente, sono e consultas regulares, com bioimpedância para acompanhar gordura e músculo.</p>

<h2>O que muda o tempo de tratamento de cada pessoa</h2>
<ul>
  <li><strong>Quanto peso há para perder</strong> e quais doenças estão associadas</li>
  <li><strong>A resposta a cada dose</strong> e a tolerância aos efeitos digestivos</li>
  <li><strong>Pausas</strong> por viagem, cirurgia ou falta do medicamento</li>
  <li><strong>Planos de gravidez:</strong> o medicamento não deve ser usado na gestação</li>
  <li><strong>Custo</strong> ao longo dos meses, que entra na conversa de forma legítima</li>
</ul>

<h2>Quando falar com a médica sobre parar</h2>
<ul>
  <li>Você atingiu a meta combinada e quer saber o próximo passo</li>
  <li>Pretende engravidar nos próximos meses</li>
  <li>Os efeitos colaterais estão atrapalhando a rotina</li>
  <li>Vai passar por cirurgia ou exame com sedação</li>
</ul>
<p>Não interrompa nem retome por conta própria. Depois de uma pausa longa, a dose de retorno é definida em consulta.</p>
${FECHO}
`,
  },
  {
    slug: 'mounjaro-queima-gordura-abdominal-e-visceral',
    num: 94,
    title: 'Mounjaro Queima Gordura Abdominal e Visceral?',
    shortTitle: 'Mounjaro e Gordura Abdominal',
    intro: 'O Mounjaro não queima gordura diretamente nem age em um ponto do corpo. Entenda por que a barriga e a gordura visceral costumam responder ao emagrecimento e como acompanhar.',
    category: 'Medicamentos',
    readTime: '5 min',
    date: 'Novembro 2026',
    metaDesc: 'Mounjaro não queima gordura diretamente nem age só na barriga. Ele reduz a fome, e a gordura visceral costuma responder cedo ao emagrecimento. Veja como medir.',
    related: ['gordura-visceral-o-que-e-como-reduzir', 'gordura-visceral-niveis-na-bioimpedancia', 'gordura-visceral-ou-subcutanea-diferenca', 'perda-de-massa-muscular-com-canetas-como-evitar'],
    faq: [
      { q: 'Mounjaro queima gordura?', a: 'Não diretamente. O medicamento reduz a fome e aumenta a saciedade. Comendo menos, o corpo passa a usar a gordura armazenada como fonte de energia.' },
      { q: 'Mounjaro queima gordura abdominal?', a: 'Não há efeito localizado. A barriga diminui como parte da perda de gordura do corpo todo, e de onde a gordura sai primeiro varia de pessoa para pessoa.' },
      { q: 'Mounjaro reduz a gordura visceral?', a: 'A gordura visceral costuma responder cedo à perda de peso, por qualquer método. Nos estudos com tirzepatida, a cintura diminuiu junto com o peso. É média de grupo, não previsão individual.' },
      { q: 'Aplicar na barriga faz perder mais gordura da barriga?', a: 'Não. Depois de absorvido, o medicamento age no corpo todo. O local da aplicação não define de onde a gordura sai.' },
      { q: 'Como saber se estou perdendo gordura visceral?', a: 'Pela medida da cintura e pela bioimpedância, repetidas ao longo do tratamento. A balança sozinha não mostra.' },
      { q: 'Perde músculo junto com a gordura?', a: 'Toda perda de peso leva alguma massa magra. Proteína suficiente e treino de força ajudam a reduzir essa perda.' },
    ],
    content: `
<div class="resposta"><strong>Resposta rápida:</strong> o Mounjaro (tirzepatida) <strong>não queima gordura diretamente</strong> e <strong>não tem efeito localizado</strong> na barriga. Ele reduz a fome; comendo menos, o corpo usa a gordura armazenada. A <strong>gordura visceral costuma responder cedo</strong> ao emagrecimento. Para acompanhar, use a medida da cintura e a bioimpedância. O resultado é individual.</div>
<p>A barriga é, para muita gente, o motivo principal de procurar tratamento. Faz sentido: a gordura dessa região é a que mais pesa na saúde. Mas o caminho até ela não é o que as propagandas sugerem.</p>

<h2>Mounjaro queima gordura? Como ele realmente age</h2>
<p>A tirzepatida age nos receptores de GIP e de GLP-1. O efeito principal é sobre o apetite: menos fome, saciedade mais rápida e estômago que esvazia mais devagar. Com isso a pessoa come menos, e o corpo busca energia nas reservas de gordura.</p>
<p>Ou seja, o medicamento não derrete gordura. Ele torna possível manter por meses uma alimentação que antes a fome não deixava. Veja <a href="/blog/como-o-mounjaro-age-no-organismo">como o Mounjaro age no organismo</a>.</p>

<h2>Gordura abdominal: o que é subcutânea e o que é visceral</h2>
<table>
  <thead><tr><th></th><th>Gordura subcutânea</th><th>Gordura visceral</th></tr></thead>
  <tbody>
    <tr><td><strong>Onde fica</strong></td><td>Logo abaixo da pele. É a que dá para pinçar.</td><td>Dentro do abdômen, entre os órgãos.</td></tr>
    <tr><td><strong>Impacto na saúde</strong></td><td>Menor.</td><td>Maior: ligada a resistência à insulina, gordura no fígado e risco cardiovascular.</td></tr>
    <tr><td><strong>Resposta ao emagrecimento</strong></td><td>Diminui de forma mais lenta.</td><td>Costuma diminuir cedo, já com as primeiras perdas de peso.</td></tr>
    <tr><td><strong>Como acompanhar</strong></td><td>Medidas e bioimpedância.</td><td>Cintura e nível de gordura visceral na bioimpedância.</td></tr>
  </tbody>
</table>
<p>Veja <a href="/blog/gordura-visceral-ou-subcutanea-diferenca">a diferença entre gordura visceral e subcutânea</a>.</p>

<h2>Mounjaro reduz gordura visceral?</h2>
<p>A gordura visceral é metabolicamente mais ativa e tende a ser mobilizada cedo quando há perda de peso, seja com alimentação, exercício ou medicamento. Não é um efeito exclusivo do Mounjaro.</p>
<p>Nos estudos com tirzepatida, a circunferência da cintura diminuiu junto com o peso, e a maior parte do peso perdido foi de gordura. São resultados de grupo, não previsão individual. Na prática, isso explica por que exames como glicose e gordura no fígado podem melhorar antes de a barriga mudar no espelho.</p>
<!--CTA-->

<h2>Por que não existe emagrecimento localizado</h2>
<ul>
  <li><strong>O medicamento circula no corpo todo.</strong> Aplicar na barriga não tira mais gordura dali</li>
  <li><strong>A ordem de saída da gordura é individual</strong>, influenciada por genética, sexo e hormônios</li>
  <li><strong>Abdominais fortalecem o músculo</strong>, mas não escolhem a gordura que será usada</li>
  <li><strong>A gordura subcutânea da barriga costuma ser das últimas a ceder</strong>, o que frustra quem olha só o espelho</li>
</ul>
<p>Depois de uma perda grande, pode sobrar pele e flacidez na região. Isso não é gordura e não responde ao medicamento.</p>

<h2>Como acompanhar: bioimpedância e cintura</h2>
<p>A balança não diferencia gordura, músculo e água. Duas medidas simples mostram melhor o que está acontecendo:</p>
<ul>
  <li><strong>Circunferência da cintura:</strong> medida com fita, sempre no mesmo ponto e nas mesmas condições. Ver a medida cair ao longo dos meses é um bom sinal de redução da gordura abdominal</li>
  <li><strong>Bioimpedância:</strong> estima a gordura corporal, a massa muscular e um nível de gordura visceral. O valor é uma estimativa, e o que importa é a tendência entre um exame e outro</li>
</ul>
<p>Veja <a href="/blog/gordura-visceral-niveis-na-bioimpedancia">os níveis de gordura visceral na bioimpedância</a>.</p>

<h2>O que ajuda a perder gordura e não músculo</h2>
<ul>
  <li>Proteína em todas as refeições, mesmo com pouca fome</li>
  <li>Treino de força pelo menos duas vezes por semana</li>
  <li>Atividade aeróbica regular</li>
  <li>Sono adequado e menos álcool, que favorece o acúmulo de gordura abdominal</li>
  <li>Ritmo de perda que permita comer bem</li>
</ul>

<h2>Quando falar com a médica</h2>
<ul>
  <li>O peso cai, mas a cintura e a gordura na bioimpedância não mudam</li>
  <li>A massa muscular está caindo de um exame para outro</li>
  <li>Você está comendo muito pouco ou pulando refeições</li>
  <li>Surgiu dor forte e persistente na barriga: procure atendimento</li>
</ul>
<p>A meta do tratamento não é só pesar menos. É ter menos gordura visceral, com músculo preservado.</p>
${FECHO}
`,
  },
  {
    slug: 'vale-a-pena-emagrecer-com-mounjaro',
    num: 95,
    title: 'Vale a Pena Emagrecer com Mounjaro? Prós e Contras',
    shortTitle: 'Vale a Pena Emagrecer com Mounjaro?',
    intro: 'Depende de quem pergunta. Veja os pontos a favor, os pontos contra, para quem o Mounjaro costuma fazer sentido e para quem não é o melhor caminho.',
    category: 'Medicamentos',
    readTime: '6 min',
    date: 'Novembro 2026',
    metaDesc: 'Vale a pena para quem tem indicação: IMC a partir de 30, ou 27 com doença associada, e disposição para tratar em longo prazo. Veja prós, contras e cuidados.',
    related: ['bariatrica-ou-mounjaro-como-se-decide', 'quem-nao-pode-tomar-mounjaro', 'parar-o-mounjaro-o-peso-volta', 'efeitos-colaterais-mounjaro-tirzepatida'],
    faq: [
      { q: 'Vale a pena emagrecer com Mounjaro?', a: 'Costuma fazer sentido para quem tem indicação médica, não tem contraindicações e está disposto a manter alimentação, atividade física e acompanhamento. A decisão é individual e tomada em consulta.' },
      { q: 'Quais são as vantagens do Mounjaro?', a: 'Nos estudos, a perda média de peso foi alta, entre 15% e 20,9% em 72 semanas conforme a dose, com melhora de glicose, pressão e cintura. A aplicação é semanal. São médias de grupo, não promessa individual.' },
      { q: 'Quais são as desvantagens?', a: 'Efeitos digestivos, principalmente no início, necessidade de uso prolongado, tendência de o peso voltar ao parar, risco de perder músculo sem os cuidados certos e o custo.' },
      { q: 'Para quem o Mounjaro é indicado?', a: 'No tratamento do peso, para adultos com IMC a partir de 30, ou a partir de 27 com pelo menos uma condição associada ao peso, junto com dieta e atividade física.' },
      { q: 'Vale a pena para perder poucos quilos?', a: 'Sem obesidade ou sobrepeso com condição associada, não há indicação em bula. Nesses casos os riscos e o custo tendem a não compensar.' },
      { q: 'Quem não deve usar?', a: 'Gestantes, pessoas com alergia à substância e quem tem histórico de alguns tumores de tireoide. Pancreatite e doença da vesícula pedem avaliação cuidadosa.' },
    ],
    content: `
<div class="resposta"><strong>Resposta rápida:</strong> costuma valer a pena para quem tem <strong>indicação médica</strong> (IMC a partir de 30, ou a partir de 27 com doença associada), não tem contraindicações e aceita os <strong>combinados</strong>: comer bem, treinar e tratar em longo prazo. Não é o melhor caminho para quem busca um atalho rápido. A decisão é tomada em consulta.</div>
<p>A pergunta é boa, porque obriga a olhar os dois lados. O Mounjaro (tirzepatida) é um recurso potente, e justamente por isso merece uma decisão bem pensada.</p>

<h2>Mounjaro vale a pena? Prós e contras lado a lado</h2>
<table>
  <thead><tr><th>Pontos a favor</th><th>Pontos contra</th></tr></thead>
  <tbody>
    <tr><td>Perda média de 15% a 20,9% do peso em 72 semanas no estudo SURMOUNT-1, conforme a dose</td><td>É média de grupo. A resposta individual varia e não é garantida</td></tr>
    <tr><td>Menos fome e mais saciedade, o que torna a mudança alimentar possível</td><td>Náusea, diarreia, constipação e outros efeitos digestivos, principalmente no início</td></tr>
    <tr><td>Melhora de glicose, pressão e cintura junto com o peso</td><td>Alertas de bula: pancreatite, vesícula, desidratação e alerta de classe para tireoide</td></tr>
    <tr><td>Uma aplicação por semana</td><td>Tratamento de longo prazo. Ao parar, o peso tende a voltar em parte</td></tr>
    <tr><td>Dose ajustável, em degraus</td><td>Risco de perder músculo se a pessoa come pouco e não treina</td></tr>
    <tr><td>Acompanhamento médico estruturado</td><td>Custo mantido por muitos meses</td></tr>
  </tbody>
</table>

<h2>Para quem emagrecer com Mounjaro faz sentido</h2>
<ul>
  <li>Adultos com <strong>obesidade</strong> (IMC a partir de 30)</li>
  <li>Adultos com <strong>sobrepeso</strong> (IMC a partir de 27) e pelo menos uma condição associada, como pressão alta, pré-diabetes ou gordura no fígado</li>
  <li>Quem já tentou mudar alimentação e rotina e não conseguiu manter o resultado</li>
  <li>Quem entende que é um tratamento, com consultas, exames e ajustes</li>
  <li>Quem consegue se planejar para o uso prolongado</li>
</ul>
${PRATICA('o Mounjaro tem sido um ótimo recurso no tratamento da obesidade e do sobrepeso, mas depende de dois combinados: comer bem mesmo com pouca fome, para nutrir o corpo, e fazer atividade física. Sem isso, não é o ideal. Em quem tem sarcopenia (pouca massa muscular), prefiro esperar a paciente firmar a atividade física antes de começar. Em quem tem pedra na vesícula, o ideal é resolver a vesícula antes, ou decidir junto com a paciente e o gastroenterologista, pesando riscos e benefícios.')}
<!--CTA-->

<h2>Para quem o Mounjaro não é o melhor caminho</h2>
<ul>
  <li><strong>Quem quer perder poucos quilos por estética</strong>, sem indicação pela bula</li>
  <li><strong>Gestantes</strong> e quem planeja engravidar em breve</li>
  <li><strong>Quem tem contraindicação</strong> ou situação de cuidado, como histórico de alguns tumores de tireoide ou de pancreatite</li>
  <li><strong>Quem pretende usar por pouco tempo</strong> e parar sem plano de manutenção</li>
  <li><strong>Quem não pretende ajustar alimentação e atividade física</strong></li>
  <li><strong>Quem pensa em comprar sem receita</strong> ou de fonte sem registro</li>
</ul>
<p>Veja a lista completa em <a href="/blog/quem-nao-pode-tomar-mounjaro">quem não pode tomar Mounjaro</a>.</p>

<h2>O que pesa contra: efeitos colaterais e reganho</h2>
<p>Os efeitos digestivos são os mais comuns e tendem a diminuir com as semanas. A subida gradual da dose existe para isso. Usualmente, conforme a bula, o tratamento inicia com 2,5 mg por 4 semanas e sobe 2,5 mg a cada 4 semanas no mínimo, até 15 mg. Cada caso é ajustado em consulta.</p>
<p>O reganho é o outro ponto. No estudo SURMOUNT-4, quem parou recuperou em média 14% do peso em 52 semanas, enquanto quem continuou perdeu mais 5,5%. Vale entrar no tratamento já sabendo disso. Veja <a href="/blog/parar-o-mounjaro-o-peso-volta">o que acontece ao parar</a>.</p>

<h2>Vale mais a pena que dieta ou cirurgia?</h2>
<p>Não são opções que se excluem. O medicamento funciona junto com alimentação e exercício, não no lugar deles. Em casos de obesidade mais grave, a cirurgia bariátrica continua sendo uma alternativa com resultados consistentes. Veja <a href="/blog/bariatrica-ou-mounjaro-como-se-decide">como se decide entre bariátrica e Mounjaro</a>.</p>

<h2>Perguntas para responder antes de começar</h2>
<ul>
  <li>Tenho indicação médica pelo meu peso e pela minha saúde?</li>
  <li>Estou disposta a comer proteína e treinar força, mesmo sem fome?</li>
  <li>Consigo manter consultas e exames regulares?</li>
  <li>Tenho um plano para depois que o peso estabilizar?</li>
</ul>

<h2>Sinais de alerta durante o uso</h2>
<ul>
  <li>Dor forte e persistente na barriga, que pode ir para as costas</li>
  <li>Vômitos que não param ou sinais de desidratação</li>
  <li>Pele ou olhos amarelados</li>
  <li>Fraqueza intensa, por comer muito pouco</li>
</ul>
<p>Nesses casos, procure atendimento e avise a médica.</p>
${FECHO}
`,
  },
]
