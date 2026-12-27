// 3ª temporada (8 episódios). Dados em t3-dados.js; pinturas em imagens/t3eN.jpg (domínio público, Wikimedia Commons).
const T3=criarTemporada(3,[["Carl Bloch","65% 30%"],["James Tissot","40% 55%"],["James Tissot","55% 45%"],["James Tissot","50% 75%"],["Ilya Repin","30% 55%"],["Giovanni di Paolo","25% 65%"],["Philippe de Champaigne","70% 85%"],["Ivan Aivazovsky","60% 30%"]],[
["A volta para casa","Mateus 7,28-29","Cafarnaum","Jesus termina o Sermão do Monte, Judas pede para segui-lo, Mateus volta à casa dos pais e André visita João Batista na prisão."],
["De dois em dois","Mateus 10,5-10","Cafarnaum","Jesus escolhe os doze apóstolos e os envia em duplas para anunciar o Reino e curar, levando quase nada."],
["De volta a Nazaré","Lucas 4,16-21","Nazaré","Jesus lê o profeta Isaías na sinagoga onde cresceu, e os vizinhos não aceitam o que ele diz."],
["O retorno dos doze",null,"Cafarnaum","Os apóstolos voltam da missão. A água da cidade se estraga, Éden sofre em silêncio e conhece Verônica, doente há doze anos."],
["Verônica e a filha de Jairo","Marcos 5,25-34","Cafarnaum","Uma mulher toca a roupa de Jesus e fica curada. Em seguida, ele levanta a filha de Jairo."],
["A pergunta de João Batista","Mateus 11,2-6","Cafarnaum","Da prisão, João manda perguntar se Jesus é mesmo o esperado. Jesus responde curando."],
["Quem tem ouvidos","Marcos 7,31-37","Decápole","Uma parábola causa briga entre judeus e gregos. Jesus vai até lá e cura um homem surdo."],
["Pão para os estrangeiros","Marcos 6,35-44","Decápole","Jesus ensina e alimenta uma multidão de povos diferentes. À noite, no mar agitado, Simão anda sobre a água."]
],"c. 29");
Object.assign(K_EXPLICA,{
  t3e1:{ideias:[
    ["Primeiro olhar para si","No fim do Sermão do Monte vem o cisco e a trave. Para Kardec, temos o costume de ver o mal do outro antes do nosso.","10.10","nossa"],
    ["O semblante de um pai que perdoa","O pai recebe Mateus de volta, chamando-o de filho. O livro lembra que todos precisamos de indulgência (compreensão com as falhas).","10.15","nossa"],
    ["Não se inquietar pelo amanhã","André leva essa frase do Sermão para a angústia com João. Kardec explica que confiar em Deus não dispensa o trabalho.","25.7","nossa"]],ler:[["Olhai as aves do céu","25.6"]]},
  t3e2:{ideias:[
    ["Dar de graça o que se recebeu de graça","Os apóstolos recebem o poder de curar. Kardec lê aqui que ninguém deve cobrar pelo dom que recebeu.","26.2","k"],
    ["Ir sem levar ouro","Para Kardec, o pedido fazia sentido no Oriente daquele tempo, em que o viajante era acolhido, e ensinava a confiar na Providência (o cuidado de Deus).","25.11","k"],
    ["Uma doença que continua","Tiago Menor não é curado e precisa seguir assim. Kardec fala de sofrimentos que podem ser provas para o Espírito crescer.","5.9","nossa"]],ler:[["“Não vos afadigueis pela posse do ouro”","25.9"]]},
  t3e3:{ideias:[
    ["O orgulho fecha a porta","Os vizinhos se ofendem por serem chamados de pobres por dentro. Kardec diz que o Reino é dos humildes.","7.2","nossa"],
    ["Deus olha também os de fora","Jesus lembra a viúva de Sarepta e o sírio Naamã, dois estrangeiros. Para Kardec, ele tinha em vista a humanidade inteira.","24.9","nossa"],
    ["A coragem de dizer quem se é","Jesus não nega o que é, mesmo correndo risco. O livro fala do valor de assumir aquilo em que se crê.","24.15","nossa"]]},
  t3e4:{ideias:[
    ["Voltar da missão sem vaidade","Os apóstolos contam curas feitas em nome de Jesus. Kardec lembra que quem recebe um dom de curar não é o dono dele.","26.2","nossa"],
    ["Aflições que ninguém vê","Éden sofre calada e Simão não percebe. O livro trata de sofrimentos cuja causa nem sempre está à vista.","5.6","nossa"],
    ["Quem é rejeitado também é do próximo","Verônica é tratada como impura. Para Kardec, a caridade alcança os que o mundo afasta.","15.3","nossa"]],ler:[["Vinde a mim, vós que estais aflitos","6.1"]]},
  t3e5:{pergunta:["Quem me tocou?","Jesus pergunta isso no meio de uma multidão que o aperta de todos os lados."],ideias:[
    ["A fé que cura","Jesus diz à mulher que a fé a salvou. Kardec entende a fé também como a confiança firme de alcançar o que se busca.","19.3","nossa"],
    ["O poder da fé","Para Kardec, quem une a vontade firme à fé pode agir sobre os fluidos (energias sutis) e produzir curas que pareciam milagres.","19.5","k"],
    ["A dor de perder um filho","Éden perde o bebê, e Jairo vê a filha ser dada como morta. O livro consola quem passa por isso: a vida do Espírito continua.","5.21","nossa"]],ler:[["A fé transporta montanhas","19.1"]]},
  t3e6:{ideias:[
    ["João Batista na visão espírita","Kardec entende que João era o profeta Elias de volta em outro corpo, ou seja, um caso de reencarnação.","4.10","k"],
    ["Dúvida não é falta de amor","João pergunta, e Jesus responde com o que se pode ver. Kardec defende uma fé que encara a razão de frente.","19.7","nossa"],
    ["Sofrer bem","Barnabé e Shula carregam anos de limitação com alegria. Para Kardec, o que conta é o modo de suportar a dor.","5.18","nossa"]],ler:[["A fé que raciocina","19.7"]]},
  t3e7:{ideias:[
    ["A festa para a qual todos são chamados","Kardec explica a parábola do banquete: não basta ser convidado, é preciso aceitar e viver o que se ouve.","18.2","k"],
    ["Ninguém fica de fora","A briga começa porque os “de fora” também são chamados. Para Kardec, Jesus falava para todos os povos.","24.9","nossa"],
    ["Doença nem sempre é castigo","Na série, dizem que a surdez era pena de um pecado. O próprio Kardec avisa que nem todo sofrimento vem de uma falta.","5.9","nossa"]],ler:[["Parábola do festim das bodas","18.1"]]},
  t3e8:{ideias:[
    ["Que terreno eu sou?","Para Kardec, a parábola do semeador mostra as várias maneiras de cada pessoa aproveitar o Evangelho.","17.6","k"],
    ["Matar a fome de quem é diferente","Jesus alimenta povos de várias crenças. O livro ensina que a caridade vale para todos, sem olhar a religião.","15.8","nossa"],
    ["A fé no meio da tempestade","Simão anda sobre a água, afunda em meio à mágoa e é segurado. Kardec fala de uma fé calma, que não se deixa abalar.","19.2","nossa"]],ler:[["A parábola do semeador","17.5"]]}
});
ligarK(T3);
TEMPS[3]=T3;
montar(modo);
