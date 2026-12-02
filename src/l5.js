/* Leçon 5 — 住まい HABITAT (Manuel débutant I, p.78-96 ; kanji du corps p.166-171) */
(function () {
const V = window.dictAdd([
  // 語彙 p.82
  { k: '明日[あした]', r: 'あした', fr: 'demain', c: 'temps' },
  { k: 'ぞう', r: 'ぞう', fr: 'éléphant', c: 'animal', alt: ['ゾウ'] },
  { k: 'アパート', r: 'アパート', fr: 'appartement', c: 'lieu' },
  { k: '茶[ちゃ]', r: 'ちゃ', fr: 'thé', c: 'boisson', alt: ['お茶', 'おちゃ'] },
  { k: 'うち', r: 'うち', fr: 'chez soi, maison', c: 'lieu' },
  { k: '寺[てら]', r: 'てら', fr: 'temple', c: 'lieu', alt: ['お寺', 'おてら'] },
  { k: '映画[えいが]', r: 'えいが', fr: 'film', c: 'nom' },
  { k: 'トイレ', r: 'トイレ', fr: 'toilettes', c: 'lieu' },
  { k: 'エッフェルとう', r: 'エッフェルとう', fr: 'tour Eiffel', c: 'lieu' },
  { k: 'ところ', r: 'ところ', fr: 'endroit, lieu', c: 'nom' },
  { k: '絵[え]はがき', r: 'えはがき', fr: 'carte postale', c: 'objet' },
  { k: 'どんな', r: 'どんな', fr: 'quel genre de… ? comment ?', c: 'interrogatif', g: '5-6' },
  { k: 'おかあさん', r: 'おかあさん', fr: 'mère', c: 'famille' },
  { k: '夏[なつ]', r: 'なつ', fr: 'été', c: 'saison' },
  { k: '教室[きょうしつ]', r: 'きょうしつ', fr: 'salle de cours', c: 'lieu' },
  { k: 'にじ', r: 'にじ', fr: 'arc-en-ciel', c: 'nom' },
  { k: 'きりん', r: 'きりん', fr: 'girafe', c: 'animal' },
  { k: '富士山[ふじさん]', r: 'ふじさん', fr: 'mont Fuji', c: 'lieu' },
  { k: '薬[くすり]', r: 'くすり', fr: 'médicament', c: 'objet' },
  { k: '風呂[ふろ]', r: 'ふろ', fr: 'bain', c: 'nom', alt: ['おふろ', 'お風呂'] },
  { k: '首[くび]', r: 'くび', fr: 'cou', c: 'corps' },
  { k: '部屋[へや]', r: 'へや', fr: 'chambre, pièce', c: 'lieu' },
  { k: '公園[こうえん]', r: 'こうえん', fr: 'parc', c: 'lieu' },
  { k: 'ホテル', r: 'ホテル', fr: 'hôtel', c: 'lieu' },
  { k: '氷[こおり]', r: 'こおり', fr: 'glaçon, glace', c: 'nom' },
  { k: 'マカロン', r: 'マカロン', fr: 'macaron', c: 'nourriture' },
  { k: '今夜[こんや]', r: 'こんや', fr: 'ce soir', c: 'temps' },
  { k: '町[まち]', r: 'まち', fr: 'ville', c: 'lieu', alt: ['街'] },
  { k: '砂糖[さとう]', r: 'さとう', fr: 'sucre', c: 'nourriture', alt: ['おさとう'] },
  { k: '耳[みみ]', r: 'みみ', fr: 'oreille', c: 'corps' },
  { k: '皿[さら]', r: 'さら', fr: 'assiette', c: 'objet', alt: ['お皿', 'おさら'] },
  { k: '山[やま]', r: 'やま', fr: 'montagne', c: 'lieu' },
  { k: 'ここ', r: 'ここ', fr: 'ici', c: 'démonstratif', g: '5-7' },
  { k: 'そこ', r: 'そこ', fr: 'là (près de l’interlocuteur)', c: 'démonstratif', g: '5-7' },
  { k: 'あそこ', r: 'あそこ', fr: 'là-bas', c: 'démonstratif', g: '5-7' },
  { k: 'どこ', r: 'どこ', fr: 'où ?', c: 'interrogatif', g: '5-7' }
], 5);
const AI = window.dictAdd([
  // い形容詞 p.83
  { k: '大[おお]きい', r: 'おおきい', fr: 'grand', c: 'adjectif', at: 'i' },
  { k: '小[ちい]さい', r: 'ちいさい', fr: 'petit', c: 'adjectif', at: 'i' },
  { k: '新[あたら]しい', r: 'あたらしい', fr: 'neuf, nouveau', c: 'adjectif', at: 'i' },
  { k: '古[ふる]い', r: 'ふるい', fr: 'ancien, vieux (pas pour l’âge des gens)', c: 'adjectif', at: 'i' },
  { k: 'いい', r: 'いい', fr: 'bon', c: 'adjectif', at: 'i', alt: ['良い'], note: 'Irrégulier : négatif よくないです.' },
  { k: '悪[わる]い', r: 'わるい', fr: 'mauvais', c: 'adjectif', at: 'i' },
  { k: '暑[あつ]い', r: 'あつい', fr: 'chaud (temps qu’il fait)', c: 'adjectif', at: 'i' },
  { k: '熱[あつ]い', r: 'あつい', fr: 'chaud, brûlant (au toucher)', c: 'adjectif', at: 'i' },
  { k: '寒[さむ]い', r: 'さむい', fr: 'froid (temps qu’il fait)', c: 'adjectif', at: 'i' },
  { k: '冷[つめ]たい', r: 'つめたい', fr: 'froid (au toucher)', c: 'adjectif', at: 'i' },
  { k: '難[むずか]しい', r: 'むずかしい', fr: 'difficile', c: 'adjectif', at: 'i' },
  { k: 'やさしい', r: 'やさしい', fr: 'facile, simple ; gentil', c: 'adjectif', at: 'i' },
  { k: '高[たか]い', r: 'たかい', fr: 'cher ; haut, élevé', c: 'adjectif', at: 'i' },
  { k: '安[やす]い', r: 'やすい', fr: 'bon marché', c: 'adjectif', at: 'i' },
  { k: '低[ひく]い', r: 'ひくい', fr: 'bas', c: 'adjectif', at: 'i' },
  { k: 'おもしろい', r: 'おもしろい', fr: 'intéressant, amusant', c: 'adjectif', at: 'i' },
  { k: '苦[にが]い', r: 'にがい', fr: 'amer', c: 'adjectif', at: 'i' },
  { k: 'おいしい', r: 'おいしい', fr: 'bon, délicieux', c: 'adjectif', at: 'i' },
  { k: '忙[いそが]しい', r: 'いそがしい', fr: 'occupé', c: 'adjectif', at: 'i' },
  { k: '楽[たの]しい', r: 'たのしい', fr: 'agréable, joyeux', c: 'adjectif', at: 'i' },
  { k: '広[ひろ]い', r: 'ひろい', fr: 'grand, large, spacieux', c: 'adjectif', at: 'i' },
  { k: '狭[せま]い', r: 'せまい', fr: 'étroit', c: 'adjectif', at: 'i' },
  { k: '近[ちか]い', r: 'ちかい', fr: 'proche', c: 'adjectif', at: 'i' },
  { k: '遠[とお]い', r: 'とおい', fr: 'loin, éloigné', c: 'adjectif', at: 'i' },
  { k: '長[なが]い', r: 'ながい', fr: 'long', c: 'adjectif', at: 'i' },
  { k: '短[みじか]い', r: 'みじかい', fr: 'court, bref', c: 'adjectif', at: 'i' }
], 5);
const AN = window.dictAdd([
  // な形容詞 p.84
  { k: 'ハンサム', r: 'ハンサム（な）', fr: 'beau (pour un homme)', c: 'adjectif', at: 'na', alt: ['ハンサムな'] },
  { k: 'きれい', r: 'きれい（な）', fr: 'beau, joli ; propre', c: 'adjectif', at: 'na', alt: ['きれいな'], note: 'Se termine par い mais c’est un adjectif en な : きれいじゃありません.' },
  { k: '静[しず]か', r: 'しずか（な）', fr: 'calme, tranquille', c: 'adjectif', at: 'na', alt: ['静かな', 'しずか'] },
  { k: 'にぎやか', r: 'にぎやか（な）', fr: 'animé, fréquenté', c: 'adjectif', at: 'na', alt: ['にぎやかな'] },
  { k: '有名[ゆうめい]', r: 'ゆうめい（な）', fr: 'célèbre', c: 'adjectif', at: 'na', alt: ['有名な', 'ゆうめい'] },
  { k: '親切[しんせつ]', r: 'しんせつ（な）', fr: 'gentil, aimable', c: 'adjectif', at: 'na', alt: ['親切な', 'しんせつ'] },
  { k: '元気[げんき]', r: 'げんき（な）', fr: 'en bonne santé, en forme', c: 'adjectif', at: 'na', alt: ['元気な', 'げんき'] },
  { k: '暇[ひま]', r: 'ひま（な）', fr: 'libre (avoir du temps)', c: 'adjectif', at: 'na', alt: ['ひま', 'ひまな'] },
  { k: '便利[べんり]', r: 'べんり（な）', fr: 'commode, pratique', c: 'adjectif', at: 'na', alt: ['便利な', 'べんり'] },
  { k: '素敵[すてき]', r: 'すてき（な）', fr: 'formidable, superbe', c: 'adjectif', at: 'na', alt: ['すてき', 'すてきな'] }
], 5);
window.dictAdd([
  { k: '奈良[なら]', r: 'なら', fr: 'Nara', c: 'lieu' },
  { k: 'パリ', r: 'パリ', fr: 'Paris', c: 'lieu' },
  { k: 'レピュブリック', r: 'レピュブリック', fr: 'République (quartier de Paris)', c: 'nom propre', extra: true },
  { k: 'ええ', r: 'ええ', fr: 'oui (familier)', c: 'réponse' },
  { k: 'そして', r: 'そして', fr: 'et, en plus', c: 'conjonction' },
  { k: 'でも', r: 'でも', fr: 'mais', c: 'conjonction', g: '5-5' },
  { k: 'よ', r: 'よ', fr: 'je vous assure (affirmation)', c: 'particule' },
  { k: '京都[きょうと]', r: 'きょうと', fr: 'Kyoto', c: 'lieu' },
  { k: '少[すこ]し', r: 'すこし', fr: 'un peu', c: 'adverbe' },
  { k: '今日[きょう]', r: 'きょう', fr: 'aujourd’hui', c: 'temps' },
  { k: '東京[とうきょう]', r: 'とうきょう', fr: 'Tokyo', c: 'lieu' },
  { k: 'マンガ', r: 'マンガ', fr: 'manga', c: 'nom' },
  { k: 'つまらない', r: 'つまらない', fr: 'ennuyeux', c: 'adjectif', at: 'i' },
  { k: '大切[たいせつ]', r: 'たいせつ（な）', fr: 'précieux, important', c: 'adjectif', at: 'na', alt: ['たいせつ', '大切な'] },
  { k: 'ジャパン・エキスポ', r: 'ジャパン・エキスポ', fr: 'Japan Expo', c: 'nom propre', extra: true },
  { k: '沖縄[おきなわ]', r: 'おきなわ', fr: 'Okinawa', c: 'lieu' },
  { k: '鞄[かばん]', r: 'かばん', fr: 'sac', c: 'objet' },
  { k: '店[みせ]', r: 'みせ', fr: 'magasin, boutique', c: 'lieu' },
  { k: 'シャンゼリゼ', r: 'シャンゼリゼ', fr: 'les Champs-Élysées', c: 'nom propre', extra: true },
  { k: 'スイス', r: 'スイス', fr: 'Suisse', c: 'pays' },
  { k: '国[くに]', r: 'くに', fr: 'pays', c: 'nom' },
  { k: 'トトロ', r: 'トトロ', fr: 'Totoro (film)', c: 'nom propre', extra: true },
  { k: 'ＹＴＫ', r: 'ワイティーケー', fr: 'YTK (nom de société)', c: 'nom propre', extra: true },
  { k: '学校[がっこう]', r: 'がっこう', fr: 'école', c: 'lieu' },
  { k: '人[ひと]', r: 'ひと', fr: 'personne', c: 'personne' }
], 5);

const ADJ5 = [...AI, ...AN];

window.COURSE[5] = {
  n: 5, color: '#ea528f', bg: '#fbe4ec', bookNo: 1, book: 'Manuel débutant I', photo: 'l5-photo', photoCap: '東大寺大仏殿、奈良［とうだいじだいぶつでん、なら］ · Pavillon du Grand Bouddha du Tōdai-ji, Nara', pageRange: [78, 96], kanjiPages: [166, 171], vocabPage: 82,
  title: '便利[べんり]な ところ です 。',
  theme: '住[す]まい', themeFr: 'Habitat',
  objective: '身[み]の回[まわ]りの 事物[じぶつ]の 様子[ようす] 、 簡単[かんたん]な 感想[かんそう]を 言[い]います 。',
  objectiveFr: 'Décrire les choses qui nous entourent, donner une impression simple.',
  pages: 'Manuel débutant I, p.78-96',
  verbs: [], conjForms: [],
  duel: ['adj', 'vocab', 'sprint'],
  adjs: ADJ5, adjForms: ['neg'], adjFiche: '5-2',
  kanjiTitle: '５課 体 · p.166-171',
  wordFiche: { 'でも': '5-5', 'どんな': '5-6', 'どこ': '5-7', 'な': '5-5' },
  vocab: [...V, ...AI, ...AN],

  structures: [
    { pat: 'X は い-ADJ です。', ex: 'この りんご 　 は 　 大[おお]きい 　 です 。', g: '5-1' },
    { pat: 'X は な-ADJ です。', ex: 'セシル さん は 　 しんせつ 　 です 。', g: '5-3' },
    { pat: 'い-ADJ です → ～くないです。', ex: '今日[きょう] は 　 寒[さむ]くないです 。', g: '5-2' },
    { pat: 'な-ADJ です → ～じゃありません。', ex: '東京[とうきょう] は 　 静[しず]か 　 じゃありません 。', g: '5-4' },
    { pat: 'でも、', ex: 'あの 映画[えいが] は 　 おもしろくないです 。 でも 、 有名[ゆうめい] です 。', g: '5-5' },
    { pat: 'い-ADJ + NOM ／ な-ADJ な + NOM', ex: 'パリ は 　 有名[ゆうめい]な 　 まち です 。', g: '5-5' },
    { pat: 'どんな NOM ですか。', ex: 'セシル さん は 　 どんな 　 人[ひと] 　 です か 。', g: '5-6' }
  ],

  texts: [
    {
      id: 'kaiwa', label: '会話[かいわ]', fr: 'Conversation', page: 80,
      title: '５課 　 便利[べんり]な ところ です 。',
      roles: ['セシル', 'くみ'],
      lines: [
        ['セシル', 'くみ さん の 　 うち は 　 どこ です か 。', 'Kumi, où habitez-vous ?'],
        ['くみ', '奈良[なら] です 。', 'À Nara.'],
        ['セシル', '奈良[なら] 。 　 いい ところ 　 です ね 。', 'Nara ? C’est un bel endroit.'],
        ['くみ', 'ええ 。 　 そして 　 静[しず]かな 　 ところ です 。', 'Oui. Et c’est calme.'],
        ['くみ', 'でも 、 遠[とお]い です 。 　 セシル さん の 　 うち は ・・・', 'Mais c’est loin. Et vous, Cécile ?'],
        ['セシル', 'パリ です 。', 'À Paris.'],
        ['くみ', 'そうですか 。 　 パリ の 　 どこ です か 。', 'Ah bon. Où à Paris ?'],
        ['セシル', 'レピュブリック です 。', 'À République.'],
        ['くみ', 'ああ 、 便利[べんり]な 　 ところ 　 です ね 。', 'Ah, c’est un endroit pratique.'],
        ['セシル', 'ええ 。', 'Oui.']
      ],
      questions: [
        { q: 'セシル さん の 　 うち は 　 どんな ところ です か 。', a: '便利[べんり]な 　 ところ です 。' },
        { q: 'くみ さん の 　 うち は 　 どこ です か 。', a: '奈良[なら] です 。' }
      ]
    },
    {
      id: 'y1', label: 'どんな', fr: 'Quel genre', page: 94, trNote: true,
      title: 'どんな', roles: ['くみ', 'セシル'],
      lines: [
        ['くみ', 'これ は 　 京都[きょうと] の 　 絵[え]はがき です 。', 'C’est une carte postale de Kyoto.'],
        ['セシル', '京都[きょうと] は 　 どんな 　 町[まち] です か 。', 'Quel genre de ville est Kyoto ?'],
        ['くみ', 'きれいな 　 町[まち] です よ 。', 'C’est une belle ville.'],
        ['セシル', 'これ は 　 何[なん] です か 。', 'Et ça, qu’est-ce que c’est ?'],
        ['くみ', '有名[ゆうめい]な 　 お寺[てら] です 。', 'Un temple célèbre.'],
        ['セシル', 'そうですか 。', 'Ah bon.']
      ]
    },
    {
      id: 'y2', label: '味', fr: 'Le goût', page: 94, trNote: true,
      title: '味[あじ]', roles: ['くみ', 'カルロス'],
      lines: [
        ['くみ', 'お茶[ちゃ] を 　 どうぞ 。', 'Je vous en prie, du thé.'],
        ['カルロス', 'ありがとうございます 。', 'Merci.'],
        ['カルロス', 'でも 、 少[すこ]し 苦[にが]い です … 。 おさとう を 　 ください 。', 'Mais c’est un peu amer… Du sucre, s’il vous plaît.'],
        ['くみ', 'はい 、 どうぞ 。', 'Voilà.'],
        ['カルロス', 'ありがとうございます 。 ああ 、 おいしい 。', 'Merci. Ah, c’est bon.']
      ]
    }
  ],

  fiches: [
    { id: '5-1', num: '❶', book: 92, title: 'X は い-ADJ です。', body: ['Deux groupes d’adjectifs : les <b>い形容詞</b> et les <b>な形容詞</b>.', 'L’adjectif en い, attribut, décrit l’état, l’apparence ou l’impression. Au présent affirmatif : adjectif + です.'], ex: [['この 　 水[みず] は 　 冷[つめ]たい 　 です 。', 'Cette eau est froide.']] },
    {
      id: '5-2', num: '❷', book: 92, title: 'い-ADJ : ～くないです',
      body: ['Négatif d’un adjectif en い : le い final devient <b>くないです</b>.', 'いい → <b>よくないです</b> (irrégulier).', 'Attention : <b>きれい</b> finit par い mais c’est un adjectif en な.'],
      ex: [['この 　 水[みず] は 　 冷[つめ]たくないです 。', 'Cette eau n’est pas froide.'], ['この 映画[えいが] は 　 よくないです 。', 'Ce film n’est pas bon.']]
    },
    { id: '5-3', num: '❸', book: 92, title: 'X は な-ADJ です。', body: ['L’adjectif en な, attribut : adjectif (sans な) + です.'], ex: [['けいたい電話[でんわ] は 　 便利[べんり] 　 です 。', 'Le téléphone portable est pratique.']] },
    { id: '5-4', num: '❹', book: 93, title: 'な-ADJ : ～じゃありません', body: ['Négatif d’un adjectif en な : <b>じゃありません</b> (comme les noms).'], ex: [['この 　 けいたい電話[でんわ] は 　 便利[べんり] じゃありません 。', 'Ce téléphone portable n’est pas pratique.']] },
    {
      id: '5-5', num: '❺', book: 93, title: 'い-ADJ + NOM ／ な-ADJ な + NOM · でも',
      body: ['Devant un nom, l’adjectif en い reste tel quel ; l’adjectif en な prend <b>な</b>.', '<b>でも</b> en début de phrase : « mais ».'],
      ex: [['これ は 　 冷[つめ]たい 水[みず] です 。', 'C’est de l’eau froide.'], ['けいたい電話[でんわ] は 　 便利[べんり]な 電話[でんわ] です 。', 'Le téléphone portable est un téléphone pratique.'], ['これ は 　 古[ふる]い ペン です 。 でも 、 たいせつ です 。', 'C’est un vieux stylo. Mais il est précieux.']]
    },
    { id: '5-6', num: '❻', book: 93, title: 'どんな NOM ですか。', body: ['Pour demander l’état ou l’apparence de quelque chose : <b>どんな</b> + nom.'], ex: [['どんな 本[ほん] 　 です か 。', 'Quel genre de livre est-ce ?'], ['パリ は 　 どんな 　 まち です か 。 ・・・ 古[ふる]い 　 まち です 。', 'Quel genre de ville est Paris ? — Une ville ancienne.']] },
    { id: '5-7', num: '❼', book: 93, title: 'どこですか。 · ここ／そこ／あそこ', body: ['Pour demander où se trouve un lieu : <b>どこ</b>.', 'ここ (ici), そこ (là, près de vous), あそこ (là-bas), sur le modèle de これ／それ／あれ.'], ex: [['あなた の 学校[がっこう] は 　 どこ です か 。', 'Où est votre école ?'], ['教室[きょうしつ] は 　 どこ 　 です か 。 ・・・ ここ 　 です 。', 'Où est la salle ? — Ici.']] }
  ],

  vocabGroups: [
    ['all', 'Vocabulaire (p.82)', e => V.includes(e.base)],
    ['i', 'い形容詞 (p.83)', e => AI.includes(e.base)],
    ['na', 'な形容詞 (p.84)', e => AN.includes(e.base)]
  ],

  exercises: [
    {
      id: 'e5-hantai', src: 'book', page: 84, type: 'match', title: 'Adjectifs contraires', lead: 'Reliez chaque adjectif à son contraire.', big: true,
      pairs: [['小さい', '大きい'], ['新しい', '古い'], ['悪い', 'いい'], ['熱い', '冷たい'], ['低い', '高い'], ['狭い', '広い'], ['近い', '遠い'], ['長い', '短い'], ['難しい', 'やさしい'], ['安い', '高い ']]
    },
    { id: 'e5-syll', src: 'book', page: 85, type: 'match', title: 'Reliez les syllabes', lead: 'Formez des adjectifs.', pairs: [['おお', 'きい'], ['あた', 'らしい'], ['つめ', 'たい'], ['やさ', 'しい'], ['おも', 'しろい'], ['いそ', 'がしい'], ['にぎ', 'やか'], ['ゆう', 'めい'], ['すて', 'き']] },
    {
      id: 'e5-ortho', src: 'book', page: 85, type: 'reveal', title: 'Corrigez l’orthographe', lead: 'Chaque adjectif contient une faute.',
      items: [['おきい', 'おおきい'], ['しいさい', 'ちいさい'], ['ざむい', 'さむい'], ['むすかし', 'むずかしい'], ['あさしい', 'やさしい'], ['にかい', 'にがい'], ['いそかし', 'いそがしい'], ['いくい', 'ひくい'], ['ぺんり', 'べんり'], ['ゆめい', 'ゆうめい']].map(([q, a]) => ({ q, a }))
    },
    {
      id: 'e5-grille', src: 'book', page: 85, type: 'reveal', title: 'Retrouvez les mots dans la grille', lead: 'Ouvrez la page pour voir la grille. Ici, les mots à trouver.', plainQ: true,
      items: [['demain', 'あした'], ['film', 'えいが'], ['carte postale', 'えはがき'], ['salle de cours', 'きょうしつ'], ['médicament', 'くすり'], ['parc', 'こうえん'], ['cou', 'くび'], ['glaçon', 'こおり'], ['sucre', 'さとう'], ['assiette', 'さら'], ['enfant', 'こども'], ['temple', 'てら'], ['été', 'なつ'], ['arc-en-ciel', 'にじ'], ['ville', 'まち'], ['chambre', 'へや']].map(([q, a]) => ({ q, a }))
    },
    {
      id: 'e5-intrus', src: 'book', page: 86, type: 'intrus', title: 'Cherchez l’intrus', lead: 'Un seul adjectif en な dans chaque ligne.',
      items: [
        { words: ['ひろい', 'きれい', 'あたらしい', 'せまい', 'あつい'], a: 1, why: 'きれい est un adjectif en な (malgré son い).' },
        { words: ['とおい', 'つめたい', 'ゆうめい', 'ながい', 'ひくい'], a: 2, why: 'ゆうめい est un adjectif en な.' },
        { words: ['おもしろい', 'わるい', 'いそがしい', 'ちいさい', 'べんり'], a: 4, why: 'べんり est un adjectif en な.' },
        { words: ['むずかしい', 'おおきい', 'ちかい', 'げんき', 'みじかい'], a: 3, why: 'げんき est un adjectif en な.' }
      ]
    },
    {
      id: 'e5-ina', src: 'book', page: 86, type: 'quiz', title: 'Adjectif en い ou en な ?', lead: 'Classez chaque adjectif.', shuffle: true,
      items: ['おおきい', 'きれい', 'やすい', 'しんせつ', 'げんき', 'ひま', 'べんり', 'すてき', 'ちいさい', 'あたらしい', 'ふるい', 'いい', 'わるい', 'つめたい', 'むずかしい', 'やさしい', 'ゆうめい', 'たかい', 'ひくい', 'おもしろい', 'にがい', 'おいしい', 'しずか', 'にぎやか', 'ながい', 'いそがしい', 'たのしい', 'ひろい', 'せまい', 'ちかい', 'とおい', 'みじかい', 'あつい', 'さむい']
        .map(w => ({ q: w, o: ['い-ADJECTIF', 'な-ADJECTIF'], a: ['きれい', 'しんせつ', 'げんき', 'ひま', 'べんり', 'すてき', 'ゆうめい', 'しずか', 'にぎやか'].includes(w) ? 'な-ADJECTIF' : 'い-ADJECTIF' }))
    },
    {
      id: 'e5-i', src: 'book', page: 87, type: 'reveal', g: '5-1', title: 'い形容詞 · question alternative', lead: 'Posez la question « A ou B ? » et répondez.',
      items: [
        { q: '富士山[ふじさん] 　 高[たか]い／低[ひく]い', a: '富士山[ふじさん] は 　 高[たか]い です か 、 低[ひく]い です か 。 ── 高[たか]い です 。', ex: true },
        { q: '氷[こおり] 　 熱[あつ]い／冷[つめ]たい', a: '冷[つめ]たい です 。' }, { q: 'きりん の 首[くび] 　 長[なが]い／短[みじか]い', a: '長[なが]い です 。' },
        { q: '夏[なつ] 　 暑[あつ]い／寒[さむ]い', a: '暑[あつ]い です 。' }, { q: 'パリ の アパート 　 高[たか]い／安[やす]い', a: '高[たか]い です 。' },
        { q: '部屋[へや] 　 広[ひろ]い／狭[せま]い', a: '広[ひろ]い です 。 ／ 狭[せま]い です 。', open: true }, { q: 'ぞう の 耳[みみ] 　 大[おお]きい／小[ちい]さい', a: '大[おお]きい です 。' },
        { q: 'うち 　 近[ちか]い／遠[とお]い', a: '近[ちか]い です 。 ／ 遠[とお]い です 。', open: true }, { q: 'マンガ 　 おもしろい／つまらない', a: 'おもしろい です 。', open: true }
      ]
    },
    {
      id: 'e5-na', src: 'book', page: 87, type: 'reveal', g: '5-3', title: 'な形容詞', lead: 'Transformez en question, puis répondez はい.',
      items: [
        { q: 'エッフェルとう は 　 有名[ゆうめい] です 。', a: 'エッフェルとう は 　 有名[ゆうめい] です か 。 ── はい 、 有名[ゆうめい] です 。', ex: true },
        { q: '先生[せんせい] は 　 親切[しんせつ] です 。', a: '先生[せんせい] は 　 親切[しんせつ] です か 。 ── はい 、 親切[しんせつ] です 。' },
        { q: 'ジャパン・エキスポ は 　 にぎやか です 。', a: 'ジャパン・エキスポ は 　 にぎやか です か 。 ── はい 、 にぎやか です 。' },
        { q: '教室[きょうしつ] は 　 静[しず]か です 。', a: '教室[きょうしつ] は 　 静[しず]か です か 。 ── はい 、 静[しず]か です 。' },
        { q: 'コンピューター は 　 便利[べんり] です 。', a: 'コンピューター は 　 便利[べんり] です か 。 ── はい 、 便利[べんり] です 。' },
        { q: '子[こ]ども は 　 元気[げんき] です 。', a: '子[こ]ども は 　 元気[げんき] です か 。 ── はい 、 元気[げんき] です 。' },
        { q: 'ニコラ さん は 　 ハンサム です 。', a: 'ニコラ さん は 　 ハンサム です か 。 ── はい 、 ハンサム です 。' },
        { q: '明日[あした] は 　 ひま です 。', a: '明日[あした] は 　 ひま です か 。 ── はい 、 ひま です 。' },
        { q: 'にじ は 　 きれい です 。', a: 'にじ は 　 きれい です か 。 ── はい 、 きれい です 。' }
      ]
    },
    {
      id: 'e5-hitei', src: 'book', page: 88, type: 'reveal', g: '5-2', title: '否定 · négation', lead: 'Mettez à la forme négative.',
      items: [
        { q: 'あついです 。', a: 'あつくないです 。', ex: true }, { q: 'さむいです 。', a: 'さむくないです 。' }, { q: 'つめたいです 。', a: 'つめたくないです 。' },
        { q: 'おおきいです 。', a: 'おおきくないです 。' }, { q: 'ちいさいです 。', a: 'ちいさくないです 。' }, { q: 'あたらしいです 。', a: 'あたらしくないです 。' },
        { q: 'ふるいです 。', a: 'ふるくないです 。' }, { q: 'たかいです 。', a: 'たかくないです 。' }, { q: 'いそがしいです 。', a: 'いそがしくないです 。' },
        { q: 'いいです 。', a: 'よくないです 。' },
        { q: 'げんきです 。', a: 'げんき じゃありません 。', ex: true }, { q: 'べんりです 。', a: 'べんり じゃありません 。' }, { q: 'きれいです 。', a: 'きれい じゃありません 。' },
        { q: 'しずかです 。', a: 'しずか じゃありません 。' }, { q: 'にぎやかです 。', a: 'にぎやか じゃありません 。' }, { q: 'ゆうめいです 。', a: 'ゆうめい じゃありません 。' },
        { q: 'しんせつです 。', a: 'しんせつ じゃありません 。' }, { q: 'ひまです 。', a: 'ひま じゃありません 。' }, { q: 'すてきです 。', a: 'すてき じゃありません 。' }
      ]
    },
    {
      id: 'e5-hitei2', src: 'book', page: 89, type: 'reveal', g: '5-4', title: 'Forme négative des adjectifs', lead: 'Répondez いいえ.',
      items: [
        { q: 'この おふろ は 　 熱[あつ]い 　 です か 。', a: 'いいえ 、 熱[あつ]くないです 。', ex: true },
        { q: '今夜[こんや] は 　 ひま 　 です か 。', a: 'いいえ 、 ひま じゃありません 。', ex: true },
        { q: '日本[にほん] の テレビ は 　 おもしろい です か 。', a: 'いいえ 、 おもしろくないです 。' },
        { q: 'すし は 　 おいしい です か 。', a: 'いいえ 、 おいしくないです 。' },
        { q: 'あなた の 鞄[かばん] は 　 新[あたら]しい です か 。', a: 'いいえ 、 新[あたら]しくないです 。' },
        { q: 'この 町[まち] は 　 静[しず]か です か 。', a: 'いいえ 、 静[しず]か じゃありません 。' },
        { q: 'その 紙[かみ] は 　 大切[たいせつ] です か 。', a: 'いいえ 、 大切[たいせつ] じゃありません 。' },
        { q: '明日[あした] は 　 忙[いそが]しい です か 。', a: 'いいえ 、 忙[いそが]しくないです 。' },
        { q: '沖縄[おきなわ] は 　 寒[さむ]い です か 。', a: 'いいえ 、 寒[さむ]くないです 。' },
        { q: 'この 本[ほん] は 　 有名[ゆうめい] です か 。', a: 'いいえ 、 有名[ゆうめい] じゃありません 。' }
      ]
    },
    {
      id: 'e5-nom', src: 'book', page: 90, type: 'reveal', g: '5-5', title: 'Adjectif + nom', lead: 'Faites la phrase. Attention au な.',
      items: [
        { q: 'これ ／ 新[あたら]しい ／ シャツ', a: 'これ 　 は 　 あたらしい 　 シャツ 　 です 。', ex: true },
        { q: 'それ ／ 高[たか]い ／ 時計[とけい]', a: 'それ は 　 高[たか]い 　 時計[とけい] です 。' },
        { q: 'これ ／ 大切[たいせつ] ／ お皿[さら]', a: 'これ は 　 大切[たいせつ]な 　 お皿[さら] です 。' },
        { q: 'あれ ／ 有名[ゆうめい] ／ ホテル', a: 'あれ は 　 有名[ゆうめい]な 　 ホテル です 。' },
        { q: 'ここ ／ 静[しず]か ／ 店[みせ]', a: 'ここ は 　 静[しず]かな 　 店[みせ] です 。' },
        { q: 'あそこ ／ 古[ふる]い ／ お寺[てら]', a: 'あそこ は 　 古[ふる]い 　 お寺[てら] です 。' }
      ]
    },
    {
      id: 'e5-donna', src: 'book', page: 90, type: 'reveal', g: '5-6', title: 'どんな', lead: 'Demandez une description.',
      items: [
        { q: 'パリ ・ 町[まち] 　 [ 古[ふる]い ]', a: 'パリ は 　 どんな 　 まち です か 。 ── ふるい 　 まち です 。', ex: true },
        { q: 'シャンゼリゼ ・ ところ 　 [ にぎやか ]', a: 'シャンゼリゼ は 　 どんな ところ です か 。 ── にぎやかな ところ です 。' },
        { q: 'スイス ・ 国[くに] 　 [ きれい ]', a: 'スイス は 　 どんな 国[くに] です か 。 ── きれいな 国[くに] です 。' },
        { q: 'おかあさん ・ 人[ひと] 　 [ 元気[げんき] ]', a: 'おかあさん は 　 どんな 人[ひと] です か 。 ── 元気[げんき]な 人[ひと] です 。' },
        { q: 'トトロ ・ 映画[えいが] 　 [ おもしろい ]', a: 'トトロ は 　 どんな 映画[えいが] です か 。 ── おもしろい 映画[えいが] です 。' },
        { q: '富士山[ふじさん] ・ 山[やま] 　 [ 高[たか]い ]', a: '富士山[ふじさん] は 　 どんな 山[やま] です か 。 ── 高[たか]い 山[やま] です 。' },
        { q: 'ＹＴＫ ・ 会社[かいしゃ] 　 [ 新[あたら]しい ]', a: 'ＹＴＫ は 　 どんな 会社[かいしゃ] です か 。 ── 新[あたら]しい 会社[かいしゃ] です 。' }
      ]
    },
    {
      id: 'e5-demo', src: 'book', page: 91, type: 'reveal', g: '5-5', title: 'でも · mais', lead: 'Complétez librement par une idée contraire. La case montre une possibilité.',
      items: [
        { q: 'これ は 　 古[ふる]いペン です 。', a: 'でも 、 たいせつ です 。', ex: true },
        { q: 'この 公園[こうえん] は 　 きれい です 。', a: 'でも 、 せまい です 。', open: true },
        { q: '私[わたし] の アパート は 　 遠[とお]い です 。', a: 'でも 、 ひろい です 。', open: true },
        { q: 'あの 映画[えいが] は 　 有名[ゆうめい] ではありません 。', a: 'でも 、 おもしろい です 。', open: true },
        { q: 'コンピューター は 　 便利[べんり] です 。', a: 'でも 、 高[たか]い です 。', open: true },
        { q: 'この 町[まち] は 　 小[ちい]さい です 。', a: 'でも 、 にぎやか です 。', open: true },
        { q: 'この マカロン は 　 おいしい です 。', a: 'でも 、 高[たか]い です 。', open: true }
      ]
    },
    {
      id: 'e5-doko', src: 'book', page: 91, type: 'reveal', g: '5-7', title: 'どこ · où', lead: 'Q : ～は どこですか。',
      items: [
        { q: '教室[きょうしつ] [ ここ ]', a: '教室[きょうしつ] は 　 どこ 　 です か 。 ── ここ 　 です 。', ex: true },
        { q: '学校[がっこう] [ ここ ]', a: '学校[がっこう] は 　 どこ です か 。 ── ここ です 。' }, { q: '公園[こうえん] [ あそこ ]', a: '公園[こうえん] は 　 どこ です か 。 ── あそこ です 。' },
        { q: 'トイレ [ そこ ]', a: 'トイレ は 　 どこ です か 。 ── そこ です 。' }, { q: 'ニコラ さん の 国[くに] [ フランス ]', a: 'ニコラ さん の 国[くに] は 　 どこ です か 。 ── フランス です 。' },
        { q: 'くみ さん の うち [ 奈良[なら] ]', a: 'くみ さん の うち は 　 どこ です か 。 ── 奈良[なら] です 。' }, { q: 'あなた の うち [ ？ ]', a: 'あなた の うち は 　 どこ です か 。 ── … です 。', open: true }
      ]
    },
    {
      id: 'e5-kaku1', sec: 'kaku', src: 'book', page: 95, type: 'reveal', img: 'l5-kaku1', title: 'Complétez avec le mot qui convient (い)', lead: 'Par paires de dessins, de gauche à droite et de haut en bas.', plainQ: true,
      items: [
        { q: 'ぞう ／ ねこ', a: 'おおきい ／ ちいさい' }, { q: 'deux personnes', a: 'たかい ／ ひくい' },
        { q: 'deux lits', a: 'ひろい ／ せまい' }, { q: 'le mont Fuji', a: 'とおい ／ ちかい' },
        { q: 'soupe ／ glace', a: 'あつい ／ つめたい' }, { q: 'deux tenues', a: 'あつい ／ さむい' },
        { q: 'deux skieurs', a: 'むずかしい ／ やさしい' }, { q: 'deux paires de chaussures', a: 'あたらしい ／ ふるい' },
        { q: '100 ／ 0', a: 'いい ／ わるい' }, { q: '{２０,０００|にまん}円[えん] ／ {５００|ごひゃく}円[えん]', a: 'たかい ／ やすい' }
      ],
      note: 'Ma lecture des dessins : à discuter avec la classe (le froid du ski peut aussi se dire さむい).'
    },
    {
      id: 'e5-kaku2', sec: 'kaku', src: 'book', page: 96, type: 'reveal', img: 'l5-kaku2', title: 'Complétez avec le mot qui convient (な)', lead: 'Neuf dessins, de gauche à droite et de haut en bas.', plainQ: true,
      items: [{ q: '1', a: 'ハンサム' }, { q: '2', a: 'しずか' }, { q: '3', a: 'ひま' }, { q: '4', a: 'にぎやか' }, { q: '5', a: 'べんり' }, { q: '6', a: 'げんき' }, { q: '7', a: 'きれい' }, { q: '8', a: 'しんせつ' }, { q: '9', a: 'ゆうめい' }],
      note: 'Ma lecture des dessins : à valider avec la classe.'
    },
    {
      id: 'e5-kaku3', sec: 'kaku', src: 'book', page: 96, type: 'reveal', title: 'Répondez aux questions', lead: 'Réponses personnelles ; la case montre un exemple.',
      items: [
        { q: '日本語[にほんご] は 　 おもしろい 　 です か 。', a: 'はい 、 おもしろい です 。', open: true },
        { q: '日本語[にほんご] の 　 先生[せんせい] は 　 どんな 人[ひと] 　 です か 。', a: 'しんせつな 人[ひと] です 。', open: true },
        { q: 'あなた の うち は 　 遠[とお]い です か 。', a: 'いいえ 、 遠[とお]くないです 。', open: true }
      ]
    },

    // ——— 漢字 ———
    { id: 'e5-k1', sec: 'kanji', src: 'book', page: 168, type: 'match', title: 'Le corps', lead: 'Reliez le kanji et sa traduction.', big: true, pairs: [['耳', 'oreille'], ['目', 'œil'], ['手', 'main'], ['口', 'bouche'], ['足', 'jambe'], ['体', 'corps']] },
    {
      id: 'e5-k2', sec: 'kanji', src: 'book', page: 168, type: 'reveal', title: 'Écrivez la prononciation', lead: 'Masquez les furigana (ふりがな) avant de commencer.', plainQ: true,
      items: [
        { q: 'ゾウ の 　 耳[みみ] は 　 大[おお]きい です 。', a: 'みみ ・ おお' }, { q: 'サン＝ドゥニ 門[もん] は 　 小[ちい]さい です か 。', a: 'もん ・ ちい' },
        { q: 'ウサギ の 　 目[め] は 　 あかい です 。', a: 'め' }, { q: 'わたし の 　 手[て] と 　 足[あし] は 　 つめたい です 。', a: 'て ・ あし' },
        { q: '女[おんな]の子[こ] は 　 何人[なんにん] います か 。', a: 'おんな ・ こ' }, { q: '石[せっ]けん を 　 三[みっ]つ 　 ください 。', a: 'せっ ・ みっ' },
        { q: '小[ちい]さい 　 車[くるま] は 　 べんり です 。', a: 'ちい ・ くるま' }, { q: 'ジー さん は 　 中[ちゅう]ごく人[じん] です 。', a: 'ちゅう ・ じん' },
        { q: 'たまご に 　 さとう を 　 足[た]して 　 ください 。', a: 'た' }
      ]
    },
    {
      id: 'e5-k3', sec: 'kanji', src: 'book', page: 169, type: 'reveal', title: 'Écrivez en kanji', lead: 'Un élève écrit au tableau.', plainQ: true,
      items: [
        { q: 'じょし', a: '女子' }, { q: 'だいがくせい', a: '大学生' }, { q: 'きって', a: '切手' }, { q: 'じんたい', a: '人体' }, { q: 'もくじ', a: '目次' }, { q: 'すいでん', a: '水田' },
        { q: 'ポルトガル の ともだち の （て）がみ です。', a: '手' }, { q: 'あの （くるま）は あたらしいです。', a: '車' },
        { q: '（しょうがくせい）の （おんな）の （こ）です。', a: '小学生 ・ 女 ・ 子' }, { q: 'とうきょうに （た）んぼが ありますか。', a: '田' },
        { q: 'あなたの せん（もん）は なんですか。', a: '門' }, { q: 'ダックスフントの （あし）は みじかいです。', a: '足' }
      ]
    },

    // ——— nouveaux ———
    { id: 'n5-adj', src: 'new', type: 'gen', gen: 'adj', g: '5-2', title: 'Négatif des adjectifs', lead: 'い → くないです, な → じゃありません. Pièges : きれい, いい.' },
    {
      id: 'n5-sprint', src: 'new', type: 'quiz', title: 'Sprint : adjectifs', lead: 'Une phrase, un mot manquant.', shuffle: true,
      items: [
        { q: 'パリ は 　 ＿ 　 まち です 。', o: ['有名[ゆうめい]な', '有名[ゆうめい]', '有名[ゆうめい]い', '有名[ゆうめい]の'], a: '有名[ゆうめい]な', g: '5-5' },
        { q: '富士山[ふじさん] は 　 ＿ 　 山[やま] です 。', o: ['高[たか]い', '高[たか]いな', '高[たか]な', '高[たか]の'], a: '高[たか]い', g: '5-5' },
        { q: 'この 水[みず] は 　 ＿ 。', o: ['冷[つめ]たくないです', '冷[つめ]たいじゃありません', '冷[つめ]たくありません', '冷[つめ]たないです'], a: '冷[つめ]たくないです', g: '5-2' },
        { q: '東京[とうきょう] は 　 ＿ 。', o: ['静[しず]かじゃありません', '静[しず]かくないです', '静[しず]かないです', '静[しず]かなじゃありません'], a: '静[しず]かじゃありません', g: '5-4' },
        { q: 'この 部屋[へや] は 　 ＿ 。', o: ['きれいじゃありません', 'きれくないです', 'きれいくないです', 'きれいなくないです'], a: 'きれいじゃありません', g: '5-2', why: 'きれい est un adjectif en な.' },
        { q: 'この 映画[えいが] は 　 ＿ 。', o: ['よくないです', 'いくないです', 'いいじゃありません', 'いいくないです'], a: 'よくないです', g: '5-2', why: 'いい → よくない.' },
        { q: 'セシル さん は 　 ＿ 　 人[ひと] です か 。 … しんせつな 人[ひと] です 。', o: ['どんな', 'どこ', 'なん', 'どの'], a: 'どんな', g: '5-6' },
        { q: 'くみ さん の うち は 　 ＿ 　 です か 。 … 奈良[なら] です 。', o: ['どこ', 'どんな', 'だれ', 'いくら'], a: 'どこ', g: '5-7' },
        { q: '奈良[なら] は 　 静[しず]か です 。 ＿ 、 遠[とお]い です 。', o: ['でも', 'そして', 'それから', 'じゃあ'], a: 'でも', g: '5-5' },
        { q: '奈良[なら] は 　 いい ところ です 。 ＿ 　 静[しず]か です 。', o: ['そして', 'でも', 'じゃあ', 'どうぞ'], a: 'そして' }
      ]
    },
    {
      id: 'n5-order', src: 'new', type: 'order', title: 'Remettez la phrase en ordre', lead: 'Touchez les morceaux dans l’ordre.',
      items: [
        { c: ['くみさんの', 'うちは', 'どこですか。'], ok: [[0, 1, 2]], fr: 'Où habite Kumi ?' },
        { c: ['奈良[なら]は', '静[しず]かな', 'ところです。'], ok: [[0, 1, 2]], fr: 'Nara est un endroit calme.' },
        { c: ['でも、', '遠[とお]いです。'], ok: [[0, 1]], fr: 'Mais c’est loin.' },
        { c: ['京都[きょうと]は', 'どんな', '町[まち]ですか。'], ok: [[0, 1, 2]], fr: 'Quel genre de ville est Kyoto ?' },
        { c: ['この', 'お茶[ちゃ]は', '少[すこ]し', '苦[にが]いです。'], ok: [[0, 1, 2, 3]], fr: 'Ce thé est un peu amer.' }
      ]
    },
    { id: 'n5-vocab', src: 'new', type: 'gen', gen: 'vocab', title: 'Que veut dire ce mot ?', lead: 'Mots de la leçon tirés au hasard.' }
  ],

  kanji: [
    { k: '口', bu: '口', kun: 'くち・ぐち', on: 'コウ', fr: 'bouche', ex: [['口笛[くちぶえ]', 'sifflement'], ['北口[きたぐち]', 'sortie nord'], ['人口[じんこう]', 'population']] },
    { k: '目', bu: '目', kun: 'め', on: 'モク', fr: 'œil', ex: [['目薬[めぐすり]', 'collyre'], ['目次[もくじ]', 'sommaire'], ['目標[もくひょう]', 'objectif']] },
    { k: '耳', bu: '耳', kun: 'みみ', on: 'ジ', fr: 'oreille', ex: [['耳[みみ]たぶ', 'lobe'], ['耳鼻科[じびか]', 'ORL']] },
    { k: '手', bu: '手', kun: 'て', on: 'シュ', fr: 'main', ex: [['手紙[てがみ]', 'lettre'], ['切手[きって]', 'timbre'], ['握手[あくしゅ]', 'poignée de main']] },
    { k: '足', bu: '足', kun: 'あし・た(す)', on: 'ソク', fr: 'pied, jambe ; ajouter', ex: [['足[た]し算[ざん]', 'addition'], ['不足[ふそく]', 'insuffisant']] },
    { k: '体', bu: '亻', kun: 'からだ', on: 'タイ・テイ', fr: 'corps', ex: [['人体[じんたい]', 'corps humain'], ['体育[たいいく]', 'gymnastique']] },
    { k: '子', bu: '子', kun: 'こ', on: 'シ・ス', fr: 'enfant', ex: [['子[こ]ども', 'enfant'], ['女[おんな]の子[こ]', 'fille'], ['扇子[せんす]', 'éventail']] },
    { k: '男', bu: '田', kun: 'おとこ', on: 'ダン・ナン', fr: 'homme', ex: [['男[おとこ]の子[こ]', 'garçon'], ['男性[だんせい]', 'homme'], ['長男[ちょうなん]', 'fils aîné']] },
    { k: '女', bu: '女', kun: 'おんな', on: 'ジョ', fr: 'femme', ex: [['女[おんな]の子[こ]', 'fille'], ['女性[じょせい]', 'femme'], ['長女[ちょうじょ]', 'fille aînée']] },
    { k: '大', bu: '大', kun: 'おお(きい)', on: 'ダイ・タイ', fr: 'grand', ex: [['大阪[おおさか]', 'Osaka'], ['大人[おとな]', 'adulte'], ['大学生[だいがくせい]', 'étudiant']], ant: '小' },
    { k: '小', bu: '小', kun: 'ちい(さい)・こ', on: 'ショウ', fr: 'petit', ex: [['小学生[しょうがくせい]', 'écolier'], ['小石[こいし]', 'caillou']], ant: '大' },
    { k: '石', bu: '石', kun: 'いし', on: 'セキ', fr: 'pierre', ex: [['化石[かせき]', 'fossile'], ['石油[せきゆ]', 'pétrole']] },
    { k: '田', bu: '田', kun: 'た・だ', on: 'デン', fr: 'rizière', ex: [['田[た]んぼ', 'rizière'], ['田中[たなか]さん', 'M. ou Mme Tanaka'], ['水田[すいでん]', 'rizière']] },
    { k: '車', bu: '車', kun: 'くるま', on: 'シャ', fr: 'voiture, véhicule', ex: [['電車[でんしゃ]', 'train'], ['風車[ふうしゃ]', 'moulin à vent']] },
    { k: '門', bu: '門', kun: 'かど', on: 'モン', fr: 'porte, portail', ex: [['正門[せいもん]', 'porte principale'], ['専門[せんもん]', 'spécialité']] }
  ],
  kanjiVerbs: []
};
})();
