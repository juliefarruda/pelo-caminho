let onde={l:39,c:0};

function lerBiblia(){
  const [nome,caps]=BIBLIA[onde.l],ficha=$("#ficha");
  const passo=(d,t)=>{
    let l=onde.l,c=onde.c+d;
    if(c<0){if(!l)return "";c=BIBLIA[--l][1].length-1}
    else if(c>=caps.length){if(l===BIBLIA.length-1)return "";l++;c=0}
    return `<button type="button" class="pill" data-l="${l}" data-c="${c}">${t}: ${BIBLIA[l][0]} ${c+1}</button>`;
  };
  ficha.innerHTML=`<div class="miolo-ficha"><h2>${nome}</h2>
    <div class="caps" role="group" aria-label="Capítulos de ${nome}">${caps.map((_,i)=>`<button type="button" data-l="${onde.l}" data-c="${i}" aria-pressed="${i===onde.c}">${i+1}</button>`).join("")}</div>
    <h3>Capítulo ${onde.c+1}</h3>${caps[onde.c].map((v,i)=>`<p class="livro"><sup>${i+1}</sup> ${esc(v)}</p>`).join("")}
    <div class="pills passos">${passo(-1,"Anterior")}${passo(1,"Próximo")}</div></div>`;
  guia.querySelectorAll(".indice button").forEach(b=>{const on=+b.dataset.l===onde.l;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on);if(on)b.scrollIntoView({block:"nearest",inline:"nearest"})});
  ficha.scrollTop=0;
}

function montarBiblia(){
  const lista=(de,ate)=>BIBLIA.slice(de,ate).map(([n],i)=>`<button type="button" data-l="${de+i}" data-c="0"><b>${n}</b></button>`).join("");
  guia.innerHTML=`<div class="cabeca"><h1>Bíblia</h1><p class="sub">Os 66 livros na íntegra. Tradução Bíblia Livre (CC BY 3.0 BR).</p></div>
    <nav class="indice" aria-label="Livros"><h3>Antigo Testamento</h3>${lista(0,39)}<h3>Novo Testamento</h3>${lista(39)}</nav>
    <article class="ficha" id="ficha"></article>`;
  lerBiblia();
}

// O texto é grande: só carrega quando a Bíblia é aberta.
function abrirBiblia(){
  if(tela==="biblia")return;
  fechar();tela="biblia";
  document.body.classList.add("no-guia");guia.hidden=false;guia.dataset.tela="biblia";
  semModo();
  if(typeof BIBLIA!=="undefined")return montarBiblia();
  guia.innerHTML=`<p class="cabeca" role="status">Abrindo a Bíblia…</p>`;
  const s=document.createElement("script");s.src="biblia.js";
  s.onload=()=>{if(tela==="biblia")montarBiblia()};
  s.onerror=()=>{s.remove();tela="";guia.innerHTML=`<p class="cabeca" role="alert">Não consegui abrir a Bíblia. Toque em “Bíblia” para tentar de novo.</p>`};
  document.head.append(s);
}

$('.dir [data-livro=biblia]').onclick=abrirBiblia;
guia.addEventListener("click",e=>{
  const b=e.target.closest("[data-l]");if(!b)return;
  onde={l:+b.dataset.l,c:+b.dataset.c};lerBiblia();
  if(innerWidth<=900)$("#ficha").scrollIntoView();
});
