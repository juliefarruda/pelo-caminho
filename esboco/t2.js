// 2ª temporada e a troca de temporadas. A 6ª entra depois, em t6.js; dados em t2-dados.js. Pinturas: imagens/t2eN.jpg (domínio público, Wikimedia Commons).
// Cada linha da lista: [nome, passagem ou null, lugar, resumo].
const criarTemporada=(n,arte,itens,quando)=>itens.map(([nome,ref,lugar,resumo],i)=>{
  const k="t"+n+"e"+(i+1);
  CENAS[k]={img:k,p:arte[i][1],pintor:arte[i][0],nome,ref:ref||"Criado pela série",lugar,ep:`${n}ª temporada, episódio ${i+1}`,serie:[],
    versos:[[1,resumo]],refv:"Esta história não está no Evangelho."};
  const v=ref&&trecho(ref);
  if(v){CENAS[k].versos=v;doEvangelho[k]=ref}
  RESUMO[k]=resumo;QUANDO[k]=quando;
  return k;
});
// põe as cenas nos capítulos do livro; A Gênese e os estudos ficam de fora, porque não estão no site
const ligarK=ks=>ks.forEach(k=>{const e=K_EXPLICA[k];K_CENAS[k]=[...e.ideias.map(i=>i[2]),...(e.ler||[]).map(l=>l[1])].filter(r=>r&&!r.startsWith("ge:"))});

const ARTE=[["Henryk Siemiradzki","45% 55%"],["James Tissot","30% 65%"],["Pedro Orrente","40% 40%"],["Bartolomé Esteban Murillo","40% 35%"],["Autor não identificado","50% 35%"],["James Tissot","65% 65%"],["James Tissot","40% 30%"],["Cosimo Rosselli","40% 45%"]];
const LISTA2=[
["Fotina e os samaritanos","João 4,39-42","Samaria","Jesus fica na cidade dos samaritanos, e Tiago e João aprendem que ele não veio para castigar."],
["Jesus encontra Natanael","João 1,45-49","Galileia","Filipe apresenta Natanael a Jesus, que o reconhece desde quando estava debaixo da figueira."],
["As curas até tarde da noite","Mateus 4,23-25","Síria","Jesus passa o dia curando, enquanto os discípulos conversam ao redor da fogueira. Maria, mãe de Jesus, lembra o nascimento."],
["A cura no tanque","João 5,5-16","Jerusalém","Jesus cura um homem doente há muitos anos, num sábado, e isso gera crítica."],
["A volta de Maria",null,"Jericó","Maria Madalena se afasta do grupo, e os discípulos saem para procurá-la."],
["O trigo no sábado","Marcos 2,23-28","Galileia","Os discípulos colhem espigas no sábado, e Jesus diz que o sábado foi feito para as pessoas."],
["Jesus é levado a Quintus",null,"Cafarnaum","Jesus é levado aos romanos para ser interrogado. No fim do dia, os discípulos rezam com ele."],
["Antes do Sermão do Monte","Mateus 5,1-12","Galileia","O grupo prepara o lugar, Jesus revisa o que vai dizer, e a multidão chega."]
];
const T2=criarTemporada(2,ARTE,LISTA2,"c. 28");

