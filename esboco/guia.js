// Telas "Pessoas" e "Lugares". Carregado depois de modelo.js.
// biblia: [frase, referência]; o texto do versículo vem de evangelhos.js
const PESSOAS={
jesus:{nome:"Jesus",papel:"O mestre",ator:"Jonathan Roumie",img:"batismo",grupo:"A família",resumo:"O centro de tudo: os Evangelhos contam o que ele ensinou, fez e viveu.",
 biblia:[["Nasce em Belém.","Lucas 2,4-7"],["É batizado por João no Jordão.","Mateus 3,13-17"],["Anuncia que o reino de Deus está perto.","Marcos 1,14-15"],["Morre na cruz.","Lucas 23,33-46"]],
 serie:"Mostra um Jesus próximo, que ri, trabalha com as mãos e conversa sem pressa. Muitas dessas conversas são criação da série.",
 cenas:["nascimento","templo","batismo","cana","cruz","ressurreicao"]},
maria:{nome:"Maria",papel:"Mãe de Jesus",ator:"Vanessa Benavente",img:"e5",grupo:"A família",resumo:"A mãe. Está no começo da história e ao pé da cruz.",
 biblia:[["O anjo anuncia que ela terá um filho.","Lucas 1,26-38"],["Em Caná, avisa que o vinho acabou.","João 2,1-5"],["Fica junto à cruz.","João 19,25-27"]],
 serie:"Ganha lembranças da infância de Jesus e convive de perto com os discípulos.",cenas:["nascimento","templo","cana"]},
madalena:{nome:"Maria Madalena",papel:"Seguidora de Jesus",ator:"Elizabeth Tabish",img:"e1",grupo:"Quem seguiu",resumo:"Libertada por Jesus, foi a primeira a vê-lo ressuscitado, segundo João. A Bíblia não diz que ela era prostituta.",
 biblia:[["Tinha sido libertada de sete demônios e seguia Jesus.","Lucas 8,1-3"],["Vê a crucificação.","Marcos 15,40"],["Reconhece Jesus quando ele a chama pelo nome.","João 20,11-18"]],
 serie:"Começa atormentada, usando o nome Lilith. A vida dela antes de Jesus é criação da série.",cenas:["madalena","sabado","ressurreicao"]},
pedro:{nome:"Simão Pedro",papel:"Pescador, um dos Doze",ator:"Shahar Isaac",img:"e4",grupo:"Quem seguiu",resumo:"Impulsivo e fiel. Erra feio e é acolhido de novo.",
 biblia:[["É pescador e é chamado junto ao mar.","Mateus 4,18-20"],["Tem sogra, ou seja, foi casado.","Marcos 1,30-31"],["Reconhece Jesus como o Cristo.","Mateus 16,15-18"],["Nega Jesus três vezes.","Lucas 22,54-62"]],
 serie:"Aparece endividado com os impostos de Roma, com a esposa, Éden. A dívida não está no Evangelho.",cenas:["pesca","aguas"]},
andre:{nome:"André",papel:"Irmão de Simão",ator:"Noah James",img:"e4",grupo:"Quem seguiu",resumo:"Seguia João Batista e levou o irmão até Jesus.",
 biblia:[["Ouve João Batista, segue Jesus e chama o irmão.","João 1,35-42"],["Mostra o rapaz dos pães e peixes.","João 6,8-9"]],
 serie:"É ansioso e fala depressa. Esse temperamento é criação da série.",cenas:["pesca","sabado","paes"]},
joao:{nome:"João",papel:"Filho de Zebedeu",ator:"George H. Xanthis",img:"ceia",grupo:"Quem seguiu",resumo:"Pescador e um dos mais próximos. A tradição liga a ele o quarto Evangelho.",
 biblia:[["É chamado enquanto consertava redes.","Marcos 1,19-20"],["Ele e o irmão são apelidados de filhos do trovão.","Marcos 3,17"],["O discípulo amado recebe Maria aos pés da cruz.","João 19,26-27"]],
 serie:"Toma notas do que vê, um jeito de mostrar como a história chegou ao Evangelho.",cenas:["pesca","nicodemos"]},
mateus:{nome:"Mateus",papel:"Cobrador de impostos",ator:"Paras Patel",img:"mateus",grupo:"Quem seguiu",resumo:"Tinha um ofício malvisto e largou tudo ao ser chamado.",
 biblia:[["Levanta-se da coletoria e segue Jesus.","Mateus 9,9"],["Jesus come com cobradores de impostos.","Mateus 9,10-13"],["Está na lista dos Doze.","Mateus 10,2-4"]],
 serie:"É meticuloso, afastado da família e pensado pela equipe como uma pessoa autista. Nada disso está no texto.",cenas:["mateus","sabado"]},
tome:{nome:"Tomé",papel:"Um dos Doze",ator:"Joey Vahedi",img:"e5",grupo:"Quem seguiu",resumo:"Conhecido por duvidar, mas também por querer ir até o fim.",
 biblia:[["Propõe ir com Jesus, mesmo com risco.","João 11,16"],["Pergunta qual é o caminho.","João 14,5-6"],["Só acredita depois de ver.","João 20,24-29"]],
 serie:"Trabalha na festa de Caná. O Evangelho não o coloca lá.",cenas:["cana"]},
nicodemos:{nome:"Nicodemos",papel:"Mestre fariseu",ator:"Erick Avari",img:"e7",grupo:"Encontros",resumo:"Um estudioso que procura Jesus à noite, com perguntas sinceras.",
 biblia:[["Conversa com Jesus sobre nascer de novo.","João 3,1-8"],["Defende que Jesus seja ouvido antes de julgado.","João 7,50-51"],["Leva perfumes para o sepultamento.","João 19,39-40"]],
 serie:"Ganha esposa, fama e um encontro com Maria Madalena antes de conhecer Jesus.",cenas:["nicodemos","madalena","paralitico"]},
samaritana:{nome:"A samaritana",papel:"A mulher do poço",ator:"",img:"e8",grupo:"Encontros",resumo:"Uma mulher de um povo rejeitado, a quem Jesus diz quem é.",
 biblia:[["Jesus lhe pede água.","João 4,7-10"],["Deixa o cântaro e chama a cidade.","João 4,28-30"]],
 serie:"Chama-se Fotina, nome que vem da tradição cristã. João não dá nome a ela.",cenas:["samaritana"]},
batista:{nome:"João Batista",papel:"O profeta do deserto",ator:"",img:"batismo",grupo:"Encontros",resumo:"Prepara o caminho e batiza Jesus.",
 biblia:[["Prega o arrependimento no deserto.","Marcos 1,4-8"],["Batiza Jesus.","Mateus 3,13-17"],["É preso e morto a mando de Herodes.","Marcos 6,17-29"]],
 serie:"É franco e um pouco estranho aos olhos dos outros.",cenas:["batismo"]},
tamar:{nome:"Tamar",papel:"Criada pela série",ator:"Amber Shana Williams",img:"e6",grupo:"Criados pela série",resumo:"Não existe na Bíblia. Dá rosto a quem carregou o paralítico.",
 biblia:[["O texto fala de quatro homens que levam o paralítico, sem nomes.","Marcos 2,3-5"]],
 serie:"Uma estrangeira que vê a cura do leproso e leva o amigo até Jesus.",cenas:["paralitico"]}
};
// pinturas em domínio público (Wikimedia Commons); o rosto recortado fica em imagens/retratos/rosto
const RETRATOS={
jesus:"Heinrich Hofmann, 1889",maria:"Sassoferrato, século XVII",madalena:"Perugino, c. 1500",pedro:"Rubens, c. 1611",
andre:"José de Ribera, c. 1631",joao:"Domenichino, c. 1627",mateus:"Rembrandt, 1661",tome:"Velázquez, c. 1620",
nicodemos:"Fritz von Uhde, c. 1886",samaritana:"Angelica Kauffmann, 1796",batista:"Caravaggio, c. 1604"
};
const retrato=(k,alt="")=>RETRATOS[k]?`<img class="foto" src="imagens/retratos/rosto/${k}.jpg" alt="${alt}" style="--p:50% 25%;--z:1">`:`<i class="inicial" aria-hidden="true">${PESSOAS[k].nome[0]}</i>`;
// xy: longitude, latitude aproximadas
const LUGARES={
cafarnaum:{nome:"Cafarnaum",regiao:"Galileia",xy:[35.575,32.88],lado:"d",resumo:"Cidade de pescadores à beira do lago. Mateus a chama de “sua própria cidade”, a de Jesus.",ref:"Mateus 9,1",cenas:["sabado","paralitico","mateus"],nota:"Na série, a conversa com Nicodemos também acontece aqui."},
mar:{nome:"Mar da Galileia",regiao:"Galileia",xy:[35.59,32.79],lado:"d",resumo:"É um lago de água doce, também chamado de Genesaré ou Tiberíades. Ali se pescava para viver.",ref:"Lucas 5,1-3",cenas:["pesca","sermao","paes","aguas"],nota:"O monte do sermão não é identificado no texto. A tradição o coloca junto ao lago."},
magdala:{nome:"Magdala",regiao:"Galileia",xy:[35.515,32.825],lado:"e",resumo:"Povoado na margem do lago. É de onde vem o nome “Madalena”.",ref:"Lucas 8,1-3",cenas:["madalena"]},
cana:{nome:"Caná",regiao:"Galileia",xy:[35.34,32.77],lado:"e",resumo:"Povoado do primeiro sinal no Evangelho de João.",ref:"João 2,11",cenas:["cana"],nota:"O local exato é incerto: há mais de um sítio candidato."},
nazare:{nome:"Nazaré",regiao:"Galileia",xy:[35.30,32.70],lado:"e",resumo:"Povoado pequeno onde Jesus cresceu. Ao falar na sinagoga de lá, foi rejeitado.",ref:"Lucas 4,16-24",cenas:[]},
samaria:{nome:"Samaria",regiao:"Entre a Galileia e a Judeia",xy:[35.285,32.21],lado:"e",resumo:"Terra dos samaritanos, com quem os judeus evitavam contato. O poço de Jacó fica perto de Sicar.",ref:"João 4,4-6",cenas:["samaritana"]},
jordao:{nome:"Rio Jordão",regiao:"Deserto da Judeia",xy:[35.545,31.84],lado:"d",resumo:"Onde João batizava.",ref:"Marcos 1,4-5",cenas:["batismo","criancas"],nota:"O ponto do batismo e o das crianças são aproximados: o texto fala da região."},
jerusalem:{nome:"Jerusalém",regiao:"Judeia",xy:[35.23,31.78],lado:"e",resumo:"A cidade do templo, para onde se subia nas festas. Ali se passam os últimos dias.",ref:"Lucas 2,41-42",cenas:["templo","nicodemos","entrada","ceia","cruz","ressurreicao"]},
betania:{nome:"Betânia",regiao:"Judeia",xy:[35.262,31.765],lado:"d",resumo:"Aldeia colada a Jerusalém, onde moravam Marta, Maria e Lázaro.",ref:"João 11,18",cenas:["lazaro"]},
belem:{nome:"Belém",regiao:"Judeia",xy:[35.20,31.70],lado:"e",resumo:"A cidade de Davi, onde Jesus nasce.",ref:"Lucas 2,4-7",cenas:["nascimento"]}
};

