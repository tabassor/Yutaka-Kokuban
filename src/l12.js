/* Leçon 12 — 形容詞の過去形 ADJECTIFS AU PASSÉ (Manuel débutant II, p.60-75 ; kanji p.170-173) */
(function () {
const V = window.dictAdd([
  // 語彙 p.64-65
  { k: '赤[あか]ちゃん', r: 'あかちゃん', fr: 'bébé', c: 'personne' },
  { k: '暖[あたた]かい', r: 'あたたかい', fr: 'doux, chaud ; chaleureux', c: 'adjectif', at: 'i', alt: ['温かい', 'あたたかい'] },
  { k: '雨[あめ]', r: 'あめ', fr: 'pluie', c: 'météo' },
  { k: '歌[うた]', r: 'うた', fr: 'chant, chanson', c: 'nom' },
  { k: '歌[うた]う', r: 'うたう', fr: 'chanter', c: 'verbe', grp: 1 },
  { k: '鰻[うなぎ]', r: 'うなぎ', fr: 'anguille', c: 'nourriture', alt: ['うなぎ'] },
  { k: '温泉[おんせん]', r: 'おんせん', fr: 'onsen, source thermale', c: 'lieu' },
  { k: 'かわいい', r: 'かわいい', fr: 'mignon, adorable', c: 'adjectif', at: 'i' },
  { k: '簡単[かんたん]', r: 'かんたん（な）', fr: 'facile, simple', c: 'adjectif', at: 'na', alt: ['かんたん', '簡単な'] },
  { k: '気持[きも]ちがいい', r: 'きもちがいい', fr: 'agréable, on se sent bien', c: 'expression', alt: ['気持ちが いい'] },
  { k: '景色[けしき]', r: 'けしき', fr: 'paysage', c: 'nom', alt: ['けしき'] },
  { k: '結果[けっか]', r: 'けっか', fr: 'résultat', c: 'nom' },
  { k: '鮭[さけ]', r: 'さけ', fr: 'saumon', c: 'nourriture', nomerge: true },
  { k: '猿[さる]', r: 'さる', fr: 'singe', c: 'animal' },
  { k: '試験[しけん]', r: 'しけん', fr: 'examen', c: 'nom' },
  { k: '週末[しゅうまつ]', r: 'しゅうまつ', fr: 'week-end', c: 'temps' },
  { k: '涼[すず]しい', r: 'すずしい', fr: 'frais', c: 'adjectif', at: 'i' },
  { k: '台風[たいふう]', r: 'たいふう', fr: 'typhon', c: 'météo' },
  { k: '大変[たいへん]', r: 'たいへん（な）', fr: 'grave, dur, pénible', c: 'adjectif', at: 'na', alt: ['たいへん'] },
  { k: '作[つく]る', r: 'つくる', fr: 'faire, fabriquer, cuisiner', c: 'verbe', grp: 1, alt: ['つくる'] },
  { k: '強[つよ]い', r: 'つよい', fr: 'fort', c: 'adjectif', at: 'i' },
  { k: 'トマト', r: 'トマト', fr: 'tomate', c: 'nourriture' },
  { k: 'バス停[てい]', r: 'バスてい', fr: 'arrêt de bus', c: 'lieu', alt: ['バスてい'] },
  { k: '昼[ひる]', r: 'ひる', fr: 'midi, journée', c: 'temps' },
  { k: 'ペンギン', r: 'ペンギン', fr: 'manchot, pingouin', c: 'animal' },
  { k: 'まんじゅう', r: 'まんじゅう', fr: 'manjū (gâteau vapeur aux haricots rouges)', c: 'nourriture' },
  { k: 'ミュージカル', r: 'ミュージカル', fr: 'comédie musicale', c: 'nom' },
  { k: '昔[むかし]', r: 'むかし', fr: 'autrefois', c: 'temps' },
  { k: '蒸[む]し暑[あつ]い', r: 'むしあつい', fr: 'chaud et humide', c: 'adjectif', at: 'i', alt: ['むしあつい'] },
  { k: '夕[ゆう]べ', r: 'ゆうべ', fr: 'hier soir', c: 'temps' },
  { k: '雪[ゆき]', r: 'ゆき', fr: 'neige', c: 'météo' },
  { k: '弱[よわ]い', r: 'よわい', fr: 'faible', c: 'adjectif', at: 'i' },
  { k: '忘[わす]れる', r: 'わすれる', fr: 'oublier', c: 'verbe', grp: 2 }
], 12);
window.dictAdd([
  { k: '温泉[おんせん]まんじゅう', r: 'おんせんまんじゅう', fr: 'manjū des sources thermales', c: 'nourriture' },
  { k: '箱根[はこね]', r: 'はこね', fr: 'Hakone', c: 'lieu' },
  { k: 'どうでしたか', r: 'どうでしたか', fr: 'comment c’était ?', c: 'expression', g: '12-3' },
  { k: 'よかったですね', r: 'よかったですね', fr: 'tant mieux, c’est bien', c: 'expression' },
  { k: 'せんたく', r: 'せんたく', fr: 'lessive', c: 'nom', alt: ['洗濯'] },
  { k: '晩[ばん]ごはん', r: 'ばんごはん', fr: 'dîner', c: 'nourriture' },
  { k: '前[まえ]に', r: 'まえに', fr: 'avant', c: 'expression', g: '12-6' },
  { k: '後[あと]で', r: 'あとで', fr: 'après', c: 'expression', g: '12-6' },
  { k: 'そして', r: 'そして', fr: 'et, ensuite', c: 'conjonction', g: '12-7' },
  { k: 'ニース', r: 'ニース', fr: 'Nice', c: 'lieu' },
  { k: 'おととい', r: 'おととい', fr: 'avant-hier', c: 'temps' },
  { k: '旅行[りょこう]', r: 'りょこう', fr: 'voyage', c: 'nom' },
  { k: '去年[きょねん]', r: 'きょねん', fr: 'l’an dernier', c: 'temps' },
  { k: '今年[ことし]', r: 'ことし', fr: 'cette année', c: 'temps' },
  { k: 'ブルターニュ', r: 'ブルターニュ', fr: 'Bretagne', c: 'lieu' },
  { k: '授業[じゅぎょう]', r: 'じゅぎょう', fr: 'cours', c: 'nom' },
  { k: '宿題[しゅくだい]', r: 'しゅくだい', fr: 'devoirs', c: 'nom' },
  { k: 'ニューヨーク', r: 'ニューヨーク', fr: 'New York', c: 'lieu' },
  { k: 'スキー場[じょう]', r: 'スキーじょう', fr: 'station de ski', c: 'lieu' },
  { k: '素晴[すば]らしい', r: 'すばらしい', fr: 'merveilleux', c: 'adjectif', at: 'i' },
  { k: '入[はい]る', r: 'はいる', fr: 'entrer ; prendre (un bain)', c: 'verbe', grp: 1 },
  { k: 'お正月[しょうがつ]', r: 'おしょうがつ', fr: 'le Nouvel An', c: 'temps' },
  { k: 'ソルボンヌ大学[だいがく]', r: 'ソルボンヌだいがく', fr: 'la Sorbonne', c: 'lieu' },
  { k: '歯[は]', r: 'は', fr: 'dent', c: 'corps', nomerge: true },
  { k: 'みがく', r: 'みがく', fr: 'brosser (les dents)', c: 'verbe', grp: 1 },
  { k: 'さしみ', r: 'さしみ', fr: 'sashimi', c: 'nourriture' },
  { k: '午前[ごぜん]', r: 'ごぜん', fr: 'matin', c: 'temps' },
  { k: '午後[ごご]', r: 'ごご', fr: 'après-midi', c: 'temps' },
  { k: 'が', r: 'が', fr: 'mais (entre deux propositions)', c: 'particule', g: '12-4' }
], 12);

const ADJ = ['大きい', '新しい', '短い', 'おいしい', '暖かい', '寒い', 'いい', '楽しい', '強い', '弱い', '涼しい', 'かわいい', '高い', '忙しい', 'にぎやか', '元気', '有名', '静か', 'きれい', '親切', '簡単', '大変', 'ひま'];

window.COURSE[12] = {
  n: 12, color: '#009c84', bg: '#d5ebe9', bookNo: 2, book: 'Manuel débutant II', photo: 'l12-photo', photoCap: '伊勢志摩国立公園、三重県［いせしまこくりつこうえん、みえけん］ · Parc national d’Ise-Shima, Mie', pageRange: [60, 75], kanjiPages: [170, 173], vocabPage: 64,
  title: 'にぎやかで 　 楽[たの]しかったです 。',
  theme: '形容詞[けいようし]の過去形[かこけい]', themeFr: 'Adjectifs au passé',
  objective: '過去[かこ]の 出来事[できごと]を 描写[びょうしゃ]する 。',
  objectiveFr: 'Décrire des événements passés.',
  pages: 'Manuel débutant II, p.60-75',
  verbs: ['行く', '帰る', '作る', '歌う', '泳ぐ', '入る', '忘れる', '食べる', '見る', 'ねる', '来る', 'する'], conjForms: ['dict', 'masu', 'neg', 'past', 'pastneg'],
  duel: ['adj', 'conj', 'sprint'],
  adjs: ADJ, adjForms: ['past', 'pastneg', 'neg'], adjFiche: '12-2',
  kanjiTitle: '１２課 天気 · p.170-173',
  wordFiche: { 'が': '12-4', 'も': '12-5', 'でした': '12-1' },
  vocab: V,

  structures: [
    { pat: 'NOM ／ な-adj ＋ でした／じゃありませんでした。', ex: '昨日[きのう] は 　 いい 天気[てんき] でした 。 ／ 昔[むかし] は 　 静[しず]か じゃありませんでした 。', g: '12-1' },
    { pat: 'い-adj（い）＋ かったです／くなかったです。', ex: '映画[えいが] は 　 おもしろかったです 。 ／ おもしろくなかったです 。', g: '12-2' },
    { pat: 'NOM は どうでしたか。', ex: '旅行[りょこう] は 　 どうでしたか 。 … 楽[たの]しかったです 。', g: '12-3' },
    { pat: '(PROPOSITION 1) が、(PROPOSITION 2)。', ex: 'にんじん は 好[す]き です が 、 トマト は 好[す]きじゃありません 。', g: '12-4' },
    { pat: '～も ～も', ex: 'くみ さん も 　 セシル さん も 　 図書館[としょかん] へ 行[い]きました=行く 。', g: '12-5' },
    { pat: 'NOM の前に～ ／ NOM の後で～', ex: '晩[ばん]ごはん の 後[あと]で 　 宿題[しゅくだい] を します=する 。', g: '12-6' }
  ],

  texts: [
    {
      id: 'kaiwa', label: '会話[かいわ]', fr: 'Conversation', page: 62,
      title: '１２課 　 にぎやかで 　 楽[たの]しかったです 。',
      roles: ['くみ', 'ビアンカ'],
      lines: [
        ['くみ', 'これ 、 温泉[おんせん]まんじゅう です 。 おいしい です よ 。 どうぞ 。', 'Ce sont des manjū des sources thermales. Ils sont délicieux. Servez-vous.'],
        ['ビアンカ', 'ありがとうございます 。 いつ 　 温泉[おんせん] に 　 行[い]きました=行く か 。', 'Merci. Quand êtes-vous allée aux sources thermales ?'],
        ['くみ', '週末[しゅうまつ] 、 家族[かぞく] と 一緒[いっしょ]に 　 箱根[はこね] の 温泉[おんせん] へ 　 行[い]きました=行く 。', 'Ce week-end, je suis allée à Hakone avec ma famille.'],
        ['ビアンカ', 'そうですか 、 いいですね 。 箱根[はこね] は 、 どうでしたか 。', 'Ah, c’est bien. Comment c’était, Hakone ?'],
        ['くみ', '温泉[おんせん] は 　 少[すこ]し あつかったです が 、 気持[きも]ち が 　 よかったです 。', 'L’eau était un peu chaude, mais ça faisait du bien.'],
        ['くみ', '旅館[りょかん] の 部屋[へや] も 　 料理[りょうり] も 　 とても よかったです 。', 'La chambre du ryokan et la cuisine étaient très bien aussi.'],
        ['くみ', 'ビアンカ さん は 、 週末[しゅうまつ] 、 何[なに] を 　 しました=する か 。', 'Et vous, Bianca, qu’avez-vous fait ce week-end ?'],
        ['ビアンカ', '土曜日[どようび] 、 うち で 　 パーティー を 　 しました=する 。', 'Samedi, j’ai fait une fête chez moi.'],
        ['ビアンカ', 'パーティー の 前[まえ]に 、 イタリア の 料理[りょうり] を 　 つくりました=作る 。', 'Avant la fête, j’ai cuisiné italien.'],
        ['ビアンカ', '友達[ともだち] が 　 たくさん 　 来[き]ました=来る 。 とても にぎやかで 　 楽[たの]しかったです 。', 'Beaucoup d’amis sont venus. C’était très animé et joyeux.'],
        ['くみ', 'よかったですね 。 日曜日[にちようび] は 　 どこか へ 　 行[い]きました=行く か 。', 'Tant mieux. Et dimanche, vous êtes allée quelque part ?'],
        ['ビアンカ', 'いいえ 、 どこへも 　 行[い]きませんでした=行く 。 昼[ひる] の {１２時|じゅうにじ} まで 　 ねました=ねる 。', 'Non, je ne suis allée nulle part. J’ai dormi jusqu’à midi.'],
        ['ビアンカ', 'それから 、 そうじ と 　 せんたく を 　 しました=する 。', 'Ensuite, j’ai fait le ménage et la lessive.'],
        ['くみ', 'そうですか 。 私[わたし] も 　 今晩[こんばん] 、 晩[ばん]ごはん の 後[あと]で 　 そうじ と 　 せんたく を 　 します=する 。', 'Ah bon. Moi aussi, ce soir après le dîner, je fais le ménage et la lessive.']
      ],
      questions: [
        { q: 'くみ さん は 、 どこ へ 　 行[い]きました=行く か 。', a: '箱根[はこね] の 温泉[おんせん] へ 　 行[い]きました=行く 。' },
        { q: '温泉[おんせん] は 、 どうでしたか 。', a: '少[すこ]し あつかったです が 、 気持[きも]ち が 　 よかったです 。' },
        { q: 'ビアンカ さん は 、 日曜日[にちようび] 、 何[なに] を 　 しました=する か 。', a: '昼[ひる] の {１２時|じゅうにじ} まで ねました=ねる 。 それから 、 そうじ と せんたく を しました=する 。' }
      ]
    },
    {
      id: 'y1', label: '冬休み', fr: 'Les vacances d’hiver', page: 73, trNote: true,
      title: '冬休[ふゆやす]み', roles: [],
      lines: [
        ['', '冬休[ふゆやす]み 、 家族[かぞく] と 　 スキー に 　 行[い]きました=行く 。', 'Pendant les vacances d’hiver, je suis allé skier en famille.'],
        ['', 'うち から 　 スキー場[じょう] まで 、 車[くるま] で 　 {５時間|ごじかん} くらい でした 。', 'De la maison à la station, il fallait environ 5 heures de voiture.'],
        ['', 'とても 寒[さむ]かったです が 、 天気[てんき] が よくて 、 景色[けしき] も 素晴[すば]らしかったです 。', 'Il faisait très froid, mais il faisait beau et le paysage était magnifique.'],
        ['', '父[ちち] は 　 スキー が 　 上手[じょうず] です が 、 私[わたし] は 　 あまり 上手[じょうず]じゃありません 。', 'Mon père skie bien, mais moi pas trop.'],
        ['', 'でも 、 私[わたし] は 　 スキー が 好[す]き です 。', 'Mais j’aime le ski.'],
        ['', 'スキー の 後[あと]で 、 温泉[おんせん] に 　 入[はい]りました=入る 。', 'Après le ski, j’ai pris un bain aux sources thermales.'],
        ['', 'あたたかくて 、 気持[きも]ち が 　 よかったです 。', 'C’était chaud et agréable.'],
        ['', 'とても 楽[たの]しい 　 冬休[ふゆやす]み でした 。', 'Ce furent de très bonnes vacances d’hiver.']
      ],
      questions: [
        { q: '冬休[ふゆやす]み 、 何[なに] を しました=する か 。 どうでしたか 。', a: '（ réponse personnelle ）' },
        { q: 'お正月[しょうがつ] は 何[なに] を しました=する か 。', a: '（ réponse personnelle ）' }
      ]
    }
  ],

  fiches: [
    {
      id: '12-1', num: '❶', book: 70, title: 'NOM + でした。 な-adj + でした。',
      body: ['Passé des noms et des adjectifs en な : <b>でした</b> ; négatif : <b>じゃ（では）ありませんでした</b>.'],
      ex: [['セシル さん は 　 ソルボンヌ大学[だいがく] の 　 学生[がくせい] 　 でした 。', 'Cécile était étudiante à la Sorbonne.'], ['本屋[ほんや] は 　 休[やす]み 　 じゃありませんでした 。', 'La librairie n’était pas fermée.'], ['花火[はなび] は 　 きれい 　 でした 。', 'Le feu d’artifice était beau.'], ['教室[きょうしつ] は 　 静[しず]か 　 じゃありませんでした 。', 'La salle n’était pas calme.']]
    },
    {
      id: '12-2', num: '❷', book: 70, title: 'い-adj（い）+ かったです。',
      body: ['Passé des adjectifs en い : い → <b>かったです</b> ; négatif : <b>くなかったです</b>.', 'Exception : いい → <b>よかったです</b>, <b>よくなかったです</b>.'],
      ex: [['とんかつ は 、 おいしかったです 。', 'Le tonkatsu était délicieux.'], ['この 時計[とけい] は 、 高[たか]くなかったです 。', 'Cette montre n’était pas chère.'], ['テスト の 結果[けっか] は 、 よくなかったです 。', 'Le résultat du contrôle n’était pas bon.']]
    },
    { id: '12-3', num: '❸', book: 71, title: 'NOM は、どうでしたか。', body: ['Forme passée de 「NOM は、どうですか」 (leçon 9) : comment c’était ?'], ex: [['サッカー の 試合[しあい] は 、 どうでしたか 。', 'Comment était le match de foot ?']] },
    {
      id: '12-4', num: '❹', book: 71, title: '(PROPOSITION 1) が、(PROPOSITION 2)',
      body: ['<b>が</b> relie deux propositions (opposition ou simple lien). On peut aussi faire deux phrases avec でも. Une phrase ne commence jamais par が.', 'Pour souligner un contraste, chaque nom prend <b>は</b>.', 'が sert aussi à introduire poliment une demande : すみませんが、…'],
      ex: [['この レストラン は 　 おいしい です が 、 高[たか]い です 。', 'Ce restaurant est bon, mais cher.'], ['アパート は 　 広[ひろ]かったです が 、 部屋[へや] は 　 狭[せま]かったです 。', 'L’appartement était grand, mais la chambre petite.'], ['すみません が 、 バス停[てい] は 　 どこ です か 。', 'Excusez-moi, où est l’arrêt de bus ?']]
    },
    { id: '12-5', num: '❺', book: 72, title: '～も、～も', body: ['<b>も</b> répété : « A et B aussi ». Il remplace は, が, を.'], ex: [['さしみ も 　 すし も 　 高[たか]い です 。', 'Les sashimis et les sushis sont chers.'], ['うち に 　 犬[いぬ] も 　 ねこ も 　 います=いる 。', 'Chez moi, il y a un chien et un chat.'], ['私[わたし] は 　 肉[にく] も 　 魚[さかな] も 　 食[た]べます=食べる 。', 'Je mange viande et poisson.']] },
    { id: '12-6', num: '❻', book: 72, title: 'NOM の前に、… ／ NOM の後で、…', body: ['Pour situer une action avant ou après un événement. Le で de の後で est facultatif.'], ex: [['授業[じゅぎょう] の 前[まえ]に 、 図書館[としょかん] で 宿題[しゅくだい] を します=する 。', 'Avant le cours, je fais mes devoirs à la bibliothèque.'], ['授業[じゅぎょう] の 後[あと]で 、 友[とも]だち と コーヒー を 飲[の]みます=飲む 。', 'Après le cours, je prends un café avec des amis.']] },
    { id: '12-7', num: '❼', book: 72, title: 'そして', body: ['<b>そして</b> : « et, ensuite, puis » ; coordonne deux phrases.'], ex: [['今日[きょう] まで 　 試験[しけん] です 。 そして 、 明日[あした] から 　 バカンス です 。', 'Les examens durent jusqu’à aujourd’hui. Et demain, ce sont les vacances.']] }
  ],

  vocabGroups: [['all', 'Vocabulaire (p.64-65)', e => V.includes(e.base)]],

  exercises: [
    { id: 'e12-syll', src: 'book', page: 65, type: 'match', title: 'Reliez les syllabes', lead: 'Touchez un début de mot, puis sa fin.', pairs: [['けし', 'き'], ['おん', 'せん'], ['けっ', 'か'], ['こう', 'ちゃ'], ['しけ', 'ん']] },
    { id: 'e12-ortho', src: 'book', page: 65, type: 'reveal', title: 'Corrigez l’orthographe', lead: 'Chaque mot contient une faute.', items: [['むすがしい', 'むずかしい'], ['あたかかい', 'あたたかい'], ['いうべ', 'ゆうべ'], ['しょうまつ', 'しゅうまつ'], ['まんじょう', 'まんじゅう']].map(([q, a]) => ({ q, a })) },
    {
      id: 'e12-intrus', src: 'book', page: 65, type: 'intrus', title: 'Cherchez l’intrus', lead: 'Touchez le mot qui ne va pas avec les autres.',
      items: [
        { words: ['まぐろ', 'さけ', 'まんじゅう', 'うなぎ', 'きんぎょ'], a: 2, why: 'Les autres sont des poissons.' },
        { words: ['ごご', 'あめ', 'しゅうまつ', 'ゆうべ', 'ひる', 'むかし'], a: 1, why: 'Les autres sont des moments.' },
        { words: ['むずかしい', 'よわい', 'たいへん', 'かんたん', 'かわいい', 'たいふう'], a: 5, why: 'たいふう est un nom.' },
        { words: ['うたう', 'わすれる', 'むしあつい', 'つくる', 'およぐ'], a: 2, why: 'むしあつい est un adjectif.' }
      ]
    },
    { id: 'e12-anto', src: 'book', page: 65, type: 'match', title: 'Reliez les antonymes', lead: 'Touchez un mot, puis son contraire.', big: true, pairs: [['むずかしい', 'かんたん'], ['よわい', 'つよい'], ['あたたかい', 'すずしい']] },
    {
      id: 'e12-na', src: 'book', page: 66, type: 'reveal', g: '12-1', title: 'Passé du nom et de l’adjectif en な', lead: 'Posez la question au passé, répondez selon l’indication.',
      items: [
        { q: '先週[せんしゅう] ・ 雨[あめ] ／ はい', a: '先週[せんしゅう] は 　 雨[あめ] でした か 。 ── はい 、 雨[あめ] でした 。', ex: true },
        { q: '日曜日[にちようび] ・ ひま ／ いいえ', a: '日曜日[にちようび] は 　 ひま でした か 。 ── いいえ 、 ひま じゃありませんでした 。', ex: true },
        { q: 'パーティー ・ にぎやか ／ はい', a: 'パーティー は 　 にぎやか でした か 。 ── はい 、 にぎやか でした 。' },
        { q: '試験[しけん] ・ かんたん ／ いいえ', a: '試験[しけん] は 　 かんたん でした か 。 ── いいえ 、 かんたん じゃありませんでした 。' },
        { q: '赤[あか]ちゃん ・ 元気[げんき] ／ はい', a: '赤[あか]ちゃん は 　 元気[げんき] でした か 。 ── はい 、 元気[げんき] でした 。' },
        { q: 'スイス ・ 雪[ゆき] ／ いいえ', a: 'スイス は 　 雪[ゆき] でした か 。 ── いいえ 、 雪[ゆき] じゃありませんでした 。' },
        { q: '湖[みずうみ] ・ きれい ／ はい', a: '湖[みずうみ] は 　 きれい でした か 。 ── はい 、 きれい でした 。' },
        { q: '沖縄[おきなわ] ・ 台風[たいふう] ／ いいえ', a: '沖縄[おきなわ] は 　 台風[たいふう] でした か 。 ── いいえ 、 台風[たいふう] じゃありませんでした 。' }
      ]
    },
    {
      id: 'e12-i', src: 'book', page: 66, type: 'reveal', g: '12-2', title: 'Passé de l’adjectif en い', lead: 'Posez la question au passé, répondez selon l’indication.',
      items: [
        { q: '去年[きょねん] の 冬[ふゆ] ・ 寒[さむ]い ／ はい', a: '去年[きょねん] の 冬[ふゆ] は 　 寒[さむ]かったです か 。 ── はい 、 寒[さむ]かったです 。', ex: true },
        { q: 'なっとう ・ おいしい ／ いいえ', a: 'なっとう は 　 おいしかったです か 。 ── いいえ 、 おいしくなかったです 。', ex: true },
        { q: '先週[せんしゅう] の 旅行[りょこう] ・ 楽[たの]しい ／ はい', a: '先週[せんしゅう] の 旅行[りょこう] は 　 楽[たの]しかったです か 。 ── はい 、 楽[たの]しかったです 。' },
        { q: '映画[えいが] ・ おもしろい ／ いいえ', a: '映画[えいが] は 　 おもしろかったです か 。 ── いいえ 、 おもしろくなかったです 。' },
        { q: 'ゆうべ ・ あつい ／ はい', a: 'ゆうべ は 　 あつかったです か 。 ── はい 、 あつかったです 。' },
        { q: 'おととい の コンサート ・ いい ／ はい', a: 'おととい の コンサート は 　 よかったです か 。 ── はい 、 よかったです 。' },
        { q: '仕事[しごと] ・ 忙[いそが]しい ／ いいえ', a: '仕事[しごと] は 　 忙[いそが]しかったです か 。 ── いいえ 、 忙[いそが]しくなかったです 。' },
        { q: 'ニース ・ あたたかい ／ いいえ', a: 'ニース は 　 あたたかかったです か 。 ── いいえ 、 あたたかくなかったです 。' }
      ]
    },
    {
      id: 'e12-dou', src: 'book', page: 67, type: 'reveal', g: '12-3', title: 'NOM は、どうでしたか', lead: 'Répondez avec deux adjectifs (forme て + passé).',
      items: [
        { q: 'たんじょう日会[びかい]', a: 'とても 　 にぎやかで 、 ケーキ が 　 おいしかったです 。', ex: true },
        { q: 'パリ の 旅行[りょこう] ／ 美術館[びじゅつかん] が 多[おお]い ・ すてき', a: '美術館[びじゅつかん] が 多[おお]くて 、 すてき でした 。' },
        { q: 'サッカー の 試合[しあい] ／ スペイン が 強[つよ]い ・ おもしろい', a: 'スペイン が 強[つよ]くて 、 おもしろかったです 。' },
        { q: '去年[きょねん] の 天気[てんき] ／ 毎日[まいにち] むしあつい ・ たいへん', a: '毎日[まいにち] むしあつくて 、 たいへん でした 。' },
        { q: '水族館[すいぞくかん] ／ ペンギン が かわいい ・ 楽[たの]しい', a: 'ペンギン が かわいくて 、 楽[たの]しかったです 。' },
        { q: '花火[はなび] ／ 大[おお]きい ・ とても きれい', a: '大[おお]きくて 、 とても きれい でした 。' },
        { q: 'ハイキング ／ 天気[てんき] が いい ・ 気持[きも]ち が いい', a: '天気[てんき] が よくて 、 気持[きも]ち が 　 よかったです 。' }
      ]
    },
    {
      id: 'e12-ga', src: 'book', page: 67, type: 'match', g: '12-4', title: '～が、～ · mais', lead: 'Reliez les deux moitiés de phrase.', big: true,
      pairs: [['買[か]い物[もの]に行[い]きましたが、', '財布[さいふ]を忘[わす]れました。'], ['いい天気[てんき]でしたが、', 'どこへも行[い]きませんでした。'], ['海[うみ]へ行[い]きましたが、', '泳[およ]ぎませんでした。'], ['映画[えいが]を見[み]ましたが、', 'おもしろくなかったです。'], ['歌[うた]を歌[うた]いますが、', 'あまり上手[じょうず]じゃありません。'], ['やさいはきらいですが、', '食[た]べます。'], ['漢字[かんじ]はむずかしいですが、', '好[す]きです。']]
    },
    {
      id: 'e12-taihi', src: 'book', page: 68, type: 'reveal', g: '12-4', title: 'Opposition : ～は ～が、～は ～', lead: 'Répondez en opposant les deux éléments (○ / ×).',
      items: [
        { q: '魚[さかな] は 好[す]き です か 。 さけ（○） まぐろ（×）', a: 'さけ は 　 好[す]き です が 、 まぐろ は 　 好[す]きじゃありません 。', ex: true },
        { q: 'お酒[さけ] は 好[す]き です か 。 ワイン（○） ビール（×）', a: 'ワイン は 好[す]き です が 、 ビール は 好[す]きじゃありません 。' },
        { q: 'ブルターニュ は 、 よかったです か 。 けしき（○） 天気[てんき]（×）', a: 'けしき は よかったです が 、 天気[てんき] は よくなかったです 。' },
        { q: '音楽[おんがく] を ききます か 。 クラシック や ジャズ（○） ロック（×）', a: 'クラシック や ジャズ は ききます が 、 ロック は ききません 。' },
        { q: 'サッカー や やきゅう を します か 。 サッカー（○） やきゅう（×）', a: 'サッカー は します が 、 やきゅう は しません 。' },
        { q: 'よく 紅茶[こうちゃ] を 飲[の]みます か 。 コーヒー（○） 紅茶[こうちゃ]（×）', a: 'コーヒー は 飲[の]みます が 、 紅茶[こうちゃ] は 飲[の]みません 。' },
        { q: '週末[しゅうまつ] 、 休[やす]み でした か 。 土曜日[どようび]（×） 日曜日[にちようび]（○）', a: '土曜日[どようび] は 休[やす]み じゃありませんでした が 、 日曜日[にちようび] は 休[やす]み でした 。' }
      ]
    },
    {
      id: 'e12-mo', src: 'book', page: 68, type: 'reveal', g: '12-5', title: '～も ～も', lead: 'Faites une phrase avec deux も.',
      items: [
        { q: 'フランス語[ご] ／ 日本語[にほんご] ／ 勉強[べんきょう]します', a: 'カルロス さん は 、 フランス語[ご] も 、 日本語[にほんご] も 　 勉強[べんきょう]します=勉強する 。', ex: true },
        { q: '勉強[べんきょう] ／ スポーツ ／ とくい', a: '勉強[べんきょう] も 　 スポーツ も 　 とくい です 。' },
        { q: '土曜日[どようび] ／ 日曜日[にちようび] ／ パーティー を しました', a: '土曜日[どようび] も 　 日曜日[にちようび] も 　 パーティー を 　 しました=する 。' },
        { q: '午前[ごぜん] ／ 午後[ごご] ／ ひま でした', a: '午前[ごぜん] も 　 午後[ごご] も 　 ひま でした 。' },
        { q: 'お父[とう]さん ／ お母[かあ]さん ／ 元気[げんき] です', a: 'お父[とう]さん も 　 お母[かあ]さん も 　 元気[げんき] です 。' },
        { q: 'すし ／ うなぎ ／ 食[た]べます', a: 'すし も 　 うなぎ も 　 食[た]べます=食べる 。' },
        { q: '去年[きょねん] ／ 今年[ことし] ／ 日本[にほん] へ 行[い]きました', a: '去年[きょねん] も 　 今年[ことし] も 　 日本[にほん] へ 　 行[い]きました=行く 。' }
      ]
    },
    {
      id: 'e12-mae', src: 'book', page: 69, type: 'reveal', g: '12-6', title: 'NOM の前に ／ NOM の後で', lead: 'Réponses personnelles ; la case montre un exemple.',
      items: [
        { q: '朝[あさ]ごはん', a: '朝[あさ]ごはん の 前[まえ]に 　 新聞[しんぶん] を 読[よ]みます=読む 。 朝[あさ]ごはん の 後[あと]で 　 歯[は] を みがきます=みがく 。', ex: true },
        { q: '旅行[りょこう] の 前[まえ]に 　 何[なに] を します か 。', a: '旅行[りょこう] の 前[まえ]に 　 ホテル を 　 さがします 。', open: true },
        { q: '仕事[しごと] の 後[あと]で 　 何[なに] を します か 。', a: '仕事[しごと] の 後[あと]で 　 スポーツ を 　 します=する 。', open: true },
        { q: '今日[きょう] 、 授業[じゅぎょう] の 前[まえ]に 　 何[なに] を しました か 。', a: '授業[じゅぎょう] の 前[まえ]に 　 コーヒー を 　 飲[の]みました=飲む 。', open: true },
        { q: '今日[きょう] 、 授業[じゅぎょう] の 後[あと]で 　 何[なに] を します か 。', a: '授業[じゅぎょう] の 後[あと]で 　 うち へ 　 帰[かえ]ります=帰る 。', open: true },
        { q: '試験[しけん] の 前[まえ]に 　 何[なに] を します か 。', a: '試験[しけん] の 前[まえ]に 　 勉強[べんきょう] を 　 します=する 。', open: true },
        { q: '試験[しけん] の 後[あと]で 　 何[なに] を します か 。', a: '試験[しけん] の 後[あと]で 　 パーティー を 　 します=する 。', open: true }
      ]
    },
    {
      id: 'e12-soshite', src: 'book', page: 69, type: 'fill', g: '12-7', title: 'そして', lead: 'Choisissez la suite logique.',
      options: ['ミュージカルを見ます', 'ネクタイを買いました', 'たくさん料理がありました', '今日も 雨です', 'ビールをたくさん飲みます'],
      items: [
        { q: 'ニューヨーク へ 行[い]きます 。 そして 、 ＿ 。', a: [['ミュージカルを見ます']] },
        { q: 'デパート に 行[い]きました 。 そして 、 ＿ 。', a: [['ネクタイを買いました']] },
        { q: 'パーティー は にぎやか でした 。 そして 、 ＿ 。', a: [['たくさん料理がありました']] },
        { q: '昨日[きのう] は 雨[あめ] でした 。 そして 、 ＿ 。', a: [['今日も 雨です']] },
        { q: '試験[しけん] の 後[あと]で パーティー を します 。 そして 、 ＿ 。', a: [['ビールをたくさん飲みます']] }
      ]
    },
    {
      id: 'e12-kaku1', sec: 'kaku', src: 'book', page: 74, type: 'reveal', g: '12-2', title: 'Tableau : présent et passé', lead: 'Donnez les quatre formes à partir de la forme fournie.', plainQ: true,
      items: [
        { q: 'にぎやかです', a: 'にぎやかです ・ にぎやかじゃありません ・ にぎやかでした ・ にぎやかじゃありませんでした', ex: true },
        { q: 'げんきでした', a: 'げんきです ・ げんきじゃありません ・ げんきでした ・ げんきじゃありませんでした' },
        { q: 'ゆうめいです', a: 'ゆうめいです ・ ゆうめいじゃありません ・ ゆうめいでした ・ ゆうめいじゃありませんでした' },
        { q: 'しずかじゃありません', a: 'しずかです ・ しずかじゃありません ・ しずかでした ・ しずかじゃありませんでした' },
        { q: 'きれいじゃありませんでした', a: 'きれいです ・ きれいじゃありません ・ きれいでした ・ きれいじゃありませんでした' },
        { q: 'しんせつです', a: 'しんせつです ・ しんせつじゃありません ・ しんせつでした ・ しんせつじゃありませんでした' },
        { q: 'かんたんでした', a: 'かんたんです ・ かんたんじゃありません ・ かんたんでした ・ かんたんじゃありませんでした' },
        { q: 'おおきいです', a: 'おおきいです ・ おおきくないです ・ おおきかったです ・ おおきくなかったです', ex: true },
        { q: 'あたらしくないです', a: 'あたらしいです ・ あたらしくないです ・ あたらしかったです ・ あたらしくなかったです' },
        { q: 'みじかくなかったです', a: 'みじかいです ・ みじかくないです ・ みじかかったです ・ みじかくなかったです' },
        { q: 'おいしくないです', a: 'おいしいです ・ おいしくないです ・ おいしかったです ・ おいしくなかったです' },
        { q: 'あたたかいです', a: 'あたたかいです ・ あたたかくないです ・ あたたかかったです ・ あたたかくなかったです' },
        { q: 'さむくなかったです', a: 'さむいです ・ さむくないです ・ さむかったです ・ さむくなかったです' },
        { q: 'よかったです', a: 'いいです ・ よくないです ・ よかったです ・ よくなかったです' }
      ]
    },
    {
      id: 'e12-kaku2', sec: 'kaku', src: 'book', page: 75, type: 'reveal', title: 'Écrivons', lead: 'Réponses personnelles ; la case montre une possibilité.',
      items: [
        { q: '週末[しゅうまつ] は 　 何[なに] を しました か 。 どうでしたか 。', a: '友達[ともだち] と 映画[えいが] を 見[み]ました=見る 。 おもしろかったです 。', open: true },
        { q: 'デパート へ 行[い]きました が 、 ＿', a: '何[なに]も 買[か]いませんでした=買う 。', open: true },
        { q: 'ビール は 苦手[にがて] です が 、 ＿', a: 'ワイン は 好[す]き です 。', open: true },
        { q: '昨日[きのう] は 雨[あめ] でした が 、 ＿', a: '公園[こうえん] へ 行[い]きました=行く 。', open: true },
        { q: '朝[あさ]ご飯[はん] も 　 昼[ひる]ご飯[はん] も 　 ＿', a: '食[た]べませんでした=食べる 。', open: true },
        { q: '海[うみ] も 　 山[やま] も 　 ＿', a: '好[す]き です 。', open: true },
        { q: '海[うみ] へ 行[い]きます 。 そして 、 ＿', a: '泳[およ]ぎます=泳ぐ 。', open: true }
      ]
    },

    // ——— 漢字 ———
    { id: 'e12-k1', sec: 'kanji', src: 'book', page: 172, type: 'match', title: 'La météo', lead: 'Reliez le kanji et sa traduction.', big: true, pairs: [['雨', 'pluie'], ['雪', 'neige'], ['風', 'vent'], ['暑い', 'chaud'], ['寒い', 'froid']] },
    {
      id: 'e12-k2', sec: 'kanji', src: 'book', page: 172, type: 'reveal', title: 'Écrivez la prononciation', lead: 'Masquez les furigana (ふりがな) avant de commencer.', plainQ: true,
      items: [
        { q: '雨[あめ] が 　 ふりました 。 風[かぜ] が 　 強[つよ]い です 。', a: 'あめ ・ かぜ ・ つよ' }, { q: '明日[あした] の 　 天気[てんき] は 、 雪[ゆき] です 。', a: 'あした ・ てんき ・ ゆき' },
        { q: '日本[にほん] の 　 夏[なつ] は 、 暑[あつ]い です 。 気温[きおん] は 、 ３０度[さんじゅうど] あります 。', a: 'にほん ・ なつ ・ あつ ・ きおん ・ ど' },
        { q: '気分[きぶん] が 　 悪[わる]い です 。 元気[げんき] じゃありません 。', a: 'きぶん ・ わる ・ げんき' },
        { q: 'キリン は 、 寒[さむ]さ に 　 弱[よわ]い です 。', a: 'さむ ・ よわ' }, { q: '温[あたた]かい 　 風[かぜ] が 　 ふきました 。', a: 'あたた ・ かぜ' }
      ]
    },
    { id: 'e12-k3', sec: 'kanji', src: 'book', page: 173, type: 'reveal', title: 'Écrivez en kanji', lead: 'Un élève écrit au tableau.', plainQ: true, items: [['げんき', '元気'], ['ゆきぐに', '雪国'], ['じゃくてん', '弱点'], ['かんぱ', '寒波'], ['おんど', '温度'], ['うてん', '雨天']].map(([q, a]) => ({ q, a })) },

    // ——— nouveaux ———
    { id: 'n12-adj', src: 'new', type: 'gen', gen: 'adj', g: '12-2', title: 'Adjectifs au passé', lead: 'かったです ou でした ? Piège : いい → よかったです.' },
    {
      id: 'n12-sprint', src: 'new', type: 'quiz', title: 'Sprint : passé, が, も, 前に／後で', lead: 'Une phrase, un mot manquant.', shuffle: true,
      items: [
        { q: '昨日[きのう] は 　 いい 天気[てんき] ＿ 。', o: ['でした', 'かったです', 'です', 'くなかったです'], a: 'でした', g: '12-1' },
        { q: '映画[えいが] は 　 ＿ 。', o: ['おもしろかったです', 'おもしろいでした', 'おもしろでした', 'おもしろかったでした'], a: 'おもしろかったです', g: '12-2' },
        { q: 'コンサート は 　 ＿ 。', o: ['よかったです', 'いかったです', 'いいでした', 'よいでした'], a: 'よかったです', g: '12-2' },
        { q: '昔[むかし] は 　 ＿ 。', o: ['静[しず]かじゃありませんでした', '静[しず]かくなかったです', '静[しず]かなかったです', '静[しず]かでしたじゃありません'], a: '静[しず]かじゃありませんでした', g: '12-1' },
        { q: 'この 時計[とけい] は 　 ＿ 。', o: ['高[たか]くなかったです', '高[たか]いじゃありませんでした', '高[たか]かったじゃありません', '高[たか]くないでした'], a: '高[たか]くなかったです', g: '12-2' },
        { q: '箱根[はこね] は 、 ＿ 。 … 楽[たの]しかったです 。', o: ['どうでしたか', 'どうですか', 'どこでしたか', 'なんでしたか'], a: 'どうでしたか', g: '12-3' },
        { q: '温泉[おんせん] は 少[すこ]し あつかったです ＿ 、 気持[きも]ち が よかったです 。', o: ['が', 'も', 'で', 'と'], a: 'が', g: '12-4' },
        { q: '部屋[へや] ＿ 　 料理[りょうり] ＿ 　 よかったです 。', o: ['も … も', 'は … が', 'と … と', 'が … が'], a: 'も … も', g: '12-5' },
        { q: '晩[ばん]ごはん の ＿ 　 宿題[しゅくだい] を します 。 （ après ）', o: ['後[あと]で', '前[まえ]に', '後[うし]ろ', '前[まえ]で'], a: '後[あと]で', g: '12-6' },
        { q: 'パーティー の ＿ 、 料理[りょうり] を つくりました 。 （ avant ）', o: ['前[まえ]に', '後[あと]で', '前[まえ]の', '中[なか]に'], a: '前[まえ]に', g: '12-6' }
      ]
    },
    { id: 'n12-vocab', src: 'new', type: 'gen', gen: 'vocab', title: 'Que veut dire ce mot ?', lead: 'Mots de la leçon tirés au hasard.' }
  ],

  kanji: [
    { k: '寒', bu: '宀', kun: 'さむ(い)', on: 'カン', fr: 'froid', ant: '暑', ex: [['寒波[かんぱ]', 'vague de froid']] },
    { k: '暑', bu: '日', kun: 'あつ(い)', on: 'ショ', fr: 'chaud (temps)', ant: '寒', ex: [['残暑[ざんしょ]', 'chaleur de fin d’été']] },
    { k: '温', bu: '氵', kun: 'あたた(かい)', on: 'オン', fr: 'tiède, chaud', ex: [['温度[おんど]', 'température'], ['温泉[おんせん]', 'source thermale']] },
    { k: '度', bu: '广', kun: '', on: 'ド', fr: 'degré ; fois', ex: [['温度[おんど]', 'température'], ['今度[こんど]', 'la prochaine fois']] },
    { k: '強', bu: '弓', kun: 'つよ(い)', on: 'キョウ', fr: 'fort', ant: '弱', ex: [['勉強[べんきょう]', 'étude']] },
    { k: '弱', bu: '弓', kun: 'よわ(い)', on: 'ジャク', fr: 'faible', ant: '強', ex: [['弱点[じゃくてん]', 'point faible']] },
    { k: '天', bu: '大', kun: '', on: 'テン', fr: 'ciel', ex: [['天気[てんき]', 'temps (météo)'], ['雨天[うてん]', 'temps pluvieux']] },
    { k: '気', bu: '气', kun: '', on: 'キ・ケ', fr: 'esprit, air', ex: [['元気[げんき]', 'en forme'], ['気持[きも]ち', 'sentiment']] },
    { k: '元', bu: '儿', kun: 'もと', on: 'ゲン・ガン', fr: 'origine', ex: [['元気[げんき]', 'en forme'], ['元日[がんじつ]', 'jour de l’an']] },
    { k: '雨', bu: '雨', kun: 'あめ', on: 'ウ', fr: 'pluie', ex: [['雨天[うてん]', 'temps pluvieux']] },
    { k: '雪', bu: '雨', kun: 'ゆき', on: 'セツ', fr: 'neige', ex: [['雪国[ゆきぐに]', 'pays de neige']] },
    { k: '風', bu: '風', kun: 'かぜ', on: 'フウ', fr: 'vent', ex: [['台風[たいふう]', 'typhon'], ['風呂[ふろ]', 'bain']] },
    { k: '悪', bu: '心', kun: 'わる(い)', on: 'アク', fr: 'mauvais', ex: [['悪人[あくにん]', 'méchant']] }
  ],
  kanjiVerbs: []
};
})();
