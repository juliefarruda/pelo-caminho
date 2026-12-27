// Camada didática: Evangelho na íntegra, cena a cena e "A fundo". Os dados dos episódios vêm de dados.js.
const TERMOS={
"discípulos":"Quem segue um mestre para aprender com ele.",
"metretas":"Medida antiga de líquidos. Cada uma tinha perto de 40 litros.",
"purificação":"O costume judaico de lavar as mãos e os utensílios antes de comer.",
"mestre do banquete":"Quem cuidava da comida e da bebida na festa.",
"fariseu":"Membro de um grupo religioso judaico muito atento à lei.",
"parábola":"História simples que ensina algo maior."};
const explica=t=>Object.keys(TERMOS).reduce((s,k)=>s.replace(k,`<button type="button" class="termo" data-t="${k}" aria-expanded="false">${k}</button>`),t);
const ETIQUETA={ok:"No texto",dif:"Diferente",cri:"Criado pela série"};
const versos=(lista,de=1)=>lista.map((v,i)=>`<p class="verso"><sup>${i+de}</sup>${explica(v)}</p>`).join("");
const parte=(titulo,ajuda,miolo)=>`<section><h3>${titulo}</h3>${ajuda?`<p class="ajuda">${ajuda}</p>`:""}${miolo}</section>`;
const linha1=(t,d)=>`<div class="lin"><div><b>${t}</b><span class="sub">${d}</span></div></div>`;

const RESUMO={
madalena:"Maria Madalena aparece entre as mulheres que seguiam Jesus, depois de ter sido libertada do que a atormentava.",
sabado:"Maria recebe amigos para o jantar de sábado, o dia de descanso judaico, e Jesus aparece entre eles. Essa história é da série.",
criancas:"Os discípulos tentam afastar as crianças. Jesus as acolhe e diz que o reino de Deus é de quem é como elas.",
pesca:"Depois de uma noite sem pescar nada, Simão lança as redes a pedido de Jesus e elas quase se rompem.",
cana:"Jesus, sua mãe e os discípulos vão a um casamento na cidade de Caná. No meio da festa o vinho acaba. A pedido de Maria, Jesus transforma água em vinho.",
paralitico:"Jesus cura um leproso. Depois, amigos descem um paralítico pelo telhado, e Jesus perdoa e cura.",
nicodemos:"Um mestre fariseu procura Jesus à noite, e os dois conversam sobre nascer de novo.",
samaritana:"Cansado da viagem, Jesus pede água a uma mulher samaritana junto a um poço e fala da água viva.",
nascimento:"Jesus nasce em Belém, e anjos levam a notícia a pastores que cuidavam do rebanho.",
templo:"Aos 12 anos, Jesus fica em Jerusalém e é encontrado no templo, conversando com os mestres.",
batismo:"Jesus é batizado por João no rio Jordão.",
mateus:"Jesus chama Mateus, um cobrador de impostos, que se levanta e o segue.",
sermao:"Do alto de um monte, Jesus ensina as bem-aventuranças, o Pai-Nosso e como viver.",
paes:"Com cinco pães e dois peixes, uma multidão é alimentada e ainda sobra.",
aguas:"Os discípulos enfrentam o vento no barco, e Jesus vai até eles andando sobre o mar.",
lazaro:"Jesus chora pelo amigo Lázaro e o chama para fora do túmulo.",
entrada:"Jesus entra em Jerusalém montado num jumento, saudado pela multidão.",
ceia:"Na última refeição com os discípulos, Jesus lava os pés deles e deixa um novo mandamento.",
cruz:"Jesus é crucificado, perdoa quem o condena e entrega o espírito.",
ressurreicao:"Maria Madalena chora junto ao túmulo e reconhece Jesus quando ele a chama pelo nome."};
const TRECHO={madalena:"Lucas 8,1-3",criancas:"Marcos 10,13-16",mateus:"Mateus 9,9-13"};
function trecho(ref){
  const m=ref.match(/^(Mateus|Marcos|Lucas|João) (\d+)(?:,(\d+))?(?:(-| a )(\d+)(?:,(\d+))?)?$/);if(!m)return null;
  const [,livro,c1,v1,sinal,n,v2]=m,caps=EVANGELHOS[livro];
  let cf=+c1,vf=v1?+v1:999;
  if(sinal){if(v2){cf=+n;vf=+v2}else if(v1)vf=+n;else{cf=+n;vf=999}}
  const out=[];
  for(let c=+c1;c<=cf;c++)caps[c-1].forEach((t,i)=>{const v=i+1;if(t&&(c>+c1||v>=(+v1||1))&&(c<cf||v<=vf))out.push([+c1===cf?v:`${c},${v}`,t])});
  return out;
}
const doEvangelho={},eco={madalena:["Isaías 43,1","O profeta lembra que Deus chama cada pessoa pelo nome e diz que ela é sua."],sabado:["Mateus 18,20",trecho("Mateus 18,20")[0][1]]};
Object.entries(CENAS).forEach(([k,c])=>{
  const ref=TRECHO[k]||c.ref,v=trecho(ref);
  if(v){c.versos=v;doEvangelho[k]=ref}
});
CENAS.sabado.versos=[["8","O quarto mandamento pede que o sábado seja lembrado e guardado como um dia santo."]];