const geo=([lon,lat])=>[Math.round((lon-34.75)*400),Math.round((33.1-lat)*470)];
const traco=p=>p.map((c,i)=>(i?"L":"M")+geo(c)).join("");
function mapa(){
  const costa=[[35.1,33.1],[35.07,32.92],[34.97,32.83],[34.93,32.6],[34.85,32.3],[34.75,32.05]];
  const rio=[[35.62,33.1],[35.62,32.9],[35.57,32.71],[35.56,32.5],[35.53,32.3],[35.55,32.1],[35.52,31.95],[35.55,31.76]];
  const lago=[[35.56,32.88],[35.6,32.9],[35.64,32.85],[35.65,32.77],[35.6,32.71],[35.56,32.73],[35.55,32.79],[35.52,32.83]];
  const morto=[[35.53,31.76],[35.59,31.73],[35.57,31.55],[35.53,31.35],[35.45,31.35],[35.47,31.55]];
  const nomes=[["Mar Mediterrâneo",[34.76,32.55],"agua"],["GALILEIA",[35.19,32.92],"reg"],["SAMARIA",[35.0,32.3],"reg"],["JUDEIA",[34.93,31.6],"reg"],["Mar Morto",[35.62,31.52],"agua"],["Jordão",[35.6,32.35],"agua"]];
  return `<svg viewBox="0 0 448 835" role="group" aria-label="Mapa aproximado da terra de Jesus">
  <path class="agua-f" d="${traco(costa)}L0,${geo([34.75,32.05])[1]}L0,0Z"/>
  <path class="rio" d="${traco(rio)}"/><path class="agua-f" d="${traco(lago)}Z"/><path class="agua-f" d="${traco(morto)}Z"/>
  ${nomes.map(([n,c,t])=>{const [x,y]=geo(c);return `<text class="${t}" x="${x}" y="${y}">${n}</text>`}).join("")}
  ${Object.entries(LUGARES).map(([k,l])=>{const [x,y]=geo(l.xy),e=l.lado==="e";
    return `<g class="pin" data-lugar="${k}" tabindex="0" role="button" aria-label="${l.nome}"><rect x="${e?x-104:x-10}" y="${y-11}" width="114" height="22"/><circle cx="${x}" cy="${y}" r="6"/><text x="${e?x-12:x+12}" y="${y+4}" text-anchor="${e?"end":"start"}">${l.nome}</text></g>`}).join("")}
  </svg>`;
}