// O olhar espírita de cada episódio. Frases nossas, conferidas com os trechos citados; a origem de cada ligação está em kardec-tela.js.
Object.assign(K_EXPLICA,{
  t2e1:{ideias:[
    ["A fé pode nascer de quem menos se espera","Foi uma mulher desprezada que levou a cidade até Jesus. O estudo da FEB (Federação Espírita Brasileira) conclui que não se deve menosprezar ninguém.",null,"joao:7"],
    ["Responder com brandura","Tiago e João querem castigar quem os ofendeu. Para Kardec, Jesus faz da brandura e da paciência uma lei, e condena a violência e a cólera.","9.4","nossa"],
    ["Jesus pensava na humanidade toda","Ele começou pelos judeus, que já esperavam o Messias, mas olhava para todos os povos.","24.9","nossa"]],ler:[["Quem eram os samaritanos","g:Samaritanos"]]},
  t2e2:{pergunta:["Pode vir algo bom de Nazaré?","Natanael diz isso a Filipe antes de conhecer Jesus."],ideias:[
    ["Como Jesus viu Natanael de longe","Kardec diz que Jesus tinha “dupla vista” (enxergar com a alma, além dos olhos) e por isso conhecia o íntimo dos que chamava. Ele cita Pedro, André, Tiago, João e Mateus; estender a Natanael é ideia nossa.","ge:15.9","nossa"],
    ["O que cada um procura em Jesus","O estudo da FEB sobre esse chamado se detém na pergunta “Que buscais?”, de João 1,38, e a devolve a cada um de nós.",null,"joao:3"],
    ["Quem busca precisa dar um passo","Kardec aproxima “buscai e achareis” de “ajuda-te, que o céu te ajudará”. Natanael vai ver com os próprios olhos.","25.2","nossa"]],ler:[["Pedi e se vos dará; buscai e achareis","25.1"]]},
  t2e3:{ideias:[
    ["Por que Jesus curava tanto","Para Kardec, ele queria ser útil, e não impressionar os curiosos. Aliviando o sofrimento, conquistava as pessoas pelo coração.","ge:15.27","k","o verdadeiro poder é o daquele que faz o bem"],
    ["Ele ensinava pelo exemplo","O estudo da FEB lembra que Jesus não só falava de amor: estendia as mãos a quem sofria, no corpo e na alma.",null,"mateus:11"],
    ["Ninguém deve dizer “nunca perdoarei”","Na fogueira, Simão jura que não perdoa Mateus. O livro lembra que todos nós também precisamos de perdão.","10.15","nossa"]],ler:[["Vinde a mim, vós que estais aflitos","6.1"]]},
  t2e4:{pergunta:["Tu queres sarar?","É o que Jesus pergunta ao homem doente, junto ao tanque."],ideias:[
    ["A água do tanque tinha uma causa natural","Kardec acha que era uma fonte que jorrava de tempos em tempos e fazia bem a algumas doenças. O povo via nisso a presença de um anjo.","ge:15.22","k"],
    ["Por que curar num sábado","Jesus queria mostrar que a fé verdadeira está nos sentimentos, e não em cumprir regras por fora.","ge:15.23","k","a piedade está nos sentimentos do coração"],
    ["“Não tornes a pecar”: a parte difícil","Kardec entende que a doença daquele homem era uma punição e que ele precisava melhorar. É uma ideia dura, e ele fala deste caso, não de todo doente.","ge:15.22","k"],
    ["Nem toda dor é castigo","O próprio Kardec avisa que nem todo sofrimento vem de uma falta. Muitas vezes é uma prova que o Espírito escolheu para crescer.","5.9","nossa"],
    ["Compaixão antes da regra","O estudo da FEB compara a compaixão de Jesus com a frieza de quem só viu a regra quebrada.",null,"joao:9"]]},
  t2e5:{ideias:[
    ["O que Kardec chama de obsessão","A ação insistente de um Espírito mau sobre alguém. Ajuda a pensar em Caleb e no passado de Maria.","28.81","nossa"],
    ["Jesus procura quem mais precisa","Ele se aproximava principalmente dos que mais precisam de consolo. Por isso manda buscar Maria.","24.12","nossa"]]},
  t2e6:{ideias:[
    ["As regras existem para ajudar","O estudo da FEB traz uma mensagem de Emmanuel (o Espírito que escrevia por Chico Xavier): o sábado representa as convenções. Elas são úteis, mas não podem virar um muro.",null,"marcos:6"],
    ["O sentido importa mais que a forma","Kardec critica a regra seguida com rigor enquanto o principal, melhorar o coração, fica esquecido.","8.10","nossa"],
    ["Jesus não veio destruir a lei","Ele veio cumprir a lei de Deus, dar o verdadeiro sentido dela, e resumiu tudo em amar a Deus e ao próximo.","1.3","nossa"],
    ["Acolher quem errou","Maria volta com vergonha e é perdoada. O livro pede rigor conosco e indulgência (compreensão com as falhas) com os outros.","10.16","nossa"]]},
  t2e7:{ideias:[
    ["O Pai-Nosso resume todos os deveres","Para com Deus, consigo mesmo e com o próximo. O livro o coloca em primeiro lugar entre as preces.","28.2","k"],
    ["Amar os inimigos não é sentir ternura","Kardec explica que ninguém sente por um inimigo o mesmo que por um amigo. Ajuda a pensar em Jesus diante de Quintus.","12.3","nossa"]],ler:[["O Pai-Nosso explicado frase por frase","28.3"],["Amai os vossos inimigos","12.1"]]},
  t2e8:{ideias:[
    ["Pobres de espírito são os humildes","Kardec explica que Jesus não fala de falta de inteligência, e sim de humildade.","7.2","k"],
    ["Os mansos terão a Terra","Um dia, quando a lei do amor valer para todos, o fraco não será mais explorado pelo forte.","9.5","k"],
    ["Tudo cabe em duas virtudes","A moral de Jesus se resume em caridade e humildade, o contrário do egoísmo e do orgulho. Kardec cita as bem-aventuranças para mostrar isso.","15.3","k"]],ler:[["Bem-aventurados os que choram","5.1"],["Bem-aventurados os que têm puro o coração","8.1"],["Bem-aventurados os misericordiosos","10.1"]]}
});
ligarK(T2);

let temporada=1;
const TEMPS={1:[...SERIE],2:T2};
function usarTemporada(n){temporada=n;SERIE.splice(0,SERIE.length,...TEMPS[n])}

const montarT1=montar;
montar=novo=>{
  if(novo==="serie"&&!SERIE.includes(atual))atual=SERIE[0];
  montarT1(novo);
  if(novo!=="serie")return;
  $("#tit").textContent=temporada+"ª temporada";
  const botoes=$("#partes").querySelectorAll("button");
  botoes.forEach((b,i)=>{b.dataset.temp=i+1;b.disabled=!TEMPS[i+1]});
  pilula($("#partes"),botoes[temporada-1]);
};
$("#partes").addEventListener("click",e=>{
  const n=+e.target.dataset.temp;if(!n||n===temporada)return;
  fechar();usarTemporada(n);atual=SERIE[0];montar("serie");
});

// uma cena de outra temporada (vinda das telas Pessoas, Lugares ou Kardec) troca a temporada antes de abrir
const abrirT1=abrir;
abrir=k=>{
  if(!lista().includes(k)){
    const n=Object.keys(TEMPS).find(t=>TEMPS[t].includes(k));
    if(n){fechar();usarTemporada(+n);atual=k;montar("serie")}
  }
  abrirT1(k);
};
const preencherT1=preencher;
preencher=dir=>{preencherT1(dir);if(/^t\de/.test(atual))$("#pular")?.remove()};
montar(modo);
