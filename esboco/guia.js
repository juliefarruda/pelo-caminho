// Telas "Pessoas" e "Lugares". Carregado depois de modelo.js.
// biblia: [frase, referência]; o texto do versículo vem de evangelhos.js
const PESSOAS={
jesus:{nome:"Jesus",papel:"O mestre",ator:"Jonathan Roumie",img:"batismo",grupo:"A família",resumo:"O centro de tudo: os Evangelhos contam o que ele ensinou, fez e viveu.",
 biblia:[["Nasce em Belém.","Lucas 2,4-7"],["É batizado por João no Jordão.","Mateus 3,13-17"],["Anuncia que o reino de Deus está perto.","Marcos 1,14-15"],["Morre na cruz.","Lucas 23,33-46"]],
 serie:"Mostra um Jesus próximo, que ri, trabalha com as mãos e conversa sem pressa. Muitas dessas conversas são criação da série.",
 cenas:["nascimento","templo","batismo","cana","cruz","ressurreicao","t2e1","t2e4","t2e8","t3e3","t3e5","t3e8","t4e2","t4e7","t5e1","t5e2","t5e7","t5e8","t6e6"]},
maria:{nome:"Maria",papel:"Mãe de Jesus",ator:"Vanessa Benavente",img:"e5",grupo:"A família",resumo:"A mãe. Está no começo da história e ao pé da cruz.",
 biblia:[["O anjo anuncia que ela terá um filho.","Lucas 1,26-38"],["Em Caná, avisa que o vinho acabou.","João 2,1-5"],["Fica junto à cruz.","João 19,25-27"]],
 serie:"Ganha lembranças da infância de Jesus e convive de perto com os discípulos.",cenas:["nascimento","templo","cana","t2e1","t2e3","t2e7","t3e3","t4e1","t4e5","t4e8","t5e4","t6e1","t6e2","t6e3","t6e6"]},
madalena:{nome:"Maria Madalena",papel:"Seguidora de Jesus",ator:"Elizabeth Tabish",img:"e1",grupo:"Quem seguiu",resumo:"Libertada por Jesus, foi a primeira a vê-lo ressuscitado, segundo João. A Bíblia não diz que ela era prostituta.",
 biblia:[["Tinha sido libertada de sete demônios e seguia Jesus.","Lucas 8,1-3"],["Vê a crucificação.","Marcos 15,40"],["Reconhece Jesus quando ele a chama pelo nome.","João 20,11-18"]],
 serie:"Começa atormentada, usando o nome Lilith. A vida dela antes de Jesus é criação da série.",cenas:["madalena","sabado","ressurreicao","t2e1","t2e2","t2e3","t2e5","t2e6","t2e8","t4e7","t5e4","t5e5","t6e2"]},
pedro:{nome:"Simão Pedro",papel:"Pescador, um dos Doze",ator:"Shahar Isaac",img:"e4",grupo:"Quem seguiu",resumo:"Impulsivo e fiel. Erra feio e é acolhido de novo.",
 biblia:[["É pescador e é chamado junto ao mar.","Mateus 4,18-20"],["Tem sogra, ou seja, foi casado.","Marcos 1,30-31"],["Reconhece Jesus como o Cristo.","Mateus 16,15-18"],["Nega Jesus três vezes.","Lucas 22,54-62"]],
 serie:"Aparece endividado com os impostos de Roma, com a esposa, Éden. A dívida não está no Evangelho.",cenas:["pesca","aguas","t2e1","t2e7","t3e4","t3e5","t3e7","t3e8","t4e2","t4e4","t5e2","t5e7","t6e1","t6e2","t6e3","t6e4"]},
andre:{nome:"André",papel:"Irmão de Simão",ator:"Noah James",img:"e4",grupo:"Quem seguiu",resumo:"Seguia João Batista e levou o irmão até Jesus.",
 biblia:[["Ouve João Batista, segue Jesus e chama o irmão.","João 1,35-42"],["Mostra o rapaz dos pães e peixes.","João 6,8-9"]],
 serie:"É ansioso e fala depressa. Esse temperamento é criação da série.",cenas:["pesca","sabado","paes","t2e1","t2e2","t2e3","t2e7","t3e1","t3e7","t4e1"]},
joao:{nome:"João",papel:"Filho de Zebedeu",ator:"George H. Xanthis",img:"ceia",grupo:"Quem seguiu",resumo:"Pescador e um dos mais próximos. A tradição liga a ele o quarto Evangelho.",
 biblia:[["É chamado enquanto consertava redes.","Marcos 1,19-20"],["Ele e o irmão são apelidados de filhos do trovão.","Marcos 3,17"],["O discípulo amado recebe Maria aos pés da cruz.","João 19,26-27"]],
 serie:"Toma notas do que vê, um jeito de mostrar como a história chegou ao Evangelho.",cenas:["pesca","nicodemos","t2e1","t4e4","t5e1","t5e4","t5e7","t5e8","t6e1","t6e2"]},
mateus:{nome:"Mateus",papel:"Cobrador de impostos",ator:"Paras Patel",img:"mateus",grupo:"Quem seguiu",resumo:"Tinha um ofício malvisto e largou tudo ao ser chamado.",
 biblia:[["Levanta-se da coletoria e segue Jesus.","Mateus 9,9"],["Jesus come com cobradores de impostos.","Mateus 9,10-13"],["Está na lista dos Doze.","Mateus 10,2-4"]],
 serie:"É meticuloso, afastado da família e pensado pela equipe como uma pessoa autista. Nada disso está no texto.",cenas:["mateus","sabado","t2e1","t2e2","t2e3","t2e8","t3e1","t3e2","t3e7","t4e2","t4e6","t4e7","t5e7"]},
tome:{nome:"Tomé",papel:"Um dos Doze",ator:"Joey Vahedi",img:"e5",grupo:"Quem seguiu",resumo:"Conhecido por duvidar, mas também por querer ir até o fim.",
 biblia:[["Propõe ir com Jesus, mesmo com risco.","João 11,16"],["Pergunta qual é o caminho.","João 14,5-6"],["Só acredita depois de ver.","João 20,24-29"]],
 serie:"Trabalha na festa de Caná. O Evangelho não o coloca lá.",cenas:["cana","t2e1","t2e3","t2e6","t2e8","t3e2","t4e1","t4e2","t4e3","t4e4","t4e6","t4e7","t5e5","t5e7"]},
nicodemos:{nome:"Nicodemos",papel:"Mestre fariseu",ator:"Erick Avari",img:"e7",grupo:"Encontros",resumo:"Um estudioso que procura Jesus à noite, com perguntas sinceras.",
 biblia:[["Conversa com Jesus sobre nascer de novo.","João 3,1-8"],["Defende que Jesus seja ouvido antes de julgado.","João 7,50-51"],["Leva perfumes para o sepultamento.","João 19,39-40"]],
 serie:"Ganha esposa, fama e um encontro com Maria Madalena antes de conhecer Jesus.",cenas:["nicodemos","madalena","paralitico","t2e5","t5e5","t5e6","t5e8","t6e1","t6e3","t6e4"]},
samaritana:{nome:"A samaritana",papel:"A mulher do poço",ator:"",img:"e8",grupo:"Encontros",resumo:"Uma mulher de um povo rejeitado, a quem Jesus diz quem é.",
 biblia:[["Jesus lhe pede água.","João 4,7-10"],["Deixa o cântaro e chama a cidade.","João 4,28-30"]],
 serie:"Chama-se Fotina, nome que vem da tradição cristã. João não dá nome a ela.",cenas:["samaritana","t2e1"]},
batista:{nome:"João Batista",papel:"O profeta do deserto",ator:"",img:"batismo",grupo:"Encontros",resumo:"Prepara o caminho e batiza Jesus.",
 biblia:[["Prega o arrependimento no deserto.","Marcos 1,4-8"],["Batiza Jesus.","Mateus 3,13-17"],["É preso e morto a mando de Herodes.","Marcos 6,17-29"]],
 serie:"É franco e um pouco estranho aos olhos dos outros.",cenas:["batismo","t2e5","t2e6","t3e1","t3e6","t4e1"]},
jose:{nome:"José",papel:"Marido de Maria",ator:"Raj Bond",img:"nascimento",grupo:"A família",resumo:"O homem justo que acolhe Maria e cuida do menino.",
 biblia:[["Um anjo pede em sonho que ele receba Maria.","Mateus 1,18-21"],["Vai com Maria para Belém.","Lucas 2,4-5"],["Foge para o Egito para salvar o menino.","Mateus 2,13-14"]],
 serie:"Aparece em lembranças: ensina Jesus a trabalhar com as mãos e, no Getsêmani, o consola.",cenas:["nascimento","templo","t3e3","t5e8","t6e3"]},
filipe:{nome:"Filipe",papel:"Um dos Doze",ator:"Yoshi Barrigas e, depois, Reza Diako",img:"t2e2",grupo:"Quem seguiu",resumo:"Vai logo contar ao amigo quem encontrou: “vem e vê”.",
 biblia:[["Jesus o chama.","João 1,43-44"],["Convida Natanael: vem e vê.","João 1,45-46"],["É provado na pergunta sobre o pão.","João 6,5-7"],["Pede: mostra-nos o Pai.","João 14,8-9"]],
 serie:"Chega depois de seguir João Batista, tranquilo e prático, e ajuda Mateus a se sentir do grupo.",cenas:["t2e2","t2e3","t3e7","t5e7","t6e4"]},
natanael:{nome:"Natanael",papel:"Um dos Doze",ator:"Austin Reed Alleman",img:"t2e2",grupo:"Quem seguiu",resumo:"Desconfia de Nazaré, até Jesus dizer que o viu debaixo da figueira.",
 biblia:[["Pergunta se de Nazaré pode vir coisa boa.","João 1,45-46"],["Jesus diz que o viu sob a figueira.","João 1,47-49"],["Está com os discípulos no lago depois da ressurreição.","João 21,1-3"]],
 serie:"É um arquiteto que perde o trabalho depois de um desabamento. A tradição o identifica com Bartolomeu.",cenas:["t2e1","t2e2","t2e8","t6e4"]},
tiagomaior:{nome:"Tiago, o Maior",papel:"Irmão de João",ator:"Abe Bueno-Jallad",img:"t2e1",grupo:"Quem seguiu",resumo:"Um dos três mais próximos de Jesus, com Pedro e o irmão.",
 biblia:[["É chamado junto com o irmão.","Marcos 1,19-20"],["Os dois ganham o apelido de filhos do trovão.","Marcos 3,17"],["Sobe o monte da transfiguração.","Marcos 9,2"],["Pede um lugar de honra.","Marcos 10,35-40"]],
 serie:"É chamado de Big James. A série mostra o grupo de luto por ele, anos depois.",cenas:["t2e1","t2e7","t4e4","t4e6"]},
tiagomenor:{nome:"Tiago, o Menor",papel:"Um dos Doze",ator:"Jordan Walker Ross",img:"t3e2",grupo:"Quem seguiu",resumo:"Nos Evangelhos é quase só um nome: Tiago, filho de Alfeu.",
 biblia:[["Está na lista dos Doze.","Mateus 10,2-4"]],
 serie:"Anda com dificuldade e pergunta por que não foi curado. A deficiência é criação da série.",cenas:["t2e3","t2e8","t3e2","t4e7","t5e7"]},
tadeu:{nome:"Tadeu",papel:"Um dos Doze",ator:"Giavani Cairo",img:"t3e2",grupo:"Quem seguiu",resumo:"Um dos discípulos de quem menos se fala.",
 biblia:[["Está na lista dos Doze.","Mateus 10,2-4"],["Um Judas, não o Iscariotes, faz uma pergunta na ceia. A tradição o liga a Tadeu.","João 14,22-23"]],
 serie:"Era pedreiro. Jesus o convida para construir algo que dura mais que pedra.",cenas:["t2e8","t5e7","t5e8"]},
zelote:{nome:"Simão, o zelote",papel:"Um dos Doze",ator:"Alaa Safi",img:"t2e4",grupo:"Quem seguiu",resumo:"Chamado de zelote, nome ligado ao zelo pela Lei e à revolta contra Roma.",
 biblia:[["Está na lista dos Doze como zelote.","Lucas 6,14-16"]],
 serie:"Chamado de Zee, deixa a ordem dos zelotes quando vê o irmão, Jessé, andar.",cenas:["t2e4","t2e5","t2e6","t3e6","t5e6","t5e7","t6e5","t6e6"]},
judas:{nome:"Judas Iscariotes",papel:"Um dos Doze",ator:"Luke Dimyan",img:"t5e6",grupo:"Quem seguiu",resumo:"Seguiu Jesus, o entregou e se desesperou com o que fez.",
 biblia:[["Está na lista dos Doze.","Lucas 6,14-16"],["Cuidava da bolsa e tirava dela.","João 12,4-6"],["Combina entregar Jesus por moedas de prata.","Mateus 26,14-16"],["Entrega Jesus com um beijo.","Mateus 26,47-50"],["Devolve o dinheiro e tira a própria vida.","Mateus 27,3-5"]],
 serie:"É um rapaz bem-intencionado que quer ver Jesus rei. Essa história de motivos é criação da série.",cenas:["t2e8","t3e1","t4e1","t4e5","t4e8","t5e4","t5e6","t5e8","t6e2","t6e4"]},
zebedeu:{nome:"Zebedeu",papel:"Pai de Tiago e João",ator:"Nick Shakoour",img:"pesca",grupo:"Quem seguiu",resumo:"Pescador que vê os dois filhos deixarem o barco.",
 biblia:[["Fica no barco quando os filhos seguem Jesus.","Mateus 4,21-22"]],
 serie:"Vira produtor de azeite e apoia o grupo.",cenas:["t3e2","t3e4","t4e1","t4e6"]},
salomemae:{nome:"Salomé",papel:"Mãe de Tiago e João",ator:"Nina Rose Leon",img:"t4e3",grupo:"Quem seguiu",resumo:"Pede para os filhos os melhores lugares. Depois está perto da cruz.",
 biblia:[["Pede que os filhos se sentem ao lado de Jesus.","Mateus 20,20-23"],["A mãe dos filhos de Zebedeu vê a crucificação.","Mateus 27,55-56"]],
 serie:"Insiste com os filhos para que peçam os lugares de honra. O nome Salomé vem da leitura tradicional dos Evangelhos.",cenas:["t4e3","t4e4"]},
eden:{nome:"Éden",papel:"Esposa de Simão Pedro",ator:"Lara Silva",img:"t3e5",grupo:"Quem seguiu",resumo:"O Evangelho fala da sogra de Pedro, mas não diz o nome da esposa.",
 biblia:[["Jesus cura a sogra de Simão.","Marcos 1,30-31"]],
 serie:"O nome e a história são da série: ela perde um bebê enquanto o marido está fora.",cenas:["t3e4","t3e5","t3e6","t3e8","t6e4"]},
joana:{nome:"Joana",papel:"Discípula que sustenta o grupo",ator:"Amy Bailey",img:"t4e1",grupo:"Quem seguiu",resumo:"Mulher de um funcionário de Herodes, ajudava com o que tinha.",
 biblia:[["Servia Jesus com os próprios bens.","Lucas 8,1-3"],["É uma das que anunciam o túmulo vazio.","Lucas 24,10"]],
 serie:"Tenta avisar João Batista na prisão e acaba deixando o marido.",cenas:["t3e1","t4e1","t4e5","t4e8","t5e1","t6e3"]},
lazaro:{nome:"Lázaro",papel:"Amigo de Jesus",ator:"Demetrios Troy",img:"t4e7",grupo:"Quem seguiu",resumo:"O amigo que Jesus chama para fora do túmulo.",
 biblia:[["Adoece e as irmãs avisam Jesus.","João 11,1-3"],["Jesus o chama para fora.","João 11,38-44"],["Querem matá-lo também.","João 12,9-11"]],
 serie:"É amigo de Jesus desde a infância.",cenas:["t3e3","t4e5","t4e7","t4e8","t6e1"]},
marta:{nome:"Marta",papel:"Irmã de Lázaro",ator:"Sophia Cameron Blum",img:"t4e5",grupo:"Quem seguiu",resumo:"Acolhe Jesus em casa e faz uma das grandes profissões de fé.",
 biblia:[["Se ocupa dos serviços enquanto a irmã escuta.","Lucas 10,38-42"],["Diz crer que Jesus é o Cristo.","João 11,20-27"]],
 serie:"Conhece Jesus desde a infância, como os irmãos.",cenas:["t3e3","t4e5","t4e7"]},
mariabet:{nome:"Maria de Betânia",papel:"Irmã de Lázaro",ator:"Catherine Lidstone",img:"t4e8",grupo:"Quem seguiu",resumo:"Senta para ouvir e, depois, unge os pés de Jesus com perfume.",
 biblia:[["Ouve aos pés de Jesus.","Lucas 10,38-39"],["Chora a morte do irmão.","João 11,32-35"],["Unge os pés de Jesus.","João 12,1-3"]],
 serie:"Conhece Jesus desde a infância e gasta um ano de salário no perfume.",cenas:["t3e3","t4e5","t4e7","t4e8"]},
veronica:{nome:"Verônica",papel:"A mulher curada ao tocar a veste",ator:"Zhaleh Vossough",img:"t3e5",grupo:"Encontros",resumo:"Doente havia doze anos, toca a roupa de Jesus e fica curada.",
 biblia:[["Sofria de um sangramento havia doze anos.","Marcos 5,25-26"],["Toca a veste e Jesus diz que a fé a salvou.","Marcos 5,27-34"]],
 serie:"Ganha o nome Verônica, vindo da tradição, e continua perto do grupo.",cenas:["t3e4","t3e5","t4e8","t6e3"]},
jairo:{nome:"Jairo",papel:"Chefe da sinagoga",ator:"Alessandro Colla",img:"t3e5",grupo:"Encontros",resumo:"Um pai desesperado que vai pedir ajuda pela filha.",
 biblia:[["Pede que Jesus vá à sua casa.","Marcos 5,22-24"],["Jesus levanta a menina.","Marcos 5,35-42"]],
 serie:"A filha se chama Nili, e ele depois ajuda a proteger Jesus.",cenas:["t3e4","t3e5","t4e6"]},
jesse:{nome:"Jessé",papel:"O paralítico de Betesda",ator:"Dennis Apergis",img:"t2e4",grupo:"Encontros",resumo:"Doente havia trinta e oito anos, à beira de um tanque.",
 biblia:[["Jesus o manda levantar e andar.","João 5,5-9"]],
 serie:"Ganha nome e um irmão: Simão, o zelote.",cenas:["t2e4","t2e5","t4e8","t6e1"]},
gaio:{nome:"Gaio",papel:"O centurião",ator:"Kirk B. R. Woller",img:"t4e4",grupo:"Encontros",resumo:"Um oficial romano que confia na palavra de Jesus.",
 biblia:[["Pede a cura do servo e se diz indigno de receber Jesus em casa.","Mateus 8,5-13"]],
 serie:"O nome é da série, e quem está doente é o filho dele. Começa como homem de Quintus e muda aos poucos.",cenas:["t2e7","t3e7","t4e2","t4e3","t4e4"]},
yussif:{nome:"Yussif",papel:"Fariseu que protege Jesus",ator:"Ivan Jasso",img:"t3e4",grupo:"Encontros",resumo:"Na série, é o fariseu que ajuda em segredo. A Wikipédia o identifica com José de Arimateia.",
 biblia:[["José de Arimateia pede o corpo de Jesus e o sepulta.","Marcos 15,42-46"],["Era discípulo em segredo.","João 19,38"]],
 serie:"Avisa discípulos do perigo, paga consertos sem aparecer e prepara a defesa de Jesus.",cenas:["t2e7","t3e4","t3e8","t4e5","t5e4","t5e6","t6e3","t6e4"]},
cirene:{nome:"Simão de Cirene",papel:"Quem carrega a cruz",ator:"Tony N. King",img:"t6e6",grupo:"Encontros",resumo:"Um homem de passagem, obrigado a carregar a cruz.",
 biblia:[["É obrigado a levar a cruz.","Marcos 15,21"]],
 serie:"Aparece antes, no Templo, como um comerciante que conhece Tamar ali.",cenas:["t5e2","t6e6"]},
pilatos:{nome:"Pôncio Pilatos",papel:"Governador romano",ator:"Andrew James Allen",img:"t6e5",grupo:"Poder e religião",resumo:"Representa Roma e entrega Jesus para ser crucificado.",
 biblia:[["Governa a Judeia.","Lucas 3,1"],["Pergunta se Jesus é rei e o que é a verdade.","João 18,33-38"],["Lava as mãos diante da multidão.","Mateus 27,24-26"],["Manda escrever a placa da cruz.","João 19,19-22"]],
 serie:"Negocia com Caifás e tenta evitar tumulto na festa.",cenas:["t4e8","t5e1","t5e5","t5e6","t5e8","t6e5","t6e6"]},
claudia:{nome:"Cláudia",papel:"Mulher de Pilatos",ator:"Sarah J. Bartholomew",img:"t6e5",grupo:"Poder e religião",resumo:"Pede ao marido que não se envolva com aquele justo.",
 biblia:[["Manda avisar Pilatos sobre um sonho.","Mateus 27,19"]],
 serie:"Tem sonhos e visões que a assustam. O nome Cláudia vem da tradição.",cenas:["t3e6","t5e5","t5e8","t6e5"]},
herodes:{nome:"Herodes Antipas",papel:"Governante da Galileia",ator:"Paul Ben-Victor",img:"t4e1",grupo:"Poder e religião",resumo:"Manda prender e matar João Batista, e depois zomba de Jesus.",
 biblia:[["Prende João, mas gosta de ouvi-lo.","Marcos 6,17-20"],["Manda matá-lo por causa de uma promessa.","Marcos 6,26-28"],["Zomba de Jesus e o devolve a Pilatos.","Lucas 23,7-11"]],
 serie:"Aparece cercado de festas e da pressão de Herodias.",cenas:["t4e1","t4e8","t5e2","t6e5"]},
herodias:{nome:"Herodias",papel:"Mulher de Herodes",ator:"Shereen Khan",img:"t4e1",grupo:"Poder e religião",resumo:"Não perdoa João por condenar o seu casamento.",
 biblia:[["Guarda rancor de João e quer matá-lo.","Marcos 6,17-19"],["Diz à filha o que pedir.","Marcos 6,24"]],
 serie:"Faz a filha ensaiar a dança até a perfeição.",cenas:["t4e1"]},
caifas:{nome:"Caifás",papel:"Sumo sacerdote",ator:"Richard Fancy",img:"t6e3",grupo:"Poder e religião",resumo:"Conclui que é melhor um homem morrer pelo povo.",
 biblia:[["Aconselha a morte de um só pelo povo.","João 11,47-53"],["Interroga Jesus e o acusa de blasfêmia.","Mateus 26,62-66"]],
 serie:"Acredita cumprir uma missão dada por Deus e tem cenas de família.",cenas:["t4e8","t5e1","t5e2","t5e3","t5e4","t5e5","t5e8","t6e1","t6e2","t6e3","t6e4","t6e5"]},
anas:{nome:"Anás",papel:"Sogro de Caifás",ator:"",img:"t6e2",grupo:"Poder e religião",resumo:"Antigo sumo sacerdote, ainda muito influente.",
 biblia:[["É citado junto com Caifás.","Lucas 3,2"],["Interroga Jesus.","João 18,19-24"]],
 serie:"Hesita em se envolver e é pressionado por Caifás.",cenas:["t6e2"]},
barrabas:{nome:"Barrabás",papel:"O preso que é solto",ator:"Michael Steger",img:"t6e5",grupo:"Poder e religião",resumo:"A multidão pede a liberdade dele no lugar de Jesus.",
 biblia:[["Estava preso por causa de uma revolta.","Marcos 15,7"],["É solto, e Jesus é entregue.","Marcos 15,11-15"]],
 serie:"É um antigo companheiro de Zee entre os rebeldes.",cenas:["t5e6","t6e5"]},
malco:{nome:"Malco",papel:"Servo do sumo sacerdote",ator:"Jonathan Togo",img:"t6e1",grupo:"Poder e religião",resumo:"Ferido na prisão, tem a orelha curada por Jesus.",
 biblia:[["Pedro lhe corta a orelha.","João 18,10-11"],["Jesus o cura.","Lucas 22,50-51"]],
 serie:"Fica abalado com a cura e ajuda João a entrar.",cenas:["t6e1","t6e2"]},
tamar:{nome:"Tamar",papel:"Criada pela série",ator:"Amber Shana Williams",img:"e6",grupo:"Criados pela série",resumo:"Não existe na Bíblia. Dá rosto a quem carregou o paralítico.",
 biblia:[["O texto fala de quatro homens que levam o paralítico, sem nomes.","Marcos 2,3-5"]],
 serie:"Uma estrangeira que vê a cura do leproso e leva o amigo até Jesus.",cenas:["paralitico","t2e7","t2e8","t3e6","t5e2","t6e5","t6e6"]},
rama:{nome:"Ramá",papel:"Discípula",ator:"Yasmine Al-Bustami",img:"t4e3",grupo:"Criados pela série",resumo:"Não está na Bíblia. Cuidava de um vinhedo e passa a seguir Jesus.",
 biblia:[["O Evangelho conta que muitas mulheres seguiam Jesus, mas não fala de Ramá.","Lucas 8,1-3"]],
 serie:"Conhece Jesus depois de Caná, fica noiva de Tomé e morre ferida por Quintus.",cenas:["t2e1","t2e2","t2e5","t2e6","t2e8","t3e2","t4e1","t4e2","t4e3","t4e4"]},
quintus:{nome:"Quintus",papel:"Chefe romano de Cafarnaum",ator:"Brandon Potter",img:"t4e3",grupo:"Criados pela série",resumo:"Não está na Bíblia. Mostra o peso de Roma sobre o povo.",
 biblia:[["O Evangelho fala da coleta de impostos em Cafarnaum, sem citar Quintus.","Mateus 9,9"]],
 serie:"Persegue os peregrinos, fere Ramá, perde o posto e volta como centurião na crucificação.",cenas:["t2e7","t3e2","t3e6","t4e2","t4e3","t4e4","t6e5","t6e6"]},
atticus:{nome:"Atticus",papel:"Investigador romano",ator:"Elijah Alexander",img:"t2e7",grupo:"Criados pela série",resumo:"Não está na Bíblia. Um romano que observa tudo de perto.",
 biblia:[["O Evangelho conta que as autoridades vigiavam Jesus, sem citar Atticus.","Lucas 20,20"]],
 serie:"Irônico e esperto, vai ficando intrigado com o que vê.",cenas:["t2e4","t2e7","t5e5","t5e6","t6e5"]},
shmuel:{nome:"Shmuel",papel:"Fariseu",ator:"Shaan Sharma",img:"t2e5",grupo:"Criados pela série",resumo:"Não está na Bíblia. Representa os fariseus que se opõem a Jesus.",
 biblia:[["O Evangelho conta que fariseus faziam acusações, sem citar Shmuel.","Marcos 2,23-24"]],
 serie:"Denuncia Jesus várias vezes e, mesmo assim, continua procurando entender.",cenas:["t2e4","t2e5","t2e6","t2e7","t2e8","t4e8","t5e4"]},
kafni:{nome:"Kafni",papel:"Pai de Ramá",ator:"",img:"t5e1",grupo:"Criados pela série",resumo:"Não está na Bíblia. Um pai tomado pela dor.",
 biblia:[["O Evangelho fala de famílias divididas por causa de Jesus, sem citar Kafni.","Mateus 10,34-37"]],
 serie:"Culpa Jesus e Tomé pela morte da filha e age contra eles.",cenas:["t2e1","t4e4","t5e1","t5e2","t5e6","t5e7","t6e6"]}
};
// pinturas em domínio público (Wikimedia Commons); o rosto recortado fica em imagens/retratos/rosto
const RETRATOS={
jesus:"Heinrich Hofmann, 1889",maria:"Sassoferrato, século XVII",madalena:"Perugino, c. 1500",pedro:"Rubens, c. 1611",
andre:"José de Ribera, c. 1631",joao:"Domenichino, c. 1627",mateus:"Rembrandt, 1661",tome:"Velázquez, c. 1620",
nicodemos:"Fritz von Uhde, c. 1886",samaritana:"Angelica Kauffmann, 1796",batista:"Caravaggio, c. 1604",
jose:"Guido Reni, c. 1635",filipe:"Georges de La Tour, c. 1625",natanael:"Rubens, c. 1611",tiagomaior:"Rembrandt, 1661",
tiagomenor:"Rubens, c. 1611",tadeu:"El Greco, c. 1610",zelote:"El Greco, c. 1610",judas:"Almeida Júnior, 1880",
lazaro:"Caravaggio, c. 1609",marta:"Vermeer, c. 1655",mariabet:"Vermeer, c. 1655",jairo:"Iliá Repin, 1871",
gaio:"Veronese, c. 1571",yussif:"Perugino, c. 1495",cirene:"James Tissot, c. 1890",pilatos:"Nikolai Ge, 1890",
claudia:"James Tissot, c. 1890",herodes:"James Tissot, c. 1890",herodias:"Paul Delaroche, 1843",caifas:"James Tissot, c. 1890",
anas:"James Tissot, c. 1890",barrabas:"James Tissot, c. 1890",malco:"James Tissot, c. 1890"
};
const retrato=(k,alt="")=>RETRATOS[k]?`<img class="foto" src="imagens/retratos/rosto/${k}.jpg" alt="${alt}" style="--p:50% 25%;--z:1">`:`<i class="inicial" aria-hidden="true">${PESSOAS[k].nome[0]}</i>`;
// xy: longitude, latitude aproximadas
const LUGARES={
cafarnaum:{nome:"Cafarnaum",regiao:"Galileia",xy:[35.575,32.88],lado:"d",resumo:"Cidade de pescadores à beira do lago. Mateus a chama de “sua própria cidade”, a de Jesus.",ref:"Mateus 9,1",cenas:["sabado","paralitico","mateus","t2e7","t3e1","t3e2","t3e4","t3e5","t3e7","t4e3","t4e4"],nota:"Na série, a conversa com Nicodemos também acontece aqui."},
mar:{nome:"Mar da Galileia",regiao:"Galileia",xy:[35.59,32.79],lado:"d",resumo:"É um lago de água doce, também chamado de Genesaré ou Tiberíades. Ali se pescava para viver.",ref:"Lucas 5,1-3",cenas:["pesca","sermao","paes","aguas","t3e8"],nota:"O monte do sermão não é identificado no texto. A tradição o coloca junto ao lago."},
magdala:{nome:"Magdala",regiao:"Galileia",xy:[35.515,32.825],lado:"e",resumo:"Povoado na margem do lago. É de onde vem o nome “Madalena”.",ref:"Lucas 8,1-3",cenas:["madalena"]},
cana:{nome:"Caná",regiao:"Galileia",xy:[35.34,32.77],lado:"e",resumo:"Povoado do primeiro sinal no Evangelho de João.",ref:"João 2,11",cenas:["cana"],nota:"O local exato é incerto: há mais de um sítio candidato."},
nazare:{nome:"Nazaré",regiao:"Galileia",xy:[35.30,32.70],lado:"e",resumo:"Povoado pequeno onde Jesus cresceu. Ao falar na sinagoga de lá, foi rejeitado.",ref:"Lucas 4,16-24",cenas:["t3e3"]},
samaria:{nome:"Samaria",regiao:"Entre a Galileia e a Judeia",xy:[35.285,32.21],lado:"e",resumo:"Terra dos samaritanos, com quem os judeus evitavam contato. O poço de Jacó fica perto de Sicar.",ref:"João 4,4-6",cenas:["samaritana","t2e1"]},
jordao:{nome:"Rio Jordão",regiao:"Deserto da Judeia",xy:[35.545,31.84],lado:"d",resumo:"Onde João batizava.",ref:"Marcos 1,4-5",cenas:["batismo","criancas","t2e5","t4e6"],nota:"O ponto do batismo e o das crianças são aproximados: o texto fala da região."},
jerusalem:{nome:"Jerusalém",regiao:"Judeia",xy:[35.23,31.78],lado:"e",resumo:"A cidade do templo, para onde se subia nas festas. Ali se passam os últimos dias.",ref:"Lucas 2,41-42",cenas:["templo","nicodemos","entrada","ceia","cruz","ressurreicao","t2e4","t4e6","t4e8","t5e1","t5e2","t5e3","t5e5","t5e6","t6e2","t6e3","t6e4","t6e5","t6e6"]},
betania:{nome:"Betânia",regiao:"Judeia",xy:[35.262,31.765],lado:"d",resumo:"Aldeia colada a Jerusalém, onde moravam Marta, Maria e Lázaro.",ref:"João 11,18",cenas:["lazaro","t4e5","t4e7","t4e8","t5e4","t6e1"]},
cesareia:{nome:"Cesareia de Filipe",regiao:"Norte, além da Galileia",xy:[35.694,33.248],lado:"e",resumo:"Região de templos pagãos, ao pé do monte Hermon. Ali Simão diz quem Jesus é.",ref:"Mateus 16,13-18",cenas:["t2e2","t4e2"]},
decapole:{nome:"Decápole",regiao:"Leste do lago",xy:[35.73,32.65],lado:"e",resumo:"Conjunto de cidades de cultura grega, onde a maioria não era judia.",ref:"Marcos 7,31-35",cenas:["t3e7","t3e8"],nota:"É uma região inteira, não um ponto."},
jerico:{nome:"Jericó",regiao:"Judeia",xy:[35.46,31.87],lado:"e",resumo:"Cidade antiga no vale do Jordão, no caminho para Jerusalém.",ref:"Lucas 19,1-6",cenas:["t2e5","t2e6"]},
maquero:{nome:"Maquero",regiao:"A leste do Mar Morto",xy:[35.624,31.567],lado:"e",resumo:"Fortaleza de Herodes onde João Batista teria sido preso e morto.",ref:"Marcos 6,17-29",cenas:["t4e1"],nota:"O Evangelho não diz o lugar. Quem cita Maquero é o historiador Flávio Josefo."},
getsemani:{nome:"Getsêmani",regiao:"Jerusalém",xy:[35.24,31.779],desvio:[22,-30],lado:"d",resumo:"Um jardim no monte das Oliveiras, onde Jesus reza e é preso.",ref:"Mateus 26,36-46",cenas:["t5e8","t6e1"],nota:"Fica colado a Jerusalém. No mapa, o ponto está afastado para dar para tocar."},
belem:{nome:"Belém",regiao:"Judeia",xy:[35.20,31.70],lado:"e",resumo:"A cidade de Davi, onde Jesus nasce.",ref:"Lucas 2,4-7",cenas:["nascimento"]}
};

