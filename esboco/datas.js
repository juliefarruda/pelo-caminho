// Datas aproximadas; os Evangelhos não datam a maior parte das cenas. Carregado depois de guia.js.
const QUANDO={nascimento:"c. 5 a.C.",templo:"c. 8 d.C.",batismo:"c. 28",cana:"c. 28",nicodemos:"c. 28",samaritana:"c. 28",
pesca:"c. 28",paralitico:"c. 28",mateus:"c. 28",sabado:"c. 28",sermao:"c. 29",madalena:"c. 29",paes:"c. 29",aguas:"c. 29",
criancas:"c. 30",lazaro:"c. 30",entrada:"c. 30",ceia:"c. 30",cruz:"c. 30",ressurreicao:"c. 30"};
const VIDA={jesus:"c. 5 a.C. a c. 30",batista:"Morto c. 29",pedro:"Morto em Roma c. 64 a 68 (tradição)",joao:"Morto idoso, c. 100 (tradição)"};
const idade=k=>k==="nascimento"?"Jesus recém-nascido":k==="templo"?"Jesus com 12 anos":"Jesus com cerca de 30 a 35 anos";
const COMO=`<details class="tema como"><summary>Como se sabe a data?</summary>
<p>Os Evangelhos quase não dão datas. Estas são estimativas de estudiosos, e “c.” quer dizer “cerca de”.</p>
<p><b>Nascimento:</b> Mateus 2,1 o coloca no tempo do rei Herodes, que morreu por volta de 4 a.C. Por isso Jesus teria nascido antes, apesar do nosso calendário.</p>
<p><b>Começo da vida pública:</b> Lucas 3,1 cita o 15º ano do imperador Tibério, perto de 28. Lucas 3,23 diz que Jesus tinha uns 30 anos.</p>
<p><b>Morte:</b> os anos mais aceitos são 30 e 33. Aqui usamos 30.</p>
<p>A ordem e o ano das cenas do meio são os menos certos.</p></details>`;

function datarLinha(){
  linha.querySelectorAll("li").forEach(x=>{const s=x.querySelector(".rot small");if(!s.dataset.datado){s.dataset.datado=1;s.append(` · ${QUANDO[x.dataset.k]}`)}});
}
const montarSemData=montar;
montar=m=>{montarSemData(m);datarLinha()};
const preencherSemData=preencher;
preencher=dir=>{
  preencherSemData(dir);
  const p=corpo.querySelector(".pills");
  p.insertAdjacentHTML("afterbegin",`<span class="pill">${QUANDO[atual]}</span><span class="pill">${idade(atual)}</span>`);
  p.insertAdjacentHTML("afterend",COMO);
};
const escolherSemData=escolher;
escolher=k=>{
  escolherSemData(k);
  if(tela==="pessoas"&&VIDA[k])$("#ficha .pills").insertAdjacentHTML("beforeend",`<span class="pill">${VIDA[k]}</span>`);
  guia.querySelectorAll("#ficha [data-cena] small").forEach(s=>s.append(` · ${QUANDO[s.closest("button").dataset.cena]}`));
};
datarLinha();
