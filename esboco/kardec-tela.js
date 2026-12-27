// Ligações escolhidas por nós: "capítulo.item" ou "g:Nome" (glossário da Introdução).
const K_CENAS={madalena:["28.81"],criancas:["8.2","8.3","8.4","8.18"],pesca:["25.1"],paralitico:["26.1","26.2"],nicodemos:["4.5","4.7","4.8"],samaritana:["g:Samaritanos","24.8","24.9"],nascimento:["1.3"],batismo:["4.2","4.3"],mateus:["g:Publicanos","24.11","24.12"],sermao:["5.1","5.2","5.3"],aguas:["19.2"],lazaro:["4.4"],entrada:["2.1","2.4"],ceia:["7.5","7.6"],cruz:["24.18","24.19"],ressurreicao:["2.2","6.4"]};
const K_PESSOAS={jesus:["1.3","6.1"],madalena:["28.81"],pedro:["10.14"],mateus:["g:Publicanos","24.11"],nicodemos:["4.5","g:Fariseus"],samaritana:["g:Samaritanos"],batista:["4.1","4.2","4.3","4.10"]};
const K_LUGARES={cafarnaum:["14.5","14.6"],samaria:["g:Samaritanos","24.8","24.9"],jerusalem:["26.5","26.6","g:Saduceus"],betania:["4.4"]};

const ROMANOS="I II III IV V VI VII VIII IX X XI XII XIII XIV XV XVI XVII XVIII XIX XX XXI XXII XXIII XXIV XXV XXVI XXVII XXVIII".split(" ");
const nomeCap=n=>n?`Capítulo ${ROMANOS[n-1]}`:"Introdução";
const esc=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;");
let capAtual=0;

function trechoK(ref){
  const g=ref.startsWith("g:")&&ref.slice(2);
  const [n,i]=g?[0]:ref.split(".").map(Number);
  const bl=KARDEC[n].blocos;
  const ini=bl.findIndex(b=>g?b[0]==="p"&&b[1].startsWith(g):b[0]==="i"&&b[1]===i);
  if(ini<0)return null;
  const ps=[g?bl[ini][1]:bl[ini][2]];
  for(let j=ini+1;j<bl.length&&bl[j][0]==="p";j++){
    if(g&&!bl[j][1].startsWith("Os "+g.toLowerCase()))break;
    ps.push(bl[j][1]);
  }
  return {n,i,g,ps};
}


// Cenas com explicação escrita por nós antes do texto original.
const K_EXPLICA={nicodemos:{
  pergunta:["Como pode nascer um homem já velho?","Nicodemos, um fariseu (grupo religioso que estudava a Lei), procura Jesus à noite e faz essa pergunta."],
  ideias:[
    ["Nascer de novo é reencarnar","Para Kardec, Jesus confirma a ideia de que se volta a viver na Terra e a põe como condição para ver o reino de Deus.","4.6","k"],
    ["A água representa o corpo","Os antigos viam a água como origem da matéria. Por isso Kardec não toma a água ao pé da letra: “nascer da água e do Espírito” é renascer com corpo e alma.","4.8","k"],
    ["O corpo vem dos pais, o Espírito não","“O que é nascido da carne é carne”: os pais geram o corpo, mas o Espírito não procede deles.","4.8","k"]],
  ler:[["A conversa inteira, como está no livro","4.5"],["Por que Kardec diz que Jesus confirma a ideia","4.6"],["O que é nascer da água e do Espírito","4.7"]]}};

