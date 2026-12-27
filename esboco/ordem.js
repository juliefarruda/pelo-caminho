// Põe um cartão por episódio das temporadas 2 a 6 na linha da vida de Jesus. A 1ª já está em cenas.js.
const eps=(t,...n)=>n.map(i=>`t${t}e${i}`);
const ORDEM=[
  ["batismo","cana","nicodemos","samaritana",...eps(2,1)],
  ["pesca",...eps(2,2),"paralitico","mateus","sabado",...eps(2,3,4,5,6,7,8),"sermao",...eps(3,1,2),"madalena",...eps(3,3,4,5,6,7),"paes","aguas",...eps(3,8)],
  [...eps(4,1,2,3,4),"criancas",...eps(4,5,6),"lazaro",...eps(4,7)],
  [...eps(4,8),"entrada",...eps(5,1,2,3,4,5),"ceia",...eps(5,6,7,8),...eps(6,1,2,3,4,5,6),"cruz","ressurreicao"]
];
ORDEM.forEach((l,i)=>FASES[i+1][1].splice(0,FASES[i+1][1].length,...l.filter(k=>CENAS[k])));
EVANG.splice(0,EVANG.length,...FASES.flatMap(f=>f[1]));

const montarSemEpisodio=montar;
montar=m=>{
  montarSemEpisodio(m);
  if(m!=="evangelho")return;
  linha.querySelectorAll("li").forEach(x=>{
    const e=CENAS[x.dataset.k].ep?.match(/^(\d)ª temporada, episódio (\d)/);
    if(e)x.querySelector(".rot small").append(` · T${e[1]} Ep. ${e[2]}`);
  });
};
