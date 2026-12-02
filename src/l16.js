/* Leçon 16 — 継起 FORME SUSPENSIVE (Manuel débutant II, p.117-126 ; kanji p.186-189) */
(function () {
const V = window.dictAdd([
  // 語彙 p.120
  { k: 'あげる', r: 'あげる', fr: 'donner, offrir', c: 'verbe', grp: 2 },
  { k: '家[いえ]', r: 'いえ', fr: 'maison', c: 'lieu' },
  { k: 'いとこ', r: 'いとこ', fr: 'cousin, cousine', c: 'famille' },
  { k: '送[おく]る', r: 'おくる', fr: 'envoyer', c: 'verbe', grp: 1 },
  { k: 'お辞儀[じぎ]', r: 'おじぎ', fr: 'salut en s’inclinant', c: 'nom', alt: ['おじぎ'] },
  { k: '降[お]りる', r: 'おりる', fr: 'descendre (d’un véhicule)', c: 'verbe', grp: 2 },
  { k: '終[お]わる', r: 'おわる', fr: 'finir', c: 'verbe', grp: 1 },
  { k: '角[かど]', r: 'かど', fr: 'coin, angle', c: 'lieu' },
  { k: 'キス', r: 'キス', fr: 'baiser, bise', c: 'nom' },
  { k: '交番[こうばん]', r: 'こうばん', fr: 'poste de police', c: 'lieu' },
  { k: 'コピー', r: 'コピー', fr: 'photocopie', c: 'nom' },
  { k: '刺[さ]す', r: 'さす', fr: 'piquer, planter', c: 'verbe', grp: 1, alt: ['さす'] },
  { k: 'ＪＲ', r: 'ジェイアール', fr: 'Japan Railways', c: 'nom', alt: ['JR'] },
  { k: '出張[しゅっちょう]', r: 'しゅっちょう', fr: 'voyage d’affaires', c: 'nom' },
  { k: '調[しら]べる', r: 'しらべる', fr: 'chercher, se renseigner', c: 'verbe', grp: 2 },
  { k: '信号[しんごう]', r: 'しんごう', fr: 'feu de circulation', c: 'nom' },
  { k: 'たこ焼[や]き', r: 'たこやき', fr: 'takoyaki (boulettes au poulpe)', c: 'nourriture' },
  { k: '畳[たたみ]', r: 'たたみ', fr: 'tatami', c: 'objet' },
  { k: '楽[たの]しみ', r: 'たのしみ', fr: 'plaisir attendu (« j’ai hâte »)', c: 'expression' },
  { k: '乗[の]り換[か]え', r: 'のりかえ', fr: 'correspondance', c: 'nom' },
  { k: '初[はじ]めて', r: 'はじめて', fr: 'pour la première fois', c: 'adverbe' },
  { k: '踏切[ふみきり]', r: 'ふみきり', fr: 'passage à niveau', c: 'lieu' },
  { k: '平日[へいじつ]', r: 'へいじつ', fr: 'jour de semaine', c: 'temps' },
  { k: 'まっすぐ', r: 'まっすぐ', fr: 'tout droit', c: 'adverbe' },
  { k: 'マナー', r: 'マナー', fr: 'savoir-vivre, manières', c: 'nom' },
  { k: '明太子[めんたいこ]', r: 'めんたいこ', fr: 'œufs de colin épicés', c: 'nourriture' },
  { k: '屋台[やたい]', r: 'やたい', fr: 'stand de restauration ambulant', c: 'lieu' },
  { k: '予約[よやく]', r: 'よやく', fr: 'réservation', c: 'nom' },
  { k: 'ラーメン', r: 'ラーメン', fr: 'ramen', c: 'nourriture' },
  { k: '渡[わた]る', r: 'わたる', fr: 'traverser', c: 'verbe', grp: 1 }
], 16);
window.dictAdd([
  { k: 'から', r: 'から', fr: 'après (～てから) ; parce que', c: 'particule', g: '16-2' },
  { k: '洗[あら]う', r: 'あらう', fr: 'laver', c: 'verbe', grp: 1, alt: ['あらう'] },
  { k: 'スポーツジム', r: 'スポーツジム', fr: 'salle de sport', c: 'lieu', alt: ['スポ－ツジム'] },
  { k: 'ところで', r: 'ところで', fr: 'au fait', c: 'conjonction' },
  { k: '次[つぎ]', r: 'つぎ', fr: 'suivant, prochain', c: 'nom' },
  { k: '挨拶[あいさつ]', r: 'あいさつ', fr: 'salutation', c: 'nom' },
  { k: 'お箸[はし]', r: 'おはし', fr: 'baguettes', c: 'objet' },
  { k: '上[あ]がる', r: 'あがる', fr: 'monter, entrer (dans une pièce)', c: 'verbe', grp: 1 },
  { k: '乗[の]り換[か]える', r: 'のりかえる', fr: 'changer (de train)', c: 'verbe', grp: 2 },
  { k: '目白[めじろ]', r: 'めじろ', fr: 'Mejiro (gare)', c: 'lieu' },
  { k: '御茶ノ水[おちゃのみず]', r: 'おちゃのみず', fr: 'Ochanomizu (gare)', c: 'lieu' },
  { k: '羽田空港[はねだくうこう]', r: 'はねだくうこう', fr: 'aéroport de Haneda', c: 'lieu' },
  { k: '番[ばん]', r: 'ばん', fr: 'numéro (ligne de bus)', c: 'compteur' },
  { k: '復習[ふくしゅう]', r: 'ふくしゅう', fr: 'révision', c: 'nom' },
  { k: '福岡[ふくおか]', r: 'ふくおか', fr: 'Fukuoka', c: 'lieu' },
  { k: '天神[てんじん]', r: 'てんじん', fr: 'Tenjin (quartier de Fukuoka)', c: 'lieu' },
  { k: '会議[かいぎ]', r: 'かいぎ', fr: 'réunion', c: 'nom' },
  { k: 'ジョギング', r: 'ジョギング', fr: 'jogging', c: 'nom' },
  { k: '目[め]', r: '～め', fr: '-ième (ordinal)', c: 'suffixe', g: '16-O' },
  { k: '遠足[えんそく]', r: 'えんそく', fr: 'excursion', c: 'nom' },
  { k: 'ピクニック', r: 'ピクニック', fr: 'pique-nique', c: 'nom' }
], 16);

window.COURSE[16] = {
  n: 16, color: '#f29700', bg: '#fdecd2', bookNo: 2, book: 'Manuel débutant II', photo: 'l16-photo', photoCap: '河口湖と富士山、山梨県［かわぐちこ と ふじさん、やまなしけん］ · Le lac Kawaguchi et le mont Fuji, Yamanashi', pageRange: [117, 126], kanjiPages: [186, 189], vocabPage: 120,
  title: '買[か]い物[もの] を して 、 料理[りょうり] します 。',
  theme: '継起[けいき]', themeFr: 'Forme suspensive',
  objective: '日常生活[にちじょうせいかつ]の 行動[こうどう]を 順[じゅん]を 追[お]って 話[はな]せる 。',
  objectiveFr: 'Décrire dans l’ordre les actions de la vie quotidienne.',
  pages: 'Manuel débutant II, p.117-126',
  verbs: V.filter(b => /[うくぐすつぬぶむる]$/.test(b) && !['ラーメン'].includes(b)).concat(['起きる', '浴びる', '行く', '帰る', '食べる', '飲む', '読む', '見る', '寝る', '洗う', '乗る', '来る', 'する', '入る', '借りる', '買う']),
  conjForms: ['dict', 'masu', 'te'], conjFiche: '14-1',
  duel: ['conj', 'sprint', 'vocab'],
  kanjiTitle: '１６課 町 · p.186-189',
  wordFiche: { 'から': '16-2', '目': '16-O' },
  vocab: V,

  structures: [
    { pat: '（VERBE［て］、VERBE［て］、）～。', ex: '図書館[としょかん] へ 行[い]って 、 本[ほん] を 借[か]ります=借りる 。', g: '16-1' },
    { pat: 'VERBE1［て］から、VERBE2。', ex: 'うち へ 　 帰[かえ]ってから 、 おやつ を 　 食[た]べます=食べる 。', g: '16-2' }
  ],

  texts: [
    {
      id: 'kaiwa', label: '会話[かいわ]', fr: 'Conversation', page: 118,
      title: '１６課 　 買[か]い物[もの] を して 、 料理[りょうり] を します 。',
      roles: ['ニコラ', 'くみ'],
      lines: [
        ['ニコラ', 'いつも 　 家[いえ] へ 　 帰[かえ]ってから 、 何[なに] を 　 します=する か 。', 'Qu’est-ce que vous faites d’habitude en rentrant chez vous ?'],
        ['くみ', 'そうですねえ 、 家[いえ] へ 　 帰[かえ]ってから 、 手[て] を 　 あらって 、 ご飯[はん] を 　 食[た]べて 、 本[ほん] を 読[よ]んで 、 寝[ね]ます=寝る 。 ニコラ さん は 。', 'Voyons… en rentrant, je me lave les mains, je mange, je lis et je me couche. Et vous, Nicolas ?'],
        ['ニコラ', '私[わたし] は 、 スポーツジム へ 　 行[い]って 、 シャワー を 　 浴[あ]びてから 、 歩[ある]いて 　 家[いえ] へ 帰[かえ]ります=帰る 。', 'Moi, je vais à la salle de sport, je prends une douche, puis je rentre à pied.'],
        ['ニコラ', 'それから 、 ご飯[はん] を 　 食[た]べて 、 テレビ を 見[み]ます=見る 。 時々[ときどき] 　 スポーツジム へ 　 行[い]ってから 、 レストラン へ 　 行[い]きます=行く 。', 'Ensuite je mange et je regarde la télévision. Parfois, après la salle de sport, je vais au restaurant.'],
        ['くみ', 'ニコラ さん は 、 スポーツ が 　 好[す]き です ね 。 ところで 、 次[つぎ] の 　 日曜日[にちようび] は 、 何[なに] を します=する か 。', 'Vous aimez le sport, Nicolas. Au fait, que faites-vous dimanche prochain ?'],
        ['ニコラ', '家[いえ] に 　 友[とも]だち が 　 来[き]ます=来る から 、 朝[あさ] 　 市場[いちば] で 　 買[か]い物[もの] を して 、 料理[りょうり] を 　 します=する 。', 'Des amis viennent chez moi : le matin, je fais les courses au marché et je cuisine.'],
        ['くみ', 'そうですか 。 私[わたし] は 、 いとこ の 家[いえ] へ 　 泊[と]まり に 　 行[い]きます=行く 。 いとこ の 家[いえ] は 、 緑[みどり] が 　 多[おお]くて 、 とても 　 静[しず]か です 。', 'Ah bon. Moi, je vais dormir chez mon cousin. Chez lui, il y a beaucoup de verdure et c’est très calme.'],
        ['ニコラ', '私[わたし] は 、 来週[らいしゅう] 　 初[はじ]めて 　 日本人[にほんじん] の 友[とも]だち の 　 家[いえ] へ 行[い]きます=行く 。 楽[たの]しみ です 。', 'La semaine prochaine, je vais pour la première fois chez un ami japonais. J’ai hâte.'],
        ['ニコラ', '日本[にほん] の マナー を 　 あまり 知[し]りません=知る から 、 少[すこ]し 　 教[おし]えてください 。', 'Je ne connais pas bien les manières japonaises : apprenez-m’en un peu, s’il vous plaît.'],
        ['くみ', 'はい 。 まず 、 挨拶[あいさつ] は 　 お辞儀[じぎ] を 　 します=する 。 キス は 　 しません=する 。', 'Oui. D’abord, pour saluer, on s’incline. On ne fait pas la bise.'],
        ['くみ', '玄関[げんかん] で 　 靴[くつ] を 　 ぬいでから 、 家[いえ] に 　 入[はい]ってください 。', 'Enlevez vos chaussures dans l’entrée avant d’entrer.'],
        ['くみ', 'スリッパ で 　 畳[たたみ] の 上[うえ] に 　 上[あ]がらないでください 。', 'Ne marchez pas sur les tatamis avec les chaussons.'],
        ['くみ', 'それから 、 ご飯[はん] に 　 お箸[はし] を 　 ささないでください 。 そして … 。', 'Et ne plantez pas vos baguettes dans le riz. Et puis…'],
        ['ニコラ', 'わかりました 。 がんばります=頑張る 。', 'Entendu. Je ferai de mon mieux.']
      ],
      questions: [
        { q: 'くみ さん は 、 家[いえ] へ 　 帰[かえ]ってから 、 何[なに] を 　 します=する か 。', a: '手[て] を あらって 、 ご飯[はん] を 食[た]べて 、 本[ほん] を 読[よ]んで 、 寝[ね]ます=寝る 。' },
        { q: 'ニコラ さん は 、 日本[にほん] の マナー を 　 知[し]っています か 。', a: 'いいえ 、 あまり 知[し]りません=知る 。' }
      ]
    },
    {
      id: 'y1', label: '飛行機に乗って、福岡へ', fr: 'En avion pour Fukuoka', page: 125, trNote: true,
      title: '飛行機[ひこうき] に 乗[の]って 、 福岡[ふくおか] へ 行[い]きます=行く 。', roles: [],
      lines: [
        ['', '明日[あした] から 、 出張[しゅっちょう] です 。', 'Demain, je pars en voyage d’affaires.'],
        ['', '朝[あさ] {５時|ごじ} に 　 起[お]きて 、 タクシー で 　 羽田空港[はねだくうこう] へ 行[い]って 、 午前[ごぜん]{８時|はちじ} の 飛行機[ひこうき] に 乗[の]って 、 福岡[ふくおか] へ 　 行[い]きます=行く 。', 'Je me lève à 5 h, je vais à Haneda en taxi, je prends l’avion de 8 h et je vais à Fukuoka.'],
        ['', '福岡空港[ふくおかくうこう] で 　 地下鉄[ちかてつ] に 乗[の]って 、 天神[てんじん] で 　 降[お]ります=降りる 。', 'À l’aéroport de Fukuoka, je prends le métro et je descends à Tenjin.'],
        ['', '天神[てんじん] は 、 おいしい レストラン が 　 たくさん あります=ある 。', 'À Tenjin, il y a beaucoup de bons restaurants.'],
        ['', 'お昼[ひる]ご飯[はん] は 　 ラーメン を 食[た]べて 、 晩[ばん]ご飯[はん] は 　 会社[かいしゃ] の 人[ひと] と 　 屋台[やたい] へ 　 行[い]きます=行く 。', 'À midi, je mange des ramen ; le soir, je vais à un stand avec les collègues.'],
        ['', '次[つぎ] の 日[ひ] 、 会議[かいぎ] が 　 終[お]わってから 　 明太子[めんたいこ] を 買[か]って 、 また 　 飛行機[ひこうき] で 　 東京[とうきょう] へ 帰[かえ]ります=帰る 。', 'Le lendemain, après la réunion, j’achète du mentaiko et je rentre à Tokyo en avion.'],
        ['', '仕事[しごと] です が 、 楽[たの]しみ です 。', 'C’est pour le travail, mais j’ai hâte.']
      ]
    }
  ],

  fiches: [
    {
      id: '16-1', num: '❶', book: 124, title: 'VERBE［て］、（VERBE［て］、）～。',
      body: ['Pour enchaîner plusieurs actions dans l’ordre chronologique : verbes à la forme て, puis le dernier verbe porte le temps de la phrase.', 'Sert aussi à dire <b>comment</b> se fait l’action du dernier verbe.'],
      ex: [['新宿[しんじゅく] に 　 行[い]って 、 映画[えいが] を 　 見[み]ました=見る 。', 'Je suis allée à Shinjuku et j’ai vu un film.'], ['ビール を 　 飲[の]んで 、 焼[や]き鳥[とり] を 　 食[た]べて 、 カラオケ を します=する 。', 'Je bois une bière, je mange des yakitori et je fais du karaoké.'], ['バス に 乗[の]って 、 遠足[えんそく] に 行[い]きます=行く 。', 'Je vais en excursion en bus.']]
    },
    { id: '16-2', num: '❷', book: 124, title: 'VERBE1［て］から、VERBE2。', body: ['L’action 2 a lieu <b>après</b> que l’action 1 est terminée.'], ex: [['宿題[しゅくだい] を してから 、 テレビ を 見[み]ます=見る 。', 'Je regarde la télé après mes devoirs.'], ['歯[は] を みがいてから 、 寝[ね]ます=寝る 。', 'Je me couche après m’être brossé les dents.']] },
    { id: '16-O', num: '順', book: 121, title: 'Les ordinaux : ～目', body: ['<b>目[め]</b> après un nombre + compteur : le rang. 三つ = trois ; 三つ目 = le troisième.', '左から三つ目 : le troisième en partant de la gauche. 二番目, 三人目…'], ex: [['二[ふた]つ目[め] の 信号[しんごう] を 　 左[ひだり] に 　 曲[ま]がります=曲がる 。', 'Je tourne à gauche au deuxième feu.'], ['三[みっ]つ目[め] の 角[かど] を 　 右[みぎ] に 　 曲[ま]がります=曲がる 。', 'Je tourne à droite au troisième coin.']] }
  ],

  vocabGroups: [['all', 'Vocabulaire (p.120)', e => V.includes(e.base)]],

  exercises: [
    {
      id: 'e16-intrus', src: 'book', page: 121, type: 'intrus', title: 'Cherchez l’intrus', lead: 'Touchez le mot qui ne va pas avec les autres.',
      items: [
        { words: ['踏切', '信号', '平日', '橋'], a: 2, why: '平日 est un moment ; les autres sont dans la rue.' },
        { words: ['明太子', 'マナー', 'たこ焼き', 'ラーメン'], a: 1, why: 'Les autres se mangent.' },
        { words: ['家', '畳', '窓', 'お辞儀'], a: 3, why: 'Les autres font partie de la maison.' },
        { words: ['渡る', '調べる', 'まっすぐ', '降りる'], a: 2, why: 'まっすぐ est un adverbe.' }
      ]
    },
    { id: 'e16-relie', src: 'book', page: 121, type: 'match', title: 'Reliez les groupes de mots au verbe', lead: 'Formez des expressions correctes.', big: true, pairs: [['橋[はし]を', '渡[わた]ります'], ['電話[でんわ]を', 'かけます'], ['ケーキを', 'あげます'], ['ホテルを', '予約[よやく]します']] },
    {
      id: 'e16-te', src: 'book', page: 122, type: 'reveal', g: '16-1', title: 'Forme suspensive', lead: 'Réunissez les phrases avec la forme て.',
      items: [
        { q: '{７時|しちじ} に 　 起[お]きます 。 シャワー を 　 浴[あ]びます 。', a: '{７時|しちじ} に 　 起[お]きて 、 シャワー を 　 浴[あ]びます=浴びる 。', ex: true },
        { q: '土曜日[どようび] 、 大阪[おおさか] へ 　 行[い]きます 。 たこ焼[や]き を 　 食[た]べます 。', a: '土曜日[どようび] 、 大阪[おおさか] へ 　 行[い]って 、 たこ焼[や]き を 　 食[た]べます=食べる 。' },
        { q: 'コーヒー を 　 飲[の]みます 。 会社[かいしゃ] へ 　 行[い]きます 。', a: 'コーヒー を 　 飲[の]んで 、 会社[かいしゃ] へ 　 行[い]きます=行く 。' },
        { q: '家[いえ] へ 　 帰[かえ]ります 。 お風呂[ふろ] に 　 入[はい]ります 。 テレビ を 　 見[み]ます 。', a: '家[いえ] へ 　 帰[かえ]って 、 お風呂[ふろ] に 　 入[はい]って 、 テレビ を 　 見[み]ます=見る 。' },
        { q: '平日[へいじつ] 、 学校[がっこう] へ 　 行[い]きます 。 週末[しゅうまつ] は 　 友[とも]だち と 　 出[で]かけます 。', a: '平日[へいじつ] 、 学校[がっこう] へ 　 行[い]って 、 週末[しゅうまつ] は 　 友[とも]だち と 　 出[で]かけます=出かける 。' },
        { q: 'ケーキ を 　 作[つく]ります 。 母[はは] に 　 あげます 。', a: 'ケーキ を 　 作[つく]って 、 母[はは] に 　 あげます=あげる 。' },
        { q: '日本語[にほんご] を 　 勉強[べんきょう]します 。 日本[にほん] へ 　 行[い]きます 。', a: '日本語[にほんご] を 　 勉強[べんきょう]して 、 日本[にほん] へ 　 行[い]きます=行く 。' },
        { q: 'ノート を 　 借[か]ります 。 コピー を します 。 復習[ふくしゅう] を します 。', a: 'ノート を 　 借[か]りて 、 コピー を して 、 復習[ふくしゅう] を します=する 。' }
      ]
    },
    {
      id: 'e16-keiro', src: 'book', page: 122, type: 'reveal', g: '16-1', title: '交通経路 · L’itinéraire', lead: 'Décrivez le trajet en une phrase.',
      items: [
        { q: '駅[えき] まで 　 自転車[じてんしゃ] で 　 行[い]きます 。 ＪＲ に 　 乗[の]ります 。', a: '駅[えき] まで 　 自転車[じてんしゃ] で 　 行[い]って 、 ＪＲ に 　 乗[の]ります=乗る 。', ex: true },
        { q: '駅[えき] まで 歩[ある]いて 行[い]きます 。 地下鉄[ちかてつ] に 乗[の]ります 。 新宿[しんじゅく] で ＪＲ に 乗[の]り換[か]えます 。 目白[めじろ] で 降[お]ります 。', a: '駅[えき] まで 　 歩[ある]いて 　 行[い]って 、 地下鉄[ちかてつ] に 　 乗[の]って 、 新宿[しんじゅく] で 　 ＪＲ に 　 乗[の]り換[か]えて 、 目白[めじろ] で 　 降[お]ります=降りる 。' },
        { q: '駅[えき] から {１２番|じゅうにばん} の バス に 乗[の]ります 。 図書館[としょかん] の 前[まえ] で 降[お]ります 。', a: '駅[えき] から 　 {１２番|じゅうにばん} の 　 バス に 　 乗[の]って 、 図書館[としょかん] の 　 前[まえ] で 　 降[お]ります=降りる 。' },
        { q: '家[いえ] から 駅[えき] まで バス で 行[い]きます 。 ＪＲ に 乗[の]ります 。 御茶ノ水[おちゃのみず] で 降[お]ります 。', a: '家[いえ] から 　 駅[えき] まで 　 バス で 　 行[い]って 、 ＪＲ に 　 乗[の]って 、 御茶ノ水[おちゃのみず] で 　 降[お]ります=降りる 。' },
        { q: '電車[でんしゃ] で 羽田空港[はねだくうこう] へ 行[い]きます 。 北海道[ほっかいどう] まで 飛行機[ひこうき] に 乗[の]ります 。', a: '電車[でんしゃ] で 　 羽田空港[はねだくうこう] へ 　 行[い]って 、 北海道[ほっかいどう] まで 　 飛行機[ひこうき] に 　 乗[の]ります=乗る 。' },
        { q: '家[いえ] から 　 学校[がっこう] ／ 会社[かいしゃ] まで 　 ？', a: '（ réponse personnelle ）', open: true }
      ]
    },
    {
      id: 'e16-tekara', src: 'book', page: 123, type: 'reveal', g: '16-2', title: 'VERBE1［て］から、VERBE2', lead: 'Réunissez avec ～てから.',
      items: [
        { q: '手[て] を 　 洗[あら]います 。 ご飯[はん] を 　 食[た]べます 。', a: '手[て] を 　 洗[あら]ってから 、 ご飯[はん] を 　 食[た]べます=食べる 。', ex: true },
        { q: '家[いえ] へ 　 帰[かえ]ります 。 宿題[しゅくだい] を 　 します 。', a: '家[いえ] へ 　 帰[かえ]ってから 、 宿題[しゅくだい] を 　 します=する 。' },
        { q: 'フランス へ 　 来[き]ます 。 フランス語[ご] を 　 勉強[べんきょう]しました 。', a: 'フランス へ 　 来[き]てから 、 フランス語[ご] を 　 勉強[べんきょう]しました=勉強する 。' },
        { q: '友[とも]だち に 　 電話[でんわ]します 。 友[とも]だち の 家[いえ] へ 　 行[い]きます 。', a: '友[とも]だち に 　 電話[でんわ]してから 、 友[とも]だち の 家[いえ] へ 　 行[い]きます=行く 。' },
        { q: '大学[だいがく] を 　 出[で]ます 。 会社[かいしゃ] で 　 働[はたら]きます 。', a: '大学[だいがく] を 　 出[で]てから 、 会社[かいしゃ] で 　 働[はたら]きます=働く 。' },
        { q: 'むずかしい 本[ほん] を 　 読[よ]みます 。 寝[ね]ます 。', a: 'むずかしい 本[ほん] を 　 読[よ]んでから 、 寝[ね]ます=寝る 。' },
        { q: 'インターネット で 　 調[しら]べます 。 ホテル を 　 予約[よやく]します 。', a: 'インターネット で 　 調[しら]べてから 、 ホテル を 　 予約[よやく]します=する 。' }
      ]
    },
    {
      id: 'e16-kaku', sec: 'kaku', src: 'book', page: 125, type: 'reveal', g: '16-1', title: 'Écrivons', lead: 'Complétez avec un verbe à la forme て.',
      items: [
        { q: '朝[あさ] （ ＿ ） 、 シャワー を 　 浴[あ]びます 。', a: 'おきて', ex: true },
        { q: '歯[は] を 　 （ ＿ ） から 、 寝[ね]ます 。', a: 'みがいて' },
        { q: '日曜日[にちようび] は 、 図書館[としょかん] で 　 本[ほん] を （ ＿ ） 、 公園[こうえん] で ピクニック を します 。', a: '読[よ]んで ／ 借[か]りて', open: true },
        { q: '病院[びょういん] に 　 電話[でんわ] を 　 （ ＿ ） から 、 行[い]きます 。', a: 'して' },
        { q: 'ジョギング を （ ＿ ） から 、 会社[かいしゃ] へ 　 行[い]きます 。', a: 'して' },
        { q: '地下鉄[ちかてつ] に 　 （ ＿ ） 、 東京駅[とうきょうえき] で 　 降[お]ります 。', a: '乗[の]って' },
        { q: '郵便局[ゆうびんきょく] で 　 荷物[にもつ] を 　 （ ＿ ） 、 スーパー で 　 買[か]い物[もの] を します 。', a: '送[おく]って' }
      ]
    },
    {
      id: 'e16-michi', sec: 'yomu', src: 'book', page: 126, type: 'reveal', g: '16-O', title: '道を聞きます／教えます', lead: 'Avec le plan de la page 126 : un élève demande, un autre indique le chemin.',
      items: [
        { q: '郵便局[ゆうびんきょく] は 　 どこ です か 。', a: 'まっすぐ 　 行[い]って 、 三[みっ]つ目[め] の 角[かど] を 　 左[ひだり] に 　 曲[ま]がってください 。', ex: true },
        { q: '交番[こうばん] は 　 どこ です か 。', a: '（ selon le plan ）', open: true },
        { q: '駅[えき] は 　 どこ です か 。', a: '（ selon le plan ）', open: true }
      ]
    },

    // ——— 漢字 ———
    { id: 'e16-k1', sec: 'kanji', src: 'book', page: 188, type: 'match', title: 'La ville', lead: 'Reliez le mot et sa traduction.', big: true, pairs: [['病院', 'hôpital'], ['教会', 'église'], ['動物園', 'zoo'], ['公園', 'parc'], ['歩道', 'trottoir'], ['広場', 'place']] },
    {
      id: 'e16-k2', sec: 'kanji', src: 'book', page: 188, type: 'reveal', title: 'Écrivez la prononciation', lead: 'Masquez les furigana (ふりがな) avant de commencer.', plainQ: true,
      items: [
        { q: '中学校[ちゅうがっこう] まで の 　 道[みち] を 　 教[おし]えます 。', a: 'ちゅうがっこう ・ みち ・ おし' }, { q: '町[まち] に 　 大[おお]きな 　 駅[えき] が あります 。', a: 'まち ・ おお ・ えき' },
        { q: '食[た]べ物[もの] を 　 買[か]って 、 公園[こうえん] へ 　 行[い]きます 。', a: 'た ・ もの ・ か ・ こうえん ・ い' }, { q: '広[ひろ]い 　 土地[とち] を 　 持[も]っています 。', a: 'ひろ ・ とち' },
        { q: '母[はは] は 、 病気[びょうき] で 　 入院[にゅういん]します 。', a: 'はは ・ びょうき ・ にゅういん' }
      ]
    },
    { id: 'e16-k3', sec: 'kanji', src: 'book', page: 188, type: 'reveal', title: 'Addition de kanji', lead: 'Quel kanji obtient-on ?', plainQ: true, items: [['馬 ＋ 尺', '駅'], ['重 ＋ 力', '動'], ['木 ＋ 交', '校'], ['土 ＋ 也', '地']].map(([q, a]) => ({ q, a })) },
    { id: 'e16-k4', sec: 'kanji', src: 'book', page: 189, type: 'reveal', title: 'Écrivez en kanji', lead: 'Un élève écrit au tableau.', plainQ: true, items: [['すいどう', '水道'], ['じどうしゃ', '自動車'], ['びょうき', '病気'], ['こうえん', '公園'], ['がっこう', '学校'], ['どうぶつ', '動物'], ['（したまち）で（かいもの）をします。', '下町 ・ 買い物'], ['（えきまえ）に、（あきち）があります。', '駅前 ・ 空き地']].map(([q, a]) => ({ q, a })) },

    // ——— nouveaux ———
    { id: 'n16-conj', src: 'new', type: 'conj', title: 'Former la forme て', lead: 'Pour enchaîner les actions.' },
    {
      id: 'n16-order', src: 'new', type: 'order', title: 'Remettez les actions dans l’ordre', lead: 'Une journée de Kumi : touchez les morceaux dans l’ordre logique.',
      items: [
        { c: ['家[いえ]へ帰[かえ]ってから、', '手[て]をあらって、', 'ご飯[はん]を食[た]べて、', '寝[ね]ます。'], ok: [[0, 1, 2, 3]], fr: 'En rentrant, je me lave les mains, je mange et je me couche.' },
        { c: ['玄関[げんかん]で', '靴[くつ]をぬいでから、', '家[いえ]に', '入[はい]ってください。'], ok: [[0, 1, 2, 3]], fr: 'Enlevez vos chaussures dans l’entrée avant d’entrer.' },
        { c: ['まっすぐ行[い]って、', '二[ふた]つ目[め]の信号[しんごう]を', '左[ひだり]に', '曲[ま]がってください。'], ok: [[0, 1, 2, 3]], fr: 'Allez tout droit et tournez à gauche au deuxième feu.' },
        { c: ['市場[いちば]で', '買[か]い物[もの]をして、', '料理[りょうり]を', 'します。'], ok: [[0, 1, 2, 3]], fr: 'Je fais les courses au marché et je cuisine.' }
      ]
    },
    {
      id: 'n16-sprint', src: 'new', type: 'quiz', title: 'Sprint : forme て, てから, ordinaux', lead: 'Une phrase, un mot manquant.', shuffle: true,
      items: [
        { q: '{７時|しちじ} に 　 ＿ 、 シャワー を 　 浴[あ]びます 。', o: ['起[お]きて', '起[お]きって', '起[お]いて', '起[お]きで'], a: '起[お]きて', g: '16-1' },
        { q: '手[て] を 　 ＿ から 、 ご飯[はん] を 　 食[た]べます 。', o: ['洗[あら]って', '洗[あら]いて', '洗[あら]んで', '洗[あら]て'], a: '洗[あら]って', g: '16-2' },
        { q: '本[ほん] を 　 ＿ から 、 寝[ね]ます 。', o: ['読[よ]んで', '読[よ]みて', '読[よ]って', '読[よ]いて'], a: '読[よ]んで', g: '16-2' },
        { q: '靴[くつ] を 　 ＿ から 、 入[はい]ってください 。', o: ['ぬいで', 'ぬいて', 'ぬって', 'ぬんで'], a: 'ぬいで', g: '16-2' },
        { q: '荷物[にもつ] を 　 ＿ 、 買[か]い物[もの] を します 。', o: ['送[おく]って', '送[おく]りて', '送[おく]んで', '送[おく]いて'], a: '送[おく]って', g: '16-1' },
        { q: '三[みっ]つ＿ の 角[かど] を 　 右[みぎ] に 　 曲[ま]がります 。', o: ['目[め]', '番[ばん]', 'つ', '個[こ]'], a: '目[め]', g: '16-O' },
        { q: 'ニコラ さん は 　 スポーツジム へ 行[い]って 、 シャワー を 　 浴[あ]び ＿ 、 家[いえ] へ 帰[かえ]ります 。', o: ['てから', 'てに', 'ても', 'ては'], a: 'てから', g: '16-2' }
      ]
    },
    { id: 'n16-vocab', src: 'new', type: 'gen', gen: 'vocab', title: 'Que veut dire ce mot ?', lead: 'Mots de la leçon tirés au hasard.' }
  ],

  kanji: [
    { k: '町', bu: '田', kun: 'まち', on: 'チョウ', fr: 'ville, quartier', ex: [['下町[したまち]', 'vieux quartiers']] },
    { k: '道', bu: '辶', kun: 'みち', on: 'ドウ', fr: 'chemin, route', ex: [['水道[すいどう]', 'eau courante'], ['歩道[ほどう]', 'trottoir']] },
    { k: '駅', bu: '馬', kun: '', on: 'エキ', fr: 'gare', ex: [['駅前[えきまえ]', 'devant la gare'], ['駅員[えきいん]', 'employé de gare']] },
    { k: '教', bu: '攵', kun: 'おし(える)', on: 'キョウ', fr: 'enseigner', ex: [['教会[きょうかい]', 'église'], ['教室[きょうしつ]', 'salle de classe']] },
    { k: '病', bu: '疒', kun: 'やまい', on: 'ビョウ', fr: 'maladie', ex: [['病気[びょうき]', 'maladie'], ['病院[びょういん]', 'hôpital']] },
    { k: '院', bu: '阝', kun: '', on: 'イン', fr: 'institution', ex: [['病院[びょういん]', 'hôpital'], ['入院[にゅういん]', 'hospitalisation']] },
    { k: '公', bu: '八', kun: 'おおやけ', on: 'コウ', fr: 'public', ex: [['公園[こうえん]', 'parc']] },
    { k: '園', bu: '囗', kun: 'その', on: 'エン', fr: 'jardin', ex: [['公園[こうえん]', 'parc'], ['動物園[どうぶつえん]', 'zoo']] },
    { k: '動', bu: '力', kun: 'うご(く)', on: 'ドウ', fr: 'bouger', ex: [['動物[どうぶつ]', 'animal'], ['自動車[じどうしゃ]', 'automobile']] },
    { k: '物', bu: '牛', kun: 'もの', on: 'ブツ・モツ', fr: 'chose', ex: [['動物[どうぶつ]', 'animal'], ['荷物[にもつ]', 'bagage']] },
    { k: '校', bu: '木', kun: '', on: 'コウ', fr: 'école', ex: [['学校[がっこう]', 'école'], ['中学校[ちゅうがっこう]', 'collège']] },
    { k: '広', bu: '广', kun: 'ひろ(い)', on: 'コウ', fr: 'large', ex: [['広場[ひろば]', 'place']] },
    { k: '地', bu: '土', kun: '', on: 'チ・ジ', fr: 'terre, sol', ex: [['土地[とち]', 'terrain'], ['地下鉄[ちかてつ]', 'métro']] }
  ],
  kanjiVerbs: []
};
})();
