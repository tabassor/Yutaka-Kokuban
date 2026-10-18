/* Leçon 9 — 過去 PASSÉ (Manuel débutant II, p.19-34 ; kanji p.158-161) */
window.DICT.push(
  // vocabulaire p.22
  { k: '生[う]まれる', r: 'うまれる', fr: 'naître', c: 'verbe', grp: 2, l: 9 },
  { k: '起[お]きる', r: 'おきる', fr: 'se lever', c: 'verbe', grp: 2, l: 9, note: 'Se termine par -iru : groupe II.' },
  { k: 'まで', r: 'まで', fr: 'jusqu’à', c: 'particule', l: 9, g: '9-4' },
  { k: '空港[くうこう]', r: 'くうこう', fr: 'aéroport', c: 'lieu', l: 9 },
  { k: '子犬[こいぬ]', r: 'こいぬ', fr: 'chiot', c: 'animal', l: 9 },
  { k: '午後[ごご]', r: 'ごご', fr: 'après-midi, de midi à minuit (p.m.)', c: 'temps', l: 9, g: '9-H' },
  { k: '午前[ごぜん]', r: 'ごぜん', fr: 'matin, de minuit à midi (a.m.)', c: 'temps', l: 9, g: '9-H' },
  { k: '時差[じさ]', r: 'じさ', fr: 'décalage horaire', c: 'nom', l: 9 },
  { k: '自転車[じてんしゃ]', r: 'じてんしゃ', fr: 'vélo', c: 'transport', l: 9 },
  { k: '授業[じゅぎょう]', r: 'じゅぎょう', fr: 'cours, classe', c: 'nom', l: 9 },
  { k: '水族館[すいぞくかん]', r: 'すいぞくかん', fr: 'aquarium', c: 'lieu', l: 9 },
  { k: 'すこし', r: 'すこし', fr: 'un peu', c: 'adverbe', l: 9, alt: ['少し'] },
  { k: 'スポーツジム', r: 'スポーツジム', fr: 'salle de sport', c: 'lieu', l: 9 },
  { k: '何時[なんじ]', r: 'なんじ', fr: 'quelle heure ?', c: 'interrogatif', l: 9, g: '9-3' },
  { k: '何時間[なんじかん]', r: 'なんじかん', fr: 'combien d’heures ?', c: 'interrogatif', l: 9, g: '9-5' },
  { k: '乗[の]る', r: 'のる', fr: 'monter dans, prendre (un transport)', c: 'verbe', grp: 1, l: 9, g: '9-N', note: 'Le moyen de transport prend に : バスに乗ります.' },
  { k: '働[はたら]く', r: 'はたらく', fr: 'travailler', c: 'verbe', grp: 1, l: 9 },
  { k: '待[ま]ち合[あ]わせ', r: 'まちあわせ', fr: 'rendez-vous', c: 'nom', l: 9 },
  // verbes vus dans les textes et le tableau p.34
  { k: '会[あ]う', r: 'あう', fr: 'rencontrer, voir (quelqu’un)', c: 'verbe', grp: 1, note: 'La personne prend に : 友達に会います.' },
  { k: '休[やす]む', r: 'やすむ', fr: 'se reposer, être absent', c: 'verbe', grp: 1 },
  // mots des textes
  { k: '暑[あつ]い', r: 'あつい', fr: 'chaud (temps)', c: 'adjectif' },
  { k: '今日[きょう]', r: 'きょう', fr: 'aujourd’hui', c: 'temps' },
  { k: '昨日[きのう]', r: 'きのう', fr: 'hier', c: 'temps' },
  { k: '去年[きょねん]', r: 'きょねん', fr: 'l’an dernier', c: 'temps' },
  { k: '今朝[けさ]', r: 'けさ', fr: 'ce matin', c: 'temps' },
  { k: '土曜日[どようび]', r: 'どようび', fr: 'samedi', c: 'temps' },
  { k: 'どのくらい', r: 'どのくらい', fr: 'combien (de temps) environ ?', c: 'interrogatif', g: '9-5' },
  { k: 'くらい', r: 'くらい／ぐらい', fr: 'environ (durée, quantité)', c: 'suffixe', g: '9-5', alt: ['ぐらい'] },
  { k: 'ごろ', r: 'ごろ', fr: 'vers (une heure, une date)', c: 'suffixe', g: '9-3', alt: ['頃'] },
  { k: '仕事[しごと]', r: 'しごと', fr: 'travail', c: 'nom' },
  { k: 'プール', r: 'プール', fr: 'piscine', c: 'lieu' },
  { k: 'どうですか', r: 'どうですか', fr: 'comment est… ? qu’en pensez-vous ?', c: 'expression', g: '9-7' },
  { k: '楽[たの]しい', r: 'たのしい', fr: 'agréable, amusant', c: 'adjectif' },
  { k: '忙[いそが]しい', r: 'いそがしい', fr: 'occupé', c: 'adjectif' },
  { k: 'カルロス', r: 'カルロス', fr: 'Carlos (prénom)', c: 'nom propre' },
  { k: 'チャールズ', r: 'チャールズ', fr: 'Charles (prénom)', c: 'nom propre' },
  { k: 'ロンドン', r: 'ロンドン', fr: 'Londres', c: 'lieu' },
  { k: '東京[とうきょう]', r: 'とうきょう', fr: 'Tokyo', c: 'lieu' },
  { k: '大阪[おおさか]', r: 'おおさか', fr: 'Osaka', c: 'lieu' },
  { k: '秋葉原[あきはばら]', r: 'あきはばら', fr: 'Akihabara', c: 'lieu' },
  { k: '新宿[しんじゅく]', r: 'しんじゅく', fr: 'Shinjuku', c: 'lieu' },
  { k: '友達[ともだち]', r: 'ともだち', fr: 'ami(e)', c: 'nom' },
  { k: '食[た]べ物[もの]', r: 'たべもの', fr: 'nourriture', c: 'nom' },
  { k: 'おいしい', r: 'おいしい', fr: 'bon (au goût)', c: 'adjectif' },
  { k: 'そして', r: 'そして', fr: 'et puis', c: 'conjonction' },
  { k: 'コメディ', r: 'コメディ', fr: 'comédie', c: 'film' },
  { k: '銀行[ぎんこう]', r: 'ぎんこう', fr: 'banque', c: 'lieu' }
);

