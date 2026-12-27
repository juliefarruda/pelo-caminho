// Glossário: palavra tocável no texto (só a primeira vez em cada tela) e a lista completa. Carregado por último.
// [nome, variações (regex), explicação, referência no livro de Kardec]
const GRUPOS_G={jesus:"Tempo de Jesus",esp:"Espiritismo",serie:"Série"};
const GLOSSARIO={
jesus:[
["Apóstolo","apóstolos?","“Enviado”. São os doze que Jesus escolheu e mandou anunciar o que aprenderam."],
["Bem-aventurança","bem-aventuranças?|bem-aventurados?","“Bem-aventurado” é feliz, abençoado. As bem-aventuranças são as frases que abrem o Sermão do Monte."],
["Blasfêmia","blasfêmias?","Falar de um jeito que ofende a Deus. Era uma acusação muito grave."],
["Centurião","centurião|centuriões","Oficial do exército romano que comandava cerca de cem soldados."],
["Cristo e Messias","Messias|Cristo","“Ungido”, o escolhido de Deus que o povo esperava. Messias vem do hebraico e Cristo, do grego."],
["Decápole","Decápole","Região de dez cidades de cultura grega, a leste do lago, onde a maioria não era judia."],
["Dízimo","dízimos?","A décima parte da colheita ou da renda, entregue como oferta."],
["Discípulo","discípulos?|discípulas?","Quem segue um mestre para aprender com ele."],
["Escriba","escribas?","Estudioso que copiava, ensinava e interpretava a Lei.","g:Escribas"],
["Fariseu","fariseus?","Grupo religioso judaico muito atento à Lei e às tradições.","g:Fariseus"],
["Festa da Dedicação","Dedicação|Hanukkah|Chanucá","Lembra a nova consagração do templo. Os judeus a chamam de Hanukkah."],
["Festa dos Tabernáculos","Tabernáculos|Sucot|Sukkot","Festa da colheita, em que se morava alguns dias em cabanas para lembrar a travessia do deserto."],
["Gentio","gentios?","Quem não era judeu."],
["Impuro","impur[oa]s?|impureza","Quem, pela Lei, não podia participar do culto até se purificar. Não quer dizer pessoa má."],
["Lei","Lei de Moisés|Torá|a Lei(?= )","Os ensinamentos recebidos por Moisés, nos cinco primeiros livros da Bíblia. Em hebraico, Torá."],
["Lepra","lepra|leprosos?","Nome dado a várias doenças de pele. O doente tinha de viver afastado."],
["Parábola","parábolas?","História simples que ensina algo maior."],
["Páscoa","Páscoa|Pessach","A grande festa judaica que lembra a saída do povo da escravidão no Egito."],
["Pretor","pretor","Magistrado romano, uma autoridade que julgava e mantinha a ordem."],
["Profeta","profetas?","Quem fala ao povo em nome de Deus."],
["Publicano","publicanos?","Cobrador de impostos para Roma. Era malvisto.","g:Publicanos"],
["Purificação","purificação|purificar","Lavar-se ou cumprir um rito para voltar a poder participar do culto."],
["Sábado","sábado|Shabat","O dia de descanso dos judeus, do pôr do sol de sexta ao pôr do sol de sábado."],
["Saduceu","saduceus?","Grupo ligado aos sacerdotes, que não acreditava em vida depois da morte.","g:Saduceus"],
["Samaritano","samaritan[oa]s?","Povo da Samaria. Judeus e samaritanos se evitavam por divergências religiosas antigas.","g:Samaritanos"],
["Sinagoga","sinagogas?","Casa de reunião dos judeus, para rezar e estudar as Escrituras.","g:Sinagoga"],
["Sinédrio","Sinédrio","O conselho e tribunal mais alto dos judeus, em Jerusalém."],
["Sumo sacerdote","sumo sacerdote","O sacerdote que chefiava o templo e presidia o Sinédrio."],
["Talento","talentos?","Uma soma enorme de dinheiro, igual a muitos anos de salário."],
["Templo","templo","O lugar sagrado em Jerusalém, onde se faziam os sacrifícios. Havia um só."],
["Tetrarca","tetrarca","Governante de uma parte de um território, abaixo de Roma. Herodes Antipas era um."],
["Unção","unção|ungido|ungiu|ungir","Passar óleo ou perfume em alguém, como sinal de honra, de escolha ou de cuidado."],
["Zelote","zelotes?","Quem tinha zelo ardente pela Lei. O nome ficou ligado à revolta contra Roma."]],
esp:[
["Caridade","caridade","Para Kardec, vai além de dar esmola: é benevolência, compreensão com os erros alheios e perdão."],
["Consolador","consolador prometido|outro consolador|Consolador","O que Jesus prometeu enviar. Kardec entende que o Espiritismo cumpre essa promessa.","6.4"],
["Desencarnar","desencarn[a-zç]+","Morrer: o Espírito deixa o corpo e continua vivendo."],
["Encarnação","encarnação|encarnações|encarnado","A vida do Espírito num corpo."],
["Espírito","Espíritos?(?! Santo)","No Espiritismo, o ser que pensa, que existe antes do corpo e continua depois dele."],
["Expiação","expiação|expiações","Sofrimento ligado a uma falta anterior, que ajuda o Espírito a repará-la."],
["Fluidos","fluidos?","Para Kardec, elementos invisíveis por meio dos quais os Espíritos agem."],
["Indulgência","indulgência","Olhar as falhas dos outros com compreensão, sem pressa de condenar."],
["Magnetismo","magnetismo","No tempo de Kardec, a ideia de uma força que passa de uma pessoa a outra, usada para aliviar doentes."],
["Médium","médiuns|médium|mediunidade","Quem serve de intermediário entre os Espíritos e as pessoas."],
["Obsessão","obsessão|obsessões","A ação insistente de um Espírito mau sobre alguém.","28.81"],
["Perispírito","perispírito","O envoltório sutil que liga o Espírito ao corpo."],
["Prova","(?<=uma )prova(?= que o Espírito)|provas e expiações","Dificuldade pela qual o Espírito passa para aprender e crescer."],
["Reencarnação","reencarnação|reencarnar","Voltar a viver na Terra, em um novo corpo.","4.6"]],
serie:[
["Abba","Abba","Jeito carinhoso de dizer “pai”."],
["Adonai","Adonai","“Meu Senhor”. Os judeus dizem assim para não pronunciar o nome de Deus."],
["Big James","Big James","Apelido de Tiago, irmão de João, para não confundir com o outro Tiago."],
["Little James","Little James","Apelido do outro Tiago, o filho de Alfeu."],
["Lilith","Lilith","Nome que Maria Madalena usa na série antes de ser libertada. Não está na Bíblia."],
["Quintus","Quintus","Autoridade romana de Cafarnaum criada pela série."],
["Gaio","Gaio|Gaius","Oficial romano que ganha história própria na série."],
["Rabi","rabi|rabino","“Meu mestre”. Forma respeitosa de chamar quem ensina."],
["Shalom","shalom","“Paz”. Serve como cumprimento e despedida."],
["Zee","Zee","Apelido de Simão, o zelote, na série."]]};

