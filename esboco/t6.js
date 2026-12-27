// 6ª temporada (a mais recente, 6 episódios no ar). Dados em t6-dados.js; pinturas em imagens/t6eN.jpg (domínio público, Wikimedia Commons).
const T6=criarTemporada(6,[["Caravaggio","25% 40%"],["Gerard van Honthorst","60% 45%"],["Rembrandt","60% 25%"],["Rembrandt","45% 60%"],["Antonio Ciseri","45% 50%"],["Ticiano","70% 45%"]],[
["A prisão no jardim","João 18,4-11","Getsêmani","Judas entrega Jesus com um beijo. Pedro reage com a espada, e Jesus cura o ferido e se deixa prender."],
["Diante de Anás","João 18,19-24","Jerusalém","Jesus é interrogado de madrugada e responde com calma. Maria caminha para a cidade."],
["Pedro nega três vezes","Mateus 26,69-75","Jerusalém","No pátio, com medo, Pedro diz que não conhece Jesus. O galo canta."],
["A sentença e as moedas","Marcos 14,60-64","Jerusalém","Jesus diz quem é e é condenado pelo conselho. Judas se arrepende e devolve o dinheiro."],
["Jesus diante de Pilatos","João 18,33-38","Jerusalém","Pilatos não vê culpa em Jesus, mas cede à multidão, que escolhe Barrabás."],
["O caminho da cruz","Mateus 27,27-32","Jerusalém","Jesus é açoitado e humilhado. No caminho, Simão é obrigado a ajudá-lo com a cruz."]
],"c. 30");
Object.assign(K_EXPLICA,{
  t6e1:{ideias:[
    ["Jesus sabia quem o entregaria","Kardec fala do beijo de Judas entre os casos de “dupla vista” (enxergar com a alma, além dos olhos): na ceia, Jesus já tinha dito que um dos doze o trairia.","ge:15.9","k"],
    ["Guardar a espada","O estudo da FEB (Federação Espírita Brasileira) leva a ordem dada a Pedro para as nossas brigas: a violência estraga por dentro o que levamos tempo para construir.",null,"joao:29"],
    ["Rezar até por quem fez mal","No fim, os discípulos oram pelos inimigos e por Judas. O livro traz uma prece para isso.","28.46","nossa"]],ler:[["A prece pelos inimigos","28.47"],["Amai os vossos inimigos","12.1"]]},
  t6e2:{ideias:[
    ["Uma resposta calma é um ensinamento","O estudo da FEB destaca que Jesus responde com firmeza e dignidade, sem acusar ninguém.",null,"joao:29"],
    ["É preciso coragem para não revidar","Jesus leva um golpe e não devolve. Kardec diz que há mais coragem em suportar um insulto do que em se vingar.","12.8","nossa"],
    ["Perseguir alguém pela fé é uma injustiça","Para Kardec, cada pessoa tem o direito de crer e de adorar a Deus como entende.","28.51","nossa"]],ler:[["“Não resistais ao mal que vos queiram fazer”","12.7"]]},
  t6e3:{ideias:[
    ["Jesus já conhecia o medo de Pedro","Kardec explica pela “dupla vista” (enxergar com a alma) o aviso de que Pedro o negaria.","ge:15.9","k"],
    ["A queda não foi o fim","O estudo da FEB vê aqui a virada da vida de Pedro: ao cair em si, ele passou a servir com firmeza até o fim.",null,"joao:29"],
    ["O Pai-Nosso na hora do medo","Na série, Pedro reza a oração que aprendeu. Para Kardec, ela resume todos os nossos deveres.","28.2","nossa"]],ler:[["O Pai-Nosso explicado frase por frase","28.3"],["A coragem de assumir a fé","24.15"]]},
  t6e4:{ideias:[
    ["O que é um profeta","Caifás diz que profetizou. Kardec explica que profeta é quem Deus envia para ensinar, e não só quem adivinha o futuro.","21.4","nossa"],
    ["A coragem de assumir a fé","Nicodemos confessa que teve medo de seguir Jesus. Kardec fala do valor de quem defende o que acredita, mesmo correndo riscos.","24.15","nossa"],
    ["Uma prece por Judas","Kardec é severo com quem tira a própria vida, mas o livro também ensina a orar por essa pessoa e confia na misericórdia infinita de Deus.","28.72","nossa"]]},
  t6e5:{pergunta:["O que é a verdade?","Pilatos pergunta isso a Jesus, mas não espera a resposta."],ideias:[
    ["“Meu reino não é deste mundo”","Para Kardec, Jesus fala da vida futura, o centro de tudo o que ele ensinou.","2.2","k"],
    ["Um rei de outro tipo","A realeza de Jesus é moral: não depende de poder e continua depois da morte.","2.4","k"],
    ["Pilatos lava as mãos","Uma mensagem de Emmanuel, dentro do livro de Kardec, põe os dois lado a lado: Jesus é o exemplo da caridade, e Pilatos, o do egoísmo.","11.11","k"],
    ["A verdade é viver o que se acredita","O estudo da FEB responde a Pilatos: verdade não é saber muito, é a consciência e a conduta andarem juntas.",null,"joao:30"]],ler:[["A conversa com Pilatos, como está no livro","2.1"]]},
  t6e6:{ideias:[
    ["O que é tomar a própria cruz","Suportar com coragem as dificuldades que a fé trouxer, sem amaldiçoar quem persegue.","24.19","nossa"],
    ["A piedade que vira ajuda","Simão começa obrigado e termina amparando Jesus. O livro chama a piedade de irmã da caridade.","13.17","nossa"]],ler:[["O convite de Jesus a segui-lo","24.18"]]}
});
ligarK(T6);
TEMPS[6]=T6;
montar(modo);