window.COURSE[9] = {
  n: 9, color: '#0086cd', bg: '#d8e6f6', bookNo: 2, book: 'Manuel débutant II', photo: 'l9-photo', photoCap: '札幌市時計台［さっぽろし とけいだい］ · Tour de l\u2019horloge de Sapporo', pageRange: [19, 34], kanjiPages: [158, 161],
  columns: [{ title: '日本映画[にほんえいが]', fr: 'Cinéma japonais', page: 25 }, { title: '節分[せつぶん]', fr: 'Setsubun', img: 'l9-setsubun', page: 32 }],
  title: '昨日[きのう]、 映画[えいが]を 見[み]ました。',
  theme: '過去[かこ]', themeFr: 'Passé',
  objective: '時刻[じこく] および 日常[にちじょう]の 習慣[しゅうかん]を 言[い]う。 過去[かこ]の 行動[こうどう]を 言[い]う。',
  objectiveFr: 'Dire l’heure et une action habituelle. Raconter une action passée.',
  pages: 'Manuel débutant II, p.19-34',
  verbs: ['飲む', '聞く', '読む', '書く', '買う', '行く', '帰る', '食べる', '見る', 'ねる', '来る', 'する', '起きる', '生まれる', '乗る', '働く', '会う', '休む'],
  conjForms: ['dict', 'masu', 'neg', 'past', 'pastneg'],
  duel: ['clock', 'conj', 'sprint'],
  kanjiTitle: '９課 時間 · p.158-159',
  wordFiche: { 'に': '9-2', 'から': '9-4', 'まで': '9-4', 'で': '9-N', 'は': '9-7' },

  structures: [
    { pat: '今、何時ですか。… (HEURE)時 (MINUTE)分です。', ex: '{９時|くじ} 　 {５分|ごふん} です 。', g: '9-H' },
    { pat: '(HEURE)時に VERBE ます。', ex: '私[わたし] は 　 {７時|しちじ} に 　 朝[あさ]ごはん を 　 食[た]べます=食べる 。', g: '9-2' },
    { pat: 'X時間 VERBE ます。', ex: '毎日[まいにち] 　 {８時間|はちじかん} 　 寝[ね]ます=ねる 。', g: '9-5' },
    { pat: 'VERBE ました。／ VERBE ませんでした。', ex: '昨日[きのう] 、 私[わたし] は 　 自転車[じてんしゃ] を 　 買[か]いました=買う 。', g: '9-1' },
    { pat: 'NOM は どうですか。', ex: '仕事[しごと] は 　 どうですか 。', g: '9-7' },
    { pat: 'MOYEN DE TRANSPORT に 乗ります。', ex: '学校[がっこう] まで 　 バス に 　 乗[の]ります=乗る 。', g: '9-N' }
  ],

  texts: [
    {
      id: 'kaiwa', label: '会話[かいわ]', fr: 'Conversation', page: 20, img: 'l9-bd',
      title: '９課[きゅうか] 　 昨日[きのう] 、 映画[えいが] を 　 見[み]ました=見る 。',
      roles: ['ビアンカ', 'カルロス'],
      lines: [
        ['ビアンカ', '暑[あつ]い です ね 。 カルロス さん は 、 今日[きょう] 、 何[なに] を 　 します=する か 。', 'Il fait chaud ! Qu’est-ce que vous faites aujourd’hui, Carlos ?'],
        ['カルロス', '私[わたし] は 、 {１０時|じゅうじ} に 　 水族館[すいぞくかん] へ 　 行[い]きます=行く よ 。', 'Je vais à l’aquarium à 10 h.'],
        ['ビアンカ', 'それ は 　 いい です ね 。', 'C’est bien.'],
        ['ビアンカ', 'カルロス さん の うち から 　 水族館[すいぞくかん] まで 、 どのくらい です か 。', 'De chez vous à l’aquarium, il faut combien de temps ?'],
        ['カルロス', 'うち から 　 水族館[すいぞくかん] まで 、 バス で 　 {５分|ごふん} くらい です 。', 'De chez moi à l’aquarium, environ 5 minutes en bus.'],
        ['カルロス', 'ビアンカ さん は 　 今日[きょう] 、 何[なに] を 　 します=する か 。', 'Et vous, Bianca, que faites-vous aujourd’hui ?'],
        ['ビアンカ', '私[わたし] は 　 仕事[しごと] を 　 します=する 。 それから 、 プール へ 　 行[い]きます=行く 。', 'Je travaille. Ensuite, je vais à la piscine.'],
        ['カルロス', '仕事[しごと] は 　 どうですか 。 何時[なんじ] から 　 何時[なんじ] まで 　 働[はたら]きます=働く か 。', 'Comment ça va, le travail ? Vous travaillez de quelle heure à quelle heure ?'],
        ['ビアンカ', '仕事[しごと] は 　 楽[たの]しい です 。 でも 、 すこし 　 忙[いそが]しい です 。', 'Le travail est agréable. Mais je suis un peu occupée.'],
        ['ビアンカ', '毎日[まいにち] 　 {１０時|じゅうじ} から 　 {７時|しちじ} まで 　 働[はたら]きます=働く 。', 'Je travaille tous les jours de 10 h à 19 h.'],
        ['カルロス', '昨日[きのう] は 　 何時[なんじ] に 　 うち へ 　 帰[かえ]りました=帰る か 。', 'Hier, à quelle heure êtes-vous rentrée ?'],
        ['ビアンカ', '{８時頃|はちじごろ} 　 帰[かえ]りました=帰る 。 それから 、 映画[えいが] を 　 見[み]ました=見る 。', 'Je suis rentrée vers 20 h. Ensuite, j’ai regardé un film.'],
        ['ビアンカ', 'カルロス さん は 　 よく 　 映画[えいが] を 　 見[み]ます=見る か 。', 'Carlos, vous regardez souvent des films ?'],
        ['カルロス', 'はい 。 よく 　 コメディ 映画[えいが] を 　 見[み]ます=見る 。', 'Oui. Je regarde souvent des comédies.'],
        ['カルロス', '昨日[きのう] は 　 うち で 　 ホラー 映画[えいが] を 　 見[み]ました=見る 。', 'Hier, j’ai regardé un film d’horreur à la maison.'],
        ['ビアンカ', 'そうですか 、 ホラー 映画[えいが] です か … 。', 'Ah bon… un film d’horreur…']
      ],
      questions: [
        { q: 'ビアンカ さん の 仕事[しごと] は 、 どうですか 。', a: '楽[たの]しい です 。 でも 、 すこし 　 忙[いそが]しい です 。' },
        { q: 'ビアンカ さん の 仕事[しごと] は 、 何時[なんじ] から 　 何時[なんじ] まで です か 。', a: '{１０時|じゅうじ} から 　 {７時|しちじ} まで です 。' },
        { q: 'カルロス さん は 、 昨日[きのう] 、 何[なに] を 　 しました=する か 。', a: 'うち で 　 ホラー 映画[えいが] を 　 見[み]ました=見る 。' },
        { q: 'カルロス さん は 、 よく 、 何[なに] を 　 見[み]ます=見る か 。', a: 'コメディ 映画[えいが] を 　 見[み]ます=見る 。' }
      ]
    },
    {
      id: 'charles', label: 'チャールズさんの生活', fr: 'La vie de Charles au Japon', page: 33, trNote: true,
      title: 'チャールズ さん の 　 日本[にほん] の 　 生活[せいかつ] は 　 どうですか 。',
      roles: [],
      lines: [
        ['', '去年[きょねん] 、 チャールズ さん は 　 日本[にほん] へ 　 来[き]ました=来る 。', 'L’an dernier, Charles est venu au Japon.'],
        ['', 'ロンドン から 　 東京[とうきょう] まで 、 飛行機[ひこうき] で 　 {１２時間|じゅうにじかん} ぐらい です 。', 'De Londres à Tokyo, il faut environ 12 heures en avion.'],
        ['', '休[やす]みの日[ひ] 、 よく 　 レストラン へ 　 行[い]きます=行く 。', 'Les jours de repos, il va souvent au restaurant.'],
        ['', 'そして 、 秋葉原[あきはばら] や 　 新宿[しんじゅく] で 　 ときどき 　 買[か]い物[もの] を 　 します=する 。', 'Et il fait parfois des courses à Akihabara ou à Shinjuku.'],
        ['', '土曜日[どようび] 、 チャールズ さん は 　 友達[ともだち] に 　 会[あ]いました=会う 。', 'Samedi, Charles a vu des amis.'],
        ['', 'そして 　 すし を 　 食[た]べました=食べる 。 日本[にほん] の 　 食[た]べ物[もの] は 　 とても 　 おいしい です 。', 'Et il a mangé des sushis. La cuisine japonaise est très bonne.'],
        ['', '東京[とうきょう] は 、 とても 　 にぎやか です 。 でも 、 仕事[しごと] は 　 忙[いそが]しい です 。', 'Tokyo est très animée. Mais le travail est prenant.'],
        ['', '毎日[まいにち] 、 午前[ごぜん]{９時|くじ} から 　 午後[ごご]{９時|くじ} まで 　 働[はたら]きます=働く 。', 'Il travaille tous les jours de 9 h à 21 h.']
      ]
    }
  ],

  fiches: [
    {
      id: '9-1', num: '①', book: 30, title: 'VERBE ました。／ ませんでした。', past: true,
      body: [
        'Forme ～ます → <b>～ました</b> : action passée, forme polie.',
        'Question au passé : on ajoute <b>か</b> → ～ましたか.',
        'Négatif au passé : <b>～ませんでした</b>.'
      ],
      ex: [
        ['夏休[なつやす]み に 　 広島[ひろしま] へ 　 行[い]きました=行く 。', 'Je suis allé à Hiroshima pendant les vacances d’été.'],
        ['夏休[なつやす]み に 　 広島[ひろしま] へ 　 行[い]きませんでした=行く 。', 'Je ne suis pas allé à Hiroshima.']
      ]
    },
    {
      id: '9-H', num: '時', added: true, title: 'Lire l’heure (p.23-24)', clock: true, img: 'l9-heures',
      body: [
        'Heure : nombre + <b>時[じ]</b>. Attention : <b>４時[よじ]</b>, <b>７時[しちじ]</b>, <b>９時[くじ]</b>.',
        'Minutes : nombre + <b>分</b>, lu <b>ふん</b> ou <b>ぷん</b> selon le chiffre. La demie : <b>半[はん]</b>.',
        '<b>午前[ごぜん]</b> = de minuit à midi, <b>午後[ごご]</b> = de midi à minuit. Le manuel suit la convention 午前12時 = midi, 午後12時 = minuit ; à l’oral, on dit souvent 昼の12時 et 夜の12時 pour éviter l’ambiguïté.'
      ]
    },
    {
      id: '9-2', num: '②', book: 30, title: 'DATE / HEURE に VERBE ます。',
      body: [
        '<b>に</b> indique le moment précis : heure, date, année.',
        'Pas de に avec les expressions relatives : 明日[あした], 昨日[きのう], 先週[せんしゅう], 去年[きょねん]…'
      ],
      ex: [
        ['{６時|ろくじ} に 　 帰[かえ]ります=帰る 。', 'Je rentre à 6 h.'],
        ['{１９８０年|せんきゅうひゃくはちじゅうねん} に 　 生[う]まれました=生まれる 。', 'Je suis né en 1980.'],
        ['明日[あした] 　 大阪[おおさか] へ 　 行[い]きます=行く 。', 'Je vais à Osaka demain.']
      ]
    },
    {
      id: '9-3', num: '③', book: 31, title: '何時 ／ ～時ごろ',
      body: ['なんじ demande l’heure. Pour une heure approximative : <b>～ごろ</b> ou ～ごろに.'],
      ex: [
        ['Ｑ：何時[なんじ] に 　 会社[かいしゃ] へ 　 行[い]きます=行く か 。 　 Ａ：{８時半|はちじはん} に 　 行[い]きます=行く 。', 'À quelle heure allez-vous au bureau ? — À 8 h 30.'],
        ['Ａ：{７時|しちじ} ごろ に 　 食[た]べます=食べる 。', 'Je dîne vers 19 h.']
      ]
    },
    {
      id: '9-4', num: '④', book: 31, title: '～から ～まで',
      body: [
        '<b>から</b> : à partir de ; <b>まで</b> : jusqu’à. Pour le temps comme pour l’espace.',
        'On peut les employer seuls ou ensemble.'
      ],
      ex: [
        ['Ｑ：日本語[にほんご] の クラス は 　 何時[なんじ] から 　 何時[なんじ] まで です か 。', 'De quelle heure à quelle heure a lieu le cours ?'],
        ['昨日[きのう] 　 {１０時|じゅうじ} まで 　 テレビ を 　 見[み]ました=見る 。', 'Hier, j’ai regardé la télé jusqu’à 10 h.'],
        ['東京[とうきょう] から 　 広島[ひろしま] まで 　 新幹線[しんかんせん] に 　 乗[の]ります=乗る 。', 'Je prends le shinkansen de Tokyo à Hiroshima.']
      ]
    },
    {
      id: '9-5', num: '⑤', book: 31, title: '何時間 ／ どのくらい ／ ～ぐらい',
      body: [
        '<b>何時間[なんじかん]</b> : combien d’heures. <b>どのくらい</b> : combien de temps environ.',
        '<b>～ぐらい</b> (ou くらい) : environ, pour une durée ou une quantité. À ne pas confondre avec ～ごろ, qui situe un moment.'
      ],
      ex: [
        ['Ｑ：何時間[なんじかん] 　 ジョギング を 　 しました=する か 。', 'Combien de temps avez-vous couru ?'],
        ['Ａ：{１時間|いちじかん} ぐらい 　 ジョギング を 　 しました=する 。', 'Environ une heure.']
      ]
    },
    {
      id: '9-6', num: '⑥', book: 32, title: 'NOM します。',
      body: ['Certains noms forment un verbe avec します : 勉強[べんきょう]します. Le complément peut alors prendre を : 日本語[にほんご]を 勉強[べんきょう]します.'],
      ex: [['Ｑ：今日[きょう] 　 勉強[べんきょう] を 　 します=する か 。 　 Ａ：はい 、 日本語[にほんご] を 　 勉強[べんきょう] 　 します=する 。', 'Vous étudiez aujourd’hui ? — Oui, j’étudie le japonais.']]
    },
    {
      id: '9-7', num: '⑦', book: 32, title: 'NOM は どうですか。',
      body: ['Demander une impression sur quelque chose ou quelqu’un. Sert aussi à proposer : « que diriez-vous de… ? »'],
      ex: [
        ['勉強[べんきょう] は 　 どうですか 。', 'Comment ça va, les études ?'],
        ['お茶[ちゃ] を 　 {一杯|いっぱい} 　 どうですか 。', 'Une tasse de thé, ça vous dit ?']
      ]
    },
    {
      id: '9-N', num: '⑦+', added: true, title: 'MOYEN DE TRANSPORT に 乗ります。',
      body: [
        'Avec 乗[の]ります, le moyen de transport prend <b>に</b> (on monte « dans »).',
        'Comparez : バス<b>で</b> 行きます (moyen) ⇔ バス<b>に</b> 乗ります (monter dans).'
      ],
      ex: [['バス で 　 学校[がっこう] へ 　 行[い]きます=行く 。 ⇔ 学校[がっこう] まで 　 バス に 　 乗[の]ります=乗る 。', 'Je vais à l’école en bus. ⇔ Je prends le bus jusqu’à l’école.']]
    }
  ],

  vocabGroups: [
    ['all', 'Vocabulaire (p.22)', e => e.l === 9],
    ['verbe', 'Verbes', e => e.c === 'verbe' && ['起きる', '生まれる', '乗る', '働く', '会う', '休む', 'ねる'].includes(e.base)],
    ['temps', 'Le temps · 午前と午後', e => ['temps'].includes(e.c), 'l9-gozen']
  ],

  exercises: [
    {
      id: 'e9-voc1', src: 'book', page: 23, type: 'reveal', title: 'Unités de temps',
      lead: 'Le mot japonais, puis la durée.',
      items: [
        { q: 'ANNÉE ／ UNE ANNÉE', a: '年[ねん] ／ {一年|いちねん}' },
        { q: 'MOIS ／ UN MOIS', a: '月[がつ] ／ {一ヶ月|いっかげつ}' },
        { q: 'SEMAINE ／ UNE SEMAINE', a: '週[しゅう] ／ {一週間|いっしゅうかん}' },
        { q: 'JOUR ／ UN JOUR', a: '日[にち] ／ {一日|いちにち}' },
        { q: 'HEURE ／ UNE HEURE', a: '時[じ] ／ {一時間|いちじかん}' },
        { q: 'MINUTE ／ UNE MINUTE', a: '分[ふん] ／ {一分間|いっぷんかん}' }
      ]
    },
    {
      id: 'e9-voc2', src: 'book', page: 23, type: 'reveal', title: 'Corrigez l’orthographe',
      lead: 'Trouvez la faute, puis touchez la case.',
      items: [
        { q: 'くうこお', a: 'くうこう' }, { q: 'じてんしあ', a: 'じてんしゃ' }, { q: 'すいぞかん', a: 'すいぞくかん' },
        { q: 'たのし', a: 'たのしい' }, { q: 'あたらきます', a: 'はたらきます' }, { q: 'つこし', a: 'すこし' }, { q: 'ましあわせ', a: 'まちあわせ' }
      ]
    },
    {
      id: 'e9-voc3', src: 'book', page: 23, type: 'match', title: 'Reliez les syllabes', lead: 'Touchez le début puis la fin.',
      pairs: [['はたら', 'きます'], ['たの', 'しい'], ['すいぞ', 'くかん'], ['まち', 'あわせ'], ['じゅ', 'ぎょう']]
    },
    { id: 'n9-clock', src: 'new', type: 'gen', gen: 'clock', g: '9-H', title: 'Quelle heure est-il ?', lead: 'Horloge tirée au hasard. Pièges : よじ, しちじ, くじ, いっぷん, さんぷん, ろっぷん, じゅっぷん…' },
    {
      id: 'e9-monde', src: 'book', page: 26, type: 'reveal', g: '9-H', img: 'l9-carte', title: '何時ですか (carte du monde)',
      lead: 'パリ は 今[いま] 、 午後[ごご]２時[にじ] です。 Et ailleurs ?',
      items: [
        { q: 'カサブランカ は 　 今[いま] 、 何時[なんじ] です か 。（13:00）', a: '午後[ごご] {１時|いちじ} です 。' },
        { q: 'ケープタウン は 　 今[いま] 、 何時[なんじ] です か 。（15:00）', a: '午後[ごご] {３時|さんじ} です 。' },
        { q: 'モスクワ は 　 今[いま] 、 何時[なんじ] です か 。（16:00）', a: '午後[ごご] {４時|よじ} です 。' },
        { q: 'ボンベイ は 　 今[いま] 、 何時[なんじ] です か 。（18:00）', a: '午後[ごご] {６時|ろくじ} です 。' },
        { q: '東京[とうきょう] は 　 今[いま] 、 何時[なんじ] です か 。（22:00）', a: '午後[ごご] {１０時|じゅうじ} です 。' },
        { q: 'シドニー は 　 今[いま] 、 何時[なんじ] です か 。（24:00）', a: '夜[よる] の 　 {１２時|じゅうにじ} です 。' },
        { q: 'アンカレッジ は 　 今[いま] 、 何時[なんじ] です か 。（4:00）', a: '午前[ごぜん] {４時|よじ} です 。' },
        { q: 'モントリオール は 　 今[いま] 、 何時[なんじ] です か 。（8:00）', a: '午前[ごぜん] {８時|はちじ} です 。' },
        { q: 'サンパウロ は 　 今[いま] 、 何時[なんじ] です か 。（11:00）', a: '午前[ごぜん] {１１時|じゅういちじ} です 。' }
      ],
      note: 'Sur la carte du manuel, la ville n°7 est écrite アンカラ (Ankara, en Turquie) mais le point est en Alaska et l’heure correspond à Anchorage : アンカレッジ.'
    },
    {
      id: 'e9-nanjini', src: 'book', page: 26, type: 'reveal', g: '9-2', title: '何時に',
      lead: 'Posez la question ; un élève répond avec son heure.',
      items: [
        { q: '起[お]きます=起きる', a: '何時[なんじ] に 　 起[お]きます=起きる か 。 ── {７時|しちじ} に 　 起[お]きます=起きる 。', ex: true },
        { q: 'シャワー ／ 浴[あ]びます=浴びる', a: '何時[なんじ] に 　 シャワー を 　 浴[あ]びます=浴びる か 。', open: true },
        { q: '会社[かいしゃ] ／ 行[い]きます=行く', a: '何時[なんじ] に 　 会社[かいしゃ] へ 　 行[い]きます=行く か 。', open: true },
        { q: '昼[ひる]ご飯[はん] ／ 食[た]べます=食べる', a: '何時[なんじ] に 　 昼[ひる]ご飯[はん] を 　 食[た]べます=食べる か 。', open: true },
        { q: 'うち ／ 帰[かえ]ります=帰る', a: '何時[なんじ] に 　 うち へ 　 帰[かえ]ります=帰る か 。', open: true },
        { q: '晩[ばん]ご飯[はん] ／ 食[た]べます=食べる', a: '何時[なんじ] に 　 晩[ばん]ご飯[はん] を 　 食[た]べます=食べる か 。', open: true },
        { q: 'ねます=ねる', a: '何時[なんじ] に 　 ねます=ねる か 。', open: true }
      ]
    },
    {
      id: 'e9-kara', src: 'book', page: 27, type: 'reveal', g: '9-4', title: '何時から 何時まで',
      lead: 'Posez la question et répondez.',
      items: [
        { q: '図書館[としょかん] ／ 9:00〜8:00', a: '図書館[としょかん] は 　 {９時|くじ} から 　 {８時|はちじ} まで です 。' },
        { q: 'スポーツジム ／ 10:00〜10:00', a: 'スポーツジム は 　 {１０時|じゅうじ} から 　 {１０時|じゅうじ} まで です 。' },
        { q: '地下鉄[ちかてつ] ／ 5:00〜12:30', a: '地下鉄[ちかてつ] は 　 {５時|ごじ} から 　 {１２時半|じゅうにじはん} まで です 。' },
        { q: '銀行[ぎんこう] ／ 8:30〜5:00', a: '銀行[ぎんこう] は 　 {８時半|はちじはん} から 　 {５時|ごじ} まで です 。' },
        { q: '日本語[にほんご] の 授業[じゅぎょう] ／ 7:00〜9:00', a: '日本語[にほんご] の 授業[じゅぎょう] は 　 {７時|しちじ} から 　 {９時|くじ} まで です 。' },
        { q: 'デパート ／ 10:00〜7:00', a: 'デパート は 　 {１０時|じゅうじ} から 　 {７時|しちじ} まで です 。' }
      ]
    },
    {
      id: 'e9-jikan', src: 'book', page: 27, type: 'reveal', g: '9-5', title: '何時間 ／ どのくらい',
      lead: 'Posez la question et répondez avec l’indication.',
      items: [
        { q: '毎日[まいにち] ／ 何時間[なんじかん] ／ ねます=ねる （11:00〜7:00）', a: '毎日[まいにち] 　 何時間[なんじかん] 　 ねます=ねる か 。 ── {８時間|はちじかん} 　 ねます=ねる 。' },
        { q: 'うち → 駅[えき] ／ どのくらい （{１５分|じゅうごふん}）', a: 'うち から 　 駅[えき] まで 、 どのくらい です か 。 ── {１５分|じゅうごふん} ぐらい です 。' },
        { q: 'ロンドン と 　 東京[とうきょう] の 時差[じさ] ／ どのくらい （{８時間|はちじかん}）', a: 'ロンドン と 　 東京[とうきょう] の 時差[じさ] は 　 どのくらい です か 。 ── {８時間|はちじかん} ぐらい です 。' },
        { q: '日本語[にほんご] の 授業[じゅぎょう] ／ 何時間[なんじかん]', a: '日本語[にほんご] の 授業[じゅぎょう] は 　 何時間[なんじかん] です か 。 ── {２時間|にじかん} です 。', open: true },
        { q: '東京[とうきょう] → 大阪[おおさか] ／ 新幹線[しんかんせん] ／ どのくらい （{３時間|さんじかん}）', a: '東京[とうきょう] から 　 大阪[おおさか] まで 　 新幹線[しんかんせん] で 　 どのくらい です か 。 ── {３時間|さんじかん} ぐらい です 。' }
      ],
      note: 'Valeurs du manuel. Le décalage Londres–Tokyo est de 8 h en été et 9 h en hiver ; le shinkansen Tokyo–Osaka met aujourd’hui environ 2 h 30 (de mémoire, à vérifier).'
    },
    {
      id: 'e9-mashita', src: 'book', page: 28, type: 'reveal', g: '9-1', img: 'l9-verbes', title: 'VERBE ました',
      lead: 'Mettez le verbe du dessin au passé.',
      items: [
        { q: '父[ちち] は 　 新聞[しんぶん] を 　 ＿ 。', a: 'よみました=読む', ex: true },
        { q: '絵[え] を 　 ＿ 。', a: 'みました=見る' }, { q: 'ラジオ を 　 ＿ 。', a: 'ききました=聞く' },
        { q: '手紙[てがみ] を 　 ＿ 。', a: 'かきました=書く' }, { q: 'すし を 　 ＿ 。', a: 'たべました=食べる' },
        { q: 'コーヒー を 　 ＿ 。', a: 'のみました=飲む' }, { q: 'ジョギング を 　 ＿ 。', a: 'しました=する' }
      ]
    },
    {
      id: 'e9-masendeshita', src: 'book', page: 28, type: 'reveal', g: '9-1', img: 'l9-verbes-neg', title: 'VERBE ませんでした',
      lead: 'Même verbes, au passé négatif.',
      items: [
        { q: '母[はは] は 　 新聞[しんぶん] を 　 ＿ 。', a: 'よみませんでした=読む', ex: true },
        { q: 'テレビ を 　 ＿ 。', a: 'みませんでした=見る' }, { q: '音楽[おんがく] を 　 ＿ 。', a: 'ききませんでした=聞く' },
        { q: '日記[にっき] を 　 ＿ 。', a: 'かきませんでした=書く' }, { q: '肉[にく] を 　 ＿ 。', a: 'たべませんでした=食べる' },
        { q: 'ワイン を 　 ＿ 。', a: 'のみませんでした=飲む' }, { q: 'スポーツ を 　 ＿ 。', a: 'しませんでした=する' }
      ]
    },
    {
      id: 'e9-mashitaka', src: 'book', page: 29, type: 'reveal', g: '9-1', title: 'VERBE ましたか',
      lead: 'Répondez selon l’indication : ○ はい ／ × いいえ.',
      items: [
        { q: '日曜日[にちようび] に 　 テニス を 　 しました=する か 。（× サッカー）', a: 'いいえ 、 しませんでした=する 。 サッカー を 　 しました=する 。' },
        { q: '学校[がっこう] まで 　 歩[ある]いて 　 行[い]きました=行く か 。（○）', a: 'はい 、 歩[ある]いて 　 行[い]きました=行く 。' },
        { q: '東京[とうきょう] から 　 大阪[おおさか] まで 　 飛行機[ひこうき] で 　 来[き]ました=来る か 。（× 新幹線[しんかんせん]）', a: 'いいえ 、 来[き]ませんでした=来る 。 新幹線[しんかんせん] で 　 来[き]ました=来る 。' },
        { q: 'この 映画[えいが] を 　 見[み]ました=見る か 。（○）', a: 'はい 、 見[み]ました=見る 。' },
        { q: '昨日[きのう] 、 {５時|ごじ} まで 　 働[はたら]きました=働く か 。（○）', a: 'はい 、 働[はたら]きました=働く 。' },
        { q: '{７時|しちじ} に 　 起[お]きました=起きる か 。（× {７時半|しちじはん}）', a: 'いいえ 、 起[お]きませんでした=起きる 。 {７時半|しちじはん} に 　 起[お]きました=起きる 。' }
      ]
    },
    {
      id: 'e9-noru', src: 'book', page: 29, type: 'reveal', g: '9-N', title: 'MOYEN DE TRANSPORT に 乗ります',
      lead: 'Transformez : で 行きます ⇔ に 乗ります.',
      items: [
        { q: '電車[でんしゃ] で 　 スポーツジム へ 　 行[い]きます=行く 。', a: 'スポーツジム まで 　 電車[でんしゃ] に 　 乗[の]ります=乗る 。' },
        { q: 'ニコラ さん は 　 自転車[じてんしゃ] で 　 うち へ 　 来[き]ます=来る 。', a: 'ニコラ さん は 　 うち まで 　 自転車[じてんしゃ] に 　 乗[の]ります=乗る 。' },
        { q: '新幹線[しんかんせん] で 　 東京[とうきょう] から 　 長野[ながの] へ 　 行[い]きます=行く 。', a: '東京[とうきょう] から 　 長野[ながの] まで 　 新幹線[しんかんせん] に 　 乗[の]ります=乗る 。' },
        { q: '駅[えき] から 　 バス で 　 帰[かえ]ります=帰る 。', a: '駅[えき] から 　 バス に 　 乗[の]ります=乗る 。' },
        { q: '学校[がっこう] まで 　 地下鉄[ちかてつ] に 　 乗[の]ります=乗る 。', a: '地下鉄[ちかてつ] で 　 学校[がっこう] へ 　 行[い]きます=行く 。' },
        { q: '駅[えき] から 　 お寺[てら] まで 　 バス に 　 乗[の]ります=乗る 。', a: '駅[えき] から 　 お寺[てら] まで 　 バス で 　 行[い]きます=行く 。' }
      ]
    },
    {
      id: 'e9-nicolas', sec: 'yomu', src: 'book', page: 33, type: 'reveal', g: '9-1', title: 'ニコラさんの日曜日',
      lead: 'Lisez l’emploi du temps de Nicolas, puis répondez au passé.',
      agenda: [['AM 6:30', '起[お]きます'], ['AM 6:30-7:30', 'ジョギング'], ['AM 8:00', '朝[あさ]ごはん'], ['AM 8:30-9:30', '日本語[にほんご]の宿題[しゅくだい]'], ['AM 10:00', 'スーパーで買[か]い物[もの]'], ['AM 12:00', '昼[ひる]ごはん'], ['PM 3:00', 'ビアンカさんと美術館[びじゅつかん]へ'], ['PM 6:00-10:30', 'ヤンさんのうちでパーティー'], ['PM 11:00', 'うちへ帰[かえ]ります'], ['PM 11:30', '寝[ね]ます']],
      items: [
        { q: 'ニコラ さん は 　 何時[なんじ] に 　 起[お]きました=起きる か 。', a: '{６時半|ろくじはん} に 　 起[お]きました=起きる 。' },
        { q: '何時間[なんじかん] 　 ジョギング を 　 しました=する か 。', a: '{１時間|いちじかん} 　 しました=する 。' },
        { q: '何時[なんじ] に 　 スーパー へ 　 行[い]きました=行く か 。', a: '{１０時|じゅうじ} に 　 行[い]きました=行く 。' },
        { q: 'サッカー を 　 しました=する か 。', a: 'いいえ 、 しませんでした=する 。' },
        { q: 'ビアンカ さん と 　 何[なに] を 　 しました=する か 。', a: '美術館[びじゅつかん] へ 　 行[い]きました=行く 。' },
        { q: '日本語[にほんご] を 　 勉強[べんきょう] 　 しました=する か 。', a: 'はい 、 {８時半|はちじはん} から 　 {９時半|くじはん} まで 　 勉強[べんきょう] 　 しました=する 。' },
        { q: '夜[よる] 、 何[なに] を 　 しました=する か 。', a: 'ヤン さん の うち で 　 パーティー を 　 しました=する 。' }
      ]
    },
    {
      id: 'e9-table', sec: 'kaku', src: 'book', page: 34, type: 'table', g: '9-1', title: 'Complétez le tableau',
      lead: 'Une forme est donnée par ligne ; touchez les cases vides pour vérifier les autres.',
      rows: [['書く', -1], ['読む', 0], ['食べる', 1], ['飲む', 3], ['行く', 2], ['見る', 0], ['起きる', 0], ['乗る', 2], ['休む', 1], ['会う', 3], ['ねる', 2], ['する', 1], ['来る', 3], ['働く', 0], ['買う', 2], ['生まれる', 0]]
    },
    {
      id: 'e9-kanji', sec: 'kanji', src: 'book', page: 160, type: 'reveal', title: 'Lisez les kanji',
      lead: 'Lisez la phrase sans furigana ; la case affiche la lecture.', plainQ: true,
      items: [
        { q: '今朝[けさ] 、 バス で 　 会社[かいしゃ] へ 　 行[い]きました 。', a: '今朝[けさ] 、 バス で 　 会社[かいしゃ] へ 　 行[い]きました 。' },
        { q: '午前[ごぜん]{８時半|はちじはん} に 　 入口[いりぐち] に 　 来[き]て ください 。', a: '午前[ごぜん]{８時半|はちじはん} に 　 入口[いりぐち] に 　 来[き]て ください 。' },
        { q: '今[いま] 、 何時[なんじ] です か 。 … 午後[ごご]{３時４５分|さんじよんじゅうごふん} です 。', a: '今[いま] 、 何時[なんじ] です か 。 … 午後[ごご]{３時４５分|さんじよんじゅうごふん} です 。' },
        { q: '昼[ひる]ごはん の 後[あと] 、 歯[は] を 　 みがきます 。', a: '昼[ひる]ごはん の 後[あと] 、 歯[は] を 　 みがきます 。' },
        { q: '毎年[まいとし] 、 夏休[なつやす]み は 、 フランス へ 　 帰[かえ]ります 。', a: '毎年[まいとし] 、 夏休[なつやす]み は 、 フランス へ 　 帰[かえ]ります 。' },
        { q: 'テレビ の 前[まえ] に 、 犬[いぬ] が 　 います 。', a: 'テレビ の 前[まえ] に 、 犬[いぬ] が 　 います 。' },
        { q: '夕[ゆう]ごはん は 、 牛肉[ぎゅうにく] を 　 食[た]べました 。', a: '夕[ゆう]ごはん は 、 牛肉[ぎゅうにく] を 　 食[た]べました 。' }
      ]
    },

    // ——— nouveaux ———
    { id: 'n9-conj', src: 'new', type: 'conj', g: '9-1', title: 'Conjugueur présent / passé', lead: 'Les 18 verbes vus jusqu’ici, aux formes ます, ません, ました, ませんでした.' },
    {
      id: 'n9-sprint', src: 'new', type: 'quiz', title: 'Sprint : に・から・まで・ごろ・ぐらい', lead: 'Une phrase, un mot manquant.', shuffle: true,
      items: [
        { q: '{７時|しちじ} ＿ 　 起[お]きます=起きる 。', o: ['に', 'を', 'で', 'が'], a: 'に', g: '9-2' },
        { q: '{９時|くじ} ＿ 　 {５時|ごじ} まで 　 働[はたら]きます=働く 。', o: ['から', 'まで', 'に', 'で'], a: 'から', g: '9-4' },
        { q: 'うち から 　 駅[えき] ＿ 、 {１５分|じゅうごふん} ぐらい です 。', o: ['まで', 'から', 'に', 'へ'], a: 'まで', g: '9-4' },
        { q: '学校[がっこう] まで 　 バス ＿ 　 乗[の]ります=乗る 。', o: ['に', 'で', 'を', 'が'], a: 'に', g: '9-N' },
        { q: '学校[がっこう] まで 　 自転車[じてんしゃ] ＿ 　 行[い]きます=行く 。', o: ['で', 'に', 'を', 'が'], a: 'で', g: '9-N' },
        { q: '何時[なんじ] ＿ 　 寝[ね]ます=ねる か 。', o: ['に', 'で', 'を', 'から'], a: 'に', g: '9-2' },
        { q: '{１９８０年|せんきゅうひゃくはちじゅうねん} ＿ 　 生[う]まれました=生まれる 。', o: ['に', 'で', 'を', 'まで'], a: 'に', g: '9-2' },
        { q: '仕事[しごと] ＿ 　 どうですか 。', o: ['は', 'を', 'に', 'で'], a: 'は', g: '9-7' },
        { q: '{８時|はちじ} ＿ 　 帰[かえ]りました=帰る 。（vers 8 h）', o: ['ごろ', 'ぐらい', 'まで', 'から'], a: 'ごろ', g: '9-3' },
        { q: '東京[とうきょう] から 　 大阪[おおさか] まで 　 {３時間|さんじかん} ＿ 　 です 。（environ）', o: ['ぐらい', 'ごろ', 'に', 'から'], a: 'ぐらい', g: '9-5' },
        { q: '土曜日[どようび] 、 友達[ともだち] ＿ 　 会[あ]いました=会う 。', o: ['に', 'を', 'で', 'へ'], a: 'に', g: '9-1' },
        { q: '日本語[にほんご] を 　 勉強[べんきょう] ＿ 。', o: ['しました=する', 'ありました=ある', 'いました=いる', 'きました=来る'], a: 'しました=する', g: '9-6' }
      ]
    },
    {
      id: 'n9-order', src: 'new', type: 'order', title: 'Remettez la phrase en ordre', lead: 'Touchez les morceaux dans l’ordre.',
      items: [
        { c: ['昨日[きのう]、', 'うちで', 'ホラー映画[えいが]を', '見[み]ました。'], ok: [[0, 1, 2, 3]], fr: 'Hier, j’ai regardé un film d’horreur à la maison.' },
        { c: ['毎日[まいにち]', '１０時から', '７時まで', '働[はたら]きます。'], ok: [[0, 1, 2, 3]], fr: 'Je travaille tous les jours de 10 h à 19 h.' },
        { c: ['うちから', '水族館[すいぞくかん]まで、', 'バスで', '５分くらいです。'], ok: [[0, 1, 2, 3]], fr: 'De chez moi à l’aquarium, environ 5 minutes en bus.' },
        { c: ['何時[なんじ]に', 'うちへ', '帰[かえ]りましたか。'], ok: [[0, 1, 2], [1, 0, 2]], fr: 'À quelle heure êtes-vous rentré ?' },
        { c: ['今朝[けさ]、', '朝[あさ]ごはんを', '食[た]べませんでした。'], ok: [[0, 1, 2]], fr: 'Ce matin, je n’ai pas pris de petit déjeuner.' },
        { c: ['東京[とうきょう]から', '広島[ひろしま]まで', '新幹線[しんかんせん]に', '乗[の]ります。'], ok: [[0, 1, 2, 3]], fr: 'Je prends le shinkansen de Tokyo à Hiroshima.' }
      ]
    }
  ],

  kanji: [
    { k: '今', bu: '𠆢', ant: '昔', kun: 'いま', on: 'コン', fr: 'maintenant', ex: [['今日[きょう]', 'aujourd’hui'], ['今年[ことし]', 'cette année']] },
    { k: '何', bu: '亻', kun: 'なに・なん', on: 'カ', fr: 'quoi', ex: [['何時[なんじ]', 'quelle heure'], ['何人[なんにん]', 'combien de personnes']] },
    { k: '時', bu: '日', kun: 'とき', on: 'ジ', fr: 'heure, temps', ex: [['時間[じかん]', 'durée, heure'], ['時代[じだい]', 'époque']] },
    { k: '分', bu: '刀', kun: 'わ(かる)・わ(ける)', on: 'ブン・フン', fr: 'minute, partager', ex: [['半分[はんぶん]', 'moitié'], ['分[わ]かる', 'comprendre']] },
    { k: '午', bu: '十', kun: '', on: 'ゴ', fr: 'midi', ex: [['午前[ごぜん]', 'matin'], ['正午[しょうご]', 'midi pile']] },
    { k: '前', bu: '刂', ant: '後', kun: 'まえ', on: 'ゼン', fr: 'devant, avant', ex: [['名前[なまえ]', 'nom'], ['前日[ぜんじつ]', 'la veille']] },
    { k: '後', bu: '彳', ant: '前', kun: 'うし(ろ)・あと', on: 'ゴ・コウ', fr: 'derrière, après', ex: [['後[うし]ろ', 'derrière'], ['食後[しょくご]', 'après le repas']] },
    { k: '半', bu: '十', kun: 'なか(ば)', on: 'ハン', fr: 'moitié', ex: [['半分[はんぶん]', 'moitié'], ['半年[はんとし]', 'six mois']] },
    { k: '朝', bu: '月', ant: '夕', kun: 'あさ', on: 'チョウ', fr: 'matin', ex: [['朝[あさ]ご飯[はん]', 'petit déjeuner'], ['今朝[けさ]', 'ce matin']] },
    { k: '夕', bu: '夕', ant: '朝', kun: 'ゆう', on: 'セキ', fr: 'soir', ex: [['夕方[ゆうがた]', 'fin d’après-midi'], ['七夕[たなばた]', 'fête de Tanabata']] },
    { k: '昼', bu: '日', ant: '夜', kun: 'ひる', on: 'チュウ', fr: 'midi, journée', ex: [['昼休[ひるやす]み', 'pause de midi'], ['昼食[ちゅうしょく]', 'déjeuner']] },
    { k: '夜', bu: '夕', ant: '昼', kun: 'よる・よ', on: 'ヤ', fr: 'nuit', ex: [['夜中[よなか]', 'milieu de la nuit'], ['今夜[こんや]', 'ce soir']] },
    { k: '年', bu: '干', kun: 'とし', on: 'ネン', fr: 'année', ex: [['来年[らいねん]', 'l’an prochain'], ['今年[ことし]', 'cette année']] }
  ],
  kanjiVerbs: []
};