const geo=([lon,lat])=>[Math.round((lon-34.75)*400),Math.round((33.35-lat)*470)];
const traco=p=>p.map((c,i)=>(i?"L":"M")+geo(c)).join("");
function mapa(){
  const costa=[[35.22,33.35],[35.1,33.1],[35.07,32.92],[34.97,32.83],[34.93,32.6],[34.85,32.3],[34.75,32.05]];
  const rio=[[35.66,33.25],[35.62,33.1],[35.62,32.9],[35.57,32.71],[35.56,32.5],[35.53,32.3],[35.55,32.1],[35.52,31.95],[35.55,31.76]];
  const lago=[[35.56,32.88],[35.6,32.9],[35.64,32.85],[35.65,32.77],[35.6,32.71],[35.56,32.73],[35.55,32.79],[35.52,32.83]];
  const morto=[[35.53,31.76],[35.59,31.73],[35.57,31.55],[35.53,31.35],[35.45,31.35],[35.47,31.55]];
  const nomes=[["Mar Mediterrâneo",[34.76,32.55],"agua"],["GALILEIA",[35.19,32.92],"reg"],["SAMARIA",[35.0,32.3],"reg"],["JUDEIA",[34.93,31.6],"reg"],["Mar Morto",[35.62,31.52],"agua"],["Jordão",[35.6,32.35],"agua"]];
  return `<svg viewBox="0 0 448 953" role="group" aria-label="Mapa aproximado da terra de Jesus">
  <path class="agua-f" d="${traco(costa)}L0,${geo([34.75,32.05])[1]}L0,0Z"/>
  <path class="rio" d="${traco(rio)}"/><path class="agua-f" d="${traco(lago)}Z"/><path class="agua-f" d="${traco(morto)}Z"/>
  ${nomes.map(([n,c,t])=>{const [x,y]=geo(c);return `<text class="${t}" x="${x}" y="${y}">${n}</text>`}).join("")}
  ${Object.entries(LUGARES).map(([k,l])=>{const [px,py]=geo(l.xy),[dx,dy]=l.desvio||[0,0],x=px+dx,y=py+dy,e=l.lado==="e";
    return (l.desvio?`<line class="guia-linha" x1="${px}" y1="${py}" x2="${x}" y2="${y}"/>`:"")+`<g class="pin" data-lugar="${k}" tabindex="0" role="button" aria-label="${l.nome}"><rect x="${e?x-104:x-10}" y="${y-11}" width="114" height="22"/><circle cx="${x}" cy="${y}" r="6"/><text x="${e?x-12:x+12}" y="${y+4}" text-anchor="${e?"end":"start"}">${l.nome}</text></g>`}).join("")}
  </svg>`;
}

