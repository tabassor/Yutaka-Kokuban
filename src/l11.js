/* Leçon 11 — 特徴 CARACTÉRISTIQUE (Manuel débutant II, p.49-59 ; kanji p.166-169) */
(function () {
const V = window.dictAdd([
  // 語彙 p.52
  { k: '明[あか]るい', r: 'あかるい', fr: 'clair, éclairé ; joyeux', c: 'adjectif', at: 'i' },
  { k: '市場[いちば]', r: 'いちば', fr: 'marché', c: 'lieu' },
  { k: '多[おお]い', r: 'おおい', fr: 'nombreux, beaucoup', c: 'adjectif', at: 'i' },
  { k: 'お好[この]み焼[や]き', r: 'おこのみやき', fr: 'okonomiyaki (galette au chou)', c: 'nourriture' },
  { k: '重[おも]い', r: 'おもい', fr: 'lourd', c: 'adjectif', at: 'i' },
  { k: '軽[かる]い', r: 'かるい', fr: 'léger', c: 'adjectif', at: 'i' },
  { k: '喫茶店[きっさてん]', r: 'きっさてん', fr: 'café, salon de thé', c: 'lieu' },
  { k: '着[き]る', r: 'きる', fr: 'porter, mettre (un vêtement)', c: 'verbe', grp: 2 },
  { k: '暗[くら]い', r: 'くらい', fr: 'sombre ; triste', c: 'adjectif', at: 'i' },
  { k: 'クラス', r: 'クラス', fr: 'classe', c: 'nom' },
  { k: '習字[しゅうじ]', r: 'しゅうじ', fr: 'calligraphie', c: 'nom' },
  { k: '冗談[じょうだん]', r: 'じょうだん', fr: 'blague, plaisanterie', c: 'nom', alt: ['じょうだん'] },
  { k: '城[しろ]', r: 'しろ', fr: 'château', c: 'lieu', alt: ['お城'] },
  { k: '背[せ]', r: 'せ', fr: 'taille (d’une personne)', c: 'corps' },
  { k: 'セーター', r: 'セーター', fr: 'pull', c: 'objet' },
  { k: 'テスト', r: 'テスト', fr: 'contrôle, test', c: 'nom' },
  { k: '天気[てんき]', r: 'てんき', fr: 'temps (météo)', c: 'nom' },
  { k: '橋[はし]', r: 'はし', fr: 'pont', c: 'lieu', nomerge: true },
  { k: '文化[ぶんか]', r: 'ぶんか', fr: 'culture', c: 'nom' },
  { k: '湖[みずうみ]', r: 'みずうみ', fr: 'lac', c: 'lieu' },
  { k: '緑[みどり]', r: 'みどり', fr: 'vert, verdure', c: 'couleur' },
  { k: '旅行会社[りょこうがいしゃ]', r: 'りょこうがいしゃ', fr: 'agence de voyages', c: 'lieu' },
  { k: '若[わか]い', r: 'わかい', fr: 'jeune', c: 'adjectif', at: 'i' }
], 11);
window.dictAdd([
  { k: 'ルーブル美術館[びじゅつかん]', r: 'ルーブルびじゅつかん', fr: 'musée du Louvre', c: 'lieu' },
  { k: 'いろいろ', r: 'いろいろ（な）', fr: 'divers, varié', c: 'adjectif', at: 'na', alt: ['いろいろな'] },
  { k: '森[もり]', r: 'もり', fr: 'forêt', c: 'lieu' },
  { k: 'たくさん', r: 'たくさん', fr: 'beaucoup', c: 'adverbe' },
  { k: '楽[たの]しい', r: 'たのしい', fr: 'agréable, amusant', c: 'adjectif', at: 'i' },
  { k: '三人[さんにん]', r: 'さんにん', fr: 'trois personnes', c: 'nombre' },
  { k: '一人[ひとり]', r: 'ひとり', fr: 'une personne', c: 'nombre' },
  { k: '二人[ふたり]', r: 'ふたり', fr: 'deux personnes', c: 'nombre' },
  { k: '男[おとこ]', r: 'おとこ', fr: 'homme', c: 'personne' },
  { k: '女[おんな]', r: 'おんな', fr: 'femme', c: 'personne' },
  { k: 'だから', r: 'だから', fr: 'donc, c’est pourquoi', c: 'conjonction', g: '11-6', alt: ['ですから'] },
  { k: 'うさぎ', r: 'うさぎ', fr: 'lapin', c: 'animal' },
  { k: '髪[かみ]', r: 'かみ', fr: 'cheveux', c: 'corps', nomerge: true, alt: ['髪の毛'] },
  { k: 'まんが', r: 'まんが', fr: 'manga', c: 'nom' },
  { k: 'かわいい', r: 'かわいい', fr: 'mignon', c: 'adjectif', at: 'i' },
  { k: '新幹線[しんかんせん]', r: 'しんかんせん', fr: 'shinkansen (TGV japonais)', c: 'nom' },
  { k: '日本語教師[にほんごきょうし]', r: 'にほんごきょうし', fr: 'professeur de japonais', c: 'personne' },
  { k: '医者[いしゃ]', r: 'いしゃ', fr: 'médecin', c: 'personne' },
  { k: 'スーツケース', r: 'スーツケース', fr: 'valise', c: 'objet' },
  { k: 'バス', r: 'バス', fr: 'bus', c: 'nom' },
  { k: '社員[しゃいん]', r: 'しゃいん', fr: 'employé', c: 'personne' },
  { k: 'いつも', r: 'いつも', fr: 'toujours', c: 'adverbe' },
  { k: '近[ちか]く', r: 'ちかく', fr: 'près de, les environs', c: 'position' },
  { k: '彼[かれ]', r: 'かれ', fr: 'il, lui', c: 'pronom' },
  { k: '休[やす]み', r: 'やすみ', fr: 'congé, repos', c: 'nom' },
  { k: '銀行員[ぎんこういん]', r: 'ぎんこういん', fr: 'banquier', c: 'personne' }
], 11);

const ADJ = ['大きい', '小さい', '新しい', '古い', 'いい', '悪い', '高い', '安い', 'おいしい', '明るい', '暗い', '重い', '軽い', '若い', '多い', '長い', '速い', '静か', '有名', '便利', '親切', '元気', 'きれい', 'にぎやか', 'ハンサム'];

window.COURSE[11] = {
  n: 11, color: '#02aebc', bg: '#ddf1f2', bookNo: 2, book: 'Manuel débutant II', photo: 'l11-photo', photoCap: '東京駅の新幹線［とうきょうえき の しんかんせん］ · Le shinkansen à la gare de Tokyo', pageRange: [49, 59], kanjiPages: [166, 169], vocabPage: 52,
  title: '元気[げんき]で 、 明[あか]るい 　 先生[せんせい] です 。',
  theme: '特徴[とくちょう]', themeFr: 'Caractéristique',
  objective: '物事[ものごと]の 特徴[とくちょう]を 言[い]う 。',
  objectiveFr: 'Décrire la nature et l’état des choses.',
  pages: 'Manuel débutant II, p.49-59',
  verbs: ['飲む', '行く', '帰る', '買う', '着る', '食べる', '見る', '来る', 'する'], conjForms: ['dict', 'masu', 'neg', 'past', 'pastneg'],
  duel: ['adj', 'sprint', 'vocab'],
  adjs: ADJ, adjForms: ['te', 'neg'], adjFiche: '11-2',
  kanjiTitle: '１１課 色 · p.166-169',
  wordFiche: { 'が': '11-1', 'で': '11-4', 'だから': '11-6' },
  vocab: V,

  structures: [
    { pat: 'NOM1 は NOM2 が ADJ です。', ex: 'ぞう は 　 耳[みみ] が 　 大[おお]きい です 。', g: '11-1' },
    { pat: 'NOM1 は 何／どこ が ADJ ですか。', ex: 'フランス は 　 何[なに] が 　 おいしい です か 。 ・・・ パン が 　 おいしい です 。', g: '11-1' },
    { pat: 'い-adj（い）＋ くて、～です。', ex: 'ぞう の 目[め] は 　 大[おお]きくて 、 黒[くろ]い です 。', g: '11-3' },
    { pat: 'NOM ／ な-adj ＋ で、～です。', ex: 'くみ さん は 　 日本人[にほんじん] で 、 日本語教師[にほんごきょうし] です 。', g: '11-5' },
    { pat: 'だから', ex: '私[わたし] は 　 コーヒー が 　 好[す]き です 。 だから 　 毎日[まいにち] 　 飲[の]みます=飲む 。', g: '11-6' }
  ],

  texts: [
    {
      id: 'kaiwa', label: '会話[かいわ]', fr: 'Conversation', page: 50,
      title: '１１課 　 元気[げんき]で 、 明[あか]るい 先生[せんせい] です 。',
      roles: ['ヤン', 'セシル'],
      lines: [
        ['ヤン', 'セシル さん 、 パリ は 、 古[ふる]い 建物[たてもの] が 　 有名[ゆうめい] です ね 。', 'Cécile, Paris est connue pour ses bâtiments anciens.'],
        ['セシル', 'ええ 、 ルーブル美術館[びじゅつかん] や 　 エッフェルとう 、 いろいろな 建物[たてもの] が 　 あります=ある 。', 'Oui, il y a toutes sortes de bâtiments : le Louvre, la tour Eiffel…'],
        ['セシル', 'ヤン さん の 国[くに] は 、 どうですか 。', 'Et votre pays, Yan ?'],
        ['ヤン', '私[わたし] の 国[くに] も 　 古[ふる]い お城[しろ] が 　 あります=ある 。 それから 、 森[もり] が 　 たくさん あります=ある 。', 'Dans mon pays aussi, il y a de vieux châteaux. Et puis beaucoup de forêts.'],
        ['セシル', 'そうですか 。', 'Ah bon.'],
        ['ヤン', '学校[がっこう] は 、 どうですか 。 クラス に 　 先生[せんせい] は 、 何人[なんにん] 　 います=いる か 。', 'Et l’école ? Combien de professeurs avez-vous ?'],
        ['セシル', '学校[がっこう] は 、 楽[たの]しい です よ 。 先生[せんせい] は 、 三人[さんにん] います=いる 。', 'L’école, c’est amusant. Il y a trois professeurs.'],
        ['セシル', '男[おとこ] の 先生[せんせい] 　 一人[ひとり] と 、 女[おんな] の 先生[せんせい] 　 二人[ふたり] です 。', 'Un professeur homme et deux professeures.'],
        ['ヤン', 'どんな 先生[せんせい] です か 。', 'Comment sont-ils ?'],
        ['セシル', '男[おとこ] の 先生[せんせい] は 、 背[せ] が 高[たか]くて 、 じょうだん が 好[す]きな 　 先生[せんせい] です 。', 'Le professeur est grand et il aime plaisanter.'],
        ['セシル', '女[おんな] の 先生[せんせい] は 、 元気[げんき]で 　 明[あか]るい です 。', 'Les professeures sont pleines d’énergie et joyeuses.'],
        ['ヤン', 'そうですか 、 それ は いいですね 。', 'Ah, c’est bien.'],
        ['セシル', 'ええ 。', 'Oui.']
      ],
      questions: [
        { q: 'パリ は 、 何[なに] が 　 有名[ゆうめい] です か 。', a: '古[ふる]い 建物[たてもの] が 　 有名[ゆうめい] です 。' },
        { q: 'セシル さん の クラス に 　 先生[せんせい] は 、 何人[なんにん] います=いる か 。', a: '三人[さんにん] 　 います=いる 。' },
        { q: 'セシル さん の 先生[せんせい] は 、 どんな 先生[せんせい] です か 。', a: '男[おとこ] の 先生[せんせい] は 　 背[せ] が 高[たか]くて 、 じょうだん が 好[す]き です 。 女[おんな] の 先生[せんせい] は 　 元気[げんき]で 明[あか]るい です 。' }
      ]
    },
    {
      id: 'y1', label: '私の町', fr: 'Ma ville', page: 59, trNote: true,
      title: '私[わたし] の 　 町[まち] は 　 いい ところ です 。', roles: [],
      lines: [
        ['', '私[わたし] の 町[まち] は 　 海[うみ] の 　 近[ちか]く で 、 魚[さかな] の 　 市場[いちば] が 　 あります=ある 。', 'Ma ville est près de la mer et il y a un marché aux poissons.'],
        ['', '魚[さかな] が 　 とても 　 安[やす]くて 、 おいしい 　 です 。', 'Le poisson est très bon marché et délicieux.'],
        ['', 'だから 、 たくさん 　 人[ひと] が 　 魚[さかな] を 　 買[か]い に 　 来[き]ます=来る 。', 'C’est pourquoi beaucoup de gens viennent acheter du poisson.'],
        ['', '私[わたし] の 　 日本人[にほんじん] の 友達[ともだち] も 　 町[まち] に 　 います=いる 。', 'Mon ami japonais habite aussi dans la ville.'],
        ['', '友達[ともだち] は 　 旅行会社[りょこうがいしゃ] の 社員[しゃいん] で 、 じょうだん が 　 好[す]きで 、 いつも 元気[げんき] です 。', 'Il travaille dans une agence de voyages, aime plaisanter et est toujours en forme.'],
        ['', 'この 町[まち] は 、 とても 　 いい 　 ところ です 。', 'Cette ville est un très bel endroit.']
      ],
      questions: [
        { q: 'あなた の 町[まち] は 、 どんな ところ です か 。', a: '（ réponse personnelle ）' },
        { q: 'あなた の 友達[ともだち] は 、 何[なに] が 好[す]き です か 。', a: '（ réponse personnelle ）' }
      ]
    }
  ],

  fiches: [
    {
      id: '11-1', num: '❶', book: 57, title: 'NOM1 は NOM2 が ADJECTIF です。',
      body: ['Pour décrire une caractéristique de NOM1 (le thème, marqué par は). NOM2 + が + adjectif dit quel est cet attribut.', 'Différence avec 「NOM1 の NOM2 は ADJ」 : là, c’est NOM2 (les cheveux) qui est décrit, et non la personne.', 'On peut enchaîner plusieurs attributs : 髪が長くて、目が大きいです.'],
      ex: [['ビアンカ さん は 　 髪[かみ] が 　 長[なが]い です 。', 'Bianca a les cheveux longs.'], ['ビアンカ さん の 　 髪[かみ] は 　 長[なが]い です 。', 'Les cheveux de Bianca sont longs.'], ['ビアンカ さん は 　 髪[かみ] が 長[なが]くて 、 目[め] が 大[おお]きい です 。', 'Bianca a les cheveux longs et de grands yeux.']]
    },
    { id: '11-2', num: '❷', book: 57, title: 'Forme て de l’adjectif et du nom', body: ['い-adj : い → <b>くて</b> (大きい → 大きくて). Exception : いい → <b>よくて</b>.', 'な-adj et nom : + <b>で</b> (有名 → 有名で, 学生 → 学生で).'], ex: [['大[おお]きい → 大[おお]きくて', ''], ['いい → よくて', ''], ['有名[ゆうめい] → 有名[ゆうめい]で', ''], ['学生[がくせい] → 学生[がくせい]で', '']] },
    { id: '11-3', num: '❸', book: 58, title: 'い-adj（い）＋ くて、～です。', body: ['Pour enchaîner deux adjectifs, le premier, s’il est en い, prend la forme くて.'], ex: [['この スーツケース は 　 大[おお]きくて 、 重[おも]い 　 です 。', 'Cette valise est grande et lourde.']] },
    { id: '11-4', num: '❹', book: 58, title: 'な-adj ＋ で、～です。', body: ['Même chose avec un adjectif en な : + で.'], ex: [['ニコラ さん は 　 ハンサム で 、 親切[しんせつ] 　 です 。', 'Nicolas est beau et gentil.']] },
    { id: '11-5', num: '❺', book: 58, title: 'X は NOM で、～です。', body: ['Pour relier deux phrases nominales, ou une phrase nominale et une phrase adjectivale.'], ex: [['チャールズ さん は 　 アメリカ人[じん] で 、 医者[いしゃ] 　 です 。', 'Charles est américain et médecin.']] },
    { id: '11-6', num: '❻', book: 58, title: 'だから', body: ['<b>だから</b> : « donc, du coup ». Forme polie : <b>ですから</b>.'], ex: [['私[わたし] の アパート は 　 遠[とお]い です 。 だから 、 バス で 　 帰[かえ]ります=帰る 。', 'Mon appartement est loin. Donc je rentre en bus.']] }
  ],

  vocabGroups: [['all', 'Vocabulaire (p.52)', e => V.includes(e.base)]],

  exercises: [
    { id: 'e11-syll', src: 'book', page: 53, type: 'match', title: 'Reliez les syllabes', lead: 'Touchez un début de mot, puis sa fin.', pairs: [['いち', 'ば'], ['きっ', 'さてん'], ['しゅ', 'うじ'], ['じょ', 'うだん'], ['てん', 'き'], ['ぶん', 'か'], ['みず', 'うみ'], ['みど', 'り']] },
    { id: 'e11-anto', src: 'book', page: 53, type: 'reveal', title: 'Écrivez les antonymes', lead: 'Donnez le contraire.', items: [['くらい', 'あかるい'], ['すくない', 'おおい'], ['かるい', 'おもい'], ['せがたかい', 'せがひくい'], ['てんきがいい', 'てんきがわるい'], ['じょうず', 'へた'], ['とくい', 'にがて']].map(([q, a]) => ({ q, a })) },
    {
      id: 'e11-intrus', src: 'book', page: 53, type: 'intrus', title: 'Cherchez l’intrus', lead: 'Touchez le mot qui ne va pas avec les autres.',
      items: [
        { words: ['おこのみやき', 'くらい', 'りょこうかいしゃ', 'じょうだん', 'セーター'], a: 1, why: 'くらい est un adjectif ; les autres sont des noms.' },
        { words: ['いちば', 'きっさてん', 'みずうみ', 'はし', 'きる', 'しろ'], a: 4, why: 'きる est un verbe ; les autres sont des lieux.' },
        { words: ['あかるい', 'わかい', 'てんき', 'かるい', 'おもい'], a: 2, why: 'てんき est un nom ; les autres sont des adjectifs.' }
      ]
    },
    { id: 'e11-relie', src: 'book', page: 53, type: 'match', title: 'Reliez les groupes de mots', lead: 'Formez des phrases correctes.', big: true, pairs: [['新[あたら]しい先生[せんせい]は', 'わかいです。'], ['じょうだんが', '好[す]きです。'], ['セーターを', '着[き]ます。'], ['天気[てんき]が', 'よくないです。'], ['城[しろ]が', 'たくさんあります。']] },
    {
      id: 'e11-ga', src: 'book', page: 54, type: 'reveal', g: '11-1', title: 'NOM1 は NOM2 が ADJECTIF です', lead: 'Faites la phrase.',
      items: [
        { q: 'うさぎ ・ 耳[みみ] ・ 長[なが]い', a: 'うさぎ は 　 耳[みみ] が 　 長[なが]い です 。', ex: true },
        ...[['ジー さん', 'かみ', '長[なが]い'], ['ヤン さん', '背[せ]', '高[たか]い'], ['ぞう', '耳[みみ]', '大[おお]きい'], ['あの 喫茶店[きっさてん]', 'ケーキ', 'おいしい'], ['この 学校[がっこう]', '先生[せんせい]', '多[おお]い'], ['そこ の 公園[こうえん]', '花[はな]', 'きれい'], ['グレゴリー さん', '数学[すうがく]', 'とくい'], ['ニコラ さん', '習字[しゅうじ]', '下手[へた]']]
          .map(([a, b, c]) => ({ q: a + ' ・ ' + b + ' ・ ' + c, a: a + ' は 　 ' + b + ' が 　 ' + c + ' です 。' }))
      ]
    },
    {
      id: 'e11-nani', src: 'book', page: 54, type: 'reveal', g: '11-1', title: 'NOM は 何／どこが ADJECTIF ですか', lead: 'Posez la question, répondez.',
      items: [
        { q: '京都[きょうと] ・ 何[なに] ・ 有名[ゆうめい] ／ お寺[てら]', a: '京都[きょうと] は 　 何[なに] が 　 有名[ゆうめい] です か 。 ── お寺[てら] が 　 有名[ゆうめい] です 。', ex: true },
        { q: 'くみ さん ・ 何[なに] ・ 上手[じょうず] ／ 料理[りょうり]', a: 'くみ さん は 　 何[なに] が 　 上手[じょうず] です か 。 ── 料理[りょうり] が 　 上手[じょうず] です 。' },
        { q: '大阪[おおさか] ・ 何[なに] ・ おいしい ／ お好[この]み焼[や]き', a: '大阪[おおさか] は 　 何[なに] が 　 おいしい です か 。 ── お好[この]み焼[や]き が 　 おいしい です 。' },
        { q: 'パリ ・ どこ ・ 有名[ゆうめい] ／ エッフェルとう や ルーブル美術館[びじゅつかん]', a: 'パリ は 　 どこ が 　 有名[ゆうめい] です か 。 ── エッフェルとう や 　 ルーブル美術館[びじゅつかん] が 　 有名[ゆうめい] です 。' },
        { q: '日本[にほん] の 文化[ぶんか] ・ 何[なに] ・ おもしろい ／ まんが', a: '日本[にほん] の 文化[ぶんか] は 　 何[なに] が 　 おもしろい です か 。 ── まんが が 　 おもしろい です 。' },
        { q: 'となり の 人[ひと] ・ 何[なに] ・ とくい', a: '～さん は 　 何[なに] が 　 とくい です か 。 ── … が 　 とくい です 。', open: true },
        { q: 'あなた ・ 何[なに] ・ 苦手[にがて]', a: 'あなた は 　 何[なに] が 　 苦手[にがて] です か 。 ── … が 　 苦手[にがて] です 。', open: true }
      ]
    },
    {
      id: 'e11-kute', src: 'book', page: 55, type: 'reveal', g: '11-3', title: 'い-adj（い）＋ くて', lead: 'Réunissez les deux phrases.',
      items: [
        { q: 'この ねこ は 　 小[ちい]さい です 。 かわいい です 。', a: 'この ねこ は 　 小[ちい]さくて 、 かわいい です 。', ex: true },
        { q: '新幹線[しんかんせん] は 　 速[はや]い です 。 便利[べんり] です 。', a: '新幹線[しんかんせん] は 　 速[はや]くて 、 便利[べんり] です 。' },
        { q: '今日[きょう] は 　 天気[てんき] が 　 いい です 。 あつい です 。', a: '今日[きょう] は 　 天気[てんき] が 　 よくて 、 あつい です 。' },
        { q: 'あの 橋[はし] は 　 古[ふる]い です 。 有名[ゆうめい] です 。', a: 'あの 橋[はし] は 　 古[ふる]くて 、 有名[ゆうめい] です 。' },
        { q: 'あの レストラン は 　 安[やす]い です 。 おいしい です 。', a: 'あの レストラン は 　 安[やす]くて 、 おいしい です 。' },
        { q: 'この 店[みせ] は 　 明[あか]るい です 。 にぎやか です 。', a: 'この 店[みせ] は 　 明[あか]るくて 、 にぎやか です 。' }
      ]
    },
    {
      id: 'e11-de', src: 'book', page: 55, type: 'reveal', g: '11-4', title: 'NOM／な-adj ＋ で', lead: 'Réunissez les deux phrases.',
      items: [
        { q: 'セシル さん は 学生[がくせい] です 。 フランス人[じん] です 。', a: 'セシル さん は 学生[がくせい] で 、 フランス人[じん] です 。', ex: true },
        { q: '奈良[なら] は 静[しず]か です 。 きれい です 。', a: '奈良[なら] は 静[しず]か で 、 きれい です 。' },
        { q: 'くみ さん は 日本人[にほんじん] です 。 日本語教師[にほんごきょうし] です 。', a: 'くみ さん は 日本人[にほんじん] で 、 日本語教師[にほんごきょうし] です 。' },
        { q: 'ビアンカ さん は 親切[しんせつ] です 。 明[あか]るい です 。', a: 'ビアンカ さん は 親切[しんせつ] で 、 明[あか]るい です 。' },
        { q: 'スイス の 湖[みずうみ] は きれい です 。 大[おお]きい です 。', a: 'スイス の 湖[みずうみ] は きれい で 、 大[おお]きい です 。' },
        { q: 'この カメラ は 便利[べんり] です 。 軽[かる]い です 。', a: 'この カメラ は 便利[べんり] で 、 軽[かる]い です 。' },
        { q: 'グレゴリー さん は イギリス人[じん] です 。 背[せ] が 高[たか]い です 。', a: 'グレゴリー さん は イギリス人[じん] で 、 背[せ] が 高[たか]い です 。' }
      ]
    },
    {
      id: 'e11-dakara', src: 'book', page: 56, type: 'fill', g: '11-6', title: 'だから', lead: 'Choisissez la phrase qui complète.',
      options: ['セーターを着ます', '今日はお酒を飲みません', '買い物に行きます', '明日、テストです', '今日は母のたんじょう日です', '彼はとても親切です'],
      items: [
        { q: '今日[きょう] は とても 寒[さむ]い です 。 だから 、 ＿ 。', a: [['セーターを着ます']] },
        { q: '昨日[きのう] 、 お酒[さけ] を たくさん 飲[の]みました 。 だから 、 ＿ 。', a: [['今日はお酒を飲みません']] },
        { q: '明日[あした] は 休[やす]み です 。 だから 、 ＿ 。', a: [['買い物に行きます']] },
        { q: '＿ 。 だから 、 勉強[べんきょう] を します 。', a: [['明日、テストです']] },
        { q: '＿ 。 だから 、 パーティー を します 。', a: [['今日は母のたんじょう日です']] },
        { q: '＿ 。 だから 、 友達[ともだち] が 多[おお]い です 。', a: [['彼はとても親切です']] }
      ]
    },
    {
      id: 'e11-kaku', sec: 'kaku', src: 'book', page: 59, type: 'reveal', g: '11-2', title: 'Forme て', lead: 'Mettez le mot entre crochets à la forme qui convient.',
      items: [
        { q: '〔 あかるい 〕 セシル さん は （ ＿ ） 、 おもしろい です 。', a: 'あかるくて', ex: true },
        { q: '〔 茶色[ちゃいろ]い 〕 チャールズ さん は 髪[かみ] が （ ＿ ） 、 背[せ] が 高[たか]い です 。', a: '茶色[ちゃいろ]くて' },
        { q: '〔 しんせつな 〕 ジー さん は （ ＿ ） 、 きれい です 。', a: 'しんせつで' },
        { q: '〔 いい 〕 今日[きょう] は 天気[てんき] が （ ＿ ） 、 あつい です 。', a: 'よくて' },
        { q: '〔 しずかな 〕 ここ は （ ＿ ） 、 みどり が 多[おお]い です 。', a: 'しずかで' },
        { q: '〔 銀行員[ぎんこういん] 〕 グレゴリー さん は （ ＿ ） 、 イギリス人[じん] です 。', a: '銀行員[ぎんこういん]で' },
        { q: '〔 便利[べんり]な 〕 この 辞書[じしょ] は （ ＿ ） 、 新[あたら]しい です 。', a: '便利[べんり]で' }
      ]
    },

    // ——— 漢字 ———
    { id: 'e11-k1', sec: 'kanji', src: 'book', page: 168, type: 'match', title: 'Les couleurs', lead: 'Reliez le kanji et la couleur.', big: true, pairs: [['緑', 'vert'], ['青', 'bleu'], ['赤', 'rouge'], ['白', 'blanc'], ['黒', 'noir'], ['茶色', 'marron']] },
    {
      id: 'e11-k2', sec: 'kanji', src: 'book', page: 168, type: 'reveal', title: 'Écrivez la prononciation', lead: 'Masquez les furigana (ふりがな) avant de commencer.', plainQ: true,
      items: [
        { q: 'この 絵[え] は 、 イタリア の 名画[めいが] です 。', a: 'え ・ めいが' }, { q: 'くみ さん の 　 髪[かみ]の毛[け] は 、 黒[くろ]くて 　 美[うつく]しい です 。', a: 'くろ ・ うつく' },
        { q: '今日[きょう] の 　 海[うみ] は 、 とても 　 青[あお]い です 。', a: 'きょう ・ うみ ・ あお' }, { q: '私[わたし] の 　 新車[しんしゃ] 　 は 、 緑色[みどりいろ] です 。', a: 'しんしゃ ・ みどりいろ' },
        { q: 'あの レストラン は 、 暗[くら]くて 　 古[ふる]い です 。', a: 'くら ・ ふる' }, { q: 'この 店[みせ] は 、 明[あか]るくて 　 新[あたら]しい です 。', a: 'あか ・ あたら' },
        { q: '白[しろ]い 　 花[はな] を 　 ５本[ごほん] 、 赤[あか]い 　 花[はな] を 　 ３本[さんぼん] 　 ください 。', a: 'しろ ・ はな ・ ごほん ・ あか ・ さんぼん' }
      ]
    },
    {
      id: 'e11-k3', sec: 'kanji', src: 'book', page: 169, type: 'reveal', title: 'Écrivez en kanji', lead: 'Un élève écrit au tableau.', plainQ: true,
      items: [['りょくちゃ', '緑茶'], ['なまえ', '名前'], ['あおぞら', '青空'], ['びじゅつかん', '美術館'], ['かいが', '絵画'], ['めいはく', '明白'], ['しろくろえいが', '白黒映画'],
        ['（くろい）ねこが、机の（うえ）にいます。', '黒い ・ 上'], ['（くらくて）さみしい（え）でした。', '暗くて ・ 絵'], ['（うみ）は、（みず）がきれいで、（うつくしかった）です。', '海 ・ 水 ・ 美しかった'],
        ['髪が（しろくて）（ちゃいろ）です。', '白くて ・ 茶色'], ['（あおい）（ちゅうこしゃ）を買いました。', '青い ・ 中古車'], ['（いま）、信号は（あか）です。', '今 ・ 赤']].map(([q, a]) => ({ q, a }))
    },

    // ——— nouveaux ———
    { id: 'n11-adj', src: 'new', type: 'gen', gen: 'adj', g: '11-2', title: 'Forme て et négatif des adjectifs', lead: 'くて ou で ? くない ou じゃありません ? Piège : いい → よくて.' },
    {
      id: 'n11-sprint', src: 'new', type: 'quiz', title: 'Sprint : は／が, くて／で, だから', lead: 'Une phrase, un mot manquant.', shuffle: true,
      items: [
        { q: 'ぞう は 　 耳[みみ] ＿ 　 大[おお]きい です 。', o: ['が', 'は', 'を', 'の'], a: 'が', g: '11-1' },
        { q: 'ぞう ＿ 　 耳[みみ] が 　 大[おお]きい です 。', o: ['は', 'が', 'を', 'で'], a: 'は', g: '11-1' },
        { q: 'この ねこ は 　 ＿ 、 かわいい です 。', o: ['小[ちい]さくて', '小[ちい]さいで', '小[ちい]さで', '小[ちい]さいくて'], a: '小[ちい]さくて', g: '11-3' },
        { q: '奈良[なら] は 　 ＿ 、 きれい です 。', o: ['静[しず]かで', '静[しず]かくて', '静[しず]かなで', '静[しず]かいで'], a: '静[しず]かで', g: '11-4' },
        { q: '今日[きょう] は 天気[てんき] が 　 ＿ 、 あつい です 。', o: ['よくて', 'いくて', 'いいで', 'よいで'], a: 'よくて', g: '11-2' },
        { q: 'きれい の 「て」 : この 部屋[へや] は 　 ＿ 、 広[ひろ]い です 。', o: ['きれいで', 'きれくて', 'きれいくて', 'きれいなで'], a: 'きれいで', g: '11-2', why: 'きれい est un adjectif en な.' },
        { q: 'チャールズ さん は 　 アメリカ人[じん] ＿ 、 医者[いしゃ] です 。', o: ['で', 'て', 'くて', 'の'], a: 'で', g: '11-5' },
        { q: '寒[さむ]い です 。 ＿ 、 セーター を 　 着[き]ます=着る 。', o: ['だから', 'でも', 'それに', 'じゃあ'], a: 'だから', g: '11-6' },
        { q: 'フランス は 　 ＿ が 　 おいしい です か 。', o: ['何[なに]', 'だれ', 'どれ', 'いくら'], a: '何[なに]', g: '11-1' }
      ]
    },
    { id: 'n11-vocab', src: 'new', type: 'gen', gen: 'vocab', title: 'Que veut dire ce mot ?', lead: 'Mots de la leçon tirés au hasard.' }
  ],

  kanji: [
    { k: '色', bu: '色', kun: 'いろ', on: 'ショク・シキ', fr: 'couleur', ex: [['茶色[ちゃいろ]', 'marron'], ['景色[けしき]', 'paysage']] },
    { k: '赤', bu: '赤', kun: 'あか・あか(い)', on: 'セキ', fr: 'rouge', ex: [['赤[あか]ちゃん', 'bébé'], ['赤道[せきどう]', 'équateur']] },
    { k: '青', bu: '青', kun: 'あお・あお(い)', on: 'セイ', fr: 'bleu', ex: [['青空[あおぞら]', 'ciel bleu'], ['青年[せいねん]', 'jeune homme']] },
    { k: '緑', bu: '糸', kun: 'みどり', on: 'リョク', fr: 'vert', ex: [['緑茶[りょくちゃ]', 'thé vert'], ['緑色[みどりいろ]', 'couleur verte']] },
    { k: '白', bu: '白', kun: 'しろ・しろ(い)', on: 'ハク', fr: 'blanc', ant: '黒', ex: [['白黒[しろくろ]', 'noir et blanc'], ['明白[めいはく]', 'évident']] },
    { k: '黒', bu: '黒', kun: 'くろ・くろ(い)', on: 'コク', fr: 'noir', ant: '白', ex: [['黒板[こくばん]', 'tableau noir']] },
    { k: '明', bu: '日', kun: 'あか(るい)', on: 'メイ', fr: 'clair, lumineux', ant: '暗', ex: [['説明[せつめい]', 'explication'], ['明日[あした]', 'demain']] },
    { k: '暗', bu: '日', kun: 'くら(い)', on: 'アン', fr: 'sombre', ant: '明', ex: [['暗記[あんき]', 'apprendre par cœur']] },
    { k: '美', bu: '羊', kun: 'うつく(しい)', on: 'ビ', fr: 'beau', ex: [['美術館[びじゅつかん]', 'musée d’art']] },
    { k: '絵', bu: '糸', kun: '', on: 'エ・カイ', fr: 'image, peinture', ex: [['絵画[かいが]', 'peinture (art)'], ['絵[え]はがき', 'carte postale']] },
    { k: '名', bu: '口', kun: 'な', on: 'メイ・ミョウ', fr: 'nom', ex: [['名前[なまえ]', 'nom'], ['名画[めいが]', 'chef-d’œuvre']] },
    { k: '新', bu: '斤', kun: 'あたら(しい)', on: 'シン', fr: 'nouveau', ant: '古', ex: [['新車[しんしゃ]', 'voiture neuve'], ['新聞[しんぶん]', 'journal']] },
    { k: '古', bu: '口', kun: 'ふる(い)', on: 'コ', fr: 'vieux', ant: '新', ex: [['中古車[ちゅうこしゃ]', 'voiture d’occasion']] }
  ],
  kanjiVerbs: []
};
})();
