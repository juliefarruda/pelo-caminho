// Lembra onde ela parou, faz o "voltar" do celular fechar o episódio e traz de volta do Kardec. Carregado por último.
const salvo=mem.onde;
const temporadaDe=k=>Object.keys(TEMPS).find(n=>TEMPS[n].includes(k));
if(temporadaDe(salvo)){usarTemporada(+temporadaDe(salvo));atual=salvo;montar("serie");centrar(atual,0)}
const estadoSemMemoria=estado;
estado=()=>{estadoSemMemoria();if(modo==="serie"){mem.onde=atual;gravar()}};

let veio=null;
const marcarHistorico=()=>{if(!history.state?.pc)history.pushState({pc:1},"")};
if(history.state?.pc)history.replaceState(null,"");
new MutationObserver(()=>{
  if(document.body.classList.contains("aberto")){veio=null;$("#volta-ep")?.remove();marcarHistorico()}
  else if(!veio&&history.state?.pc)history.back();
}).observe(document.body,{attributes:true,attributeFilter:["class"]});

function voltarAoEpisodio(){
  const {k,m}=veio;veio=null;$("#volta-ep")?.remove();
  sair(m);abrir(k);
}
addEventListener("popstate",()=>{
  if(aberto)fechar();
  else if(veio&&tela==="kardec")voltarAoEpisodio();
});
addEventListener("click",e=>{
  if(!aberto||!e.target.closest("[data-kardec]"))return;
  veio={k:atual,m:modo};
  setTimeout(()=>{
    $("#volta-ep")?.remove();
    document.body.insertAdjacentHTML("beforeend",'<button type="button" class="bt" id="volta-ep">← Voltar ao episódio</button>');
    $("#volta-ep").onclick=ev=>{ev.stopPropagation();voltarAoEpisodio()};
  });
},true);
// saiu do Kardec por outro caminho: o botão deixa de valer
addEventListener("click",()=>setTimeout(()=>{if(veio&&tela!=="kardec"){veio=null;$("#volta-ep")?.remove()}}));