const TERMOS_G=Object.entries(GLOSSARIO).flatMap(([g,l])=>l.map(([nome,re,def,kardec])=>({g,nome,def,kardec,re:new RegExp(`(?<![\\p{L}-])(?:${re})(?![\\p{L}-])`,"iu")})));
// maiúscula importa: "lei" comum não é a Lei, "templo" sim em qualquer caixa
TERMOS_G.filter(t=>["Lei","Espírito","Consolador"].includes(t.nome)).forEach(t=>t.re=new RegExp(t.re.source,"u"));

document.head.insertAdjacentHTML("beforeend",`<style>
.termo{text-decoration:underline dotted 2px #8a8a8a;text-underline-offset:4px;cursor:pointer;border-radius:3px}
#gl{position:fixed;inset:auto;margin:0;border:0;width:min(340px,calc(100vw - 24px));max-height:70dvh;overflow:auto;padding:16px 18px;border-radius:18px;background:#fff;color:var(--preto);box-shadow:0 0 0 1px #00000014,0 18px 44px -12px #00000059}
#gl h2{font-size:1.125rem;margin:6px 0 4px}
#gl h3,.g-item h4{margin:12px 0 6px;font-size:.75rem;color:var(--cinza);font-weight:500}
.g-onde{display:flex;flex-wrap:wrap;gap:6px}
.g-onde button{border-radius:7px;padding:5px 9px;background:#f0f0f0;font-size:.8125rem;text-align:left}
#gl .g-link{margin-top:12px}
.guia[data-tela=glossario]{display:block;overflow:auto}
.g-barra{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0}
.g-barra input{height:38px;width:min(320px,100%);border:0;border-radius:10px;box-shadow:var(--sombra);padding:0 13px;font:inherit;background:#fff}
.g-grupo h3{margin:22px 0 10px}
.g-grade{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(300px,100%),1fr));gap:12px;align-items:start}
.g-item{background:#fff;border-radius:16px;box-shadow:var(--sombra);padding:14px 16px}
.g-item h4{margin:0 0 4px;font-size:1rem;color:var(--preto);font-weight:600}
.g-item details{margin-top:10px;font-size:.875rem}.g-item summary{margin:0 0 6px;font-size:.8125rem;color:var(--cinza)}
.g-item .elo{margin-top:8px}
@media (max-width:600px){
  #gl{inset:auto 0 0;width:100%;max-width:100%;border-radius:22px 22px 0 0;padding-bottom:calc(20px + env(safe-area-inset-bottom))}
  #gl::backdrop{background:#0004}
  .dir [data-livro=glossario]{--ic:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.7' stroke-linecap='round' stroke-linejoin='round'><path d='M3 18l5-12 5 12M5 14h6M15 8h6l-6 8h6'/></svg>")}
}
</style>`);