/* mots courants des exercices 8-9 (hors listes de vocabulaire) */
window.DICT.push(
  { k: '今[いま]', r: 'いま', fr: 'maintenant', c: 'temps', g: '9-H' },
  { k: '日本語[にほんご]', r: 'にほんご', fr: 'langue japonaise', c: 'nom', l: 1 },
  { k: 'ノート', r: 'ノート', fr: 'cahier', c: 'nom', l: 2 },
  { k: 'えんぴつ', r: 'えんぴつ', fr: 'crayon', c: 'nom', l: 2 },
  { k: 'はさみ', r: 'はさみ', fr: 'ciseaux', c: 'nom' },
  { k: 'けしゴム', r: 'けしゴム', fr: 'gomme', c: 'nom' },
  { k: 'フォーク', r: 'フォーク', fr: 'fourchette', c: 'nom' },
  { k: 'へや', r: 'へや', fr: 'chambre, pièce', c: 'lieu', alt: ['部屋'] },
  { k: 'たな', r: 'たな', fr: 'étagère', c: 'nom', alt: ['棚'] },
  { k: 'みかん', r: 'みかん', fr: 'mandarine', c: 'nom', l: 4 },
  { k: 'くつした', r: 'くつした', fr: 'chaussette', c: 'nom', alt: ['靴下'] },
  { k: 'おさら', r: 'おさら', fr: 'assiette', c: 'nom', alt: ['お皿'] },
  { k: 'トルコ', r: 'トルコ', fr: 'Turquie', c: 'pays' },
  { k: 'ラグビー', r: 'ラグビー', fr: 'rugby', c: 'sport' },
  { k: '月曜日[げつようび]', r: 'げつようび', fr: 'lundi', c: 'temps' },
  { k: '火曜日[かようび]', r: 'かようび', fr: 'mardi', c: 'temps' },
  { k: '水曜日[すいようび]', r: 'すいようび', fr: 'mercredi', c: 'temps' },
  { k: '木曜日[もくようび]', r: 'もくようび', fr: 'jeudi', c: 'temps' },
  { k: '金曜日[きんようび]', r: 'きんようび', fr: 'vendredi', c: 'temps' },
  { k: 'あなた', r: 'あなた', fr: 'vous, tu', c: 'pronom', l: 1 },
  { k: 'パンダ', r: 'パンダ', fr: 'panda', c: 'animal' },
  { k: 'ドア', r: 'ドア', fr: 'porte', c: 'nom' },
  { k: 'クラス', r: 'クラス', fr: 'classe', c: 'nom' },
  { k: 'それ', r: 'それ', fr: 'cela', c: 'démonstratif', l: 3 },
  { k: '新聞[しんぶん]', r: 'しんぶん', fr: 'journal', c: 'nom', l: 2 },
  { k: '歩[ある]いて', r: 'あるいて', fr: 'à pied (en marchant)', c: 'expression', g: 'f5' },
  { k: '長野[ながの]', r: 'ながの', fr: 'Nagano', c: 'lieu' },
  { k: '人[ひと]', r: 'ひと', fr: 'personne', c: 'personne' },
  { k: '男[おとこ]', r: 'おとこ', fr: 'homme', c: 'personne' },
  { k: '美術館[びじゅつかん]', r: 'びじゅつかん', fr: 'musée d’art', c: 'lieu' },
  { k: 'ヤン', r: 'ヤン', fr: 'Yann (prénom)', c: 'nom propre' },
  { k: '絵[え]', r: 'え', fr: 'tableau, dessin', c: 'nom' },
  { k: '事務室[じむしつ]', r: 'じむしつ', fr: 'bureau, secrétariat', c: 'lieu' },
  { k: '先週[せんしゅう]', r: 'せんしゅう', fr: 'la semaine dernière', c: 'temps' },
  { k: 'ください', r: 'ください', fr: 's’il vous plaît (donnez-moi)', c: 'expression', l: 4 }
);