const verso=ref=>(trecho(ref)||[]).map(v=>`<p class="verso"><sup>${v[0]}</sup>${v[1]}</p>`).join("");
const cartas=ks=>`<div class="miniaturas">${ks.map(k=>{const c=CENAS[k];return `<button type="button" data-cena="${k}"><span>${foto(c)}</span><b>${c.nome}</b><small>${c.ref}</small></button>`}).join("")}</div>`;
const escolhido={pessoas:"madalena",lugares:"cafarnaum"};

const fichaPessoa=(p,k)=>`<div class="miolo-ficha"><header class="quem"><div class="moldura"><figure>${retrato(k,RETRATOS[k]?`${p.nome} em pintura de ${RETRATOS[k]}`:"")}</figure><small>${RETRATOS[k]||"Sem pintura: personagem criada pela série"}</small></div><div><h2 tabindex="-1">${p.nome}</h2><div class="pills"><span class="pill">${p.papel}</span>${p.ator?`<span class="pill">Na série: ${p.ator}</span>`:""}</div>
<p class="destaque">${p.resumo}</p></div></header>
<div class="lados"><section><h3><span class="pill ok">Na Bíblia</span></h3><p class="ajuda">Toque numa frase para ler o trecho inteiro.</p>${p.biblia.map(([t,r])=>`<details class="tema"><summary>${t}<small>${r}</small></summary>${verso(r)}</details>`).join("")}</section>
<section><h3><span class="pill cri">Na série</span></h3><p class="ajuda">O que The Chosen mostra ou acrescenta.</p><p>${p.serie}</p></section></div>
<h3>Cenas em que aparece</h3>${cartas(p.cenas)}</div>`;