const verso=ref=>(trecho(ref)||[]).map(v=>`<p class="verso"><sup>${v[0]}</sup>${v[1]}</p>`).join("");
const numTemp=k=>+(/^t(\d)e/.exec(k)?.[1]||1);
const miniatura=k=>{const c=CENAS[k];return `<button type="button" data-cena="${k}"><span>${foto(c)}</span><b>${c.nome}</b><small>${c.ref}</small></button>`};
const cartas=ks=>{
  const ts=[...new Set(ks.map(numTemp))].sort();
  return ts.map(t=>`${ts.length>1||t>1?`<h4 class="ano-serie">${t}ª temporada</h4>`:""}<div class="miniaturas">${ks.filter(k=>numTemp(k)===t).map(miniatura).join("")}</div>`).join("");
};
const escolhido={pessoas:"madalena",lugares:"cafarnaum"};

const fichaPessoa=(p,k)=>`<div class="miolo-ficha"><header class="quem"><div class="moldura"><figure>${retrato(k,RETRATOS[k]?`${p.nome} em pintura de ${RETRATOS[k]}`:"")}</figure><small>${RETRATOS[k]||(p.grupo==="Criados pela série"?"Sem pintura: personagem criada pela série":"Sem pintura")}</small></div><div><h2 tabindex="-1">${p.nome}</h2><div class="pills"><span class="pill">${p.papel}</span>${p.ator?`<span class="pill">Na série: ${p.ator}</span>`:""}</div>
<p class="destaque">${p.resumo}</p></div></header>
<div class="lados"><section><h3><span class="pill ok">Na Bíblia</span></h3><p class="ajuda">Toque numa frase para ler o trecho inteiro.</p>${p.biblia.map(([t,r])=>`<details class="tema"><summary>${t}<small>${r}</small></summary>${verso(r)}</details>`).join("")}</section>
<section><h3><span class="pill cri">Na série</span></h3><p class="ajuda">O que The Chosen mostra ou acrescenta.</p><p>${p.serie}</p></section></div>
<h3>Cenas em que aparece</h3>${cartas(p.cenas)}</div>`;

