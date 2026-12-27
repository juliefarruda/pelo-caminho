// Topo enxuto do episódio: episódio, título, passagem e data numa linha, ações pequenas.
document.head.insertAdjacentHTML("beforeend",`<style>
.corpo .olho{margin:0 0 2px;font-size:.75rem;font-weight:600;color:#6b6b6b}
.corpo .info{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:4px 0 10px;font-size:.875rem;color:#555}
.info button{width:28px;height:28px;border:1px solid #ddd;border-radius:50%;background:#fff;color:#555;font:600 .75rem/1 inherit;cursor:pointer}
.info button[aria-expanded=true]{background:#262626;color:#fff}
.corpo details.como:not([open]){display:none}
.corpo .acoes{gap:6px;margin-bottom:12px}
.corpo .acoes #pular{height:40px}
.corpo .acoes .bt:is(#visto,#ouvir){flex:none;width:40px;height:40px;padding:0;justify-content:center}
.corpo .acoes .bt:is(#visto,#ouvir) span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
</style>`);
const preencherComTopo=preencher;
preencher=dir=>{
  preencherComTopo(dir);
  const c=CENAS[atual],h=$("#pt");
  if(c.ep)h.insertAdjacentHTML("beforebegin",`<p class="olho">${c.ep.replace(/^(\d)ª temporada, episódio/,"T$1 · Ep.")}</p>`);
  corpo.querySelector(".pills").remove();
  h.insertAdjacentHTML("afterend",`<p class="info"><span>${c.ref} · ${QUANDO[atual]}</span><button type="button" id="info-data" aria-label="Como se sabe a data?" aria-expanded="false">i</button></p>`);
  const d=corpo.querySelector("details.como"),b=$("#info-data");
  d.querySelector("p").insertAdjacentHTML("beforebegin",`<p><b>${idade(atual)}.</b></p>`);
  b.onclick=()=>{d.open=!d.open;b.setAttribute("aria-expanded",d.open)};
  d.ontoggle=()=>b.setAttribute("aria-expanded",d.open);
  const marcar=$("#visto"),ouvir=$("#ouvir");
  if(marcar)marcar.title="Marcar como visto";
  if(ouvir)ouvir.title="Ouvir";
};
