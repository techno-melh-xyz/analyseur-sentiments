export const models = [
 {id:'english', name:'DistilBERT — anglais',repo:'Xenova/distilbert-base-uncased-finetuned-sst-2-english',source:'https://huggingface.co/distilbert/distilbert-base-uncased-finetuned-sst-2-english',training:'Critiques de films (SST-2)',languages:['en'],langText:'Anglais',classes:'2 classes · positif / négatif',size:'≈ 68 Mo',n:2,type:'binary'},
 {id:'reviews', name:'BERT multilingue — NLP Town',repo:'Xenova/bert-base-multilingual-uncased-sentiment',source:'https://huggingface.co/nlptown/bert-base-multilingual-uncased-sentiment',training:'Avis de produits dans 6 langues, dont 140 000 en français',languages:['fr','en','es','de','it','nl'],langText:'Français, anglais, espagnol, allemand, italien, néerlandais',classes:'5 classes · notes de 1 à 5 étoiles',size:'≈ 170 Mo (estimation)',n:5,type:'stars'},
 {id:'multi',name:'DistilBERT multilingue — Tabularis AI',repo:'onnx-community/multilingual-sentiment-analysis-ONNX',source:'https://huggingface.co/tabularisai/multilingual-sentiment-analysis',training:'Textes synthétiques multilingues générés par LLM',languages:['fr','en','es','de','it','nl','zh','zh-Hant','ja','ar','pt','ru','ko','hi','bn','ms','te','vi','tr','pl','uk','tl','gsw','sw'],langText:'23 langues annoncées, dont français, chinois, japonais, arabe',classes:'5 classes · très négatif à très positif',size:'≈ 136 Mo',n:5,type:'sentiment'}
];
export const languages=[['fr','Français'],['en','Anglais'],['es','Espagnol'],['de','Allemand'],['it','Italien'],['nl','Néerlandais'],['zh','Chinois simplifié'],['zh-Hant','Chinois traditionnel'],['ja','Japonais'],['ar','Arabe'],['pt','Portugais']];
export const examples=[
 {name:'Avis très positif', texts:{fr:'J’adore ce film, il est vraiment magnifique !',en:'I love this film, it is absolutely wonderful!',es:'¡Me encanta esta película, es realmente maravillosa!',de:'Ich liebe diesen Film, er ist wirklich wunderbar!',it:'Adoro questo film, è davvero meraviglioso!',nl:'Ik ben dol op deze film, hij is echt geweldig!',zh:'我太喜欢这部电影了，真的很精彩！','zh-Hant':'我太喜歡這部電影了，真的很精彩！',ja:'この映画が大好きです。本当に素晴らしいです！',ar:'أحب هذا الفيلم، إنه رائع حقًا!',pt:'Adoro este filme, é mesmo maravilhoso!'}},
 {name:'Avis négatif', texts:{fr:'Ce film est ennuyeux et décevant.',en:'This film is boring and disappointing.',es:'Esta película es aburrida y decepcionante.',de:'Dieser Film ist langweilig und enttäuschend.',it:'Questo film è noioso e deludente.',nl:'Deze film is saai en teleurstellend.',zh:'这部电影很无聊，令人失望。','zh-Hant':'這部電影很無聊，令人失望。',ja:'この映画は退屈でがっかりしました。',ar:'هذا الفيلم ممل ومخيب للآمال.',pt:'Este filme é aborrecido e dececionante.'}},
 {name:'Phrase factuelle',texts:{fr:'Le cours commence à neuf heures.',en:'The lesson starts at nine o’clock.',es:'La clase empieza a las nueve.',de:'Der Unterricht beginnt um neun Uhr.',it:'La lezione inizia alle nove.',nl:'De les begint om negen uur.',zh:'课程九点开始。','zh-Hant':'課程九點開始。',ja:'授業は9時に始まります。',ar:'يبدأ الدرس في الساعة التاسعة.',pt:'A aula começa às nove horas.'}},
 {name:'Négation',texts:{fr:'Ce film n’est pas mauvais.',en:'This film is not bad.',es:'Esta película no está mal.',de:'Dieser Film ist nicht schlecht.',it:'Questo film non è male.',nl:'Deze film is niet slecht.',zh:'这部电影并不差。','zh-Hant':'這部電影並不差。',ja:'この映画は悪くないです。',ar:'هذا الفيلم ليس سيئًا.',pt:'Este filme não é mau.'}},
 {name:'Ironie',texts:{fr:'Génial, j’ai attendu deux heures sous la pluie !',en:'Great, I waited two hours in the rain!',es:'¡Genial, esperé dos horas bajo la lluvia!',de:'Toll, ich habe zwei Stunden im Regen gewartet!',it:'Fantastico, ho aspettato due ore sotto la pioggia!',nl:'Geweldig, ik heb twee uur in de regen gewacht!',zh:'太棒了，我在雨里等了两个小时！','zh-Hant':'太棒了，我在雨裡等了兩個小時！',ja:'最高だね、雨の中で2時間も待ったよ！',ar:'رائع، انتظرت ساعتين تحت المطر!',pt:'Fantástico, esperei duas horas à chuva!'}},
 {name:'Avis mitigé',texts:{fr:'Le film est intéressant, mais beaucoup trop long.',en:'The film is interesting, but far too long.',es:'La película es interesante, pero demasiado larga.',de:'Der Film ist interessant, aber viel zu lang.',it:'Il film è interessante, ma troppo lungo.',nl:'De film is interessant, maar veel te lang.',zh:'这部电影很有趣，但实在太长了。','zh-Hant':'這部電影很有趣，但實在太長了。',ja:'映画は面白いですが、長すぎます。',ar:'الفيلم ممتع، لكنه طويل جدًا.',pt:'O filme é interessante, mas demasiado longo.'}}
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
