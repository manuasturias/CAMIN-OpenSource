// Partituras de CAMÍN. Grados de la escala, "." silencio, "-" prolongación.
// Ocho compases de llamada y respuesta, una vuelta con contrapunto y coda.
const caminModes={
 mayor:[0,2,4,5,7,9,11], menor:[0,2,3,5,7,8,10], dórico:[0,2,3,5,7,9,10],
 folk:[0,2,4,5,7,9,10], lidio:[0,2,4,6,7,9,11], frigio:[0,1,3,5,7,8,10]
};
function part(key,name,tonic,mode,bpm,style,roots,phrase,ending){
 const steps=caminModes[mode],scale=Array.from({length:14},(_,i)=>tonic+steps[i%7]+12*Math.floor(i/7));
 const bars=phrase.split(' '),tail=ending.split(' ');
 const melody=[...bars,...bars.slice(0,4),bars[5],bars[4],...tail];
 caminScores.push({key,name,scale,style,beat:30/bpm,roots:roots+roots.slice(0,4)+roots[5]+roots[4]+roots.slice(-2),melody});
}
['title','piedras','aviles'].forEach((key,i)=>caminScores[i].key=key);
// Primera etapa
part('chase','El cuervo y el pan',62,'dórico',158,'race','11764551','1.13.5.3 1.13.56. 7.65.43. 6-5-3.2. 4.46.8.6 5.57.9.7 5.32.523 1---..55','985.532. 1---.321');
part('bus','Despertar a Miguel',55,'folk',122,'funk','11451751','1..31.5. ..3.5-3. 4..64.8. 7.5..32. 1..35.8. 7.76.5.. 3.2.52.. 1---..55','5.53.232 1--.1...');
part('xixon','Xixón',64,'mayor',110,'pop','15641451','3-5.8-7. 5---..32 6-5.3-2. 4--32--- 3-5.89-8 6--.4-3. 2-35.2-. 1-----..','7-89.7-5 8-------');
part('deva','El Güeyu de Deva',62,'lidio',112,'harp','12415121','1-2-34 5--.42 4-68-6 5---.3 2-53-5 8-76-5 4-23-2 1-----','9-42-5 8-----');
part('jose','JoseQuiz',57,'dórico',116,'clock','11465151','5.31..31 5.31..23 4.24.64. 6--55--- 2.52..32 3.13..53 2.35.232 1---.3.4','5.65.432 1---.1..');
part('trail','Camín de La Cruz',60,'folk',123,'folk','14175451','1-35-3 4-62-4 3-51-3 2---.7 5-78-5 6-42-4 5-32-3 1-----','2-35-7 8----5');
part('staff','El bastón de Pilo',59,'mayor',105,'clock','14364551','1.5.31.. 4.6.42.. 3.53.753 6---5-3- 4.8.64.. 5.9.75.. 3.2.5.2. 1---..31','5.32.532 1--.1...');
part('ascent','Alto la Cruz',60,'dórico',146,'march','13457451','1--.135- 3--.356- 4--.468- 5--.578- 7-5-3-5- 6-4-2-4- 5-6-7-9- 8-----55','9-7-5-7- 8---8---');
part('descent','Bajada a Niévares',64,'menor',163,'race','17643551','8753.5.3 7652.5.2 6531.3.1 4--.432. 3.537.53 2.425.42 5-32.523 1---..58','9.875432 1--.1357');
part('picnic','El claro del bosque',60,'mayor',87,'harp','16431541','3--.2-15 6---..35 4--.6-54 3-----.. 8--.7-65 2---..32 4-32.4-- 3---1---','6-54.2-- 1-------');
part('amandi','Amandi',65,'folk',125,'folk','14175141','5-32-1 4-64-2 3-51-5 7---.6 5-23-5 8-53-1 4-62-3 1-----','6-45-2 1----3');
part('farts','Los pedos de Miguel',53,'folk',131,'funk','14175151','1.1..3.5 4..2.4.. 3.1..5.3 2..7.5.. 5.2.53.. 8..5.3.. 2.2..52. 1-..1-..','5.3..23. 1.1.....');
part('berries','Recoger arándanos',65,'lidio',142,'pop','12641521','1.35.53. 2.46.64. 6.8.9-86 4-..4-32 1.35.8.5 7.59.7.5 4-32.42. 1---..23','9-86.54. 3-2-1---');
part('brecena','Breceña',59,'mayor',92,'folk','16451451','3--2-1 6--5-3 4-64-3 2----- 1-35-8 6--.54 3-25-2 1-----','5-72-5 8-----');
part('pool','La poza',62,'lidio',79,'harp','12145121','1---.235 4--.2--- 3---.578 6-----.. 5---.753 1--.3--- 4---.432 1-------','9---.654 3---1---');
part('jano','Jano el Vividor',58,'folk',115,'funk','14761541','3.5-.81. 4..6.84. 7.5-.72. 6--.53.. 3.5-.83. 5..7.95. 4.6.4-2. 1---..12','8.6.4-2. 3---1-..');
part('cider','Más sidrina',62,'mayor',152,'folk','11544151','1.3355 8-53-1 2.5577 6-42-4 4.6688 5-31-3 2-57-5 8--.53','9-75-7 8--8--');
part('chapel','La capilla de noche',57,'menor',74,'mist','16543151','1-----35 6---5--- 2-----32 4---..21 3---..57 8---5--- 2---..32 1-------','5---2--- 1-------');
part('statue','La estatua rota',60,'frigio',98,'clock','12146521','1.2-.51. 2.4-.62. 1.3-.51. 4---.32. 6.8-.64. 5.7-.53. 2..42..4 1-------','6.42.421 1---....');
// Segunda etapa
part('dawn','Amanece en Breceña',64,'mayor',100,'harp','14162551','1-23-5 6--.54 3-51-3 6----- 4-26-4 5--.32 2-57-9 8-----','7-52-5 8----5');
part('pack','La mochila de Pilo',60,'mayor',118,'funk','13641451','1.35..31 3.57..53 6..86.5. 4.2..4.. 1.35..85 4.68..64 5..25.23 1---.5..','7..59.75 8---.3..');
part('drive','El viaje de Jano',57,'dórico',161,'race','17461571','1-15.31. 7-75.32. 4-46.84. 6-65.43. 1-35.83. 5-57.95. 7.65.732 1---1357','7.98.765 8---.555');
part('sietes','Sietes',62,'folk',129,'folk','17141541','5-31-3 2-57-5 8-53-1 4---.6 5-35-8 9-75-2 4-64-2 1-----','4-68-6 5--3-1');
part('vitor','VítorQuiz',60,'folk',137,'folk','14417551','3.5353 4.6464 6-48-6 5--.35 7.5757 9.7575 2-35-2 1-----','5-79-7 8--.53');
part('anayo','Anayo',55,'mayor',104,'pop','14625151','1-3.5--3 4.68.6-- 6-5.3--1 2.46.4-- 5-7.9--7 8.53.1-- 2.35.32- 1-------','9.75.32- 1---5---');
part('bar','Bar La Bolera',58,'mayor',119,'funk','14516351','5..3.135 6..4.246 7..5.257 8--.5-3. 6..3.136 7..3.357 5.22.532 1---.13.','9.75.752 3--.1-..');
part('hunt','Cazar el jabalí',57,'menor',147,'march','11645151','1..15.31 1..15.32 6..63.16 4..46.24 5.5.725. 8.5.318. 2.3.52.3 1---..55','5.65.432 1-..1-..');
part('miyares','Camino a Miyares',59,'dórico',108,'harp','17461541','3--.5-67 5---2--- 4--.2-46 5-----.. 8--.5-31 2---5--- 6-42.3-- 1-------','6-89.6-- 5---8---');
part('book','Miyares',62,'mayor',95,'folk','14516351','1--5-3 4--6-4 5-79-7 8----- 6-53-1 3--.57 5-32-3 1-----','7-95-7 8-----');
part('poem','La Uz',64,'menor',80,'mist','16374551','5---3-2- 1-----.. 3---5-78 7---..52 4---6-54 5-----32 2--.3-2- 1-------','5--.7-5- 8-------');
part('llamesWalk','Camino a Llames',60,'dórico',113,'folk','15741451','1-23-5 2-57-5 7-56-7 6---.4 5-31-5 6-42-4 2-35-2 1-----','2-57-9 8-----');
part('llames','Llames de Parres',62,'mayor',101,'pop','13642551','5-3.1-2. 3--.7-5. 6-5.3-1. 4--.6-8. 9-6.4-2. 5--.3-2. 7-5.2-3. 1-----..','7-9.5-7. 8-------');
part('inn','La Posada de la Venta',57,'mayor',90,'harp','16425151','3-51-3 6--.53 4-68-6 2---.4 5-79-7 8--.53 2-52-3 1-----','5-75-2 3--1--');
part('night','Anochece en Llames',59,'menor',72,'mist','14673551','1---..35 4-----32 6---..58 7-----.. 3---..57 5-----32 2---..52 1-------','2---.352 1-------');
part('marino','MariñoQuiz',62,'lidio',118,'clock','12641521','3.5..853 4.6..964 6.8..986 4---3-2- 1.3..531 5.7..975 2.4..642 1---..23','4.6..942 3---1---');
part('mosquito','Láser antimosquitos',60,'frigio',165,'race','12164521','8.218.21 9.429.42 8.318.31 6.536.53 4.624.62 5.735.73 2.42.642 1-..12.5','9.86.542 1-1-..21');
part('hide','El escondite de Pilo',55,'dórico',115,'funk','14173451','1...35.. 4..2..4. 1...58.. 7..5..2. 3.5..73. 4.6..84. 2..35.2. 1--..5..','5..32.5. 1.....31');
part('pilo','PiloQuiz',62,'folk',124,'march','15147451','1-35.83. 2-57.92. 3-51.35. 4---6-4- 7-57.52. 6-48.64. 5.32.523 1-----..','5.79.757 8-----..');
// Tercera etapa y desenlace
part('breakfast','Desayuno en Llames',64,'mayor',105,'pop','15416551','1.35.3-- 2.57.5-- 4.68.6-- 5--3.1.. 6.53.1-- 5.32.5-- 7-5-3-2- 1-------','9-7-5-7- 8-------');
part('bridge','Puente Vieyu',57,'folk',122,'folk','14517451','3-15-3 6-42-4 5-27-5 8--.53 7-52-5 6-84-6 5-32-3 1-----','9-75-7 8--.53');
part('river','Rodaje en el río',62,'lidio',138,'pop','12451251','1.35.853 2.46.964 4-6.8-64 5-3.2--- 3.58.985 4.69.864 5-32.523 1---..35','5-79.757 8---5---');
part('cangas','Cangas de Onís',60,'mayor',128,'folk','14165451','5-83-5 6-84-6 3-51-3 6---.5 2-57-9 8-64-6 5-32-5 1-----','7-95-7 8--.53');
part('meal','La Regenta',55,'mayor',100,'funk','14625151','3..5.831 4..6.842 6.8..65. 4-2-..42 5..7.952 8..5.318 7.5..32. 1---.13.','7.9..75. 8---..53');
part('miguel','MiguelQuiz',52,'menor',144,'race','11673451','1.135.31 1.15.8.5 6.653.16 7-52.7.. 3.357.53 4.46.8.6 5.52.352 1---1.11','5.578.75 8---1.11');
part('lastWalk','Rumbo a Cuadonga',62,'folk',116,'march','14167551','1---3-5- 6-4-2--- 3---5-8- 6-----5- 7---2-5- 9-7-5--- 3-5-7-9- 8-------','5-7-9-7- 8---5---');
part('nuns','Vítor contra las monjas',57,'frigio',159,'race','12164521','1.11.531 2.22.642 1.11.853 6-5-3-1- 4.44.864 5.55.975 2.42.642 1---1.11','9.86.429 8---1.11');
part('promise','La promesa',59,'dórico',90,'march','14673551','1---5-3- 4---2-4- 6---8-6- 7-----5- 3---5-7- 9---7-5- 2--.3-2- 1-------','7--.9-7- 8-------');
part('cuadonga','Cuadonga',62,'mayor',107,'folk','14165451','1-35-8 6-84-6 5-31-3 6---.8 9-75-7 8-64-2 5-79-7 8-----','5-32-5 8----5');
part('santina','La Santina',65,'mayor',68,'mist','16415351','1---3--- 6-----53 4---6--- 5------- 2---5--- 3-----21 2---3-2- 1-------','7---5-7- 8-------');
part('king','Pelayo y la llave',55,'dórico',105,'march','13547651','1---1-5- 3-5-7--- 5---2-5- 4-6-8--- 7---5-2- 6-5-3--- 5--.7-5- 8-------','5--.2-3- 1-------');
part('code','El código',59,'frigio',112,'clock','12516421','1.5..21. 2.6..42. 5.3..75. 8---.51. 6.3..86. 4.2..64. 2.12.421 1---....','9.89.642 1---..21');
part('cave','La cueva',52,'menor',119,'mist','15467151','1---.53. 2---..57 4--.6-4- 6-----.. 7---.52. 1---..35 2--.532. 1-----..','5--.975. 8-----..');
part('wish','Los deseos',62,'lidio',83,'harp','12415121','1---3589 6---4--- 8--.6-42 3-----.. 5---2579 8---5--- 4--.2-4- 3---1---','9--.6-4- 5---8---');
part('epilogue','Epílogo',59,'menor',76,'harp','16374551','1--.3-5- 6---..53 3--.5-8- 7-----.. 4--.6-8- 9---..75 2-35.2-- 1-------','5-79.7-- 8-------');
part('credits','El entamu d’otru camín',62,'folk',116,'folk','14175451','1-35-6 8--6-4 5-31-3 7---.5 9-75-2 6-84-6 5-32-5 8-----','2-35-7 8----5');
part('gallery','Galería de minijuegos',60,'mayor',132,'pop','15641451','1.35.8-5 7.52.5-- 6.53.6-8 4.26.4-- 3.51.3-5 6.84.6-- 7-52.352 1---.5..','9-75.757 8---..53');