/* onde a palavra aparece nos episódios */
let textos;
function ondeAparece(t){
  textos??=Object.values(TEMPS).flat().map(k=>{const c=CENAS[k],e=episodio(c);
    return [k,JSON.stringify([c.nome,RESUMO[k],c.versos,c.serie,c.curio,c.kardec,e?.cenas,e?.temas,K_EXPLICA[k]])]});
  return textos.filter(([,s])=>t.re.test(s)).map(([k])=>k);
}
const rotuloEp=k=>{const n=+temporadaDe(k);return `T${n} · Ep. ${TEMPS[n].indexOf(k)+1}`};
const botoesEp=ks=>`<div class="g-onde">${ks.map(k=>`<button type="button" data-gk="${k}">${rotuloEp(k)} · ${CENAS[k].nome}</button>`).join("")}</div>`;
const noLivro=t=>t.kardec?`<p class="g-link">${linkK(t.kardec,"Como Kardec explica")}</p>`:"";

/* a explicação que abre ao tocar */
const gl=document.createElement("div");gl.id="gl";gl.popover="auto";gl.setAttribute("role","dialog");document.body.append(gl);
const aberto_gl=()=>gl.matches(":popover-open");
const fecharG=()=>{if(aberto_gl())gl.hidePopover()};
function mostrar(el){
  const t=TERMOS_G[+el.dataset.g],ks=ondeAparece(t).filter(k=>k!==(aberto?atual:""));
  gl.setAttribute("aria-label",t.nome);
  gl.innerHTML=`<span class="pill">${GRUPOS_G[t.g]}</span><h2>${t.nome}</h2><p>${t.def}</p>${noLivro(t)}
    ${ks.length?`<h3>Também aparece em</h3>${botoesEp(ks.slice(0,4))}`:""}<p class="g-link"><button type="button" class="elo" data-gtodos="${t.nome}">Ver o glossário inteiro</button></p>`;
  fecharG();gl.style.cssText="";gl.showPopover();
  if(innerWidth>600){
    const r=el.getBoundingClientRect(),h=gl.offsetHeight;
    gl.style.left=Math.max(12,Math.min(r.left,innerWidth-gl.offsetWidth-12))+"px";
    gl.style.top=(r.bottom+8+h<innerHeight?r.bottom+8:Math.max(12,r.top-8-h))+"px";
  }
}
function irPara(k){
  fecharG();
  if(tela)sair("serie");else if(modo!=="serie"){fechar();montar("serie")}
  abrir(k);
}

