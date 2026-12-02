/* Leçon 4 — コンビニ KONBINI (Manuel débutant I, p.59-77 ; kanji du calendrier p.158-165) */
(function () {
const V = window.dictAdd([
  // 語彙 p.62
  { k: '犬[いぬ]', r: 'いぬ', fr: 'chien', c: 'animal' },
  { k: '大人[おとな]', r: 'おとな', fr: 'adulte', c: 'personne' },
  { k: '紙[かみ]', r: 'かみ', fr: 'papier', c: 'objet' },
  { k: 'かぼちゃ', r: 'かぼちゃ', fr: 'citrouille, potiron', c: 'nourriture', alt: ['カボチャ'] },
  { k: '切手[きって]', r: 'きって', fr: 'timbre', c: 'objet' },
  { k: '切符[きっぷ]', r: 'きっぷ', fr: 'ticket, billet', c: 'objet' },
  { k: '牛乳[ぎゅうにゅう]', r: 'ぎゅうにゅう', fr: 'lait', c: 'boisson' },
  { k: '金魚[きんぎょ]', r: 'きんぎょ', fr: 'poisson rouge', c: 'animal' },
  { k: '串[くし]カツ', r: 'くしカツ', fr: 'brochette panée et frite', c: 'nourriture' },
  { k: '靴[くつ]', r: 'くつ', fr: 'chaussures', c: 'objet' },
  { k: 'クリップ', r: 'クリップ', fr: 'trombone, pince', c: 'objet' },
  { k: '消[け]しゴム', r: 'けしゴム', fr: 'gomme', c: 'objet' },
  { k: 'コート', r: 'コート', fr: 'manteau', c: 'objet' },
  { k: '子[こ]ども', r: 'こども', fr: 'enfant', c: 'personne' },
  { k: 'シャツ', r: 'シャツ', fr: 'chemise', c: 'objet' },
  { k: 'ネクタイ', r: 'ネクタイ', fr: 'cravate', c: 'objet' },
  { k: '猫[ねこ]', r: 'ねこ', fr: 'chat', c: 'animal' },
  { k: 'ねずみ', r: 'ねずみ', fr: 'souris', c: 'animal' },
  { k: 'バナナ', r: 'バナナ', fr: 'banane', c: 'nourriture' },
  { k: '半額[はんがく]', r: 'はんがく', fr: 'moitié prix, tarif réduit', c: 'nom', alt: ['半がく'] },
  { k: '人[ひと]', r: 'ひと', fr: 'personne, être humain', c: 'personne' },
  { k: 'みかん', r: 'みかん', fr: 'mandarine', c: 'nourriture' },
  { k: '水[みず]', r: 'みず', fr: 'eau', c: 'boisson' },
  { k: 'れいぞうこ', r: 'れいぞうこ', fr: 'réfrigérateur', c: 'objet', alt: ['冷蔵庫'] },
  { k: 'ワイン', r: 'ワイン', fr: 'vin', c: 'boisson' }
], 4);
const C = window.dictAdd([
  // 助数詞 p.64-65
  { k: 'つ', r: '～つ', fr: 'compteur par défaut (objets, âge)', c: 'compteur', g: '4-2' },
  { k: '人[にん]', r: '～にん（ひとり・ふたり）', fr: 'compteur des personnes', c: 'compteur', g: '4-2' },
  { k: '枚[まい]', r: '～まい', fr: 'compteur des objets fins et plats', c: 'compteur', g: '4-2' },
  { k: '台[だい]', r: '～だい', fr: 'compteur des machines et véhicules', c: 'compteur', g: '4-2' },
  { k: '本[ほん]', r: '～ほん（ぼん・ぽん）', fr: 'compteur des objets longs', c: 'compteur', g: '4-2' },
  { k: '杯[はい]', r: '～はい（ばい・ぱい）', fr: 'compteur des verres, tasses', c: 'compteur', g: '4-2' },
  { k: '匹[ひき]', r: '～ひき（びき・ぴき）', fr: 'compteur des poissons et petits animaux', c: 'compteur', g: '4-2' },
  { k: '個[こ]', r: '～こ', fr: 'compteur des petits objets', c: 'compteur', g: '4-2' },
  { k: '足[そく]', r: '～そく（ぞく）', fr: 'compteur des paires (chaussures, chaussettes)', c: 'compteur', g: '4-2' },
  { k: '冊[さつ]', r: '～さつ', fr: 'compteur des livres, cahiers', c: 'compteur', g: '4-2' },
  { k: '着[ちゃく]', r: '～ちゃく', fr: 'compteur des vêtements', c: 'compteur', g: '4-2' },
  { k: 'いくつ', r: 'いくつ', fr: 'combien (d’objets) ?', c: 'interrogatif', g: '4-2' }
], 4);
const I = window.dictAdd([
  // 色 p.68
  { k: '赤[あか]い', r: 'あかい', fr: 'rouge', c: 'couleur', at: 'i', alt: ['赤'] },
  { k: '青[あお]い', r: 'あおい', fr: 'bleu', c: 'couleur', at: 'i', alt: ['青'] },
  { k: '白[しろ]い', r: 'しろい', fr: 'blanc', c: 'couleur', at: 'i', alt: ['白'] },
  { k: '黒[くろ]い', r: 'くろい', fr: 'noir', c: 'couleur', at: 'i', alt: ['黒'] },
  { k: '黄色[きいろ]い', r: 'きいろい', fr: 'jaune', c: 'couleur', at: 'i', alt: ['黄色'] },
  { k: '茶色[ちゃいろ]い', r: 'ちゃいろい', fr: 'marron', c: 'couleur', at: 'i', alt: ['茶色'] },
  { k: 'オレンジ色[いろ]', r: 'オレンジいろ', fr: 'orange (couleur)', c: 'couleur' },
  { k: '緑[みどり]', r: 'みどり', fr: 'vert', c: 'couleur' },
  { k: '紫[むらさき]', r: 'むらさき', fr: 'violet', c: 'couleur' },
  { k: '水色[みずいろ]', r: 'みずいろ', fr: 'bleu clair', c: 'couleur' },
  { k: 'ピンク', r: 'ピンク', fr: 'rose', c: 'couleur' },
  { k: '灰色[はいいろ]', r: 'はいいろ', fr: 'gris', c: 'couleur' },
  { k: '金色[きんいろ]', r: 'きんいろ', fr: 'doré', c: 'couleur' },
  { k: '銀色[ぎんいろ]', r: 'ぎんいろ', fr: 'argenté', c: 'couleur' },
  { k: '何色[なにいろ]', r: 'なにいろ', fr: 'quelle couleur ?', c: 'interrogatif' }
], 4);
window.dictAdd([
  { k: 'ください', r: 'ください', fr: 'donnez-moi, s’il vous plaît', c: 'expression', g: '4-1' },
  { k: 'で', r: 'で', fr: 'pour (quantité → prix)', c: 'particule', g: '4-3' },
  { k: 'どれ', r: 'どれ', fr: 'lequel ? (parmi plusieurs)', c: 'interrogatif', g: '4-4' },
  { k: 'どの', r: 'どの', fr: 'quel… ? (+ nom)', c: 'interrogatif', g: '4-4' },
  { k: '何枚[なんまい]', r: 'なんまい', fr: 'combien (d’objets plats) ?', c: 'interrogatif', g: '4-2' },
  { k: '何本[なんぼん]', r: 'なんぼん', fr: 'combien (d’objets longs) ?', c: 'interrogatif', g: '4-2' },
  { k: '何人[なんにん]', r: 'なんにん', fr: 'combien de personnes ?', c: 'interrogatif', g: '4-2' },
  { k: 'コロッケ', r: 'コロッケ', fr: 'croquette', c: 'nourriture' },
  { k: 'それから', r: 'それから', fr: 'ensuite, et puis', c: 'conjonction' },
  { k: 'かさ', r: 'かさ', fr: 'parapluie', c: 'objet' },
  { k: 'サンダル', r: 'サンダル', fr: 'sandales', c: 'objet' },
  { k: '駅員[えきいん]', r: 'えきいん', fr: 'employé de gare', c: 'personne' },
  { k: '先生[せんせい]', r: 'せんせい', fr: 'professeur', c: 'personne' },
  { k: '信号[しんごう]', r: 'しんごう', fr: 'feu (de signalisation)', c: 'nom' },
  { k: 'ボルドー', r: 'ボルドー', fr: 'Bordeaux', c: 'nom propre', extra: true },
  { k: '青森[あおもり]', r: 'あおもり', fr: 'Aomori (département)', c: 'nom propre', extra: true },
  { k: '階[かい]', r: '～かい（がい）', fr: 'compteur des étages', c: 'compteur' }
], 4);

window.COURSE[4] = {
  n: 4, color: '#e6005a', bg: '#f9dbdd', bookNo: 1, book: 'Manuel débutant I', photo: 'l4-photo', photoCap: 'コンビニエンスストア · Konbini, supérette ouverte 24 h/24', pageRange: [59, 77], kanjiPages: [158, 165], vocabPage: 62,
  title: '何枚[なんまい] です か 。',
  theme: 'コンビニ', themeFr: 'Konbini',
  objective: '簡単[かんたん]な 買[か]い物[もの]を します 。 数量[すうりょう]を 指定[してい]します 。',
  objectiveFr: 'Faire un achat simple. Préciser la quantité.',
  pages: 'Manuel débutant I, p.59-77',
  verbs: [], conjForms: [],
  duel: ['counter', 'vocab', 'sprint'],
  kanjiTitle: '４課 カレンダー · p.158-165',
  wordFiche: { 'で': '4-3', 'を': '4-1', 'の': '4-5' },
  vocab: [...V, ...C, ...I],

  structures: [
    { pat: 'NOM を ください。', ex: 'えんぴつ を 　 ください 。', g: '4-1' },
    { pat: 'いくつ ですか。', ex: 'いくつ です か 。 ・・・ ふたつ 　 ください 。', g: '4-2' },
    { pat: 'X で Y です。', ex: '{５本|ごほん} で 　 {５００|ごひゃく} 円[えん] です 。', g: '4-3' },
    { pat: 'どれ ですか。／ どの NOM ですか。', ex: 'どの 　 ワイン です か 。 ・・・ あの 　 ワイン です 。', g: '4-4' }
  ],

  texts: [
    {
      id: 'kaiwa', label: '会話[かいわ]', fr: 'Conversation', page: 60,
      title: '４課 　 何枚[なんまい] です か 。',
      roles: ['店員', 'くみ'],
      lines: [
        ['店員', 'いらっしゃいませ 。', 'Bienvenue.'],
        ['くみ', 'こんにちは 。 {５０|ごじゅう} 円[えん] 切手[きって] を 　 ください 。', 'Bonjour. Des timbres à 50 yens, s’il vous plaît.'],
        ['店員', '何枚[なんまい] 　 です か 。', 'Combien de timbres ?'],
        ['くみ', '{１０枚|じゅうまい} 　 ください 。', 'Dix, s’il vous plaît.'],
        ['店員', '{５０|ごじゅう} 円[えん] 切手[きって] を 　 {１０枚|じゅうまい} です ね 。', 'Dix timbres à 50 yens.'],
        ['くみ', 'この 串[くし]カツ は 　 いくら です か 。', 'Combien coûte ce kushikatsu ?'],
        ['店員', '串[くし]カツ は 　 {１本|いっぽん} {１２０|ひゃくにじゅう} 円[えん] です 。 {５本|ごほん} で {５００|ごひゃく} 円[えん] です 。', '120 yens la brochette, 500 yens les cinq.'],
        ['くみ', 'じゃ 、 串[くし]カツ を 　 {５本|ごほん} と 　 コロッケ を 　 {２|ふた}つ ください 。', 'Alors, cinq kushikatsu et deux croquettes, s’il vous plaît.'],
        ['店員', 'どの 　 コロッケ 　 です か 。', 'Quelles croquettes ?'],
        ['くみ', 'その カボチャ の コロッケ を 　 ください 。', 'Ces croquettes au potiron, s’il vous plaît.'],
        ['くみ', 'それから 、 あの 　 赤[あか]い かさ を 　 {１本|いっぽん} 　 ください 。', 'Et puis ce parapluie rouge, là-bas.'],
        ['店員', 'あれ です ね 。 あの かさ は 　 {６００|ろっぴゃく} 円[えん] です 。', 'Celui-là ? Ce parapluie coûte 600 yens.'],
        ['店員', 'カボチャ の コロッケ は 　 {２|ふた}つ で {３００|さんびゃく} 円[えん] です 。', 'Les deux croquettes au potiron font 300 yens.'],
        ['店員', '全部[ぜんぶ]で {１,９００|せんきゅうひゃく} 円[えん] です 。', 'Cela fait 1 900 yens en tout.']
      ],
      questions: [
        { q: '串[くし]カツ は 　 いくら です か 。', a: '{１本|いっぽん} {１２０|ひゃくにじゅう} 円[えん] です 。 {５本|ごほん} で {５００|ごひゃく} 円[えん] です 。' },
        { q: '何[なん] の 　 コロッケ です か 。', a: 'カボチャ の 　 コロッケ です 。' },
        { q: '{５０|ごじゅう} 円[えん] 切手[きって] は 　 {１０枚|じゅうまい} で 　 いくら です か 。', a: '{５００|ごひゃく} 円[えん] です 。' }
      ]
    },
    {
      id: 'y1', label: '水を３本ください', fr: 'Trois bouteilles d’eau, s’il vous plaît', page: 74, trNote: true,
      title: '水[みず] を 　 {３本|さんぼん} ください 。', roles: ['客', '店員'],
      lines: [
        ['客', 'すみません 、 水[みず] を 　 {３本|さんぼん} 　 ください 。', 'Excusez-moi, trois bouteilles d’eau, s’il vous plaît.'],
        ['店員', 'どの 　 水[みず] 　 です か 。', 'Quelle eau ?'],
        ['客', 'その 　 水[みず] 　 です 。', 'Celle-ci, près de vous.'],
        ['店員', 'これ 　 です ね 。 {１本|いっぽん} {１００|ひゃく} 円[えん] です 。', 'Celle-ci ? 100 yens la bouteille.'],
        ['客', 'じゃあ 、 それ を 　 {５本|ごほん} ください 。', 'Alors, cinq de celles-ci.'],
        ['店員', '{５本|ごほん} で 　 {５００|ごひゃく} 円[えん] です 。', 'Cela fait 500 yens les cinq.']
      ]
    },
    {
      id: 'y2', label: 'どれですか', fr: 'Lequel ?', page: 74, trNote: true,
      title: 'どれ 　 です か 。', roles: ['客', '店員'],
      lines: [
        ['客', 'すみません 、 その ワイン は 　 いくら です か 。', 'Excusez-moi, combien coûte ce vin ?'],
        ['店員', 'どれ です か 。', 'Lequel ?'],
        ['客', 'その 　 フランス の 　 ワイン です 。', 'Ce vin français.'],
        ['店員', 'これ は 　 {５０００|ごせん} 円[えん] です 。', 'Celui-ci coûte 5 000 yens.'],
        ['客', 'そうですか 。 あの 　 イタリア の 　 ワイン は 　 いくら です か 。', 'Ah bon. Et ce vin italien, là-bas ?'],
        ['店員', 'あれ は 、 {３０００|さんぜん} 円[えん] です 。', 'Celui-là coûte 3 000 yens.']
      ]
    },
    {
      id: 'y3', label: 'どの車ですか', fr: 'Quelle voiture ?', page: 75, trNote: true,
      title: 'どの 車[くるま] 　 です か 。', roles: ['くみ', 'ニコラ'],
      lines: [
        ['くみ', 'ニコラ さん の 　 車[くるま] は 　 どれ です か 。', 'Nicolas, laquelle est votre voiture ?'],
        ['ニコラ', 'あれ 　 です 。', 'Celle-là.'],
        ['くみ', 'あの 　 黒[くろ]い 車[くるま] です か 。', 'La voiture noire, là-bas ?'],
        ['ニコラ', 'はい 、 そうです 。', 'Oui, c’est ça.']
      ]
    },
    {
      id: 'y4', label: '何人ですか', fr: 'Combien de personnes ?', page: 75, trNote: true,
      title: '何人[なんにん] です か 。', roles: ['客', '駅員'],
      lines: [
        ['客', 'こんにちは 。 切符[きっぷ] を 　 ください 。', 'Bonjour. Des billets, s’il vous plaît.'],
        ['駅員', '何枚[なんまい] です か 。', 'Combien ?'],
        ['客', '{４枚|よんまい} です 。', 'Quatre.'],
        ['駅員', '子[こ]ども は 　 何人[なんにん] です か 。', 'Combien d’enfants ?'],
        ['客', '子[こ]ども は 　 {二人|ふたり} です 。 大人[おとな] も 　 {二人|ふたり} です 。', 'Deux enfants. Et deux adultes aussi.'],
        ['駅員', '大人[おとな] は 　 {二人|ふたり} で {８００|はっぴゃく} 円[えん] です 。 子[こ]ども は 　 半[はん]がく です 。', 'Pour deux adultes, 800 yens. Les enfants paient demi-tarif.'],
        ['駅員', '全部[ぜんぶ]で {１２００|せんにひゃく} 円[えん] です 。', 'Cela fait 1 200 yens en tout.']
      ]
    }
  ],

  fiches: [
    { id: '4-1', num: '❶', book: 72, title: 'NOM を ください。', body: ['Pour demander quelque chose au restaurant ou dans un magasin.'], ex: [['水[みず] を 　 ください 。', 'De l’eau, s’il vous plaît.'], ['りんご を 　 ひとつ 　 ください 。', 'Une pomme, s’il vous plaît.']] },
    {
      id: '4-2', num: '❷', book: 72, title: 'いくつ／何本 · les auxiliaires numéraux', counters: true,
      body: [
        'Pour compter, on ajoute au nombre un <b>auxiliaire numéral</b> qui dépend de la nature de l’objet. Il se place avant le verbe ou ください, sans particule.',
        'Par défaut : <b>～つ</b> (いくつ ?). Objets longs : <b>～本</b>. Objets plats : <b>～枚</b>. Personnes : <b>～人</b> (ひとり, ふたり).',
        'Le manuel donne aussi : <b>～杯</b> (verres, tasses : いっぱい, さんばい, ろっぱい), <b>～個</b> (petits objets : いっこ, ろっこ, はっこ), <b>～着</b> (vêtements : いっちゃく).'
      ],
      ex: [['いくつ 　 です か 。 ・・・ {三|みっ}つ 　 です 。', 'Combien ? — Trois.'], ['えんぴつ は 　 何本[なんぼん] 　 です か 。 ・・・ {二本|にほん} です 。', 'Combien de crayons ? — Deux.']]
    },
    { id: '4-3', num: '❸', book: 73, title: 'NOM は QUANTITÉ で PRIX です。', body: ['Pour donner le prix d’une quantité : quantité + <b>で</b> + prix.', 'Pour une seule unité, pas de で.'], ex: [['バナナ は 　 {２本|にほん} で 　 {７０|ななじゅう} 円[えん] です 。', 'Deux bananes coûtent 70 yens.'], ['バナナ は 　 {１本|いっぽん} 　 {３５|さんじゅうご} 円[えん] です 。', 'Une banane coûte 35 yens.']] },
    { id: '4-4', num: '❹', book: 73, title: 'どれ ／ どの', body: ['<b>どれ</b> : lequel (seul, comme これ). <b>どの</b> + nom : quel… (comme この).'], ex: [['どれ 　 です か 。 ・・・ あれ です 。', 'Lequel ? — Celui-là.'], ['どの 　 ワイン です か 。 ・・・ あの 　 ワイン です 。', 'Quel vin ? — Ce vin-là.']] },
    {
      id: '4-5', num: '❺', book: 73, title: 'ADJ-い + NOM · les couleurs',
      body: ['L’adjectif se place devant le nom.', 'Deux sortes de couleurs : groupe 1, adjectifs en い (赤い, 青い, 白い, 黒い, 黄色い, 茶色い) ; groupe 2, des noms (緑, ピンク…) reliés au nom par <b>の</b>.', 'Après は…です, on emploie la forme nom : 信号は 赤です.'],
      ex: [['これ は 　 赤[あか]い 　 かさ です 。', 'C’est un parapluie rouge.'], ['これ は 　 ピンク 　 の 　 かさ です 。', 'C’est un parapluie rose.'], ['信号[しんごう] は 　 赤[あか] です 。', 'Le feu est rouge.']]
    }
  ],

  vocabGroups: [
    ['all', 'Vocabulaire (p.62)', e => V.includes(e.base)],
    ['josushi', '助数詞 · Compteurs (p.64)', e => C.includes(e.base)],
    ['iro', '色 · Couleurs (p.68)', e => I.includes(e.base)]
  ],

  exercises: [
    {
      id: 'e4-intrus', src: 'book', page: 63, type: 'intrus', title: 'Cherchez l’intrus', lead: 'Touchez le mot qui ne va pas avec les autres.',
      items: [
        { words: ['かみ', 'ノート', 'かい', 'きって'], a: 2, why: 'Les autres sont en papier.' },
        { words: ['みかん', 'りんご', 'いぬ', 'バナナ'], a: 2, why: 'Les autres sont des fruits.' },
        { words: ['ぎゅうにゅう', 'ワイン', 'シャツ', 'コーラ'], a: 2, why: 'Les autres se boivent.' },
        { words: ['ねこ', 'ねずみ', 'こども', 'いぬ'], a: 2, why: 'Les autres sont des animaux.' }
      ]
    },
    { id: 'e4-syll', src: 'book', page: 63, type: 'match', title: 'Reliez les syllabes', lead: 'Touchez un début de mot, puis sa fin.', pairs: [['かぼ', 'ちゃ'], ['みか', 'ん'], ['れい', 'ぞうこ'], ['けし', 'ゴム'], ['おと', 'な'], ['こど', 'も']] },
    { id: 'e4-ortho', src: 'book', page: 63, type: 'reveal', title: 'Corrigez l’orthographe', lead: 'Chaque mot contient une faute.', items: [{ q: 'きんにょ', a: 'きんぎょ' }, { q: 'みす', a: 'みず' }, { q: 'ぎゅうにょう', a: 'ぎゅうにゅう' }, { q: 'ネクタエ', a: 'ネクタイ' }, { q: 'ねご', a: 'ねこ' }, { q: 'きて', a: 'きって' }] },
    {
      id: 'e4-kudasai', src: 'book', page: 66, type: 'reveal', g: '4-1', img: 'l4-kudasai', title: 'ください', lead: 'Demandez ce qui est dessiné, avec la quantité. Les nombres sont ma lecture du dessin : comptez avec la classe.',
      items: [
        { q: 'れい', a: 'りんご を 　 ひとつ 　 ください 。', ex: true },
        { q: '1)', a: 'えんぴつ を 　 {３本|さんぼん} 　 ください 。' }, { q: '2)', a: 'みかん を 　 {６|むっ}つ 　 ください 。' },
        { q: '3)', a: '魚[さかな] を 　 {２匹|にひき} 　 ください 。' }, { q: '4)', a: '切手[きって] を 　 {８枚|はちまい} 　 ください 。', open: true },
        { q: '5)', a: 'ワイン を 　 {４杯|よんはい} 　 ください 。' }, { q: '6)', a: 'バナナ を 　 {５本|ごほん} 　 ください 。' }
      ]
    },
    {
      id: 'e4-ikutsu', src: 'book', page: 66, type: 'reveal', g: '4-2', img: 'l4-ikutsu', title: 'いくつ ですか', lead: 'Q : いくつですか。 Répondez avec le bon compteur. Nombres à vérifier sur le dessin.',
      items: [
        { q: 'れい', a: 'りんご は 　 ひとつ 　 です 。', ex: true },
        { q: '1)', a: '紙[かみ] は 　 {３枚|さんまい} 　 です 。', open: true }, { q: '2)', a: 'シャツ は 　 {２着|にちゃく} 　 です 。' },
        { q: '3)', a: '犬[いぬ] は 　 {３匹|さんびき} 　 です 。' }, { q: '4)', a: 'みかん は 　 {５|いつ}つ 　 です 。' },
        { q: '5)', a: '牛乳[ぎゅうにゅう] は 　 {６本|ろっぽん} 　 です 。' }, { q: '6)', a: '子[こ]ども は 　 {４人|よにん} 　 です 。' }
      ]
    },
    {
      id: 'e4-de', src: 'book', page: 67, type: 'reveal', g: '4-3', title: '～（で）～円です', lead: 'Donnez le prix pour 1, 2 et 3.',
      items: [
        { q: 'みかん ／ {３０|さんじゅう}円[えん]', a: 'みかん は 　 {１|ひと}つ 　 {３０|さんじゅう} 円[えん] です 。 {２|ふた}つ 　 で 　 {６０|ろくじゅう} 円[えん] です 。 {３|みっ}つ 　 で 　 {９０|きゅうじゅう} 円[えん] です 。', ex: true },
        { q: 'コーヒー ／ {４００|よんひゃく}円[えん]', a: 'コーヒー は 　 {１杯|いっぱい} {４００|よんひゃく} 円[えん] です 。 {２杯|にはい} で {８００|はっぴゃく} 円[えん] 、 {３杯|さんばい} で {１,２００|せんにひゃく} 円[えん] です 。' },
        { q: '切符[きっぷ] ／ {５００|ごひゃく}円[えん]', a: '切符[きっぷ] は 　 {１枚|いちまい} {５００|ごひゃく} 円[えん] です 。 {２枚|にまい} で {１,０００|せん} 円[えん] 、 {３枚|さんまい} で {１,５００|せんごひゃく} 円[えん] です 。' },
        { q: '金魚[きんぎょ] ／ {２００|にひゃく}円[えん]', a: '金魚[きんぎょ] は 　 {１匹|いっぴき} {２００|にひゃく} 円[えん] です 。 {２匹|にひき} で {４００|よんひゃく} 円[えん] 、 {３匹|さんびき} で {６００|ろっぴゃく} 円[えん] です 。' },
        { q: 'ノート ／ {５０|ごじゅう}円[えん]', a: 'ノート は 　 {１冊|いっさつ} {５０|ごじゅう} 円[えん] です 。 {２冊|にさつ} で {１００|ひゃく} 円[えん] 、 {３冊|さんさつ} で {１５０|ひゃくごじゅう} 円[えん] です 。' },
        { q: 'サンダル ／ {２０００|にせん}円[えん]', a: 'サンダル は 　 {１足|いっそく} {２,０００|にせん} 円[えん] です 。 {２足|にそく} で {４,０００|よんせん} 円[えん] 、 {３足|さんぞく} で {６,０００|ろくせん} 円[えん] です 。' },
        { q: 'れいぞうこ ／ {２万|にまん}円[えん]', a: 'れいぞうこ は 　 {１台|いちだい} {２万|にまん} 円[えん] です 。 {２台|にだい} で {４万|よんまん} 円[えん] 、 {３台|さんだい} で {６万|ろくまん} 円[えん] です 。' }
      ]
    },
    {
      id: 'e4-to', src: 'book', page: 67, type: 'reveal', g: '4-2', img: 'l4-to', title: '～と ～を ください', lead: 'Demandez les deux choses dessinées. Nombres à vérifier sur le dessin.',
      items: [
        { q: 'れい', a: 'りんご を {１|ひと}つ 　 と 　 バナナ を {３本|さんぼん} 　 ください 。', ex: true },
        { q: '1)', a: 'シャツ を {２着|にちゃく} と 　 ネクタイ を {２本|にほん} 　 ください 。' },
        { q: '2)', a: 'ケーキ を {１|ひと}つ と 　 コーヒー を {２杯|にはい} 　 ください 。' },
        { q: '3)', a: 'ワイン を {１本|いっぽん} と 　 魚[さかな] を {３匹|さんびき} 　 ください 。' },
        { q: '4)', a: 'ノート を {５冊|ごさつ} と 　 クリップ を {１０個|じゅっこ} 　 ください 。', open: true },
        { q: '5)', a: 'コート を {１着|いっちゃく} と 　 靴[くつ] を {１足|いっそく} 　 ください 。' },
        { q: '6)', a: '消[け]しゴム を {２個|にこ} と 　 えんぴつ を {８本|はっぽん} 　 ください 。', open: true }
      ]
    },
    {
      id: 'e4-nanairo', src: 'book', page: 69, type: 'reveal', g: '4-5', img: 'l4-iro', title: '何色 ですか', lead: 'Q : それは 何色ですか。',
      items: [
        { q: 'れい', a: 'これ は 　 赤[あか] です 。', ex: true }, { q: '1)', a: 'これ は 　 紫[むらさき] です 。', open: true }, { q: '2)', a: 'これ は 　 黒[くろ] です 。' },
        { q: '3)', a: 'これ は 　 黄色[きいろ] です 。' }, { q: '4)', a: 'これ は 　 ピンク です 。' }, { q: '5)', a: 'これ は 　 茶色[ちゃいろ] です 。' }, { q: '6)', a: 'これ は 　 緑[みどり] です 。' }
      ],
      note: 'La tache 1 est bleu-violet : 紫 ou 青, à discuter avec la classe.'
    },
    {
      id: 'e4-iro', src: 'book', page: 69, type: 'reveal', g: '4-5', img: 'l4-iro2', title: '色 · couleur', lead: 'Deux phrases : l’objet, puis l’objet avec sa couleur.',
      items: [
        { q: 'ネクタイ （ 赤[あか] ）', a: 'これ は 　 ネクタイ です 。 これ は 　 赤[あか]い ネクタイ です 。', ex: true },
        { q: '犬[いぬ] （ 茶色[ちゃいろ] ）', a: 'これ は 　 犬[いぬ] です 。 これ は 　 茶色[ちゃいろ]い 犬[いぬ] です 。' },
        { q: 'れいぞうこ （ 白[しろ] ）', a: 'これ は 　 れいぞうこ です 。 これ は 　 白[しろ]い れいぞうこ です 。' },
        { q: '花[はな] （ 黄色[きいろ] ）', a: 'これ は 　 花[はな] です 。 これ は 　 黄色[きいろ]い 花[はな] です 。' },
        { q: '時計[とけい] （ 金色[きんいろ] ）', a: 'これ は 　 時計[とけい] です 。 これ は 　 金色[きんいろ] の 時計[とけい] です 。' },
        { q: 'ノート （ 青[あお] ）', a: 'これ は 　 ノート です 。 これ は 　 青[あお]い ノート です 。' },
        { q: 'コート （ 紫[むらさき] ）', a: 'これ は 　 コート です 。 これ は 　 紫[むらさき] の コート です 。' }
      ]
    },
    {
      id: 'e4-dore', src: 'book', page: 70, type: 'reveal', g: '4-4', title: 'どれ · lequel', lead: 'Q : ～は どれですか。 A : この + couleur + nom.',
      items: [
        { q: 'セシル さん の 　 くつ （ ピンク ）', a: 'セシル さん の 　 くつ は 　 どれ です か 。 ── この 　 ピンク の 　 くつ です 。', ex: true },
        { q: 'くみ さん の ノート （ 緑[みどり] ）', a: 'くみ さん の 　 ノート は 　 どれ です か 。 ── この 　 緑[みどり] の 　 ノート です 。' },
        { q: 'ニコラ さん の シャツ （ 白[しろ] ）', a: 'ニコラ さん の 　 シャツ は 　 どれ です か 。 ── この 　 白[しろ]い 　 シャツ です 。' },
        { q: '先生[せんせい] の コート （ 青[あお] ）', a: '先生[せんせい] の 　 コート は 　 どれ です か 。 ── この 　 青[あお]い 　 コート です 。' },
        { q: 'ヤン さん の 車[くるま] （ 銀色[ぎんいろ] ）', a: 'ヤン さん の 　 車[くるま] は 　 どれ です か 。 ── この 　 銀色[ぎんいろ] の 　 車[くるま] です 。' },
        { q: '革[かわ] の かばん （ 茶色[ちゃいろ] ）', a: '革[かわ] の 　 かばん は 　 どれ です か 。 ── この 　 茶色[ちゃいろ]い 　 かばん です 。' },
        { q: '子[こ]ども の 切符[きっぷ] （ 赤[あか] ）', a: '子[こ]ども の 　 切符[きっぷ] は 　 どれ です か 。 ── この 　 赤[あか]い 　 切符[きっぷ] です 。' }
      ]
    },
    {
      id: 'e4-dono', src: 'book', page: 70, type: 'reveal', g: '4-4', title: 'どの · lequel', lead: 'Q : どの ～ですか。 A : あの + précision + nom.',
      items: [
        { q: 'ワイン （ フランス ）', a: 'どの 　 ワイン です か 。 ── あの 　 フランス の 　 ワイン です 。', ex: true },
        { q: 'ねこ （ 灰色[はいいろ] ）', a: 'どの 　 ねこ です か 。 ── あの 　 灰色[はいいろ] の 　 ねこ です 。' },
        { q: '時計[とけい] （ 金色[きんいろ] ）', a: 'どの 　 時計[とけい] です か 。 ── あの 　 金色[きんいろ] の 　 時計[とけい] です 。' },
        { q: '辞書[じしょ] （ フランス語[ご] ）', a: 'どの 　 辞書[じしょ] です か 。 ── あの 　 フランス語[ご] の 　 辞書[じしょ] です 。' },
        { q: 'カメラ （ 日本[にほん] ）', a: 'どの 　 カメラ です か 。 ── あの 　 日本[にほん] の 　 カメラ です 。' },
        { q: 'ネクタイ （ {３０００|さんぜん}円[えん] ）', a: 'どの 　 ネクタイ です か 。 ── あの 　 {３０００|さんぜん} 円[えん] の 　 ネクタイ です 。' },
        { q: 'れいぞうこ （ {５万|ごまん}円[えん] ）', a: 'どの 　 れいぞうこ です か 。 ── あの 　 {５万|ごまん} 円[えん] の 　 れいぞうこ です 。' }
      ]
    },
    {
      id: 'e4-dono2', src: 'book', page: 71, type: 'reveal', g: '4-4', title: 'どの ／ ください', lead: 'Jouez la scène : le client demande, le vendeur précise, le client demande le prix.',
      items: [
        { q: 'ネクタイ ／ 青[あお] （ {３０００|さんぜん}円[えん] ）', a: '客[きゃく] ： ネクタイ を 　 ください 。 店員[てんいん] ： どの 　 ネクタイ 　 です か 。 客[きゃく] ： あの 　 青[あお]い 　 ネクタイ 　 は 　 いくら です か 。 店員[てんいん] ： あれ は 　 {１本|いっぽん} {３０００|さんぜん} 円[えん] です 。', ex: true },
        { q: '金魚[きんぎょ] ／ 赤[あか] （ {３５０|さんびゃくごじゅう}円[えん] ）', a: '… あの 　 赤[あか]い 　 金魚[きんぎょ] は 　 いくら です か 。 ── あれ は 　 {１匹|いっぴき} {３５０|さんびゃくごじゅう} 円[えん] です 。' },
        { q: 'クリップ ／ 白[しろ] （ {１０|じゅう}円[えん] ）', a: '… あの 　 白[しろ]い 　 クリップ は 　 いくら です か 。 ── あれ は 　 {１個|いっこ} {１０|じゅう} 円[えん] です 。' },
        { q: '切手[きって] ／ ねこ （ {７０|ななじゅう}円[えん] ）', a: '… あの 　 ねこ の 　 切手[きって] は 　 いくら です か 。 ── あれ は 　 {１枚|いちまい} {７０|ななじゅう} 円[えん] です 。' },
        { q: 'ワイン ／ スペイン （ {６３０|ろっぴゃくさんじゅう}円[えん] ）', a: '… あの 　 スペイン の 　 ワイン は 　 いくら です か 。 ── あれ は 　 {１本|いっぽん} {６３０|ろっぴゃくさんじゅう} 円[えん] です 。' },
        { q: 'りんご ／ 青森[あおもり] （ {９０|きゅうじゅう}円[えん] ）', a: '… あの 　 青森[あおもり] の 　 りんご は 　 いくら です か 。 ── あれ は 　 {１|ひと}つ {９０|きゅうじゅう} 円[えん] です 。' },
        { q: 'コーヒー ／ ブラジル （ {４２０|よんひゃくにじゅう}円[えん] ）', a: '… あの 　 ブラジル の 　 コーヒー は 　 いくら です か 。 ── あれ は 　 {１杯|いっぱい} {４２０|よんひゃくにじゅう} 円[えん] です 。' },
        { q: 'ケーキ ／ いちご （ {２７０|にひゃくななじゅう}円[えん] ）', a: '… あの 　 いちご の 　 ケーキ は 　 いくら です か 。 ── あれ は 　 {１|ひと}つ {２７０|にひゃくななじゅう} 円[えん] です 。' },
        { q: 'サンダル ／ 革[かわ] （ {３９８０|さんぜんきゅうひゃくはちじゅう}円[えん] ）', a: '… あの 　 革[かわ] の 　 サンダル は 　 いくら です か 。 ── あれ は 　 {１足|いっそく} {３９８０|さんぜんきゅうひゃくはちじゅう} 円[えん] です 。' }
      ]
    },
    {
      id: 'e4-kaku1', sec: 'kaku', src: 'book', page: 76, type: 'reveal', g: '4-2', title: 'Comptez', lead: 'Un élève écrit la suite au tableau.', plainQ: true,
      items: [
        { q: 'えんぴつ １、２、３', a: 'いっぽん 、 にほん 、 さんぼん', ex: true },
        { q: 'シャツ １、２、３', a: 'いっちゃく 、 にちゃく 、 さんちゃく' }, { q: 'ペン ４、５、６', a: 'よんほん 、 ごほん 、 ろっぽん' },
        { q: 'りんご １、２、３', a: 'ひとつ 、 ふたつ 、 みっつ' }, { q: '切手[きって] ７、８、９', a: 'ななまい 、 はちまい 、 きゅうまい' },
        { q: '人[ひと] １、２、３、４、５、６', a: 'ひとり 、 ふたり 、 さんにん 、 よにん 、 ごにん 、 ろくにん' }, { q: '階[かい] ４、５、６', a: 'よんかい 、 ごかい 、 ろっかい' }
      ],
      note: 'Le compteur des étages (階) n’est pas dans le tableau p.64-65 : よんかい, ごかい, ろっかい.'
    },
    {
      id: 'e4-kaku2', sec: 'kaku', src: 'book', page: 77, type: 'fill', title: 'Inscrivez les mots manquants', lead: 'Pommes et vin de Bordeaux.',
      options: ['つ', 'で', 'どの', '本', 'です', 'と', '円'],
      items: [
        { q: '客[きゃく] ： すみません 、 りんご を 　 ６ （ ＿ ） 　 ください 。', a: [['つ']] },
        { q: '店員[てんいん] ： はい 、 むっつ （ ＿ ） 　 {４００|よんひゃく} 円[えん] です 。', a: [['で']] },
        { q: '客[きゃく] ： ワイン を 　 ください 。 店員[てんいん] ： （ ＿ ） 　 ワイン です か 。 ボルドー の 　 ワイン です か 。', a: [['どの']] },
        { q: '客[きゃく] ： じゃあ 、 ボルドー の を 　 ３ （ ＿ ） ください 。', a: [['本']] },
        { q: '店員[てんいん] ： {３本|さんぼん} （ ＿ ） {３６００|さんぜんろっぴゃく} 円[えん] （ ＿ ） 。', a: [['で'], ['です']] },
        { q: 'りんご が 　 むっつ （ ＿ ） 　 ワイン が {３本|さんぼん} （ ＿ ） 　 {４０００|よんせん} （ ＿ ） です 。', a: [['と'], ['で'], ['円']] }
      ]
    },
    {
      id: 'e4-kaku3', sec: 'kaku', src: 'book', page: 77, type: 'order', title: 'Constituez la conversation', lead: 'Chaque réplique : remettez les mots dans l’ordre.',
      items: [
        { c: ['すみません', '、', 'ペン', 'を', '２本', 'ください'], ok: [[0, 1, 2, 3, 4, 5]], fr: '客 : すみません、ペンを２本ください。' },
        { c: ['どれ', 'です', 'か'], ok: [[0, 1, 2]], fr: '店員 : どれですか。' },
        { c: ['その', 'ボールペン', 'です'], ok: [[0, 1, 2]], fr: '客 : そのボールペンです。' },
        { c: ['これ', 'は', '１本', '１００', '円', 'です'], ok: [[0, 1, 2, 3, 4, 5]], fr: '店員 : これは１本１００円です。' },
        { c: ['じゃあ', '、', '８本', 'ください'], ok: [[0, 1, 2, 3]], fr: '客 : じゃあ、８本ください。' }
      ]
    },

    // ——— 漢字 ———
    { id: 'e4-k1', sec: 'kanji', src: 'book', page: 160, type: 'match', title: 'Les jours de la semaine', lead: 'Reliez le jour en japonais et sa traduction.', big: true, pairs: [['月よう日', 'lundi'], ['火よう日', 'mardi'], ['水よう日', 'mercredi'], ['木よう日', 'jeudi'], ['金よう日', 'vendredi'], ['土よう日', 'samedi'], ['日よう日', 'dimanche']] },
    {
      id: 'e4-k2', sec: 'kanji', src: 'book', page: 160, type: 'reveal', title: 'Écrivez la prononciation', lead: 'Masquez les furigana (ふりがな) avant de commencer.', plainQ: true,
      items: [
        { q: 'きょう は 、 月[げつ]よう日[び] です 。', a: 'げつ ・ び' }, { q: 'だんろ の 　 火[ひ] は 　 あたたかい です 。', a: 'ひ' },
        { q: '水[みず] を 　 六本[ろっぽん] 　 ください 。', a: 'みず ・ ろっぽん' }, { q: 'りんご の 木[き] を 　 うえます 。', a: 'き' },
        { q: '円[えん] は 　 日本[にほん] の お金[かね] です 。', a: 'えん ・ にほん ・ かね' }, { q: '土[つち] 　 から 　 め が 　 でました 。', a: 'つち' },
        { q: 'ふじ山[さん] に 　 のぼります 。', a: 'さん' }, { q: 'セーヌ川[がわ] 　 は 　 どこ です か 。', a: 'がわ' },
        { q: 'やまだ さん は 　 学生[がくせい] です か 、 会社[かいしゃ]いん です か 。', a: 'がくせい ・ かいしゃ' }
      ]
    },
    {
      id: 'e4-k3', sec: 'kanji', src: 'book', page: 161, type: 'reveal', title: 'Écrivez en kanji', lead: 'Un élève écrit au tableau.', plainQ: true,
      items: [
        { q: 'ごがつ', a: '五月' }, { q: 'にほんじん', a: '日本人' }, { q: 'はなび', a: '花火' }, { q: 'じんせい', a: '人生' }, { q: 'まなぶ', a: '学ぶ' }, { q: 'おがわ', a: '小川' },
        { q: 'これは なんの （ホン）ですか。・・・スイスの （やま）の （ホン）です。', a: '本 ・ 山 ・ 本' },
        { q: '（キン）よう（び）は （はちガツ むいか）です。', a: '金 ・ 日 ・ 八月六日' },
        { q: '（シチガツ なのか）は 七夕です。', a: '七月七日' },
        { q: 'わたしは コンピューター（がいしゃ）の エンジニアです。', a: '会社' },
        { q: '（がくせい）は なん（にん）ですか。・・・（ひとり）です。', a: '学生 ・ 人 ・ 一人' },
        { q: '（エン）は （にほん）の お（かね）です。', a: '円 ・ 日本 ・ 金' },
        { q: 'それは （かわ）の （みず）です。', a: '川 ・ 水' }
      ]
    },

    // ——— nouveaux ———
    { id: 'n4-counter', src: 'new', type: 'gen', gen: 'counter', g: '4-2', title: 'Lire les auxiliaires numéraux', lead: 'Les pièges : いっぴき, さんぼん, ろっぽん, はっさつ, ひとり, ふたり…' },
    {
      id: 'n4-sprint', src: 'new', type: 'quiz', title: 'Sprint : compteurs, どれ／どの, couleurs', lead: 'Une phrase, un mot manquant.', shuffle: true,
      items: [
        { q: '切手[きって] を 　 {１０|じゅう}＿ 　 ください 。', o: ['枚[まい]', '本[ほん]', '人[にん]', 'つ'], a: '枚[まい]', g: '4-2' },
        { q: 'えんぴつ を 　 {３|さん}＿ 　 ください 。', o: ['本[ぼん]', '枚[まい]', '匹[びき]', '台[だい]'], a: '本[ぼん]', g: '4-2' },
        { q: '子[こ]ども は 　 ＿ 　 です 。 （ 2 ）', o: ['ふたり', 'ににん', 'ふたつ', 'にほん'], a: 'ふたり', g: '4-2' },
        { q: 'みかん を 　 ＿ 　 ください 。 （ 3 ）', o: ['みっつ', 'さんつ', 'さんこ', 'みつ'], a: 'みっつ', g: '4-2' },
        { q: '＿ 　 ワイン です か 。 … あの ワイン です 。', o: ['どの', 'どれ', 'どこ', 'なに'], a: 'どの', g: '4-4' },
        { q: '＿ 　 です か 。 … あれ です 。', o: ['どれ', 'どの', 'いくら', 'だれ'], a: 'どれ', g: '4-4' },
        { q: '{５本|ごほん} ＿ 　 {５００|ごひゃく} 円[えん] です 。', o: ['で', 'と', 'の', 'を'], a: 'で', g: '4-3' },
        { q: 'これ は 　 ＿ 　 かさ です 。', o: ['赤[あか]い', '赤[あか]の', '赤[あか]', '赤[あか]いの'], a: '赤[あか]い', g: '4-5' },
        { q: 'これ は 　 ピンク ＿ 　 かさ です 。', o: ['の', 'い', 'な', 'で'], a: 'の', g: '4-5' },
        { q: '信号[しんごう] は 　 ＿ 　 です 。', o: ['赤[あか]', '赤[あか]い の', 'ピンクい', '赤[あか]の'], a: '赤[あか]', g: '4-5' },
        { q: 'コーヒー を 　 {２|に}＿ 　 ください 。', o: ['杯[はい]', '本[ほん]', '個[こ]', '着[ちゃく]'], a: '杯[はい]', g: '4-2' },
        { q: 'シャツ を 　 {１|いっ}＿ 　 ください 。', o: ['着[ちゃく]', '足[そく]', '冊[さつ]', '匹[ぴき]'], a: '着[ちゃく]', g: '4-2' }
      ]
    },
    {
      id: 'n4-order', src: 'new', type: 'order', title: 'Remettez la phrase en ordre', lead: 'Touchez les morceaux dans l’ordre.',
      items: [
        { c: ['５０円切手[えんきって]を', '１０枚[じゅうまい]', 'ください。'], ok: [[0, 1, 2]], fr: 'Dix timbres à 50 yens, s’il vous plaît.' },
        { c: ['串[くし]カツは', '５本[ごほん]で', '５００円[ごひゃくえん]です。'], ok: [[0, 1, 2]], fr: 'Les cinq kushikatsu font 500 yens.' },
        { c: ['あの', '赤[あか]い', 'かさを', 'ください。'], ok: [[0, 1, 2, 3]], fr: 'Ce parapluie rouge, là-bas, s’il vous plaît.' },
        { c: ['どの', 'コロッケ', 'ですか。'], ok: [[0, 1, 2]], fr: 'Quelles croquettes ?' },
        { c: ['子[こ]どもは', '二人[ふたり]', 'です。'], ok: [[0, 1, 2]], fr: 'Il y a deux enfants.' }
      ]
    },
    { id: 'n4-vocab', src: 'new', type: 'gen', gen: 'vocab', title: 'Que veut dire ce mot ?', lead: 'Mots de la leçon tirés au hasard.' }
  ],

  kanji: [
    { k: '月', bu: '月', kun: 'つき', on: 'ゲツ・ガツ', fr: 'lune, mois', ex: [['月曜日[げつようび]', 'lundi'], ['五月[ごがつ]', 'mai'], ['満月[まんげつ]', 'pleine lune']] },
    { k: '火', bu: '火', kun: 'ひ', on: 'カ', fr: 'feu', ex: [['火曜日[かようび]', 'mardi'], ['火事[かじ]', 'incendie'], ['花火[はなび]', 'feu d’artifice']] },
    { k: '水', bu: '水', kun: 'みず', on: 'スイ', fr: 'eau', ex: [['水曜日[すいようび]', 'mercredi'], ['水族館[すいぞくかん]', 'aquarium']] },
    { k: '木', bu: '木', kun: 'き', on: 'モク', fr: 'arbre, bois', ex: [['木曜日[もくようび]', 'jeudi']] },
    { k: '金', bu: '金', kun: 'かね', on: 'キン', fr: 'or, argent', ex: [['金曜日[きんようび]', 'vendredi'], ['お金[かね]', 'argent']] },
    { k: '土', bu: '土', kun: 'つち', on: 'ド', fr: 'terre, sol', ex: [['土曜日[どようび]', 'samedi']] },
    { k: '日', bu: '日', kun: 'ひ・び・か', on: 'ニチ・ニ・ニッ', fr: 'soleil, jour', ex: [['日曜日[にちようび]', 'dimanche'], ['日本[にほん]', 'Japon'], ['日記[にっき]', 'journal intime']] },
    { k: '本', bu: '木', kun: '', on: 'ホン', fr: 'livre ; origine', ex: [['本屋[ほんや]', 'librairie'], ['本当[ほんとう]', 'vrai'], ['三本[さんぼん]', 'trois (objets longs)']] },
    { k: '人', bu: '人', kun: 'ひと', on: 'ジン・ニン', fr: 'personne', ex: [['フランス人[じん]', 'Français'], ['人間[にんげん]', 'être humain'], ['一人[ひとり]', 'une personne']] },
    { k: '学', bu: '子', kun: 'まな(ぶ)', on: 'ガク・ガッ', fr: 'étude', ex: [['学校[がっこう]', 'école'], ['学生[がくせい]', 'élève'], ['大学[だいがく]', 'université']] },
    { k: '生', bu: '生', kun: 'い(きる)・う(まれる)', on: 'セイ・ショウ', fr: 'vie, naître', ex: [['先生[せんせい]', 'professeur'], ['誕生日[たんじょうび]', 'anniversaire']] },
    { k: '会', bu: '人', kun: 'あ(う)', on: 'カイ・エ', fr: 'rencontrer', ex: [['会社[かいしゃ]', 'entreprise'], ['会話[かいわ]', 'conversation'], ['会計[かいけい]', 'comptabilité']] },
    { k: '社', bu: '示', kun: '', on: 'シャ', fr: 'société ; sanctuaire', ex: [['社会[しゃかい]', 'société'], ['社長[しゃちょう]', 'PDG'], ['神社[じんじゃ]', 'sanctuaire shinto']] },
    { k: '山', bu: '山', kun: 'やま', on: 'サン', fr: 'montagne', ex: [['富士山[ふじさん]', 'mont Fuji'], ['登山[とざん]', 'alpinisme']] },
    { k: '川', bu: '川', kun: 'かわ・がわ', on: 'セン', fr: 'rivière', ex: [['小川[おがわ]', 'ruisseau'], ['セーヌ川[がわ]', 'la Seine']] }
  ],
  kanjiVerbs: []
};
})();