const fichaLugar=l=>`<div class="miolo-ficha"><h2 tabindex="-1">${l.nome}</h2><div class="pills"><span class="pill">${l.regiao}</span></div>
<p class="destaque">${l.resumo}</p>
<details class="tema"><summary>Ler no Evangelho<small>${l.ref}</small></summary>${verso(l.ref)}</details>
${l.nota?`<p class="ajuda">${l.nota}</p>`:""}
<h3>O que acontece aqui</h3>${l.cenas.length?cartas(l.cenas):`<p class="ajuda">Nenhuma cena da linha do tempo se passa aqui ainda.</p>`}</div>`;

const guia=document.createElement("main");guia.className="guia";guia.hidden=true;
$(".app").append(guia);
let tela="";

function escolher(k){
  escolhido[tela]=k;
  const dados=tela==="pessoas"?PESSOAS:LUGARES,ficha=$("#ficha");
  ficha.innerHTML=(tela==="pessoas"?fichaPessoa:fichaLugar)(dados[k],k);
  guia.querySelectorAll("[data-pessoa],[data-lugar]").forEach(b=>{const on=(b.dataset.pessoa||b.dataset.lugar)===k;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});
  ficha.scrollTop=0;
  anima(ficha,[{opacity:0,transform:"translateY(10px)"},{opacity:1,transform:"none"}],{duration:280});
}