part('church','Iglesia de Anayo',60,'dórico',76,'mist','14517651','1---.35- 6---4--- 5-----32 1------- 7---..52 6---4--- 2-----35 1-------','5-----79 8-------');
const scoreIndex=new Map(caminScores.map((s,i)=>[s.key,i]));
const sceneMusic={
 cover:'title','mobile-setup':'title',menu:'title',welcome:'title',card:'title',saves:'title','save-delete-confirmation':'title',
 sound:'title',game:'piedras',chase:'chase',inside:'piedras',aviles:'aviles',key:'aviles',
 'bus-game':'bus',xixon:'xixon',ascent:'ascent','river-descent':'descent',amandi:'amandi',
 'miguel-trail':'farts','blueberry-pick':'berries','cider-game':'cider','statue-puzzle':'statue',
 backpack:'pack','jano-drive':'drive',anayo:'anayo','hunt-thirteen':'hunt',poem14:'poem',
 mosquito15:'mosquito','llames-breakfast':'breakfast',river18:'river',cangas:'cangas',
 nun20:'nuns',promise21:'promise',code22:'code',caveFinal:'cave','minigame-gallery':'gallery'
};
let storyTrack='title';
function musicCue(key){storyTrack=key}
function finaleCue(part){
 if(['prayer','m2lit'].includes(part))return 'santina';
 if(['key','pelayo','finalIntro','insertKey','unlock'].includes(part))return 'king';
 if(['codeIntro','codeHelp','codeReward','miguelCode'].includes(part))return 'code';
 if(['caveOpening','caveDark','caveLit'].includes(part))return 'cave';
 if(part==='wishes')return 'wish';
 if(part==='epilogue')return 'epilogue';
 if(['credits','coffee','farewell','rollingCredits','endNotes','janoPostCredits'].includes(part))return 'credits';
 return 'cuadonga';
}
function currentScore(){
 const replay=window.caminReplayContext;
 if(replay)return undefined; // La ventana principal mantiene el tema de la repetición.
 if(screen==='minigame-replay')return scoreIndex.get(galleryPlaying?.id);
 if(screen==='anayo'&&anayo.churchInside){storyTrack='church';return scoreIndex.get(storyTrack)}
 if(screen==='exit-confirmation')return requestedScore;
 if(screen==='special')return scoreIndex.get(storyTrack);
 let key=sceneMusic[screen];
 if(screen==='brecena')key=brecena.toSietes?'sietes':brecena.morning?'dawn':brecena.night?'chapel':brecena.zone===0?'pool':'brecena';
 if(screen==='llames')key=llames.hideMode?'hide':llames.night?'night':llames.room==='outside'?'llames':'inn';
 if(screen==='cuadonga9')key=cuadonga9.inside?'santina':'cuadonga';
 if(key)storyTrack=key;
 return scoreIndex.get(key);
}