/* a lista completa */
const semAcento=s=>s.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase();
function abrirGlossario(busca=""){
  fecharG();fechar();tela="glossario";
  document.body.classList.add("no-guia");guia.hidden=false;guia.dataset.tela="glossario";semModo();
  guia.innerHTML=`<div class="cabeca"><h1>Glossário</h1><p class="sub">${TERMOS_G.length} palavras explicadas. No texto, toque nas que têm pontilhado.</p></div>
    <div class="g-barra"><input type="search" id="g-busca" placeholder="Procurar uma palavra" aria-label="Procurar uma palavra" autocomplete="off">
    <div class="seg" id="g-filtro" role="group" aria-label="Assunto">${[["","Tudo"],...Object.entries(GRUPOS_G)].map(([g,n])=>`<button type="button" data-gf="${g}">${n}</button>`).join("")}</div></div>
    ${Object.entries(GRUPOS_G).map(([g,n])=>`<section class="g-grupo" data-gg="${g}"><h3>${n}</h3><div class="g-grade">${TERMOS_G.filter(t=>t.g===g).sort((a,b)=>a.nome.localeCompare(b.nome,"pt")).map(t=>{const ks=ondeAparece(t);
      return `<article class="g-item" data-nome="${semAcento(t.nome)}"><h4>${t.nome}</h4><p>${t.def}</p>${noLivro(t)}${ks.length?`<details><summary>Onde aparece (${ks.length})</summary>${botoesEp(ks)}</details>`:""}</article>`}).join("")}</div></section>`).join("")}
    <p class="sub" id="g-nada" role="status" hidden>Nenhuma palavra encontrada.</p>`;
  let grupo="";
  const campo=$("#g-busca"),filtrar=()=>{
    const q=semAcento(campo.value.trim());let total=0;
    guia.querySelectorAll(".g-grupo").forEach(s=>{let n=0;
      s.querySelectorAll(".g-item").forEach(i=>{i.hidden=!i.dataset.nome.includes(q);if(!i.hidden)n++});
      s.hidden=!n||(!!grupo&&s.dataset.gg!==grupo);if(!s.hidden)total+=n});
    $("#g-nada").hidden=!!total;
  };
  campo.value=busca;campo.oninput=filtrar;filtrar();
  $("#g-filtro").onclick=e=>{const b=e.target.closest("[data-gf]");if(!b)return;grupo=b.dataset.gf;pilula($("#g-filtro"),b);filtrar()};
  pilula($("#g-filtro"),$("#g-filtro button"));
  guia.scrollTop=0;scrollTo(0,0);marcar();
}
$(".dir").insertAdjacentHTML("beforeend",'<button type="button" class="bt" data-livro="glossario">Glossário</button>');
$(".dir [data-livro=glossario]").onclick=()=>abrirGlossario();

/* marca as palavras no texto que estiver na tela */
const FORA="button,a,summary,h1,h2,h3,h4,.pill,textarea,input,svg,nav,figure,.cabeca,.legenda,.fontes,.olho,.info,.termo,.g-item";
function marcarTermos(raiz){
  const andar=document.createTreeWalker(raiz,NodeFilter.SHOW_TEXT),nos=[];
  while(andar.nextNode())if(andar.currentNode.nodeValue.trim()&&!andar.currentNode.parentElement.closest(FORA))nos.push(andar.currentNode);
  // cada bloco que abre e fecha conta como uma tela própria
  const tela_de=el=>el.closest("details")||raiz,vistos=new Map();
  const usados=a=>vistos.get(a)||vistos.set(a,new Set()).get(a);
  raiz.querySelectorAll(".termo[data-g]").forEach(x=>usados(tela_de(x)).add(+x.dataset.g));
  nos.forEach(no=>{
    const ja=usados(tela_de(no.parentElement));
    let resto=no;
    while(resto){
      let achado;
      TERMOS_G.forEach((t,i)=>{if(ja.has(i))return;const m=t.re.exec(resto.nodeValue);if(m&&(!achado||m.index<achado.m.index))achado={i,m}});
      if(!achado)break;
      const palavra=resto.splitText(achado.m.index),depois=palavra.splitText(achado.m[0].length);
      const s=document.createElement("span");s.className="termo";s.dataset.g=achado.i;s.tabIndex=0;s.setAttribute("role","button");s.setAttribute("aria-haspopup","dialog");
      palavra.replaceWith(s);s.append(palavra);ja.add(achado.i);resto=depois;
    }
  });
}
const olho=new MutationObserver(()=>{marcarTermos(corpo);if(tela!=="glossario")marcarTermos(guia);olho.takeRecords()});
const vigiar=()=>[corpo,guia].forEach(r=>olho.observe(r,{childList:true,subtree:true}));
vigiar();marcarTermos(corpo);olho.takeRecords();

addEventListener("click",e=>{
  if(e.target.closest("#gl [data-kardec]"))return fecharG();
  const t=e.target.closest(".termo[data-g]");
  if(t){e.preventDefault();e.stopPropagation();mostrar(t)}
},true);
// tocar na explicação não pode fechar o episódio que está atrás
gl.addEventListener("click",e=>{
  e.stopPropagation();
  const k=e.target.closest("[data-gk]"),todos=e.target.closest("[data-gtodos]");
  if(k)irPara(k.dataset.gk);else if(todos)abrirGlossario(todos.dataset.gtodos);
});
guia.addEventListener("click",e=>{const k=e.target.closest("[data-gk]");if(k){e.stopPropagation();irPara(k.dataset.gk)}});
addEventListener("keydown",e=>{
  if(e.target.matches(".termo[data-g]")&&(e.key==="Enter"||e.key===" ")){e.preventDefault();e.stopPropagation();mostrar(e.target)}
  else if(aberto_gl()||e.target.matches("#g-busca"))e.stopPropagation();
},true);
addEventListener("scroll",e=>{if(innerWidth>600&&e.target!==gl)fecharG()},true);