const fichaLugar=l=>`<div class="miolo-ficha"><h2 tabindex="-1">${l.nome}</h2><div class="pills"><span class="pill">${l.regiao}</span></div>
<p class="destaque">${l.resumo}</p>
<details class="tema"><summary>Ler no Evangelho<small>${l.ref}</small></summary>${verso(l.ref)}</details>
${l.nota?`<p class="ajuda">${l.nota}</p>`:""}
<h3>O que acontece aqui</h3>${l.cenas.length?cartas(l.cenas):`<p class="ajuda">Nenhuma cena da linha do tempo se passa aqui ainda.</p>`}</div>`;

const guia=document.createElement("main");guia.className="guia";guia.hidden=true;
$(".app").append(guia);
let tela="";

function escolher(k){
  escolhido[tela]=k;
  const dados=tela==="pessoas"?PESSOAS:LUGARES,ficha=$("#ficha");
  ficha.innerHTML=(tela==="pessoas"?fichaPessoa:fichaLugar)(dados[k],k);
  guia.querySelectorAll("[data-pessoa],[data-lugar]").forEach(b=>{const on=(b.dataset.pessoa||b.dataset.lugar)===k;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});
  ficha.scrollTop=0;
  anima(ficha,[{opacity:0,transform:"translateY(10px)"},{opacity:1,transform:"none"}],{duration:280});
}

