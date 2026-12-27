// 5ª temporada (da entrada em Jerusalém ao Getsêmani). Dados em t5-dados.js; pinturas em imagens/t5eN.jpg (domínio público, Wikimedia Commons).
const T5=criarTemporada(5,[["Giotto","50% 50%"],["El Greco","50% 45%"],["Ticiano","50% 30%"],["James Tissot","50% 50%"],["Leonardo da Vinci","50% 55%"],["Giotto","50% 40%"],["Ford Madox Brown","50% 40%"],["Heinrich Hofmann","50% 30%"]],[
["A entrada em Jerusalém","Mateus 21,6-11","Jerusalém","Jesus entra na cidade montado num jumento, e a multidão grita “Hosana”. Depois, chora por Jerusalém."],
["A purificação do Templo","João 2,13-17","Jerusalém","Pedro tenta pregar, Caifás faz planos, e Jesus expulsa os vendedores do Templo."],
["As perguntas e os “ais”","Mateus 22,17-21","Jerusalém","Tentam pegar Jesus com perguntas. Ele responde com parábolas, uma moeda e duras críticas à hipocrisia."],
["A figueira e o Dayenu","Marcos 11,12-14","Betânia","Judas quer um rei, Caifás planeja a prisão, e as mulheres agradecem a Jesus."],
["Quem é o maior?","Lucas 22,24-27","Jerusalém","Os apóstolos discutem, Jesus anuncia a crucificação, e Judas chega até Caifás."],
["Trinta moedas de prata","Mateus 26,14-16","Jerusalém","Na ceia, o pão e o vinho. Antes, Judas combina a traição, e Nicodemos reconhece as profecias."],
["O lava-pés","João 13,4-15","Jerusalém","Jesus lava os pés dos apóstolos, e o grupo lembra a vida que deixou para segui-lo."],
["Getsêmani","Mateus 26,36-46","Getsêmani","Jesus ora com angústia no jardim, aceita a vontade do Pai e é entregue com um beijo."]
],"c. 30");

// Origem "k" = Kardec faz a ligação; "nossa" = ligação nossa com o trecho.
Object.assign(K_EXPLICA,{
  t5e1:{ideias:[
    ["Um Reino que não é deste mundo","O povo espera um rei que vença Roma. Para Kardec, o reino de que Jesus fala é o da vida futura.","2.2","nossa"],
    ["A multidão e a fidelidade","Quem hoje aclama pode amanhã se calar. O difícil é sustentar a fé quando ela traz riscos.","24.15","nossa"]]},
  t5e2:{ideias:[
    ["Não se vende o que é de Deus","Kardec diz que, ao expulsar os vendedores, Jesus condenou o comércio das coisas santas. Deus não vende a bênção nem o perdão.","26.6","k"],
    ["Perdoar, como no sermão de Pedro","A parábola que Pedro tenta contar é sobre perdoar. Kardec lembra que todos precisamos de indulgência (compreensão com as falhas).","10.13","nossa"]],ler:[["Os vendilhões expulsos do templo","26.5"]]},
  t5e3:{pergunta:["É lícito pagar o imposto a César?","Perguntam isso a Jesus para fazê-lo cair numa armadilha."],ideias:[
    ["Dai a César o que é de César","Kardec explica que a frase traz um princípio geral: agir com os outros como queremos que ajam conosco e respeitar os direitos de cada um.","11.7","k"],
    ["Muitas moradas","Para Kardec, a casa do Pai é o Universo, e as moradas são os mundos onde os Espíritos vivem, conforme o seu adiantamento.","3.2","k"],
    ["O consolador prometido","Kardec vê na promessa de Jesus o Espírito de Verdade, que viria ensinar e relembrar. Para ele, o Espiritismo cumpre essa promessa.","6.4","k"],
    ["Limpo só por fora","Jesus critica a aparência sem coração. Kardec também alerta contra a forma sem o essencial.","8.10","nossa"]],ler:[["O mandamento maior","11.1"],["Há muitas moradas na casa de meu Pai","3.1"]]},
  t5e4:{ideias:[
    ["Judas e o reino da terra","Judas quer um trono. Jesus fala de outro reino, que para Kardec é o da vida futura.","2.2","nossa"],
    ["Amar uns aos outros","Fazer pelos outros o que queremos para nós é, para Kardec, a expressão mais completa da caridade.","11.4","nossa"]]},
  t5e5:{ideias:[
    ["A figueira que só tem folhas","Para Kardec, ela representa quem aparenta querer o bem, mas não produz nada de bom.","19.9","k"],
    ["As montanhas que a fé move","São as dificuldades, as resistências e a má vontade, e não montanhas de pedra.","19.2","k"],
    ["O maior é quem serve","Kardec apresenta a humildade como condição da felicidade prometida por Jesus.","7.6","nossa"]],ler:[["A figueira que secou","19.8"]]},
  t5e6:{ideias:[
    ["Não apontar o dedo","Antes de condenar Judas, vale lembrar o convite de Kardec à indulgência, porque todos precisamos dela.","10.13","nossa"],
    ["O ódio que adoece","Kafni transforma a dor em vingança. Kardec explica que amar o inimigo não é sentir ternura, e sim não guardar ódio nem querer vingança.","12.3","nossa"]]},
  t5e7:{ideias:[
    ["Servir com humildade","Jesus faz o serviço dos criados. Para Kardec, a humildade é condição da felicidade prometida.","7.6","nossa"],
    ["Ele lavou até os pés de Judas","Jesus serve também quem vai traí-lo. Ajuda a entender o amor aos inimigos.","12.3","nossa"]],ler:[["Quem se elevar será rebaixado","7.3"]]},
  t5e8:{ideias:[
    ["A força que vem da prece","Pela prece, diz Kardec, ganhamos o apoio dos bons Espíritos e força moral para vencer as dificuldades.","27.11","nossa"],
    ["“Faça-se a tua vontade”","Pedir não é exigir: Deus sabe melhor do que nós o que é para o nosso bem.","27.7","nossa"],
    ["O Pai-Nosso na angústia","A oração que Jesus ensinou é explicada por Kardec frase por frase.","28.3","nossa"]]}
});
ligarK(T5);
TEMPS[5]=T5;
montar(modo);
