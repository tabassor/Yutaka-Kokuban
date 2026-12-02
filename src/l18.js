/* Leçon 18 — 推量・意見 SUPPOSITION / AVIS (Manuel débutant II, p.139-151 ; kanji p.194-197) */
(function () {
const V = window.dictAdd([
  // 語彙 p.142
  { k: '痛[いた]い', r: 'いたい', fr: 'avoir mal, douloureux', c: 'adjectif', at: 'i' },
  { k: 'エレベーター', r: 'エレベーター', fr: 'ascenseur', c: 'objet', alt: ['エレべーター', 'エレベ－タ－'] },
  { k: '格別[かくべつ]', r: 'かくべつ', fr: 'exceptionnel, formidable', c: 'adjectif', at: 'na' },
  { k: 'ケーブルカー', r: 'ケーブルカー', fr: 'funiculaire', c: 'transport' },
  { k: 'ゴルフ', r: 'ゴルフ', fr: 'golf', c: 'sport' },
  { k: 'シベリア', r: 'シベリア', fr: 'Sibérie', c: 'lieu' },
  { k: 'スカイツリー', r: 'スカイツリー', fr: 'Tokyo Skytree', c: 'lieu', alt: ['スカイツリ－'] },
  { k: '哲学[てつがく]', r: 'てつがく', fr: 'philosophie', c: 'nom' },
  { k: '展望台[てんぼうだい]', r: 'てんぼうだい', fr: 'observatoire, belvédère', c: 'lieu' },
  { k: '独身[どくしん]', r: 'どくしん', fr: 'célibataire', c: 'nom' },
  { k: '登[のぼ]る', r: 'のぼる', fr: 'monter, grimper', c: 'verbe', grp: 1 },
  { k: 'ビル', r: 'ビル', fr: 'bâtiment, immeuble', c: 'lieu' }
], 18);
window.dictAdd([
  { k: 'こと', r: 'こと', fr: '(nominalise le verbe) le fait de', c: 'nom', g: '18-1' },
  { k: '思[おも]う', r: 'おもう', fr: 'penser', c: 'verbe', grp: 1, g: '18-3' },
  { k: 'ビアンカ', r: 'ビアンカ', fr: 'Bianca (prénom)', c: 'nom propre', extra: true },
  { k: '山口[やまぐち]', r: 'やまぐち', fr: 'Yamaguchi (nom)', c: 'nom propre', extra: true },
  { k: '登山[とざん]', r: 'とざん', fr: 'alpinisme, randonnée en montagne', c: 'sport' },
  { k: '苦手[にがて]', r: 'にがて', fr: 'pas doué pour, qu’on n’aime pas', c: 'adjectif', at: 'na' },
  { k: '昔[むかし]', r: 'むかし', fr: 'autrefois', c: 'temps' },
  { k: '温泉[おんせん]', r: 'おんせん', fr: 'source thermale', c: 'lieu' },
  { k: '高尾山[たかおさん]', r: 'たかおさん', fr: 'mont Takao', c: 'lieu' },
  { k: '頂上[ちょうじょう]', r: 'ちょうじょう', fr: 'sommet', c: 'lieu' },
  { k: '景色[けしき]', r: 'けしき', fr: 'paysage', c: 'nom' },
  { k: '上着[うわぎ]', r: 'うわぎ', fr: 'veste', c: 'vêtement' },
  { k: '暇[ひま]', r: 'ひま', fr: 'libre, disponible', c: 'adjectif', at: 'na' },
  { k: '抹茶[まっちゃ]', r: 'まっちゃ', fr: 'thé matcha', c: 'boisson' },
  { k: '苦[にが]い', r: 'にがい', fr: 'amer', c: 'adjectif', at: 'i' },
  { k: '役[やく]に立[た]つ', r: 'やくにたつ', fr: 'être utile', c: 'verbe', grp: 1 },
  { k: '水族館[すいぞくかん]', r: 'すいぞくかん', fr: 'aquarium', c: 'lieu' },
  { k: '結婚[けっこん]する', r: 'けっこんする', fr: 'se marier', c: 'verbe', grp: 3 },
  { k: '選手[せんしゅ]', r: 'せんしゅ', fr: 'joueur, athlète', c: 'personne' },
  { k: '背[せ]が高[たか]い', r: 'せがたかい', fr: 'grand (de taille)', c: 'expression' },
  { k: '意見[いけん]', r: 'いけん', fr: 'opinion', c: 'nom' }
], 18);

window.COURSE[18] = {
  n: 18, color: '#e6002e', bg: '#fcdad0', bookNo: 2, book: 'Manuel débutant II', photo: 'l18-photo', photoCap: '出雲大社［いずもおおやしろ］ · Le grand sanctuaire d’Izumo, Shimane', pageRange: [139, 151], kanjiPages: [194, 197], vocabPage: 142,
  title: '山[やま] に 　 登[のぼ]る こと が 　 好[す]き です 。',
  theme: '推量[すいりょう]・意見[いけん]', themeFr: 'Supposition / avis',
  objective: '思[おも]っている こと 、 意見[いけん]を 　 簡単[かんたん]に 　 言[い]える 。',
  objectiveFr: 'Exprimer simplement une impression, une opinion.',
  pages: 'Manuel débutant II, p.139-151',
  verbs: ['会う', '乗る', '話す', '泳ぐ', '待つ', '行く', '食べる', '浴びる', '開ける', '閉める', '教える', '出かける', '読む', '書く', '帰る', '買う', '寝る', '見る', 'いる', 'する', '来る', '登る', '撮る', '歌う', '思う', 'わかる', '飲む', 'ある', '働く', '降る'],
  conjForms: ['masu', 'dict', 'nai'], conjFiche: '18-2',
  adjs: ['寒い', '難しい', 'いい', '多い', '高い', '苦い', '忙しい', '痛い'], adjForms: ['pres', 'neg'],
  duel: ['conj', 'sprint', 'vocab'],
  kanjiTitle: '１８課 図書館 · p.194-197',
  wordFiche: { 'こと': '18-1', '思う': '18-3' },
  vocab: V,

  structures: [
    { pat: 'VERBE［dict.］＋ことが 好きです／嫌いです。', ex: 'お菓子[かし] を 　 作[つく]る こと が 　 好[す]き です 。', g: '18-1' },
    { pat: 'VERBE［dict.］／［ない］＋と思います。', ex: '両親[りょうしん] は 　 夏休[なつやす]み に 　 遊[あそ]び に 　 来[く]る 　 と 思[おも]います=思う 。', g: '18-3' },
    { pat: 'い-adj（い）／（い）くない＋と思います。', ex: '明日[あした] は 　 寒[さむ]くない 　 と 思[おも]います=思う 。', g: '18-4' },
    { pat: 'N・な-adj だ／じゃない＋と思います。', ex: 'パリ の 地下鉄[ちかてつ] は 　 便利[べんり]だ 　 と 思[おも]います=思う 。', g: '18-5' }
  ],

  texts: [
    {
      id: 'kaiwa', label: '会話[かいわ]', fr: 'Conversation', page: 140,
      title: '１８課 　 山[やま] に 登[のぼ]る こと が 好[す]き です 。',
      roles: ['ビアンカ', '山口'],
      lines: [
        ['ビアンカ', '山口[やまぐち] さん は 、 写真[しゃしん] を 撮[と]る こと が 　 好[す]き です ね 。', 'Monsieur Yamaguchi, vous aimez prendre des photos, n’est-ce pas ?'],
        ['山口', 'はい 。 山[やま] に 登[のぼ]って 、 花[はな] の 写真[しゃしん] を 撮[と]る こと が 　 好[す]き です 。', 'Oui. J’aime grimper en montagne et photographier les fleurs.'],
        ['ビアンカ', '山[やま] です か 。 私[わたし] は 、 登山[とざん] は 　 苦手[にがて] です 。 足[あし] が 痛[いた]くて 、 面白[おもしろ]くない 　 と 思[おも]います=思う 。', 'La montagne… Moi, la randonnée, ce n’est pas mon truc. On a mal aux pieds, je ne trouve pas ça amusant.'],
        ['山口', '私[わたし] も 　 昔[むかし] は 、 山[やま] に 登[のぼ]る こと が 　 好[す]き じゃありませんでした よ 。', 'Moi non plus, autrefois, je n’aimais pas grimper en montagne.'],
        ['山口', '登山[とざん] の 後[あと]で 、 ビール を 飲[の]みます=飲む 。 格別[かくべつ] です よ 。 それから 、 温泉[おんせん] も あります=ある よ 。', 'Après la randonnée, on boit une bière : c’est formidable. Et il y a aussi des sources chaudes.'],
        ['ビアンカ', 'そうですか 。 　 温泉[おんせん] です か 。', 'Ah bon ? Des sources chaudes ?'],
        ['山口', '今度[こんど] 、 一緒[いっしょ]に 　 高尾山[たかおさん] に 　 行[い]きません=行く か 。 ケーブルカー が 　 あります=ある よ 。', 'La prochaine fois, si on allait ensemble au mont Takao ? Il y a un funiculaire.'],
        ['ビアンカ', 'じゃ 、 歩[ある]かなくても 　 いいです ね 。 頂上[ちょうじょう] まで 　 ケーブルカー で 　 行[い]きます=行く か 。', 'Alors on n’a pas besoin de marcher. On monte jusqu’au sommet en funiculaire ?'],
        ['山口', '展望台[てんぼうだい] まで 　 ケーブルカー で 　 行[い]きます=行く 。 それから 、 頂上[ちょうじょう] まで は 　 {一時間半|いちじかんはん} ぐらい 　 歩[ある]く 　 と 思[おも]います=思う 。 とても いい 景色[けしき] です よ 。', 'On va en funiculaire jusqu’au belvédère. Ensuite, je pense qu’on marche une heure et demie jusqu’au sommet. Le paysage est superbe.'],
        ['ビアンカ', '{一時間半|いちじかんはん} です か … 。 高尾山[たかおさん] は 、 暑[あつ]い です か 。', 'Une heure et demie… Il fait chaud au mont Takao ?'],
        ['山口', '頂上[ちょうじょう] は 　 寒[さむ]い 　 と 思[おも]います=思う 。 上着[うわぎ] を 　 持[も]って行[い]かなければ 　 なりません 。', 'Je pense qu’il fait froid au sommet. Il faut emporter une veste.'],
        ['山口', '今週[こんしゅう] は 　 いい 天気[てんき]だ 　 と 思[おも]います=思う 。 日曜日[にちようび] は 　 暇[ひま] です か 。', 'Je crois qu’il fera beau cette semaine. Vous êtes libre dimanche ?'],
        ['ビアンカ', '日曜日[にちようび] は … 　 暇[ひま]じゃない 　 と 思[おも]います=思う 。', 'Dimanche… je crois que je ne suis pas libre.']
      ],
      questions: [
        { q: '山口[やまぐち] さん は 、 何[なに] が 　 好[す]き です か 。', a: '山[やま] に 登[のぼ]って 、 花[はな] の 写真[しゃしん] を 撮[と]る こと が 好[す]き です 。' },
        { q: '高尾山[たかおさん] に 　 何[なに] が 　 あります か 。', a: 'ケーブルカー と 温泉[おんせん] が あります 。' }
      ]
    }
  ],

  fiches: [
    { id: '18-1', num: '❶', book: 146, title: 'VERBE［dict.］＋ ことが 好きです。', body: ['Même modèle qu’en leçon 10 : <b>こと</b> transforme le verbe en nom, qui se place devant が好きです／が嫌いです.'], ex: [['絵[え] が 　 好[す]き です 。', 'J’aime la peinture.'], ['絵[え] を 　 かく こと が 　 好[す]き です 。', 'J’aime peindre.'], ['絵[え] を 　 見[み]る こと が 　 好[す]き です 。', 'J’aime regarder des tableaux.']] },
    {
      id: '18-2', num: '❷', book: 146, title: '辞書形 · la forme du dictionnaire',
      body: ['Groupe 1 : son [i] devant ます → son [u] (よみます → よむ, かいます → かう).', 'Groupe 2 : radical + る (たべます → たべる, みます → みる).', 'Groupe 3 : します → する ; きます → くる.'],
      ex: [['読[よ]みます → 読[よ]む ・ 書[か]きます → 書[か]く ・ 帰[かえ]ります → 帰[かえ]る', ''], ['食[た]べます → 食[た]べる ・ 見[み]ます → 見[み]る ・ います → いる', ''], ['します → する ・ 来[き]ます → 来[く]る', '']]
    },
    { id: '18-3', num: '❸', book: 146, title: 'VERBE［dict.］／［ない］＋ と思います。', body: ['Exprime une pensée, une opinion (意見) ou une supposition (推量).'], ex: [['雨[あめ] が 　 降[ふ]る と 　 思[おも]います=思う 。', 'Je pense qu’il va pleuvoir.'], ['雨[あめ] が 　 降[ふ]らない と 　 思[おも]います=思う 。', 'Je pense qu’il ne va pas pleuvoir.']] },
    { id: '18-4', num: '❹', book: 146, title: 'い-adj（い）／（い）くない ＋ と思います。', body: ['L’adjectif en い se place directement devant と思います, <b>sans です</b>.'], ex: [['この 本[ほん] は 　 難[むずか]しい と 　 思[おも]います=思う 。', 'Je trouve ce livre difficile.'], ['この 本[ほん] は 　 難[むずか]しくない と 　 思[おも]います=思う 。', 'Je trouve que ce livre n’est pas difficile.']] },
    { id: '18-5', num: '❺', book: 147, title: 'N・な-adj ＋ だ／じゃない ＋ と思います。', body: ['Avec un nom ou un adjectif en な : <b>だ</b> au lieu de です, <b>じゃない</b> au lieu de じゃありません.'], ex: [['週末[しゅうまつ] は 　 暇[ひま]だ と 思[おも]います=思う 。', 'Je pense être libre ce week-end.'], ['長野[ながの] は 　 雪[ゆき]じゃない と 思[おも]います=思う 。', 'Je pense qu’il ne neige pas à Nagano.']] }
  ],

  vocabGroups: [['all', 'Vocabulaire (p.142)', e => V.includes(e.base)]],

  exercises: [
    {
      id: 'e18-intrus', src: 'book', page: 142, type: 'intrus', title: 'Cherchez l’intrus', lead: 'Touchez le mot qui ne va pas avec les autres.',
      items: [
        { words: ['地下鉄', 'エレベーター', 'ケーブルカー', '電車'], a: 1, why: 'L’ascenseur reste dans un bâtiment ; les autres vont d’un lieu à un autre.' },
        { words: ['スカイツリー', '独身', 'ビル', '神社', '城'], a: 1, why: 'Les autres sont des constructions.' },
        { words: ['ゴルフ', 'テニス', '水泳', 'ボール', '野球'], a: 3, why: 'Les autres sont des sports.' }
      ]
    },
    {
      id: 'e18-dict', src: 'book', page: 143, type: 'reveal', g: '18-2', title: 'Forme du dictionnaire', lead: 'Groupe 1 (1-6) puis groupe 2 (7-12).', plainQ: true,
      items: [['会[あ]います', '会[あ]う'], ['乗[の]ります', '乗[の]る'], ['話[はな]します', '話[はな]す'], ['泳[およ]ぎます', '泳[およ]ぐ'], ['待[ま]ちます', '待[ま]つ'], ['行[い]きます', '行[い]く'], ['食[た]べます', '食[た]べる'], ['浴[あ]びます', '浴[あ]びる'], ['開[あ]けます', '開[あ]ける'], ['閉[し]めます', '閉[し]める'], ['教[おし]えます', '教[おし]える'], ['出[で]かけます', '出[で]かける']].map(([q, a]) => ({ q, a }))
    },
    {
      id: 'e18-koto', src: 'book', page: 144, type: 'reveal', g: '18-1', title: 'VERBE［dict.］＋ことが 好きです／嫌いです', lead: 'Transformez.',
      items: [
        { q: '絵[え] を 　 かきます 。 好[す]き です 。', a: '絵[え] を 　 かく こと が 　 好[す]き です 。', ex: true },
        { q: '山[やま] に 　 登[のぼ]ります 。 好[す]き です 。', a: '山[やま] に 　 登[のぼ]る こと が 　 好[す]き です 。' },
        { q: '写真[しゃしん] を 　 撮[と]ります 。 好[す]き です 。', a: '写真[しゃしん] を 　 撮[と]る こと が 　 好[す]き です 。' },
        { q: '歌[うた] を 　 歌[うた]います 。 嫌[きら]い です 。', a: '歌[うた] を 　 歌[うた]う こと が 　 嫌[きら]い です 。' },
        { q: 'テレビ を 　 見[み]ます 。 嫌[きら]い です 。', a: 'テレビ を 　 見[み]る こと が 　 嫌[きら]い です 。' },
        { q: 'テニス を 　 します 。 好[す]き です 。', a: 'テニス を 　 する こと が 　 好[す]き です 。' },
        { q: '家[いえ] に 　 います 。 嫌[きら]い です 。', a: '家[いえ] に 　 いる こと が 　 嫌[きら]い です 。' }
      ]
    },
    {
      id: 'e18-omou1', src: 'book', page: 144, type: 'reveal', g: '18-3', title: 'VERBE［dict.］／［ない］＋と思います', lead: 'Répondez selon l’indication.',
      items: [
        { q: 'セシル さん は 　 明日[あした] 　 来[き]ます か 。 （ はい ）', a: 'はい 、 来[く]る 　 と 思[おも]います 。', ex: true },
        { q: '来週[らいしゅう] 　 テスト は 　 あります か 。 （ いいえ ）', a: 'いいえ 、 ない 　 と 思[おも]います 。', ex: true },
        { q: 'ビアンカ さん は 、 夏[なつ] 、 イタリア へ 　 帰[かえ]ります か 。 （ はい ）', a: 'はい 、 帰[かえ]る 　 と 思[おも]います 。' },
        { q: 'くみ 先生[せんせい] は 、 日曜日[にちようび] 、 学校[がっこう] に 　 います か 。 （ いいえ ）', a: 'いいえ 、 いない 　 と 思[おも]います 。' },
        { q: 'あの 人[ひと] は 、 フランス語[ご] が 　 わかります か 。 （ はい ）', a: 'はい 、 わかる 　 と 思[おも]います 。' },
        { q: 'ジー さん は 、 コーヒー を 　 飲[の]みます か 。 （ いいえ ）', a: 'いいえ 、 飲[の]まない 　 と 思[おも]います 。' },
        { q: 'あの ビル に 、 エレベーター は 　 あります か 。 （ はい ）', a: 'はい 、 ある 　 と 思[おも]います 。' },
        { q: 'グレゴリー さん は 、 ゴルフ を 　 します か 。 （ いいえ ）', a: 'いいえ 、 しない 　 と 思[おも]います 。' }
      ]
    },
    {
      id: 'e18-omou2', src: 'book', page: 145, type: 'reveal', g: '18-4', title: 'い-adj ＋と思います', lead: 'Répondez selon l’indication.',
      items: [
        { q: 'シベリア は 、 寒[さむ]い です か 。 （ いいえ ）', a: 'いいえ 、 寒[さむ]くない 　 と 思[おも]います 。', ex: true },
        { q: '哲学[てつがく] の テスト は 、 難[むずか]しい です か 。 （ はい ）', a: 'はい 、 難[むずか]しい 　 と 思[おも]います 。' },
        { q: '週末[しゅうまつ] の 天気[てんき] は 、 いい です か 。 （ いいえ ）', a: 'いいえ 、 よくない 　 と 思[おも]います 。' },
        { q: 'パリ は 、 人[ひと] が 　 多[おお]い です か 。 （ はい ）', a: 'はい 、 多[おお]い 　 と 思[おも]います 。' },
        { q: 'あの レストラン は 、 高[たか]い です か 。 （ いいえ ）', a: 'いいえ 、 高[たか]くない 　 と 思[おも]います 。' },
        { q: '抹茶[まっちゃ] は 、 苦[にが]い です か 。 （ はい ）', a: 'はい 、 苦[にが]い 　 と 思[おも]います 。' },
        { q: '日曜日[にちようび] は 、 忙[いそが]しい です か 。 （ いいえ ）', a: 'いいえ 、 忙[いそが]しくない 　 と 思[おも]います 。' }
      ]
    },
    {
      id: 'e18-omou3', src: 'book', page: 145, type: 'reveal', g: '18-5', img: 'l18-omou', title: 'N・な-adj ＋だ／じゃない＋と思います', lead: 'Donnez votre avis sur chaque dessin (les réponses sont libres ; ma lecture des dessins : à valider avec la classe).',
      items: [
        { q: 'あさって は ？', a: 'あさって は 、 雨[あめ]だ 　 と 思[おも]います 。', ex: true },
        { q: 'スカイツリー は ？', a: 'スカイツリー は 、 あまり 　 有名[ゆうめい]じゃない 　 と 思[おも]います 。', ex: true },
        { q: '① 財布[さいふ]（ポケット の 中[なか]）', a: '例[れい]：財布[さいふ]だ と 思[おも]います 。', open: true },
        { q: '② いるか', a: '例[れい]：いるか は 、 魚[さかな]じゃない と 思[おも]います 。', open: true },
        { q: '③ 二人[ふたり] の 男[おとこ]の人[ひと]', a: '（ réponse libre ）', open: true },
        { q: '④ 男[おとこ]の人[ひと]', a: '例[れい]：独身[どくしん]だ と 思[おも]います 。', open: true },
        { q: '⑤ パソコン', a: '例[れい]：便利[べんり]だ と 思[おも]います 。', open: true },
        { q: '⑥ バンド の 歌手[かしゅ]', a: '例[れい]：有名[ゆうめい]だ と 思[おも]います 。', open: true }
      ]
    },
    {
      id: 'e18-iken1', sec: 'yomu', src: 'book', page: 148, type: 'reveal', img: 'l18-doko', title: 'ここは どこ ですか。', lead: 'Donnez votre opinion avec と思います (réponses libres).',
      items: ['ここ は 　 日本[にほん] です か 。', 'パリ から 　 近[ちか]い です か 。', '静[しず]か です か 。', '寒[さむ]い です か 。', '水[みず] は 　 おいしい です か 。', '人[ひと] が 　 たくさん 　 住[す]んでいます か 。', '高[たか]い 山[やま] が 　 あります か 。', '雨[あめ] が 　 たくさん 　 降[ふ]ります か 。'].map(q => ({ q, a: '（ ～と思います ）', open: true }))
    },
    {
      id: 'e18-iken2', sec: 'yomu', src: 'book', page: 148, type: 'reveal', img: 'l18-dare', title: 'この人は だれ ですか。', lead: 'Donnez votre opinion avec と思います (réponses libres).',
      items: ['この 人[ひと] は 　 エンジニア です か 。', 'サッカー 選手[せんしゅ] です か 。', '有名[ゆうめい] です か 。', '暇[ひま] です か 。', '背[せ] が 高[たか]い です か 。', '料理[りょうり] を 　 します か 。', 'ポルトガル語[ご] を 　 話[はな]します か 。', '結婚[けっこん]しています か 。'].map(q => ({ q, a: '（ ～と思います ／ ～じゃないと思います ）', open: true }))
    },
    {
      id: 'e18-kaku', sec: 'kaku', src: 'book', page: 149, type: 'reveal', title: 'Écrivons', lead: 'Complétez avec un mot de la liste : 行きます・おいしいです・来ます・上手です・役に立ちます・働きます・します・好きです.',
      items: [
        { q: 'セシル さん は 　 来[き]ます か 。 ── いいえ 、 今日[きょう] は （ ＿ ） と 思[おも]います 。', a: '来[こ]ない', ex: true },
        { q: '大阪[おおさか] の 　 水[みず] は 　 どう です か 。 ── あまり （ ＿ ） と 思[おも]います 。', a: 'おいしくない' },
        { q: '鈴木[すずき] さん は 　 英語[えいご] が 　 できます か 。 ── ええ 、 （ ＿ ） と 思[おも]います 。 アメリカ に {３年|さんねん} いました から 。', a: '上手[じょうず]だ' },
        { q: 'その 辞書[じしょ] は 　 いい です か 。 ── ええ 、 とても （ ＿ ） と 思[おも]います 。', a: '役[やく]に立[た]つ' },
        { q: '田中[たなか] さん 、 まだ 　 います ね 。 ── ええ 、 本当[ほんとう]に 　 よく （ ＿ ） と 思[おも]います 。', a: '働[はたら]く' },
        { q: '日曜日[にちようび] 、 暇[ひま] です か 。 ── いいえ 、 友達[ともだち] と 　 水族館[すいぞくかん] へ （ ＿ ） と 思[おも]います 。', a: '行[い]く' },
        { q: 'アメリ さん は 　 独身[どくしん] です か 。 ── いいえ 、 結婚[けっこん] を （ ＿ ） と 思[おも]います 。', a: 'している', open: true },
        { q: '田中[たなか] さん は 、 チーズ を 　 食[た]べます か 。 ── はい 、 （ ＿ ） と 思[おも]います 。', a: '好[す]きだ' }
      ]
    },

    // ——— 漢字 ———
    { id: 'e18-k1', sec: 'kanji', src: 'book', page: 196, type: 'match', title: 'Mots en kanji', lead: 'Reliez le mot et sa traduction.', big: true, pairs: [['読書', 'lecture'], ['教室', 'salle de cours'], ['新聞', 'journal'], ['外国語', 'langue étrangère'], ['勉強', 'apprentissage'], ['図書館', 'bibliothèque']] },
    {
      id: 'e18-k2', sec: 'kanji', src: 'book', page: 196, type: 'reveal', title: 'Écrivez la prononciation', lead: 'Masquez les furigana (ふりがな) avant de commencer.', plainQ: true,
      items: [
        { q: '書店[しょてん] で 　 フランス語[ご] の 　 本[ほん] を 　 買[か]います 。', a: 'しょてん ・ ご ・ ほん ・ か' }, { q: '大使館[たいしかん] に 　 新聞[しんぶん] が 　 ある と 　 思[おも]います 。', a: 'かん ・ しんぶん ・ おも' },
        { q: 'テスト の 前[まえ] に 、 学習室[がくしゅうしつ] で 　 勉強[べんきょう]します 。', a: 'まえ ・ がくしゅうしつ ・ べんきょう' }, { q: '町[まち] の 　 地図[ちず] を 　 貸[か]します 。', a: 'まち ・ ちず ・ か' },
        { q: '映画館[えいがかん] の 　 近[ちか]く に 、 家[いえ] を 　 借[か]ります 。', a: 'えいがかん ・ ちか ・ いえ ・ か' }
      ]
    },
    { id: 'e18-k3', sec: 'kanji', src: 'book', page: 196, type: 'reveal', title: 'Les mêmes kanji', lead: 'Combien de fois chaque kanji apparaît-il ? 問 聞 閉 開 聞 問 閉 聞 開 聞', plainQ: true, items: [{ q: '聞', a: '4 fois' }, { q: '問', a: '2 fois' }, { q: '閉', a: '2 fois' }, { q: '開', a: '2 fois' }] },
    { id: 'e18-k4', sec: 'kanji', src: 'book', page: 197, type: 'reveal', title: 'Écrivez en kanji', lead: 'Un élève écrit au tableau.', plainQ: true, items: [['ちず', '地図'], ['しゃっきん', '借金'], ['りょかん', '旅館'], ['おもいで', '思い出'], ['しんぶん', '新聞'], ['きょうかしょ', '教科書'], ['（としょかん）で、（どくしょ）をします。', '図書館 ・ 読書'], ['（きょうしつ）で、（べんきょう）をします。', '教室 ・ 勉強'], ['（おんがく）を（きく）ことが（すきです）。', '音楽 ・ 聞く ・ 好きです'], ['（えいがかん）は、（ひと）が（おおい）と（おもいます）。', '映画館 ・ 人 ・ 多い ・ 思います']].map(([q, a]) => ({ q, a })) },
    { id: 'e18-k5', sec: 'kanji', src: 'book', page: 197, type: 'reveal', title: 'Addition de kanji', lead: 'Quel kanji obtient-on ?', plainQ: true, items: [['矢 ＋ 口', '知'], ['言 ＋ 五 ＋ 口', '語'], ['言 ＋ 売', '読'], ['門 ＋ 耳', '聞'], ['羽 ＋ 白', '習'], ['田 ＋ 心', '思']].map(([q, a]) => ({ q, a })) },

    // ——— nouveaux ———
    { id: 'n18-conj', src: 'new', type: 'conj', title: 'Former la forme du dictionnaire', lead: 'De la forme ます vers la forme du dictionnaire (et ない).' },
    { id: 'n18-adj', src: 'new', type: 'gen', gen: 'adj', title: 'Adjectif en い : affirmatif / négatif', lead: 'Avant と思います : pas de です.' },
    {
      id: 'n18-sprint', src: 'new', type: 'quiz', title: 'Sprint : こと, と思います', lead: 'Une phrase, un mot manquant.', shuffle: true,
      items: [
        { q: '山[やま] に 　 ＿ こと が 　 好[す]き です 。', o: ['登[のぼ]る', '登[のぼ]ります', '登[のぼ]って', '登[のぼ]り'], a: '登[のぼ]る', g: '18-1' },
        { q: '明日[あした] は 　 雨[あめ] が 　 ＿ と 思[おも]います 。', o: ['降[ふ]る', '降[ふ]ります', '降[ふ]って', '降[ふ]るだ'], a: '降[ふ]る', g: '18-3' },
        { q: '頂上[ちょうじょう] は 　 ＿ と 思[おも]います 。', o: ['寒[さむ]い', '寒[さむ]いだ', '寒[さむ]いです', '寒[さむ]な'], a: '寒[さむ]い', g: '18-4' },
        { q: '週末[しゅうまつ] の 天気[てんき] は 　 ＿ と 思[おも]います 。', o: ['よくない', 'いくない', 'いいじゃない', 'よいじゃない'], a: 'よくない', g: '18-4' },
        { q: 'パリ の 地下鉄[ちかてつ] は 　 便利[べんり] ＿ と 思[おも]います 。', o: ['だ', 'です', 'な', 'の'], a: 'だ', g: '18-5' },
        { q: '日曜日[にちようび] は … 　 暇[ひま] ＿ と 思[おも]います 。', o: ['じゃない', 'くない', 'ではありません', 'ない'], a: 'じゃない', g: '18-5' },
        { q: '来週[らいしゅう] 　 テスト は … 　 ＿ と 思[おも]います 。', o: ['ない', 'あらない', 'ありない', 'なくない'], a: 'ない', g: '18-3' },
        { q: '家[いえ] に 　 ＿ こと が 　 嫌[きら]い です 。', o: ['いる', 'ある', 'いて', 'います'], a: 'いる', g: '18-1' }
      ]
    },
    { id: 'n18-vocab', src: 'new', type: 'gen', gen: 'vocab', title: 'Que veut dire ce mot ?', lead: 'Mots de la leçon tirés au hasard.' }
  ],

  kanji: [
    { k: '図', bu: '囗', kun: 'はか(る)', on: 'ズ・ト', fr: 'plan, dessin', ex: [['地図[ちず]', 'carte'], ['図書館[としょかん]', 'bibliothèque']] },
    { k: '書', bu: '曰', kun: 'か(く)', on: 'ショ', fr: 'écrire', ex: [['読書[どくしょ]', 'lecture'], ['書店[しょてん]', 'librairie'], ['教科書[きょうかしょ]', 'manuel']] },
    { k: '館', bu: '食', kun: '', on: 'カン', fr: 'grand bâtiment', ex: [['図書館[としょかん]', 'bibliothèque'], ['旅館[りょかん]', 'auberge japonaise'], ['映画館[えいがかん]', 'cinéma']] },
    { k: '語', bu: '言', kun: 'かた(る)', on: 'ゴ', fr: 'langue, mot', ex: [['外国語[がいこくご]', 'langue étrangère'], ['日本語[にほんご]', 'japonais']] },
    { k: '読', bu: '言', kun: 'よ(む)', on: 'ドク', fr: 'lire', ex: [['読書[どくしょ]', 'lecture']] },
    { k: '聞', bu: '耳', kun: 'き(く)', on: 'ブン', fr: 'entendre, écouter', ex: [['新聞[しんぶん]', 'journal']] },
    { k: '知', bu: '矢', kun: 'し(る)', on: 'チ', fr: 'savoir', ex: [['知[し]っています', 'je sais']] },
    { k: '勉', bu: '力', kun: '', on: 'ベン', fr: 'effort', ex: [['勉強[べんきょう]', 'étude']] },
    { k: '借', bu: '亻', kun: 'か(りる)', on: 'シャク', fr: 'emprunter', ant: '貸', ex: [['借金[しゃっきん]', 'dette']] },
    { k: '貸', bu: '貝', kun: 'か(す)', on: 'タイ', fr: 'prêter', ant: '借', ex: [['貸[か]します', 'je prête']] },
    { k: '習', bu: '羽', kun: 'なら(う)', on: 'シュウ', fr: 'apprendre', ex: [['学習[がくしゅう]', 'apprentissage'], ['練習[れんしゅう]', 'entraînement']] },
    { k: '室', bu: '宀', kun: 'むろ', on: 'シツ', fr: 'pièce, salle', ex: [['教室[きょうしつ]', 'salle de classe'], ['学習室[がくしゅうしつ]', 'salle d’étude']] },
    { k: '思', bu: '心', kun: 'おも(う)', on: 'シ', fr: 'penser', ex: [['思[おも]い出[で]', 'souvenir']] }
  ],
  kanjiVerbs: []
};
})();
