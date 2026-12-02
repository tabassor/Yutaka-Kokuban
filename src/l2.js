/* Leçon 2 — さがしもの L'OBJET PERDU (Manuel débutant I, p.23-38 ; katakana p.144-151) */
(function () {
const V = window.dictAdd([
  // ごい p.26 — もの
  { k: 'えんぴつ', r: 'えんぴつ', fr: 'crayon', c: 'objet' },
  { k: 'かぎ', r: 'かぎ', fr: 'clé', c: 'objet' },
  { k: 'かさ', r: 'かさ', fr: 'parapluie', c: 'objet' },
  { k: 'かばん', r: 'かばん', fr: 'sac', c: 'objet' },
  { k: 'カメラ', r: 'カメラ', fr: 'caméra, appareil photo', c: 'objet' },
  { k: 'くるま', r: 'くるま', fr: 'voiture', c: 'objet' },
  { k: 'けいたいでんわ', r: 'けいたいでんわ', fr: 'téléphone portable', c: 'objet', alt: ['けいたい'] },
  { k: 'さいふ', r: 'さいふ', fr: 'portefeuille', c: 'objet' },
  { k: 'ざっし', r: 'ざっし', fr: 'magazine', c: 'objet' },
  { k: 'じしょ', r: 'じしょ', fr: 'dictionnaire', c: 'objet' },
  { k: 'しゃしん', r: 'しゃしん', fr: 'photographie', c: 'objet' },
  { k: 'しんぶん', r: 'しんぶん', fr: 'journal', c: 'objet' },
  { k: 'テレビ', r: 'テレビ', fr: 'télévision', c: 'objet' },
  { k: 'とけい', r: 'とけい', fr: 'horloge, montre', c: 'objet' },
  { k: 'ノート', r: 'ノート', fr: 'cahier', c: 'objet' },
  { k: 'パスポート', r: 'パスポート', fr: 'passeport', c: 'objet' },
  { k: 'ペン', r: 'ペン', fr: 'stylo', c: 'objet' },
  { k: 'ぼうし', r: 'ぼうし', fr: 'chapeau', c: 'objet' },
  { k: 'ほん', r: 'ほん', fr: 'livre', c: 'objet' },
  // autres mots p.26
  { k: 'あなた', r: 'あなた', fr: 'vous', c: 'pronom' },
  { k: 'あのひと', r: 'あのひと', fr: 'la personne là-bas', c: 'pronom', alt: ['あの人'] },
  { k: 'いいえ', r: 'いいえ', fr: 'non', c: 'réponse' },
  { k: 'このひと', r: 'このひと', fr: 'cette personne', c: 'pronom', alt: ['この人'] },
  { k: 'これ', r: 'これ', fr: 'ceci', c: 'démonstratif' },
  { k: 'だれ', r: 'だれ', fr: 'qui ?', c: 'interrogatif', g: '2-1' },
  { k: 'どうぞ', r: 'どうぞ', fr: 'voilà, je vous en prie', c: 'expression' },
  { k: 'どうも', r: 'どうも（ありがとう）', fr: 'merci', c: 'expression', alt: ['どうもありがとう'] },
  { k: 'はい', r: 'はい', fr: 'oui ; voilà', c: 'réponse' }
], 2);
const F = window.dictAdd([
  // かぞく p.29 : la famille des autres / ma famille
  { k: 'おとうさん', r: 'おとうさん', fr: 'père (de quelqu’un)', c: 'famille' }, { k: 'ちち', r: 'ちち', fr: 'mon père', c: 'famille' },
  { k: 'おかあさん', r: 'おかあさん', fr: 'mère (de quelqu’un)', c: 'famille' }, { k: 'はは', r: 'はは', fr: 'ma mère', c: 'famille' },
  { k: 'おにいさん', r: 'おにいさん', fr: 'grand frère (de quelqu’un)', c: 'famille' }, { k: 'あに', r: 'あに', fr: 'mon grand frère', c: 'famille' },
  { k: 'おとうとさん', r: 'おとうとさん', fr: 'petit frère (de quelqu’un)', c: 'famille' }, { k: 'おとうと', r: 'おとうと', fr: 'mon petit frère', c: 'famille' },
  { k: 'おねえさん', r: 'おねえさん', fr: 'grande sœur (de quelqu’un)', c: 'famille' }, { k: 'あね', r: 'あね', fr: 'ma grande sœur', c: 'famille' },
  { k: 'いもうとさん', r: 'いもうとさん', fr: 'petite sœur (de quelqu’un)', c: 'famille' }, { k: 'いもうと', r: 'いもうと', fr: 'ma petite sœur', c: 'famille' },
  { k: 'おじいさん', r: 'おじいさん', fr: 'grand-père (de quelqu’un)', c: 'famille' }, { k: 'そふ', r: 'そふ', fr: 'mon grand-père', c: 'famille' },
  { k: 'おばあさん', r: 'おばあさん', fr: 'grand-mère (de quelqu’un)', c: 'famille' }, { k: 'そぼ', r: 'そぼ', fr: 'ma grand-mère', c: 'famille' },
  { k: 'ごしゅじん', r: 'ごしゅじん', fr: 'mari (de quelqu’un)', c: 'famille' }, { k: 'しゅじん', r: 'しゅじん／おっと', fr: 'mon mari', c: 'famille', alt: ['おっと'] },
  { k: 'おくさん', r: 'おくさん', fr: 'épouse (de quelqu’un)', c: 'famille' }, { k: 'かない', r: 'かない／つま', fr: 'ma femme', c: 'famille', alt: ['つま'] },
  { k: 'かぞく', r: 'かぞく', fr: 'famille', c: 'famille' }
], 2);
window.dictAdd([
  { k: 'じゃありません', r: 'じゃありません', fr: 'n’est pas (négation de です)', c: 'copule', g: '2-4', alt: ['ではありません'] },
  { k: 'ちがいます', r: 'ちがいます', fr: 'non, ce n’est pas ça', c: 'expression', g: '2-5' },
  { k: 'じゃあ', r: 'じゃあ', fr: 'alors', c: 'conjonction', alt: ['じゃ'] },
  { k: 'あ', r: 'あ', fr: 'ah !', c: 'expression' },
  { k: 'ああ', r: 'ああ', fr: 'ah bon, je vois', c: 'expression' },
  { k: 'ありがとうございます', r: 'ありがとうございます', fr: 'merci (poli)', c: 'expression' },
  { k: 'そうです', r: 'そうです', fr: 'c’est cela', c: 'expression' },
  { k: 'みなさん', r: 'みなさん', fr: 'tout le monde, mesdames et messieurs', c: 'pronom' },
  { k: 'かれ', r: 'かれ', fr: 'il, lui', c: 'pronom' },
  { k: 'かのじょ', r: 'かのじょ', fr: 'elle', c: 'pronom' },
  { k: 'どなた', r: 'どなた', fr: 'qui ? (poli)', c: 'interrogatif', g: '2-1' },
  { k: 'スターリン', r: 'スターリン', fr: 'Staline', c: 'nom propre', extra: true },
  { k: 'アインシュタイン', r: 'アインシュタイン', fr: 'Einstein', c: 'nom propre', extra: true },
  { k: 'ツタンカーメン', r: 'ツタンカーメン', fr: 'Toutânkhamon', c: 'nom propre', extra: true },
  { k: 'ナポレオン', r: 'ナポレオン', fr: 'Napoléon', c: 'nom propre', extra: true },
  { k: 'すずき', r: 'すずき', fr: 'Suzuki (nom de famille)', c: 'nom propre', extra: true, alt: ['ずずき'] }
], 2);

const KATA = [['ア', 'a'], ['イ', 'i'], ['ウ', 'u'], ['エ', 'e'], ['オ', 'o'], ['カ', 'ka'], ['キ', 'ki'], ['ク', 'ku'], ['ケ', 'ke'], ['コ', 'ko'],
  ['サ', 'sa'], ['シ', 'shi'], ['ス', 'su'], ['セ', 'se'], ['ソ', 'so'], ['タ', 'ta'], ['チ', 'chi'], ['ツ', 'tsu'], ['テ', 'te'], ['ト', 'to'],
  ['ナ', 'na'], ['ニ', 'ni'], ['ヌ', 'nu'], ['ネ', 'ne'], ['ノ', 'no'], ['ハ', 'ha'], ['ヒ', 'hi'], ['フ', 'fu'], ['ヘ', 'he'], ['ホ', 'ho'],
  ['マ', 'ma'], ['ミ', 'mi'], ['ム', 'mu'], ['メ', 'me'], ['モ', 'mo'], ['ヤ', 'ya'], ['ユ', 'yu'], ['ヨ', 'yo'],
  ['ラ', 'ra'], ['リ', 'ri'], ['ル', 'ru'], ['レ', 're'], ['ロ', 'ro'], ['ワ', 'wa'], ['ヲ', 'o (wo)'], ['ン', 'n']];
const PIEGE = { シ: 'à ne pas confondre avec ツ', ツ: 'à ne pas confondre avec シ', ソ: 'à ne pas confondre avec ン', ン: 'à ne pas confondre avec ソ' };

window.COURSE[2] = {
  n: 2, color: '#ea5503', bg: '#fde2cd', bookNo: 1, book: 'Manuel débutant I', photo: 'l2-photo', photoCap: 'ふしみいなりたいしゃ、きょうと［FUSHIMI INARI TAISHA, KYŌTO］ · Le sanctuaire Fushimi Inari à Kyoto', pageRange: [23, 38], kanjiPages: [144, 151], vocabPage: 26,
  title: 'これ は 　 だれ の 　 ぼうし です か 。',
  theme: 'さがしもの', themeFr: 'L’objet perdu',
  objective: 'もの の 　 もちぬし を 　 いいます 。 　 しつもん に 　 ひていけい で 　 こたえます 。',
  objectiveFr: 'Indiquer qui est le propriétaire d’un objet. Répondre par la négative à une question.',
  pages: 'Manuel débutant I, p.23-38',
  verbs: [], conjForms: [],
  duel: ['vocab', 'sprint', 'kana'],
  kanjiTitle: '２課 カタカナ · p.144-151',
  wordFiche: { 'の': '2-3', 'だれ': '2-1', 'じゃありません': '2-4', 'ちがいます': '2-5' },
  vocab: [...V, ...F],

  structures: [
    { pat: 'X は だれ ですか。', ex: 'あのひと は 　 だれ 　 です か 。 ・・・ ヤン さん です 。', g: '2-1' },
    { pat: 'X は だれの NOM ですか。', ex: 'それ は 　 だれ の 　 とけい です か 。', g: '2-2' },
    { pat: 'X は PROPRIÉTAIRE の NOM です。', ex: 'これ は 　 わたし の 　 ペン です 。', g: '2-3' },
    { pat: 'じゃ（では） ありません。', ex: 'いいえ 、 わたし の 　 じゃありません 。', g: '2-4' },
    { pat: 'ちがいます。', ex: 'これ は 　 あなた の 　 ペン です か 。 ・・・ いいえ 、 ちがいます 。', g: '2-5' }
  ],

  texts: [
    {
      id: 'kaiwa', label: 'かいわ', fr: 'Conversation', page: 24,
      title: '２課 　 これ は 　 だれ の 　 ぼうし です か 。',
      roles: ['スターリン', 'アインシュタイン', 'ツタンカーメン', 'ナポレオン'],
      lines: [
        ['スターリン', 'すみません 。', 'Excusez-moi.'],
        ['スターリン', 'これ は 　 アインシュタイン さん の 　 ぼうし です か 。', 'Est-ce le chapeau de M. Einstein ?'],
        ['アインシュタイン', 'いいえ 、 わたし の 　 じゃありません 。', 'Non, ce n’est pas le mien.'],
        ['スターリン', 'ツタンカーメン さん の 　 です か 。', 'Est-ce à M. Toutânkhamon ?'],
        ['ツタンカーメン', 'いいえ 、 ちがいます 。', 'Non, ce n’est pas à moi.'],
        ['スターリン', 'じゃあ 、 だれ の 　 です か 。', 'C’est à qui, alors ?'],
        ['ナポレオン', 'あ 、 わたし の 　 です 。', 'Ah, c’est le mien.'],
        ['スターリン', 'はい 、 どうぞ 。', 'Voilà.'],
        ['ナポレオン', 'ありがとうございます 。', 'Merci.']
      ],
      questions: [
        { q: 'これ は 　 アインシュタイン さん の 　 ぼうし です か 。', a: 'いいえ 、 アインシュタイン さん の 　 じゃありません 。' },
        { q: 'これ は 　 だれ の 　 です か 。', a: 'ナポレオン さん の 　 です 。' }
      ]
    },
    {
      id: 'y1', label: 'だれのペン', fr: 'C’est à qui, ce stylo ?', page: 34, trNote: true,
      title: 'これ は 　 だれ の 　 ペン 　 です か 。', roles: ['ヤン', 'グレゴリー', 'ビアンカ'],
      lines: [
        ['ヤン', 'グレゴリー さん 、 これ は 　 あなた の 　 ペン です か 。', 'Grégory, c’est votre stylo ?'],
        ['グレゴリー', 'いいえ 、 ちがいます 。', 'Non.'],
        ['ヤン', 'みなさん 、 これ は 　 だれ の 　 です か 。', 'Tout le monde, c’est à qui ?'],
        ['ビアンカ', 'あ 、 わたし の 　 です 。', 'Ah, c’est à moi.'],
        ['ヤン', 'どうぞ 。', 'Voilà.'],
        ['ビアンカ', 'どうも 。', 'Merci.']
      ]
    },
    {
      id: 'y2', label: 'あのひとはだれ', fr: 'Qui est-ce ?', page: 34, trNote: true,
      title: 'あのひと は 　 だれ です か 。', roles: ['チャールズ', 'セシル'],
      lines: [
        ['チャールズ', 'あのひと は 　 だれ です か 。', 'Qui est cette personne, là-bas ?'],
        ['セシル', 'ヤン さん です 。', 'C’est Yan.'],
        ['チャールズ', 'ああ 、 ヤン さん です か 。', 'Ah, c’est Yan.'],
        ['セシル', 'はい 。', 'Oui.']
      ]
    }
  ],

  fiches: [
    {
      id: '2-1', num: '❶', book: 32, title: 'X は だれ ですか。',
      body: ['Pour demander qui est une personne.', 'Les Japonais emploient peu あなた. Pour demander directement son nom à quelqu’un : 「すみません、どなたですか。」 ou 「しつれいですが、おなまえは。」'],
      ex: [['このひと は 　 だれ 　 です か 。', 'Qui est cette personne ?'], ['かれ は 　 だれ 　 です か 。', 'Qui est-il ?']]
    },
    {
      id: '2-2', num: '❷', book: 32, title: 'だれ の NOM ですか。',
      body: ['Pour demander à qui appartient un objet.', 'On peut aussi omettre le nom : 「これは だれの ですか。」'],
      ex: [['これ は 　 だれ の 　 ペン です か 。', 'Ce stylo est à qui ?'], ['これ は 　 だれ の 　 です か 。', 'C’est à qui ?']]
    },
    {
      id: '2-3', num: '❸', book: 33, title: 'X は PROPRIÉTAIRE の NOM です。',
      body: ['En leçon 1, の qualifiait un nom ; ici, <b>の</b> indique le <b>propriétaire</b>.', 'Dans la réponse, on peut omettre l’objet : 「くみさんの です。」'],
      ex: [['これ は 　 くみ さん の 　 ペン です 。', 'C’est le stylo de Kumi.'], ['これ は 　 くみ さん の 　 です 。', 'C’est à Kumi.']]
    },
    {
      id: '2-4', num: '❹', book: 33, title: 'いいえ、X じゃありません。',
      body: ['<b>じゃありません</b> est la forme négative de です.', 'À l’écrit ou dans une situation officielle, on préfère <b>ではありません</b> (じゃ est plus familier).'],
      ex: [['これ は 　 くみ さん の 　 ペン 　 じゃありません 。', 'Ce n’est pas le stylo de Kumi.'], ['これ は 　 くみ さん の 　 ペン 　 ではありません 。', 'Ce n’est pas le stylo de Kumi (soutenu).']]
    },
    {
      id: '2-5', num: '❺', book: 33, title: 'いいえ、ちがいます。',
      body: ['Quand on n’est pas d’accord avec ce qui vient d’être dit, on répond souvent <b>ちがいます</b> (« non, ce n’est pas ça »).'],
      ex: [['これ は 　 あなた の 　 ペン です か 。 ・・・ いいえ 、 ちがいます 。', 'C’est votre stylo ? — Non.']]
    },
    {
      id: '2-F', num: '+', added: true, title: 'かぞく : ma famille / la famille des autres',
      body: ['Pour <b>sa propre</b> famille, on emploie des mots simples : ちち, はは, あに, あね…', 'Pour la famille <b>des autres</b>, des mots polis en お～さん : おとうさん, おかあさん, おにいさん…', 'Le manuel le montre p.29 : 「やまださんの おくさん」 mais M. Yamada dit 「かない」.'],
      ex: [['このひと は 　 だれ 　 です か 。 ・・・ かない 　 です 。', 'Qui est-ce ? — C’est ma femme.'], ['やまださん の 　 おくさん 　 です 。', 'C’est la femme de M. Yamada.']]
    }
  ],

  vocabGroups: [
    ['all', 'もの · Objets (p.26)', e => V.slice(0, 19).includes(e.base)],
    ['autres', 'Autres mots (p.26)', e => V.slice(19).includes(e.base)],
    ['famille', 'かぞく · Famille (p.29)', e => F.includes(e.base)]
  ],

  exercises: [
    { id: 'e2-syll', src: 'book', page: 27, type: 'match', title: 'Reliez les syllabes', lead: 'Touchez un début de mot, puis sa fin.', pairs: [['かば', 'ん'], ['あな', 'た'], ['えん', 'ぴつ'], ['か', 'ぎ'], ['さい', 'ふ'], ['と', 'けい'], ['ぼう', 'し']] },
    {
      id: 'e2-ortho', src: 'book', page: 27, type: 'reveal', title: 'Corrigez l’orthographe', lead: 'Chaque mot contient une faute.',
      items: [{ q: 'さふ', a: 'さいふ' }, { q: 'しやしん', a: 'しゃしん' }, { q: 'たれ', a: 'だれ' }, { q: 'ししょ', a: 'じしょ' }, { q: 'とけ', a: 'とけい' }, { q: 'ざし', a: 'ざっし' }]
    },
    {
      id: 'e2-grille', src: 'book', page: 27, type: 'reveal', title: 'Retrouvez les mots dans la grille', lead: 'Ouvrez la page pour voir la grille. Ici, les mots à trouver.', plainQ: true,
      items: [['crayon', 'えんぴつ'], ['clé', 'かぎ'], ['parapluie', 'かさ'], ['sac', 'かばん'], ['voiture', 'くるま'], ['téléphone portable', 'けいたいでんわ'], ['portefeuille', 'さいふ'], ['magazine', 'ざっし'], ['dictionnaire', 'じしょ'], ['photographie', 'しゃしん'], ['journal', 'しんぶん'], ['horloge', 'とけい'], ['stylo', 'ペン'], ['chapeau', 'ぼうし'], ['livre', 'ほん']].map(([q, a]) => ({ q, a }))
    },
    {
      id: 'e2-dare', src: 'book', page: 28, type: 'reveal', g: '2-1', title: 'Identifier une personne', lead: 'Ouvrez la page : A montre une photo et demande qui c’est, B répond.',
      items: [
        { q: 'Ａ： このひと は 　 だれ 　 です か 。', a: 'Ｂ： ナポレオン 　 です 。', ex: true },
        { q: '1. ', a: 'ヨシフ・スターリン 　 です 。' }, { q: '2. ', a: 'ジークムント・フロイト 　 です 。' }, { q: '3. ', a: 'ニール・アームストロング 　 です 。' },
        { q: '4. ', a: 'ジャンヌ・ダルク 　 です 。' }, { q: '5. ', a: 'クロード・ドビュッシー 　 です 。' }, { q: '6. ', a: 'ふくざわ 　 ゆきち 　 です 。' },
        { q: '7. ', a: 'ふじた 　 つぐはる 　 です 。' }, { q: '8. ', a: 'きたの 　 たけし 　 です 。' }
      ],
      note: 'Les photos sont dans le manuel (bouton p.28). Le manuel numérote deux fois 5 et 6 : ici, 7 et 8.'
    },
    {
      id: 'e2-dareno', src: 'book', page: 30, type: 'reveal', g: '2-2', img: 'l2-objets', title: 'Identifier un propriétaire', lead: 'Regardez les six personnages : à qui est l’objet ?',
      items: [
        { q: 'これ は 　 だれ の 　 ノート です か 。', a: 'セシル さん の 　 ノート です 。', ex: true },
        { q: 'ペン', a: 'セシル さん の 　 ペン です 。' }, { q: 'しゃしん', a: 'グレゴリー さん の 　 しゃしん です 。' },
        { q: 'えんぴつ', a: 'チャールズ さん の 　 えんぴつ です 。' }, { q: 'テレビ', a: 'チャールズ さん の 　 テレビ です 。' },
        { q: 'かさ', a: 'ジー さん の 　 かさ です 。' }, { q: 'かばん', a: 'カルロス さん の 　 かばん です 。' },
        { q: 'かぎ', a: 'ヤン さん の 　 かぎ です 。' }, { q: 'けいたいでんわ', a: 'セシル さん の 　 けいたいでんわ です 。' }
      ]
    },
    {
      id: 'e2-kotei', src: 'book', page: 31, type: 'reveal', g: '2-4', img: 'l2-objets', title: 'Réponse affirmative et négative', lead: 'A pose la question ; répondez selon les dessins.',
      items: [
        { q: 'これ は 　 セシル さん の 　 ペン です か 。', a: 'はい 、 セシル さん の です 。 ／ はい 、 そうです 。', ex: true },
        { q: 'これ は 　 ヤン さん の 　 しゃしん です か 。', a: 'いいえ 、 ヤン さん の 　 じゃありません 。 グレゴリー さん の です 。' },
        { q: 'これ は 　 ジー さん の 　 カメラ です か 。', a: 'いいえ 、 ちがいます 。 カルロス さん の です 。' },
        { q: 'これ は 　 グレゴリー さん の 　 しんぶん です か 。', a: 'はい 、 グレゴリー さん の です 。' },
        { q: 'これ は 　 カルロス さん の 　 かばん です か 。', a: 'はい 、 そうです 。' }
      ]
    },
    {
      id: 'e2-kaku1', sec: 'kaku', src: 'book', page: 35, type: 'fill', title: 'Complétez le mot qui convient', lead: 'Touchez une case, puis le mot.',
      options: ['だれ', 'だれの', 'あなたの', 'くみさん', 'わたしの', 'じゃありません', 'です'],
      items: [
        { q: 'あの 　 ひと は 　 ＿ 　 です か 。 … ジー さん です 。', a: [['だれ']] },
        { q: 'これ は 　 ＿ 　 ほん 　 です か 。 … セシル さん の です 。', a: [['だれの']] },
        { q: 'これ は 　 ＿ 　 かぎ 　 です か 。 … はい 、 わたし の です 。', a: [['あなたの']] },
        { q: 'あの 　 ひと は 　 ＿ 　 です か 。 … はい 、 くみ さん です 。', a: [['くみさん']] },
        { q: 'これ は 　 あなた の 　 かばん 　 です か 。 … いいえ 、 ＿ 　 ＿ 。', a: [['わたしの'], ['じゃありません']] },
        { q: 'これ は 　 ざっし です か 。 … いいえ 、 ＿ 。 しんぶん 　 ＿ 。', a: [['じゃありません'], ['です']] }
      ]
    },
    {
      id: 'e2-kaku2', sec: 'kaku', src: 'book', page: 36, type: 'fill', title: 'Complétez le dialogue', lead: 'Ji cherche le propriétaire d’une montre.',
      options: ['ちがいます', 'どうもありがとう', 'わたしの 　 じゃありません', 'あ、わたしのです', 'これは 　 カルロスさんの 　 とけいですか', 'だれの 　 ですか'],
      items: [
        { q: 'ジー ： すみません 、 カルロス さん 。 　 カルロス ： はい 。', a: [] },
        { q: 'ジー ： ＿ 。', a: [['これは 　 カルロスさんの 　 とけいですか']] },
        { q: 'カルロス ： いいえ 、 ＿ 。', a: [['わたしの 　 じゃありません']] },
        { q: 'ジー ： そうですか 。 セシル さん の ですか 。 　 セシル ： ＿ 。', a: [['ちがいます']] },
        { q: 'ジー ： じゃあ 、 ＿ 。', a: [['だれの 　 ですか']] },
        { q: 'ヤン ： ＿ 。', a: [['あ、わたしのです']] },
        { q: 'ジー ： ヤン さん の ですか 。 はい 。 　 ヤン ： ＿ 。', a: [['どうもありがとう']] }
      ]
    },
    {
      id: 'e2-kaku3', sec: 'kaku', src: 'book', page: 37, type: 'order', title: 'Remettez le dialogue dans l’ordre', lead: 'Touchez les répliques dans l’ordre.',
      items: [{
        c: ['カルロス：すみません。これは セシルさんの ノートですか。', 'セシル：いいえ、わたしの じゃありません。', 'カルロス：くみさんの ですか。', 'くみ：いいえ、ちがいます。', 'カルロス：じゃあ、だれの ですか。', 'ヤン：あ、わたしの です。ありがとうございます。'],
        ok: [[0, 1, 2, 3, 4, 5]], fr: 'E · B · D · F · C · A'
      }]
    },
    {
      id: 'e2-kaku4', sec: 'kaku', src: 'book', page: 37, type: 'fill', g: '2-F', title: 'Complétez : la famille de M. Yamada', lead: 'M. Suzuki regarde une photo de famille.',
      options: ['あね', 'だれ', 'おとうさん', 'おかあさん', 'はは'],
      items: [
        { q: 'すずき ： この 　 ひと は 　 ＿ 　 です か 。 　 やまだ ： わたし の 　 ちち 　 です 。', a: [['だれ']] },
        { q: 'すずき ： ああ 、 やまだ さん の 　 ＿ 　 です か 。', a: [['おとうさん']] },
        { q: 'じゃあ 、 かのじょ は 　 おねえさん 　 です か 。 　 やまだ ： いいえ 、 ＿ 　 じゃありません 。', a: [['あね']] },
        { q: '＿ 　 です 。', a: [['はは']] },
        { q: 'すずき ： ああ 、 やまだ さん の 　 ＿ 　 です か 。', a: [['おかあさん']] }
      ],
      note: 'Le manuel écrit « ずずき » et propose « おとうとさん » dans la liste : il faut おとうさん (le père), erreurs probables du manuel.'
    },
    {
      id: 'e2-kaku5', sec: 'kaku', src: 'book', page: 38, type: 'fill', title: 'Complétez les mots manquants', lead: 'Kumi a trouvé un portefeuille.',
      options: ['すみません', 'は', 'の', 'じゃありません', 'だれ', 'です', 'か', 'いいえ', 'わたしの'],
      items: [
        { q: 'くみ ： ＿ 。 これ ＿ 　 あなた ＿ 　 さいふ です か 。', a: [['すみません'], ['は'], ['の']] },
        { q: 'カルロス ： いいえ 、 わたし の 　 ＿ 。', a: [['じゃありません']] },
        { q: 'くみ ： ＿ の です か 。 あ 、 フランス の 　 パスポート ＿ 。', a: [['だれ'], ['です']] },
        { q: 'セシル さん の 　 です ＿ 。', a: [['か']] },
        { q: 'セシル ： ＿ 、 ちがいます 。 ニコラ さん ＿ 　 です か 。', a: [['いいえ'], ['の']] },
        { q: 'ニコラ ： あ 、 ＿ 　 です 。 ありがとうございます 。', a: [['わたしの']] }
      ]
    },

    // ——— カタカナ (読み・書き編) ———
    {
      id: 'e2-kana1', sec: 'kanji', src: 'book', page: 145, type: 'quiz', title: 'Choisissez la bonne prononciation', lead: 'Katakana, puis mots d’animaux et de vêtements.',
      items: [
        { q: 'タ', o: ['ku', 'ta'], a: 'ta' }, { q: 'ロ', o: ['ro', 'ko'], a: 'ro' }, { q: 'ソ', o: ['shi', 'so'], a: 'so' }, { q: 'メ', o: ['me', 'no'], a: 'me' },
        { q: 'イルカ', o: ['iruka', 'inoreka'], a: 'iruka', why: 'dauphin' }, { q: 'クマ', o: ['tama', 'kuma'], a: 'kuma', why: 'ours' },
        { q: 'キリン', o: ['kirin', 'kirishi'], a: 'kirin', why: 'girafe' }, { q: 'リス', o: ['sosu', 'risu'], a: 'risu', why: 'écureuil' },
        { q: 'ポ', o: ['po', 'bo'], a: 'po' }, { q: 'ジ', o: ['ji', 'ze'], a: 'ji' }, { q: 'ゲ', o: ['ke', 'ge'], a: 'ge' }, { q: 'ビ', o: ['bi', 'go'], a: 'bi' },
        { q: 'ヒャ', o: ['hya', 'iya'], a: 'hya' }, { q: 'ギョ', o: ['gyo', 'go'], a: 'gyo' }, { q: 'ミャ', o: ['myo', 'mya'], a: 'mya' }, { q: 'ピョ', o: ['pio', 'pyo'], a: 'pyo' },
        { q: 'パンツ', o: ['pantsu', 'pontsu'], a: 'pantsu', why: 'slip' }, { q: 'ズボン', o: ['zupon', 'zubon'], a: 'zubon', why: 'pantalon' },
        { q: 'スカート', o: ['sukēto', 'sukāto'], a: 'sukāto', why: 'jupe' }, { q: 'ネクタイ', o: ['nekutai', 'netakui'], a: 'nekutai', why: 'cravate' },
        { q: 'シャツ', o: ['shiyatsu', 'shatsu'], a: 'shatsu', why: 'chemise' }, { q: 'チョッキ', o: ['chokki', 'tsuyoki'], a: 'chokki', why: 'gilet' },
        { q: 'マフラー', o: ['marafū', 'mafurā'], a: 'mafurā', why: 'écharpe' }, { q: 'ジャケット', o: ['zaketto', 'jaketto'], a: 'jaketto', why: 'veste' }
      ]
    },
    {
      id: 'e2-kana2', sec: 'kanji', src: 'book', page: 149, type: 'quiz', title: 'Choisissez le bon katakana', lead: 'Un son, deux katakana.',
      items: [{ q: 'zo', o: ['シ', 'ゾ'], a: 'ゾ' }, { q: 'ha', o: ['ア', 'ハ'], a: 'ハ' }, { q: 'wa', o: ['ワ', 'ク'], a: 'ワ' }, { q: 'to', o: ['ト', 'テ'], a: 'ト' }]
    },
    { id: 'e2-pays', sec: 'kanji', src: 'book', page: 145, type: 'match', title: 'Noms de pays', lead: 'Reliez le katakana et le rōmaji.', big: true, pairs: [['フランス', 'Furansu'], ['スイス', 'Suisu'], ['ケニア', 'Kenia'], ['チリ', 'Chiri'], ['メキシコ', 'Mekishiko'], ['タイ', 'Tai'], ['ロシア', 'Roshia'], ['ラオス', 'Raosu']] },
    { id: 'e2-capit', sec: 'kanji', src: 'book', page: 145, type: 'match', title: 'Noms de capitales', lead: 'Reliez le katakana et le rōmaji.', big: true, pairs: [['アテネ', 'Atene'], ['モスクワ', 'Mosukuwa'], ['ソウル', 'Souru'], ['マニラ', 'Manira'], ['オスロ', 'Osuro'], ['ハノイ', 'Hanoi'], ['カラカス', 'Karakasu'], ['リマ', 'Rima']] },
    { id: 'e2-noms', sec: 'kanji', src: 'book', page: 148, type: 'match', title: 'Prénoms français', lead: 'Reliez le katakana et le prénom.', big: true, pairs: [['クリストフ', 'Christophe'], ['フランソワ', 'François'], ['ブノワ', 'Benoît'], ['ギヨーム', 'Guillaume'], ['フィリップ', 'Philippe'], ['ナターシャ', 'Natacha'], ['シャルロット', 'Charlotte'], ['カミーユ', 'Camille'], ['ヴィルジニー', 'Virginie'], ['マリレーヌ', 'Marylène']] },
    {
      id: 'e2-kaki', sec: 'kanji', src: 'book', page: 150, type: 'reveal', title: 'Écrivez en katakana', lead: 'Un élève écrit au tableau, la case montre la réponse.', plainQ: true,
      items: [['so', 'ソ'], ['mo', 'モ'], ['wa', 'ワ'], ['da', 'ダ'], ['pya', 'ピャ'], ['gyo', 'ギョ'],
        ['usagi (lapin)', 'ウサギ'], ['azarashi (phoque)', 'アザラシ'], ['panda (panda)', 'パンダ'], ['furamingo (flamant)', 'フラミンゴ'], ['gorira (gorille)', 'ゴリラ'], ['kangarū (kangourou)', 'カンガルー'], ['kaeru (grenouille)', 'カエル'], ['dachou (autruche)', 'ダチョウ'], ['rakuda (chameau)', 'ラクダ'], ['raion (lion)', 'ライオン'], ['hyou (léopard)', 'ヒョウ'], ['arumajiro (tatou)', 'アルマジロ'], ['koara (koala)', 'コアラ'], ['perikan (pélican)', 'ペリカン'],
        ['sutorō (paille)', 'ストロー'], ['koppu (verre)', 'コップ'], ['kōsutā (sous-verre)', 'コースター'], ['waingurasu (verre à vin)', 'ワイングラス'], ['jokki (chope)', 'ジョッキ'], ['supūn (cuillère)', 'スプーン'], ['purēto (plateau)', 'プレート'], ['naifu (couteau)', 'ナイフ'], ['fōku (fourchette)', 'フォーク'], ['kōhīkappu (tasse à café)', 'コーヒーカップ'], ['tīkappu (tasse à thé)', 'ティーカップ'], ['sōsā (soucoupe)', 'ソーサー']].map(([q, a]) => ({ q, a }))
    },

    // ——— nouveaux ———
    {
      id: 'n2-sprint', src: 'new', type: 'quiz', title: 'Sprint : だれ・だれの・じゃありません', lead: 'Une phrase, un mot manquant.', shuffle: true,
      items: [
        { q: 'あのひと は 　 ＿ 　 です か 。 … ヤン さん です 。', o: ['だれ', 'だれの', 'なに', 'どこ'], a: 'だれ', g: '2-1' },
        { q: 'これ は 　 ＿ 　 ぼうし です か 。 … ナポレオン さん の です 。', o: ['だれの', 'だれ', 'わたし', 'これ'], a: 'だれの', g: '2-2' },
        { q: 'これ は 　 くみ さん ＿ 　 ペン です 。', o: ['の', 'は', 'か', 'も'], a: 'の', g: '2-3' },
        { q: 'いいえ 、 わたし の 　 ＿ 。', o: ['じゃありません', 'です', 'ちがいます', 'ですか'], a: 'じゃありません', g: '2-4' },
        { q: 'これ は 　 あなた の 　 かさ です か 。 … いいえ 、 ＿ 。', o: ['ちがいます', 'そうです', 'じゃありません', 'どうぞ'], a: 'ちがいます', g: '2-5' },
        { q: 'はい 、 ＿ 。 （ c’est cela ）', o: ['そうです', 'ちがいます', 'どうぞ', 'どうも'], a: 'そうです', g: '2-5' },
        { q: 'やまだ さん の 　 ＿ 　 です か 。 （ sa femme ）', o: ['おくさん', 'かない', 'つま', 'はは'], a: 'おくさん', g: '2-F', why: 'La femme de quelqu’un d’autre : おくさん.' },
        { q: 'わたし の 　 ＿ 　 です 。 （ ma mère ）', o: ['はは', 'おかあさん', 'おばあさん', 'あね'], a: 'はは', g: '2-F', why: 'Sa propre mère : はは.' },
        { q: 'くみ さん の 　 ＿ 　 です か 。 （ son grand frère ）', o: ['おにいさん', 'あに', 'おとうと', 'おねえさん'], a: 'おにいさん', g: '2-F' },
        { q: 'はい 、 ＿ 。 （ en tendant l’objet ）', o: ['どうぞ', 'どうも', 'ちがいます', 'すみません'], a: 'どうぞ' }
      ]
    },
    {
      id: 'n2-famille', src: 'new', type: 'match', g: '2-F', title: 'Ma famille ↔ la famille des autres', lead: 'Reliez le mot humble et le mot poli.', big: true,
      pairs: [['ちち', 'おとうさん'], ['はは', 'おかあさん'], ['あに', 'おにいさん'], ['あね', 'おねえさん'], ['おとうと', 'おとうとさん'], ['いもうと', 'いもうとさん'], ['そふ', 'おじいさん'], ['そぼ', 'おばあさん'], ['しゅじん', 'ごしゅじん'], ['かない', 'おくさん']]
    },
    {
      id: 'n2-order', src: 'new', type: 'order', title: 'Remettez la phrase en ordre', lead: 'Touchez les morceaux dans l’ordre.',
      items: [
        { c: ['これは', 'だれの', 'ぼうしですか。'], ok: [[0, 1, 2]], fr: 'À qui est ce chapeau ?' },
        { c: ['いいえ、', 'わたしの', 'じゃありません。'], ok: [[0, 1, 2]], fr: 'Non, ce n’est pas le mien.' },
        { c: ['あのひとは', 'だれですか。'], ok: [[0, 1]], fr: 'Qui est cette personne là-bas ?' },
        { c: ['これは', 'くみさんの', 'ペンです。'], ok: [[0, 1, 2]], fr: 'C’est le stylo de Kumi.' },
        { c: ['じゃあ、', 'だれの', 'ですか。'], ok: [[0, 1, 2]], fr: 'Alors, c’est à qui ?' }
      ]
    },
    { id: 'n2-vocab', src: 'new', type: 'gen', gen: 'vocab', title: 'Que veut dire ce mot ?', lead: 'Mots de la leçon tirés au hasard.' },
    { id: 'n2-kana', src: 'new', type: 'gen', gen: 'kana', title: 'Lire les katakana', lead: 'Pièges : シ / ツ, ソ / ン, ク / タ…' }
  ],

  kanji: KATA.map(([k, r]) => ({ k, romaji: r, fr: PIEGE[k] || 'katakana', ex: [] })),
  kanjiVerbs: []
};
})();