// [título, explicação, "capítulo.item" ou "g:Nome"]; as frases são nossas, conferidas com o trecho.
Object.assign(K_EXPLICA,{
  madalena:{ideias:[["O que Kardec chama de obsessão","A ação insistente de um Espírito mau sobre alguém, da simples influência até a perturbação completa. A prece é o maior auxílio.","28.81","nossa"]]},
  criancas:{ideias:[
    ["A criança é o símbolo da pureza","Pureza de coração anda junto com simplicidade e humildade, sem egoísmo nem orgulho.","8.3","k"],
    ["Mas o Espírito da criança já viveu","A infância é um tempo em que ele fica mais aberto à educação. Por isso os pais têm tanta importância.","8.4","k"],
    ["O chamado vale também para os adultos","Uma mensagem assinada por João Evangelista diz que Jesus chama também os fracos e os que perderam a esperança.","8.18","nossa"]],ler:[["A passagem das crianças, como está no livro","8.2"]]},
  pesca:{ideias:[["Quem pede recebe, quem procura acha","O livro traz a promessa de que o Pai dá coisas boas a quem pede. A ligação com a pesca é nossa.","25.1","nossa"]]},
  paralitico:{ideias:[
    ["O dom de curar veio de graça","Jesus manda curar os doentes. Para Kardec, essa capacidade foi dada por Deus aos discípulos.","26.1","nossa"],
    ["Por isso não se cobra","Não se deve fazer dela comércio nem meio de vida.","26.2","nossa"]]},
  samaritana:{ideias:[
    ["Quem eram os samaritanos","Um povo desprezado pelos judeus por divergência religiosa, embora as crenças tivessem a mesma origem.","g:Samaritanos","nossa"],
    ["Jesus pensava na humanidade toda","Ele pediu aos apóstolos que começassem pelos judeus, que já esperavam o Messias. Os outros povos viriam a seu tempo.","24.9","nossa"]],ler:[["A ordem de não entrar nas cidades samaritanas","24.8"]]},
  nascimento:{ideias:[["Jesus veio completar a lei","Ele não veio destruir a lei de Deus, e sim desenvolvê-la. E ela vale para todos, não para um só povo.","1.3"]]},
  batismo:{ideias:[["João Batista e o profeta Elias","Jesus diz que Elias já veio, e os discípulos entendem que falava de João. Kardec lê isso como reencarnação.","4.3"]],ler:[["O que se dizia sobre quem era Jesus","4.2"]]},
  mateus:{ideias:[
    ["Quem eram os publicanos","Cobradores de impostos. Alguns enriqueciam com abusos, e por isso eram malvistos.","g:Publicanos","nossa"],
    ["Quem precisa de médico é o doente","Jesus se aproxima de quem mais precisa de consolo, e não dos orgulhosos que acham que já sabem tudo.","24.12","nossa"]],ler:[["A refeição na casa de Mateus","24.11"]]},
  sermao:{ideias:[
    ["A promessa olha para a vida futura","Sem ela, dizer que os aflitos serão consolados não faria sentido.","5.3"],
    ["O sofrimento tem uma causa justa","Como Deus é justo, o que parece desigual tem um motivo, que o Espiritismo procura explicar.","5.3"]],ler:[["As bem-aventuranças em Mateus","5.1"],["As bem-aventuranças em Lucas","5.2"]]},
  aguas:{ideias:[["A fé dá força para vencer obstáculos","Kardec fala das “montanhas” que a fé move: dificuldades, preconceitos e egoísmo. Ligar isso a Pedro nas águas é escolha nossa.","19.2"]]},
  lazaro:{ideias:[["Ressurreição e reencarnação não são o mesmo","Reencarnar é voltar em outro corpo. Kardec diz que a palavra ressurreição caberia a Lázaro, mas não a Elias.","4.4"]]},
  entrada:{ideias:[["Um rei de outro tipo","A realeza de Jesus é moral: não vem do poder e continua depois da morte.","2.4"]],ler:[["“Meu reino não é deste mundo”","2.1"]]},
  ceia:{ideias:[["Humildade em vez do primeiro lugar","Quem se faz pequeno é elevado. Kardec liga isso às vidas seguintes: o orgulho leva a posições mais humildes.","7.6"]],ler:[["A parábola dos lugares à mesa","7.5"]]},
  cruz:{ideias:[["O que é tomar a própria cruz","Suportar com coragem as dificuldades que a fé trouxer, sem amaldiçoar quem persegue.","24.19"]],ler:[["O convite de Jesus a segui-lo","24.18"]]},
  ressurreicao:{ideias:[
    ["A vida continua","Para Kardec, a vida futura é o eixo do ensino de Jesus.","2.2"],
    ["O consolador prometido","Jesus prometeu outro consolador. Kardec entende que o Espiritismo cumpre essa promessa.","6.4"]]}
});
const K_EXP_PESSOAS={
  jesus:{ideias:[["Veio completar a lei","Resumida em amar a Deus e ao próximo, e válida para todos.","1.3"],["Um convite a quem está cansado","“Vinde a mim”: o consolo para os aflitos.","6.1"]]},
  madalena:K_EXPLICA.madalena,
  pedro:{ideias:[["Perdoar sem contar","A pergunta sobre quantas vezes perdoar é de Pedro. A resposta, setenta vezes sete, quer dizer sem limite.","10.14"]]},
  mateus:K_EXPLICA.mateus,
  nicodemos:{ideias:[["A conversa com Jesus","É a Nicodemos que Jesus fala em nascer de novo.","4.5"],["Quem eram os fariseus","Um grupo ligado às tradições e a longas discussões sobre o sentido das Escrituras.","g:Fariseus"]]},
  samaritana:{ideias:[K_EXPLICA.samaritana.ideias[0]]},
  batista:{ideias:[["João seria Elias de volta","Jesus diz que Elias já veio. Kardec lê isso como reencarnação.","4.3"],["“Ele mesmo é o Elias”","Jesus diz isso sobre João, e o livro reproduz a passagem.","4.10"]],ler:[["Quem os discípulos diziam que era Jesus","4.1"],["A dúvida de Herodes","4.2"]]}
};
const K_EXP_LUGARES={
  cafarnaum:{ideias:[["A família de Jesus é quem faz a vontade de Deus","Kardec explica que as frases de Jesus que parecem duras precisam ser lidas à luz da lei de amor.","14.6"]],ler:[["“Quem é minha mãe e quem são meus irmãos?”","14.5"]]},
  samaria:K_EXPLICA.samaritana,
  jerusalem:{ideias:[["As coisas sagradas não se vendem","Ao expulsar os mercadores do templo, Jesus condena esse comércio.","26.6"],["Quem eram os saduceus","Um grupo que não acreditava em vida depois da morte.","g:Saduceus"]],ler:[["A expulsão dos mercadores","26.5"]]},
  betania:K_EXPLICA.lazaro
};

