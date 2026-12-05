export const models = [
 {id:'english', name:'DistilBERT — anglais',repo:'Xenova/distilbert-base-uncased-finetuned-sst-2-english',source:'https://huggingface.co/distilbert/distilbert-base-uncased-finetuned-sst-2-english',training:'Critiques de films (SST-2)',languages:['en'],langText:'Anglais',classes:'2 classes · positif / négatif',size:'≈ 68 Mo',n:2,type:'binary'},
 {id:'reviews', name:'BERT multilingue — NLP Town',repo:'Xenova/bert-base-multilingual-uncased-sentiment',source:'https://huggingface.co/nlptown/bert-base-multilingual-uncased-sentiment',training:'Avis de produits dans 6 langues, dont 140 000 en français',languages:['fr','en','es','de','it','nl'],langText:'Français, anglais, espagnol, allemand, italien, néerlandais',classes:'5 classes · notes de 1 à 5 étoiles',size:'≈ 170 Mo (estimation)',n:5,type:'stars'},
 {id:'multi',name:'DistilBERT multilingue — Tabularis AI',repo:'onnx-community/multilingual-sentiment-analysis-ONNX',source:'https://huggingface.co/tabularisai/multilingual-sentiment-analysis',training:'Textes synthétiques multilingues générés par LLM',languages:['fr','en','es','de','it','nl','zh','zh-Hant','ja','ar','pt','ru','ko','hi','bn','ms','te','vi','tr','pl','uk','tl','gsw','sw'],langText:'23 langues annoncées, dont français, chinois, japonais, arabe',classes:'5 classes · très négatif à très positif',size:'≈ 136 Mo',n:5,type:'sentiment'}
];
export const languages=[['fr','Français'],['en','Anglais'],['es','Espagnol'],['de','Allemand'],['it','Italien'],['nl','Néerlandais'],['zh','Chinois simplifié'],['zh-Hant','Chinois traditionnel'],['ja','Japonais'],['ar','Arabe'],['pt','Portugais']];
export const examples = [
  {
    "name": "J’ai adoré le film au ciné-club hier soir, il est vraiment magnifique !",
    "texts": {
      "fr": "J’ai adoré le film au ciné-club hier soir, il est vraiment magnifique !",
      "en": "I loved the film at the film club last night; it really is wonderful!",
      "es": "¡Me encantó la película del cineclub de anoche, es realmente magnífica!",
      "de": "Ich habe den Film gestern Abend im Filmclub geliebt, er ist wirklich großartig!",
      "it": "Ho adorato il film di ieri sera al cineclub, è davvero magnifico!",
      "nl": "Ik vond de film gisteravond bij de filmclub geweldig, hij is echt prachtig!",
      "zh": "我太喜欢昨晚电影俱乐部放映的电影了，真的很精彩！",
      "zh-Hant": "我太喜歡昨晚電影俱樂部放映的電影了，真的很精彩！",
      "ja": "昨夜の映画クラブで見た映画が大好きでした。本当に素晴らしいです！",
      "ar": "أحببت الفيلم الذي شاهدته في نادي السينما مساء أمس، إنه رائع حقًا!",
      "pt": "Adorei o filme de ontem à noite no cineclube, é mesmo magnífico!"
    }
  },
  {
    "name": "J’ai adoré le film du ciné-club, mais je ne le regarderai jamais une deuxième fois.",
    "texts": {
      "fr": "J’ai adoré le film du ciné-club, mais je ne le regarderai jamais une deuxième fois.",
      "en": "I loved the film at the film club, but I will never watch it a second time.",
      "es": "Me encantó la película del cineclub, pero nunca la veré por segunda vez.",
      "de": "Ich habe den Film im Filmclub geliebt, aber ich werde ihn nie ein zweites Mal ansehen.",
      "it": "Ho adorato il film del cineclub, ma non lo guarderò mai una seconda volta.",
      "nl": "Ik vond de film bij de filmclub geweldig, maar ik zal hem nooit een tweede keer bekijken.",
      "zh": "我很喜欢电影俱乐部放映的那部电影，但我绝不会再看第二遍。",
      "zh-Hant": "我很喜歡電影俱樂部放映的那部電影，但我絕不會再看第二遍。",
      "ja": "映画クラブで見た映画は大好きでしたが、二度と見ません。",
      "ar": "أحببت فيلم نادي السينما، لكنني لن أشاهده مرة ثانية أبدًا.",
      "pt": "Adorei o filme do cineclube, mas nunca o verei uma segunda vez."
    }
  },
  {
    "name": "Le film du ciné-club n’était pas mal.",
    "texts": {
      "fr": "Le film du ciné-club n’était pas mal.",
      "en": "The film at the film club was not bad.",
      "es": "La película del cineclub no estuvo mal.",
      "de": "Der Film im Filmclub war nicht schlecht.",
      "it": "Il film del cineclub non era male.",
      "nl": "De film bij de filmclub was niet slecht.",
      "zh": "电影俱乐部放映的那部电影还不错。",
      "zh-Hant": "電影俱樂部放映的那部電影還不錯。",
      "ja": "映画クラブで見た映画は悪くなかったです。",
      "ar": "لم يكن فيلم نادي السينما سيئًا.",
      "pt": "O filme do cineclube não foi mau."
    }
  },
  {
    "name": "Quel bonheur de se lever à six heures trente du matin !",
    "texts": {
      "fr": "Quel bonheur de se lever à six heures trente du matin !",
      "en": "What a joy to get up at half past six in the morning!",
      "es": "¡Qué alegría levantarse a las seis y media de la mañana!",
      "de": "Was für eine Freude, morgens um halb sieben aufzustehen!",
      "it": "Che gioia alzarsi alle sei e mezza del mattino!",
      "nl": "Wat een genot om ’s ochtends om halfzeven op te staan!",
      "zh": "早上六点半起床真是太幸福了！",
      "zh-Hant": "早上六點半起床真是太幸福了！",
      "ja": "朝6時半に起きるなんて、なんて幸せなんでしょう！",
      "ar": "يا لها من سعادة أن أستيقظ في السادسة والنصف صباحًا!",
      "pt": "Que alegria levantar-me às seis e meia da manhã!"
    }
  },
  {
    "name": "Génial, l’ordinateur que j’utilise d’habitude en salle de technologie vient encore de tomber en panne !",
    "texts": {
      "fr": "Génial, l’ordinateur que j’utilise d’habitude en salle de technologie vient encore de tomber en panne !",
      "en": "Great, the computer I usually use in the technology classroom has just broken down again!",
      "es": "¡Genial, el ordenador que suelo usar en el aula de tecnología acaba de estropearse otra vez!",
      "de": "Toll, der Computer, den ich normalerweise im Technikraum benutze, ist gerade schon wieder kaputtgegangen!",
      "it": "Fantastico, il computer che uso di solito nell’aula di tecnologia si è appena guastato di nuovo!",
      "nl": "Geweldig, de computer die ik normaal in het technieklokaal gebruik, is net alweer kapotgegaan!",
      "zh": "太棒了，我平时在技术课教室用的电脑刚刚又坏了！",
      "zh-Hant": "太棒了，我平時在科技課教室用的電腦剛剛又壞了！",
      "ja": "最高だね、技術の教室でいつも使っているパソコンがまた壊れたよ！",
      "ar": "رائع، الحاسوب الذي أستخدمه عادة في قاعة التكنولوجيا تعطل للتو مرة أخرى!",
      "pt": "Fantástico, o computador que costumo usar na sala de tecnologia acabou de avariar outra vez!"
    }
  },
  {
    "name": "Bravo, tu as réussi à supprimer tous les fichiers de ma clef USB !",
    "texts": {
      "fr": "Bravo, tu as réussi à supprimer tous les fichiers de ma clef USB !",
      "en": "Well done, you managed to delete all the files on my USB drive!",
      "es": "¡Bravo, has conseguido borrar todos los archivos de mi memoria USB!",
      "de": "Bravo, du hast es geschafft, alle Dateien auf meinem USB-Stick zu löschen!",
      "it": "Bravo, sei riuscito a cancellare tutti i file della mia chiavetta USB!",
      "nl": "Bravo, je hebt het voor elkaar gekregen om alle bestanden op mijn USB-stick te wissen!",
      "zh": "真棒，你成功地把我U盘里的所有文件都删掉了！",
      "zh-Hant": "真棒，你成功地把我隨身碟裡的所有檔案都刪掉了！",
      "ja": "お見事、私のUSBメモリのファイルを全部消してくれたね！",
      "ar": "أحسنت، لقد نجحت في حذف جميع الملفات من ذاكرة USB الخاصة بي!",
      "pt": "Bravo, conseguiste apagar todos os ficheiros da minha pen USB!"
    }
  },
  {
    "name": "Super, encore un contrôle de mathématiques !",
    "texts": {
      "fr": "Super, encore un contrôle de mathématiques !",
      "en": "Great, another maths test!",
      "es": "¡Genial, otro examen de matemáticas!",
      "de": "Super, schon wieder eine Mathearbeit!",
      "it": "Fantastico, un’altra verifica di matematica!",
      "nl": "Geweldig, alweer een wiskundetoets!",
      "zh": "太好了，又要考数学了！",
      "zh-Hant": "太好了，又要考數學了！",
      "ja": "やった、また数学のテストだ！",
      "ar": "رائع، اختبار آخر في الرياضيات!",
      "pt": "Ótimo, mais um teste de matemática!"
    }
  },
  {
    "name": "J’ai obtenu une mauvaise note en mathématiques ce matin, ce qui m’a beaucoup déçue. Heureusement, mon professeur m’a expliqué mes erreurs et je pense pouvoir progresser. Finalement, cette journée n’a pas été aussi mauvaise que je le pensais.",
    "texts": {
      "fr": "J’ai obtenu une mauvaise note en mathématiques ce matin, ce qui m’a beaucoup déçue. Heureusement, mon professeur m’a expliqué mes erreurs et je pense pouvoir progresser. Finalement, cette journée n’a pas été aussi mauvaise que je le pensais.",
      "en": "I got a bad grade in maths this morning, which really disappointed me. Fortunately, my teacher explained my mistakes to me, and I think I can improve. In the end, the day was not as bad as I thought.",
      "es": "Esta mañana saqué una mala nota en matemáticas, lo que me decepcionó mucho. Por suerte, mi profesor me explicó mis errores y creo que puedo mejorar. Al final, el día no fue tan malo como pensaba.",
      "de": "Heute Morgen habe ich eine schlechte Note in Mathe bekommen, was mich sehr enttäuscht hat. Zum Glück hat mir mein Lehrer meine Fehler erklärt, und ich glaube, dass ich mich verbessern kann. Letztendlich war der Tag nicht so schlecht, wie ich dachte.",
      "it": "Stamattina ho preso un brutto voto in matematica, il che mi ha molto delusa. Per fortuna il mio insegnante mi ha spiegato i miei errori e penso di poter migliorare. Alla fine la giornata non è stata così brutta come pensavo.",
      "nl": "Ik heb vanochtend een slecht cijfer voor wiskunde gekregen, wat me erg teleurstelde. Gelukkig heeft mijn leraar mijn fouten uitgelegd en denk ik dat ik vooruitgang kan boeken. Uiteindelijk was deze dag niet zo slecht als ik dacht.",
      "zh": "今天早上我的数学成绩很差，这让我非常失望。幸好老师给我解释了错在哪里，我觉得自己还能进步。最后，这一天并没有我想象的那么糟糕。",
      "zh-Hant": "今天早上我的數學成績很差，這讓我非常失望。幸好老師給我解釋了錯在哪裡，我覺得自己還能進步。最後，這一天並沒有我想像的那麼糟糕。",
      "ja": "今朝、数学で悪い点を取って、とてもがっかりしました。幸い、先生が間違いを説明してくれたので、上達できると思います。結局、今日は思っていたほど悪い一日ではありませんでした。",
      "ar": "حصلت على علامة سيئة في الرياضيات هذا الصباح، مما أصابني بخيبة أمل كبيرة. لحسن الحظ، شرح لي أستاذي أخطائي وأعتقد أنني أستطيع التحسن. في النهاية، لم يكن هذا اليوم سيئًا كما ظننت.",
      "pt": "Tive uma má nota a matemática esta manhã, o que me deixou muito desiludida. Felizmente, o meu professor explicou-me os meus erros e penso que posso melhorar. Afinal, este dia não foi tão mau como eu pensava."
    }
  },
  {
    "name": "J’en ai pleuré.",
    "texts": {
      "fr": "J’en ai pleuré.",
      "en": "It made me cry.",
      "es": "Me hizo llorar.",
      "de": "Ich habe deswegen geweint.",
      "it": "Mi ha fatto piangere.",
      "nl": "Ik heb erom gehuild.",
      "zh": "我都哭了。",
      "zh-Hant": "我都哭了。",
      "ja": "それで泣いてしまいました。",
      "ar": "لقد بكيت بسبب ذلك.",
      "pt": "Fez-me chorar."
    }
  },
  {
    "name": "Je suis triste de partir des Loges après cette remise des prix, mais heureuse de commencer une nouvelle vie.",
    "texts": {
      "fr": "Je suis triste de partir des Loges après cette remise des prix, mais heureuse de commencer une nouvelle vie.",
      "en": "I am sad to leave Les Loges after this awards ceremony, but happy to start a new life.",
      "es": "Me entristece dejar Les Loges después de esta entrega de premios, pero estoy feliz de comenzar una nueva vida.",
      "de": "Ich bin traurig, Les Loges nach dieser Preisverleihung zu verlassen, aber glücklich, ein neues Leben zu beginnen.",
      "it": "Sono triste di lasciare Les Loges dopo questa premiazione, ma felice di iniziare una nuova vita.",
      "nl": "Ik ben verdrietig dat ik Les Loges na deze prijsuitreiking verlaat, maar blij dat ik een nieuw leven begin.",
      "zh": "颁奖典礼结束后就要离开莱洛日学校，我很难过，但也很高兴能开始新的生活。",
      "zh-Hant": "頒獎典禮結束後就要離開萊洛日學校，我很難過，但也很高興能開始新的生活。",
      "ja": "この表彰式の後にレ・ロージュを去るのは悲しいですが、新しい生活を始めるのはうれしいです。",
      "ar": "أنا حزينة لمغادرة مدرسة لي لوج بعد حفل توزيع الجوائز هذا، لكنني سعيدة ببدء حياة جديدة.",
      "pt": "Estou triste por deixar Les Loges depois desta cerimónia de entrega de prémios, mas feliz por começar uma nova vida."
    }
  }
];
const nativeNames={binary:['Négatif','Positif'],stars:['1 étoile','2 étoiles','3 étoiles','4 étoiles','5 étoiles'],sentiment:['Très négatif','Négatif','Neutre','Positif','Très positif']};
export function normalizeScores(model,raw){
 if(!Array.isArray(raw)||raw.length!==model.n)throw Error(`Le modèle n’a pas renvoyé ses ${model.n} classes.`);
 const scores=Array(model.n).fill(null);
 for(const row of raw){const label=String(row.label).toLowerCase().trim().replace(/_/g,' ');let index;
 if(model.type==='binary')index=['negative','positive'].indexOf(label);
 else if(model.type==='stars')index=/^[1-5] stars?$/.test(label)?Number(label[0])-1:-1;
 else index=['very negative','negative','neutral','positive','very positive'].indexOf(label);
 if(index<0&&/^label [0-4]$/.test(label))index=Number(label.slice(-1));
 if(index<0||index>=model.n||scores[index]!==null||!Number.isFinite(row.score)||row.score<0||row.score>1)throw Error('Classe ou score inattendu : '+row.label);
 scores[index]=row.score;}
 if(scores.some(s=>s===null)||Math.abs(scores.reduce((a,b)=>a+b,0)-1)>.015)throw Error('Scores incomplets ou non normalisés.');
 const native=scores.map((score,i)=>({label:nativeNames[model.type][i],score,polarity:model.n===2?(i?'pos':'neg'):i<2?'neg':i===2?'mid':'pos'}));
 const top=native.reduce((a,b)=>a.score>=b.score?a:b);
 const grouped=model.n===2?[scores[0],null,scores[1]]:[scores[0]+scores[1],scores[2],scores[3]+scores[4]];
 return {native,top,grouped};
}