function abrirGuia(t){
  fechar();tela=t;
  document.body.classList.add("no-guia");guia.hidden=false;
  const grupos=[...new Set(Object.values(PESSOAS).map(p=>p.grupo))];
  guia.innerHTML=t==="pessoas"
    ?`<div class="cabeca"><h1>As pessoas da história</h1><p class="sub">Quem é quem, o que vem da Bíblia e o que a série criou.</p></div>
      <nav class="indice" aria-label="Pessoas">${grupos.map(g=>`<h3>${g}</h3>${Object.entries(PESSOAS).filter(([,p])=>p.grupo===g).map(([k,p])=>`<button type="button" data-pessoa="${k}"><span>${retrato(k)}</span><b>${p.nome}<small>${p.papel}</small></b></button>`).join("")}`).join("")}</nav>
      <article class="ficha" id="ficha"></article>`
    :`<div class="cabeca"><h1>Os lugares</h1><p class="sub">Toque num ponto do mapa. As posições são aproximadas.</p></div>
      <div class="mapa">${mapa()}</div><article class="ficha" id="ficha"></article>`;
  guia.dataset.tela=t;
  pilula($("#modos"),$(`#modos [data-m=${t}]`));
  escolher(escolhido[t]);
}

document.querySelectorAll("#modos button:not([data-m])").forEach(b=>{b.dataset.m=b.textContent.toLowerCase();b.disabled=false});
const sair=m=>{tela="";guia.hidden=true;document.body.classList.remove("no-guia");montar(m)};
$("#modos").onclick=e=>{
  const m=e.target.dataset.m;if(!m)return;
  if(m==="pessoas"||m==="lugares"){if(m!==tela)abrirGuia(m)}
  else if(tela)sair(m);else if(m!==modo){fechar();montar(m)}
};
guia.addEventListener("click",e=>{
  const c=e.target.closest("[data-cena]");
  if(c){e.stopPropagation();const k=c.dataset.cena;sair(SERIE.includes(k)?"serie":"evangelho");abrir(k);return}
  const b=e.target.closest("[data-pessoa],[data-lugar]");
  if(!b)return;
  escolher(b.dataset.pessoa||b.dataset.lugar);
  if(innerWidth<=900)$("#ficha").scrollIntoView({behavior:calmo?"auto":"smooth"});
});
guia.addEventListener("keydown",e=>{const p=e.target.closest(".pin");if(p&&(e.key==="Enter"||e.key===" ")){e.preventDefault();escolher(p.dataset.lugar)}});