const COMUM={serie:ABAS.serie};
const versiculos=l=>l.map(v=>`<p class="verso"><sup>${v[0]}</sup>${explica(v[1])}</p>`).join("");
const chave=c=>Object.keys(CENAS).find(k=>CENAS[k]===c);
const TEMP1=[...SERIE];
const episodio=c=>EPISODIOS[chave(c)]||EPISODIOS[TEMP1.indexOf(chave(c))+1];
ABAS.evangelho=c=>{const k=chave(c),ref=doEvangelho[k],e=eco[k];return ""+
  parte("Em poucas palavras","",`<p>${RESUMO[k]}</p>`)+
  (ref?parte("O texto",`${ref}, inteiro. Palavras sublinhadas têm explicação.`,versiculos(c.versos)+`<p class="sub">Bíblia Livre · licença CC BY 3.0 Brasil</p>`)
      :parte("O que a Bíblia diz",c.refv,`<p>${c.versos[0][1]}</p>`))+
  (e?parte("Para ligar os pontos",e[0],`<p>${e[1]}</p>`):"")+
  (k==="cana"?parte("Para entender","",linha1("Onde fica Caná","Um povoado da Galileia, a mesma região de Nazaré.")+linha1("Só João conta","Mateus, Marcos e Lucas não narram este casamento.")+linha1("Por que havia talhas de pedra","Guardavam a água do costume judaico de purificação.")+linha1("Por que o vinho importava","Faltar vinho na festa era uma vergonha para a família do noivo.")):"")};
ABAS.serie=c=>{const e=episodio(c);if(!e)return COMUM.serie(c);return ""+
  parte("Cena a cena",`${c.ep}. São ${e.cenas.length} cenas, na ordem em que aparecem.`,`<dl class="legenda">${Object.entries(ETIQUETA).filter(([t])=>e.cenas.some(s=>s[2]===t)).map(([t,n])=>`<div><dt class="pill ${t}">${n}</dt><dd>${{ok:"está no Evangelho",dif:"a série mudou algo",cri:"a Bíblia não conta"}[t]}</dd></div>`).join("")}</dl><ol class="cenas">${e.cenas.map(s=>`<li><b>${s[0]}</b><p>${explica(s[1])}</p><span class="pill ${s[2]}">${ETIQUETA[s[2]]}</span>${s[3]?` <span class="sub">${s[3]}</span>`:""}</li>`).join("")}</ol>`)+
  (c.pessoas?parte("Quem está na cena","Personagem e quem interpreta.",`<div class="pills">${c.pessoas.map(p=>`<span class="pill">${p}</span>`).join("")}</div>`):"")+
  (c.curio?parte("Curiosidade","",`<p>${c.curio}</p>`):"")};
ABAS.espirita=c=>parte("O que Kardec escreveu","Allan Kardec organizou a doutrina espírita.",`<blockquote class="cit">“${c.kardec[0]}”</blockquote><p class="sub">${c.kardec[1]}</p><p class="explicado">${c.kardec[2]}</p>`);
delete ABAS.diario;
const GRUPOS={serie:["Cenas que a série criou ou mudou","De onde a série tirou a ideia, ou onde ela se afasta do Evangelho."],texto:["Por trás do texto","O que ajuda a entender o Evangelho."],leituras:["Duas leituras","Tradições diferentes leem a mesma cena. Vale comparar."]};
ABAS.alem=c=>{const e=episodio(c),fonte=k=>`<a href="${e.fontes[k][2]}" target="_blank" rel="noopener">${e.fontes[k][0]} ↗</a>`;
  return Object.entries(GRUPOS).map(([g,[t,a]])=>{const temas=e.temas.filter(i=>i[0]===g);return temas.length?parte(t,a,temas.map(i=>`<details class="tema"><summary>${i[1]}</summary>${i[2]}<p class="fontes">Fonte: ${i[3].map(fonte).join(" · ")}</p></details>`).join("")):""}).join("")+
  parte("Todas as fontes","Páginas de fora do site. Abrem em outra aba.",Object.values(e.fontes).map(f=>`<a class="fora" href="${f[2]}" target="_blank" rel="noopener"><b>${f[0]} ↗</b><small>${f[1]}</small></a>`).join(""))};
NOMES.alem="A fundo";
const abasTodas=abasDe;
abasDe=c=>abasTodas(c).filter(a=>a==="alem"?!!episodio(c):true);

corpo.addEventListener("click",e=>{
  const a=e.target.closest("[data-a]");
  if(a){const barra=$(".abas"),topo=$("#miolo").offsetTop-barra.offsetHeight-18;if(painel.scrollTop>topo)painel.scrollTop=topo;return}
  const t=e.target.closest(".termo");if(!t)return;
  const aberta=t.nextElementSibling?.matches(".def");
  if(aberta)t.nextElementSibling.remove();else t.insertAdjacentHTML("afterend",`<span class="def" role="note">${TERMOS[t.dataset.t]}</span>`);
  t.setAttribute("aria-expanded",!aberta);
});


atual="cana";estado();centrar(atual,0);