function abrirGuia(t){
  fechar();tela=t;
  document.body.classList.add("no-guia");guia.hidden=false;
  const grupos=[...new Set(Object.values(PESSOAS).map(p=>p.grupo))];
  guia.innerHTML=t==="pessoas"
    ?`<div class="cabeca"><h1>As pessoas da história</h1><p class="sub">Quem é quem, o que vem da Bíblia e o que a série criou.</p></div>
      <nav class="indice" aria-label="Pessoas">${grupos.map(g=>`<h3>${g}</h3>${Object.entries(PESSOAS).filter(([,p])=>p.grupo===g).map(([k,p])=>`<button type="button" data-pessoa="${k}"><span>${retrato(k)}</span><b>${p.nome}<small>${p.papel}</small></b></button>`).join("")}`).join("")}</nav>
      <article class="ficha" id="ficha"></article>`
    :`<div class="cabeca"><h1>Os lugares</h1><p class="sub">Toque num ponto do mapa. As posições são aproximadas.</p></div>
      <div class="mapa">${mapa()}</div><article class="ficha" id="ficha"></article>`;
  guia.dataset.tela=t;
  pilula($("#modos"),$(`#modos [data-m=${t}]`));
  escolher(escolhido[t]);
}

document.querySelectorAll("#modos button:not([data-m])").forEach(b=>{b.dataset.m=b.textContent.toLowerCase();b.disabled=false});
const sair=m=>{tela="";guia.hidden=true;document.body.classList.remove("no-guia");montar(m)};
$("#modos").onclick=e=>{
  const m=e.target.dataset.m;if(!m)return;
  if(m==="pessoas"||m==="lugares"){if(m!==tela)abrirGuia(m)}
  else if(tela)sair(m);else if(m!==modo){fechar();montar(m)}
};
guia.addEventListener("click",e=>{
  const c=e.target.closest("[data-cena]");
  if(c){e.stopPropagation();const k=c.dataset.cena;sair(SERIE.includes(k)||/^t\d/.test(k)?"serie":"evangelho");abrir(k);return}
  const b=e.target.closest("[data-pessoa],[data-lugar]");
  if(!b)return;
  escolher(b.dataset.pessoa||b.dataset.lugar);
  if(innerWidth<=900)$("#ficha").scrollIntoView({behavior:calmo?"auto":"smooth"});
});
guia.addEventListener("keydown",e=>{const p=e.target.closest(".pin");if(p&&(e.key==="Enter"||e.key===" ")){e.preventDefault();escolher(p.dataset.lugar)}});

// Kardec das fichas novas; espera o kardec-tela.js carregar
addEventListener("DOMContentLoaded",()=>{
  const servir=titulo=>({ideias:[["Quem quiser ser o maior, que sirva","Ao pedido por lugares de honra, Jesus responde com a humildade.","7.6"]],ler:[[titulo,"7.4"]]});
  Object.assign(K_EXP_PESSOAS,{
    lazaro:K_EXPLICA.lazaro,marta:K_EXPLICA.lazaro,mariabet:K_EXPLICA.lazaro,
    pilatos:{ideias:[["Um reino que não é deste mundo","Na resposta a Pilatos, Jesus fala da vida futura, que para Kardec é o centro do que ele ensinou.","2.2"]],ler:[["“Meu reino não é deste mundo”","2.1"]]},
    tiagomaior:servir("O pedido da mãe de Tiago e João"),
    salomemae:servir("O pedido pelos filhos"),
    cirene:{ideias:[["O que é tomar a própria cruz","Para Kardec, é suportar com coragem as dificuldades que a fé trouxer. A ligação com Simão é nossa.","24.19"]],ler:[["O convite de Jesus a segui-lo","24.18"]]}
  });
});