const linkK=(ref,texto)=>ref.startsWith("ge:")?linkFora(GENESE,texto):`<button type="button" class="elo" data-kardec="${ref}">${texto}</button>`;
const linkFora=(url,texto)=>`<a class="elo" href="${url}" target="_blank" rel="noopener">${texto} ↗</a>`;
const nomeRef=r=>{if(r.startsWith("g:"))return "Introdução do livro";const ge=r.startsWith("ge:"),[n,i]=r.replace("ge:","").split(".");return `${ge?"A Gênese, c":"C"}${nomeCap(+n).slice(1)}, item ${i}`};

// De onde vem cada ligação. Numa ideia: [título, explicação, ref, origem, citação]; origem "k", "nossa" ou "livro:tema" de O Evangelho Redivivo.
const GENESE="https://www.searadomestre.com.br/download/ge.pdf";
const REDIVIVO={mateus:["II","https://uemmg.org.br/wp-content/uploads/2025/08/WEB-Evangelho-redivivo-Livro-2.pdf"],marcos:["III","https://www.feees.org.br/wp-content/uploads/2022/07/WEB-Evangelho-redivivo-Livro-3.pdf"],joao:["V","https://uemmg.org.br/wp-content/uploads/2025/08/WEB-Evangelho-redivivo-Livro-V.pdf"]};
const etiqueta=o=>o==="k"?'<span class="pill ok">Kardec comenta esta passagem</span>':o==="nossa"?'<span class="pill">Ligação nossa</span>':'<span class="pill cri">Estudo espírita</span>';
const fonteK=(r,o)=>{if(r)return linkK(r,nomeRef(r));const [l,tema]=o.split(":");return linkFora(REDIVIVO[l][1],`O Evangelho Redivivo, livro ${REDIVIVO[l][0]}, tema ${tema} (FEB)`)};
const linkNepe=ref=>{const m=/^(Mateus|Marcos|Lucas|João) (\d+),(\d+)/.exec(ref||"");return m?`<p>${linkFora(`https://search.nepebrasil.org/referencia-espirita?livro=${40+["Mateus","Marcos","Lucas","João"].indexOf(m[1])}&chapter=${m[2]}&verse=${m[3]}`,"Ver outros estudos espíritas desta passagem no NEPE")}</p>`:""};

const explicaK=(e,ref)=>{
  const comOrigem=e.ideias.some(i=>i[3]);
  return (e.pergunta?`<h3>A pergunta da cena</h3><p class="cit">“${e.pergunta[0]}”</p><p class="ajuda">${e.pergunta[1]}</p>`:"")+
  `<h3>${comOrigem?"O olhar espírita":"Como Kardec entende"}</h3>${comOrigem?'<p class="ajuda">A etiqueta diz quem fez a ligação com a cena: o próprio Kardec, um estudo espírita ou nós.</p>':""}${e.ideias.map(([t,d,r,o,cita],i)=>`<div class="caixa">${o?etiqueta(o):""}<p>${e.ideias.length>1?i+1+". ":""}${t}</p><span class="sub">${d}${cita?`<br>Nas palavras dele: “${cita}”`:""}</span><br>${fonteK(r,o)}</div>`).join("")}
  ${comOrigem?linkNepe(ref):'<p class="ajuda">O Evangelho Segundo o Espiritismo. A escolha dos trechos é nossa.</p>'}`+
  (e.ler?`<h3>Ler nas palavras dele</h3>${e.ler.map(([t,r])=>`<p>${linkK(r,t)}</p>`).join("")}`:"");
};

// A Gênese não está inteira no site: explicação primeiro, frase original depois.
const geneseK=(c,titulo)=>`<h3>${titulo}</h3><div class="caixa"><p>${c.kardec[2]}</p></div><p class="ajuda">Nas palavras dele:</p><p class="cit">“${c.kardec[0]}”</p><p class="sub">${c.kardec[1]}</p>`;

ABAS.espirita=c=>{
  const k=Object.keys(CENAS).find(x=>CENAS[x]===c),e=K_EXPLICA[k];
  const extra=c.kardec&&k!=="nicodemos"?geneseK(c,e?"Outra explicação de Kardec":"Como Kardec entende"):"";
  return (e?explicaK(e,c.ref):"")+extra;
};
abasDe=c=>Object.keys(ABAS).filter(a=>a==="serie"?c.serie||c.curio:a==="espirita"?c.kardec||K_CENAS[Object.keys(CENAS).find(k=>CENAS[k]===c)]:a==="alem"?!!episodio(c):true);

const escolherSemK=escolher;
escolher=k=>{
  escolherSemK(k);
  const e=(tela==="pessoas"?K_EXP_PESSOAS:K_EXP_LUGARES)[k];
  if(e)$("#ficha .miolo-ficha").insertAdjacentHTML("beforeend",explicaK(e));
};

function corpoCap(c){
  return c.blocos.map(b=>{
    if(b[0]==="i")return `<p class="livro item" id="it-${b[1]}"><b>${b[1]}.</b> ${esc(b[2])}</p>`;
    if(b[0]==="p")return `<p class="livro">${esc(b[1])}</p>`;
    const esp="INSTRUÇÕES DOS ESPÍRITOS",tem=b[1].startsWith(esp);
    const resto=tem?b[1].slice(esp.length).trim():b[1];
    return (tem?`<p class="marco">${esp}</p>`:"")+(resto?`<h3 class="sub-livro">${esc(resto)}</h3>`:"");
  }).join("");
}

function lerCap(n,alvo){
  capAtual=n;
  const c=KARDEC[n],ficha=$("#ficha");
  const cenas=Object.entries(K_CENAS).filter(([,r])=>r.some(x=>n?x.startsWith(n+"."):x.startsWith("g:"))).map(([k])=>k);
  const passo=(m,t)=>KARDEC[m]?`<button type="button" class="pill" data-cap="${m}">${t}: ${nomeCap(m)}</button>`:"";
  ficha.innerHTML=`<div class="miolo-ficha"><p class="ajuda">${nomeCap(n)}</p><h2>${esc(c.titulo)}</h2>
    ${cenas.length?`<p class="ajuda">Cenas ligadas a este capítulo</p><div class="pills">${cenas.map(k=>`<button type="button" class="pill" data-cena="${k}">${CENAS[k].nome}</button>`).join("")}</div>`:""}
    ${corpoCap(c)}<div class="pills passos">${passo(n-1,"Anterior")}${passo(n+1,"Próximo")}</div></div>`;
  guia.querySelectorAll(".indice [data-cap]").forEach(b=>{const on=+b.dataset.cap===n;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});
  ficha.scrollTop=0;
  const el=alvo&&(typeof alvo==="number"?ficha.querySelector("#it-"+alvo):[...ficha.querySelectorAll(".livro")].find(p=>p.textContent.startsWith(alvo)));
  if(el){el.classList.add("marcado");el.scrollIntoView({block:"start"})}
  else if(innerWidth<=900&&alvo!==null)ficha.scrollIntoView();
}

function abrirKardec(n=capAtual,alvo){
  if(tela!=="kardec"){
    fechar();tela="kardec";
    document.body.classList.add("no-guia");guia.hidden=false;guia.dataset.tela="kardec";
    guia.innerHTML=`<div class="cabeca"><h1>Kardec</h1><p class="sub">O Evangelho Segundo o Espiritismo, na tradução de Guillon Ribeiro. Sem as notas de rodapé.</p></div>
      <nav class="indice" aria-label="Capítulos">${KARDEC.map(c=>`<button type="button" data-cap="${c.n}"><i>${c.n?ROMANOS[c.n-1]:"·"}</i><b>${esc(c.titulo)}</b></button>`).join("")}</nav>
      <article class="ficha" id="ficha"></article>`;
    semModo();
    lerCap(n,alvo===undefined?null:alvo);
  }else lerCap(n,alvo);
}

const semModo=()=>{pilula($("#modos"),null);$("#modos .pilula").style.width="0"};
const marcar=()=>document.querySelectorAll(".dir [data-livro]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.livro===tela));
$(".dir").insertAdjacentHTML("beforeend",'<button type="button" class="bt" data-livro="biblia">Bíblia</button><button type="button" class="bt" data-livro="kardec">Kardec</button>');
$('.dir [data-livro=kardec]').onclick=()=>abrirKardec();
addEventListener("click",()=>setTimeout(marcar),true);
guia.addEventListener("click",e=>{const b=e.target.closest("[data-cap]");if(b)lerCap(+b.dataset.cap)});
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-kardec]");if(!b)return;
  e.stopPropagation();
  const r=b.dataset.kardec;
  if(r.startsWith("g:"))abrirKardec(0,r.slice(2));else{const [n,i]=r.split(".").map(Number);abrirKardec(n,i)}
},true);
