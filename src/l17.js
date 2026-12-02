/* Leçon 17 — 義務・必要 OBLIGATION / NÉCESSITÉ (Manuel débutant II, p.127-138 ; kanji p.190-193) */
(function () {
const V = window.dictAdd([
  // 語彙 p.130
  { k: '危[あぶ]ない', r: 'あぶない', fr: 'dangereux', c: 'adjectif', at: 'i' },
  { k: '安全[あんぜん]', r: 'あんぜん（な）', fr: 'sûr, sans danger', c: 'adjectif', at: 'na', alt: ['あんぜん'] },
  { k: '送[おく]り迎[むか]え', r: 'おくりむかえ', fr: 'accompagner et aller chercher', c: 'nom' },
  { k: 'カード', r: 'カード', fr: 'carte (de crédit)', c: 'objet' },
  { k: '給食[きゅうしょく]', r: 'きゅうしょく', fr: 'repas de la cantine scolaire', c: 'nourriture' },
  { k: 'クラブ', r: 'クラブ', fr: 'club, activité périscolaire', c: 'nom' },
  { k: '現金[げんきん]', r: 'げんきん', fr: 'espèces, argent liquide', c: 'nom' },
  { k: '答[こた]え', r: 'こたえ', fr: 'réponse', c: 'nom' },
  { k: '市役所[しやくしょ]', r: 'しやくしょ', fr: 'mairie', c: 'lieu' },
  { k: '心配[しんぱい]', r: 'しんぱい（な）', fr: 'inquiétude, inquiet', c: 'adjectif', at: 'na', alt: ['しんぱい'] },
  { k: '出[だ]す', r: 'だす', fr: 'sortir (qqch), rendre, déposer', c: 'verbe', grp: 1 },
  { k: '止[と]める', r: 'とめる', fr: 'arrêter, garer', c: 'verbe', grp: 2 },
  { k: '始[はじ]める', r: 'はじめる', fr: 'commencer', c: 'verbe', grp: 2 },
  { k: '早起[はやお]き', r: 'はやおき', fr: 'se lever tôt', c: 'nom' },
  { k: '不動産[ふどうさん]', r: 'ふどうさん', fr: 'immobilier', c: 'nom' },
  { k: '迎[むか]える', r: 'むかえる', fr: 'aller chercher, accueillir', c: 'verbe', grp: 2 },
  { k: '息子[むすこ]', r: 'むすこ', fr: 'fils', c: 'famille' },
  { k: '休[やす]む', r: 'やすむ', fr: 'se reposer, s’absenter', c: 'verbe', grp: 1 },
  { k: '呼[よ]ぶ', r: 'よぶ', fr: 'appeler', c: 'verbe', grp: 1 },
  { k: 'レポート', r: 'レポート', fr: 'rapport, compte rendu', c: 'nom', alt: ['レポ－ト'] }
], 17);
window.dictAdd([
  { k: '広子[ひろこ]', r: 'ひろこ', fr: 'Hiroko (prénom)', c: 'nom propre', extra: true },
  { k: '子供[こども]', r: 'こども', fr: 'enfant', c: 'personne' },
  { k: '払[はら]う', r: 'はらう', fr: 'payer', c: 'verbe', grp: 1 },
  { k: '返[かえ]す', r: 'かえす', fr: 'rendre', c: 'verbe', grp: 1 },
  { k: '取[と]る', r: 'とる', fr: 'prendre', c: 'verbe', grp: 1 },
  { k: '練習[れんしゅう]', r: 'れんしゅう', fr: 'entraînement, exercice', c: 'nom' },
  { k: 'までに', r: 'までに', fr: 'avant, au plus tard', c: 'particule', g: '17-5' },
  { k: 'なりません', r: 'なりません', fr: '(～なければなりません) il faut', c: 'expression', g: '17-4' },
  { k: '待[ま]ち合[あ]わせ', r: 'まちあわせ', fr: 'rendez-vous', c: 'nom' },
  { k: '持[も]って行[い]く', r: 'もっていく', fr: 'emporter', c: 'verbe', grp: 1 },
  { k: 'これから', r: 'これから', fr: 'à partir de maintenant', c: 'adverbe' },
  { k: 'それでは', r: 'それでは', fr: 'bon, alors', c: 'conjonction' },
  { k: '寿司[すし]', r: 'すし', fr: 'sushis', c: 'nourriture' },
  { k: 'カレーライス', r: 'カレーライス', fr: 'riz au curry', c: 'nourriture' },
  { k: 'ソフトクリーム', r: 'ソフトクリーム', fr: 'glace à l’italienne', c: 'nourriture' },
  { k: '料理[りょうり]する', r: 'りょうりする', fr: 'cuisiner', c: 'verbe', grp: 3 },
  { k: '試験[しけん]', r: 'しけん', fr: 'examen', c: 'nom' }
], 17);

window.COURSE[17] = {
  n: 17, color: '#ea5503', bg: '#fde2cd', bookNo: 2, book: 'Manuel débutant II', photo: 'l17-photo', photoCap: 'シーサー · Shīsā, lions gardiens posés sur les toits d’Okinawa', pageRange: [127, 138], kanjiPages: [190, 193], vocabPage: 130,
  title: 'お弁当[べんとう] を 　 作[つく]らなければ なりません 。',
  theme: '義務[ぎむ]・必要[ひつよう]', themeFr: 'Obligation / nécessité',
  objective: '規則[きそく] 、 禁止事項[きんしじこう]が わかる 。 しなければならない こと 、 しなくても いい ことが 確認[かくにん]できる 。',
  objectiveFr: 'Comprendre une règle, une interdiction. Vérifier ce qu’on doit faire ou non.',
  pages: 'Manuel débutant II, p.127-138',
  verbs: ['行く', '買う', '急ぐ', '消す', '料理する', '食べる', '借りる', '取る', '待つ', '払う', '立つ', '出す', '話す', '入る', '出る', '呼ぶ', '返す', '休む', '終わる', '脱ぐ', 'いる', '会う', 'する', '起きる', '置く', '帰る', '来る', '書く', '泳ぐ', '撮る', '飲む', '吸う', '使う', '止める', '始める', '迎える', '作る'],
  conjForms: ['dict', 'masu', 'nai'], conjFiche: '17-1',
  duel: ['conj', 'sprint', 'vocab'],
  kanjiTitle: '１７課 試験 · p.190-193',
  wordFiche: { 'までに': '17-5', 'なりません': '17-4' },
  vocab: V,

  structures: [
    { pat: 'VERBE［ない］ないでください。', ex: 'ここ で 　 たばこ を 　 吸[す]わないでください 。', g: '17-2' },
    { pat: 'VERBE［ない］なくてもいいです。', ex: '靴[くつ] を 　 ぬがなくても 　 いいです 。', g: '17-3' },
    { pat: 'VERBE［ない］なければなりません。', ex: '毎晩[まいばん] 　 薬[くすり] を 　 飲[の]まなければ 　 なりません 。', g: '17-4' }
  ],

  texts: [
    {
      id: 'kaiwa', label: '会話[かいわ]', fr: 'Conversation', page: 128,
      title: '１７課 　 お弁当[べんとう] を 　 作[つく]らなければ なりません 。',
      roles: ['広子', 'セシル'],
      lines: [
        ['広子', 'フランス は 、 大人[おとな] が 　 子供[こども] を 　 学校[がっこう] へ 　 送[おく]り迎[むか]え 　 しなければ 　 なりません ね 。', 'En France, les adultes doivent accompagner les enfants à l’école et aller les chercher, n’est-ce pas ?'],
        ['セシル', 'はい 、 朝[あさ] 、 一緒[いっしょ]に 学校[がっこう] へ 行[い]って 、 夕方[ゆうがた] 、 迎[むか]え に 行[い]きます=行く 。', 'Oui : le matin on va à l’école ensemble, et en fin d’après-midi on va les chercher.'],
        ['広子', 'へえ 、 そうですか 。 少[すこ]し 　 大変[たいへん] です ね 。', 'Tiens. C’est un peu dur.'],
        ['セシル', 'ええ 、 でも 　 子供[こども] です から 、 心配[しんぱい] です 。', 'Oui, mais ce sont des enfants, on s’inquiète.'],
        ['広子', '日本[にほん] は 、 友達[ともだち] と 一緒[いっしょ]に 　 学校[がっこう] へ 行[い]って 、 帰[かえ]って 来[き]ます=来る 。', 'Au Japon, ils vont à l’école et en reviennent avec leurs copains.'],
        ['セシル', 'そうですか 、 でも 　 危[あぶ]なくないです か 。', 'Ah bon, mais ce n’est pas dangereux ?'],
        ['広子', '安全[あんぜん] です から 、 あまり 　 心配[しんぱい]しなくても 　 いいです 。', 'C’est sûr, on n’a pas trop besoin de s’inquiéter.'],
        ['広子', '時々[ときどき] 、 土曜日[どようび] と 　 日曜日[にちようび] も 　 学校[がっこう] へ 行[い]きます=行く 。', 'Parfois, ils vont aussi à l’école le samedi et le dimanche.'],
        ['セシル', 'どうして です か 。', 'Pourquoi ?'],
        ['広子', 'いろいろな 　 クラブ が 　 あります=ある から 、 週末[しゅうまつ] も 　 練習[れんしゅう] を 　 します=する 。', 'Il y a toutes sortes de clubs, alors ils s’entraînent même le week-end.'],
        ['セシル', 'フランス は 、 水曜日[すいようび] の 午後[ごご] は 、 授業[じゅぎょう] が 　 ありません=ある 。 でも 　 勉強[べんきょう] は 　 しなければ 　 なりません 。', 'En France, il n’y a pas cours le mercredi après-midi. Mais il faut travailler.'],
        ['広子', '私[わたし] の 息子[むすこ] は 、 週末[しゅうまつ] 、 野球[やきゅう] の 　 試合[しあい] が 　 あります=ある 。', 'Mon fils a un match de base-ball le week-end.'],
        ['広子', '朝[あさ] 、 早起[はやお]き を して 、 お弁当[べんとう] を 　 作[つく]らなければ 　 なりません 。', 'Je dois me lever tôt et préparer le bentō.'],
        ['セシル', '平日[へいじつ] も 　 お弁当[べんとう] を 　 作[つく]ります=作る か 。', 'Vous préparez aussi un bentō en semaine ?'],
        ['広子', 'いいえ 。 平日[へいじつ] は 、 子供[こども] は 　 給食[きゅうしょく] を 　 学校[がっこう] で 　 食[た]べます=食べる から 、 お弁当[べんとう] は 　 作[つく]らなくても 　 いいです 。', 'Non. En semaine, les enfants mangent à la cantine, je n’ai pas besoin de préparer de bentō.']
      ],
      questions: [
        { q: 'フランス で 、 大人[おとな] は 、 何[なに] を しなければ なりません か 。', a: '子供[こども] を 　 学校[がっこう] へ 　 送[おく]り迎[むか]え 　 しなければ なりません 。' },
        { q: '広子[ひろこ] さん は 、 何[なに] を 　 しなくても いいです か 。', a: '平日[へいじつ] は 　 お弁当[べんとう] を 　 作[つく]らなくても 　 いいです 。' }
      ]
    },
    {
      id: 'y1', label: '試験監督', fr: 'Le surveillant d’examen', page: 136, trNote: true,
      title: '試験監督[しけんかんとく]', roles: [],
      lines: [
        ['', 'これから 　 試験[しけん] です 。', 'L’examen va commencer.'],
        ['', '机[つくえ] の 上[うえ] に 、 携帯電話[けいたいでんわ] や 辞書[じしょ] は 　 置[お]かないで 　 ください 。', 'Ne posez ni téléphone ni dictionnaire sur la table.'],
        ['', 'それから 、 ボールペン は 　 使[つか]わないで 　 ください 。', 'Et n’utilisez pas de stylo à bille.'],
        ['', '答[こた]え は 　 えんぴつ で 　 書[か]かなければ 　 なりません 。', 'Les réponses doivent être écrites au crayon.'],
        ['', '消[け]しゴム は 　 使[つか]っても 　 いいです 。', 'Vous pouvez utiliser une gomme.'],
        ['', '話[はな]さないでください 。', 'Ne parlez pas.'],
        ['', '{１１時|じゅういちじ} まで は 　 教室[きょうしつ] に 　 いなければ 　 なりません 。', 'Vous devez rester dans la salle jusqu’à 11 heures.'],
        ['', 'それでは 、 始[はじ]めて 　 ください 。', 'Bien, commencez.']
      ]
    }
  ],

  fiches: [
    {
      id: '17-1', num: '❶', book: 134, title: 'ない形 · la forme en ない',
      body: [
        'Forme négative neutre (～ません est la forme polie).',
        'Groupe 1 : le son [i] devant ます devient [a] + ない (かきます → かかない). Si c’est い seul : <b>わ</b> (かいます → かわない).',
        'Groupe 2 : radical + ない (ねます → ねない, みます → みない).',
        'Groupe 3 : します → しない ; きます → <b>こない</b>. (ある → ない.)'
      ],
      ex: [['飲[の]みます → 飲[の]まない', ''], ['呼[よ]びます → 呼[よ]ばない', ''], ['使[つか]います → 使[つか]わない', ''], ['食[た]べます → 食[た]べない ・ 起[お]きます → 起[お]きない', ''], ['します → しない ・ 来[き]ます → 来[こ]ない', '']]
    },
    { id: '17-2', num: '❷', book: 135, title: 'VERBE［ない］＋ないでください。', body: ['Pour demander de ne pas faire quelque chose.'], ex: [['教室[きょうしつ] で 　 お弁当[べんとう] を 　 食[た]べないでください 。', 'Ne mangez pas dans la salle de cours, s’il vous plaît.'], ['写真[しゃしん] を 　 撮[と]らないでください 。', 'Ne prenez pas de photos.']] },
    { id: '17-3', num: '❸', book: 135, title: 'VERBE［ない］＋なくても いいです。', body: ['Ce n’est pas obligatoire : « vous n’êtes pas obligé de… ».'], ex: [['はし で 　 食[た]べなくてもいいです 。', 'Vous n’êtes pas obligé de manger avec des baguettes.'], ['薬[くすり] を 　 飲[の]まなくてもいいです 。', 'Vous n’êtes pas obligé de prendre des médicaments.']] },
    { id: '17-4', num: '❹', book: 135, title: 'VERBE［ない］＋なければ なりません。', body: ['Obligation, nécessité : « il faut, je dois ». Le sens est affirmatif malgré la forme négative.', 'Réponse négative : ～なくてもいいです.'], ex: [['宿題[しゅくだい] を 　 しなければなりません 。', 'Je dois faire mes devoirs.'], ['辞書[じしょ] を 　 買[か]わなければなりません 。', 'Je dois acheter un dictionnaire.']] },
    { id: '17-5', num: '❺', book: 135, title: 'TEMPS ＋ までに ＋ VERBE', body: ['<b>まで</b> : jusqu’à. <b>までに</b> : avant, au plus tard (limite pour accomplir l’action).'], ex: [['火曜日[かようび] までに 　 レポート を 　 書[か]かなければなりません 。', 'Je dois écrire le rapport avant mardi.'], ['{３時|さんじ} までに 　 駅[えき] に 　 行[い]かなければなりません 。', 'Je dois être à la gare avant 3 heures.']] }
  ],

  vocabGroups: [['all', 'Vocabulaire (p.130)', e => V.includes(e.base)]],

  exercises: [
    {
      id: 'e17-intrus', src: 'book', page: 130, type: 'intrus', title: 'Cherchez l’intrus', lead: 'Touchez le mot qui ne va pas avec les autres.',
      items: [
        { words: ['危ない', '心配', '息子', '安全'], a: 2, why: 'Les autres décrivent un état (sécurité, inquiétude).' },
        { words: ['市役所', '不動産', '学校', '給食'], a: 3, why: 'Les autres sont des lieux ou organismes.' },
        { words: ['クラブ', '現金', 'おつり', 'カード'], a: 0, why: 'Les autres concernent le paiement.' }
      ]
    },
    { id: 'e17-relie', src: 'book', page: 130, type: 'match', title: 'Reliez les groupes de mots au verbe', lead: 'Formez des expressions correctes.', big: true, pairs: [['会社[かいしゃ]を', '休[やす]みます'], ['カードで', '払[はら]います'], ['車[くるま]を', '止[と]めます'], ['レポートを', '出[だ]します']] },
    {
      id: 'e17-naide', src: 'book', page: 132, type: 'reveal', g: '17-2', title: 'VERBE［ない］ないでください', lead: 'Demandez de ne pas le faire.',
      items: [
        { q: 'たばこ を 　 吸[す]います 。', a: 'たばこ を 　 吸[す]わないでください 。', ex: true },
        { q: '車[くるま] を 　 止[と]めます 。', a: '車[くるま] を 　 止[と]めないでください 。' }, { q: 'お酒[さけ] を 　 飲[の]みます 。', a: 'お酒[さけ] を 　 飲[の]まないでください 。' },
        { q: '中[なか] に 　 入[はい]ります 。', a: '中[なか] に 　 入[はい]らないでください 。' }, { q: '写真[しゃしん] を 　 撮[と]ります 。', a: '写真[しゃしん] を 　 撮[と]らないでください 。' },
        { q: '携帯電話[けいたいでんわ] を 　 使[つか]います 。', a: '携帯電話[けいたいでんわ] を 　 使[つか]わないでください 。' }, { q: 'ここ で 　 サッカー を 　 します 。', a: 'ここ で 　 サッカー を 　 しないでください 。' }
      ]
    },
    {
      id: 'e17-nakutemo', src: 'book', page: 132, type: 'reveal', g: '17-3', title: 'VERBE［ない］なくてもいいです', lead: 'Dites que ce n’est pas obligatoire.',
      items: [
        { q: '靴[くつ] を 　 脱[ぬ]ぎません 。', a: '靴[くつ] を 　 脱[ぬ]がなくてもいいです 。', ex: true },
        { q: '来週[らいしゅう] 、 病院[びょういん] へ 　 行[い]きません 。', a: '来週[らいしゅう] 、 病院[びょういん] へ 　 行[い]かなくてもいいです 。' },
        { q: 'ネクタイ を 　 しません 。', a: 'ネクタイ を 　 しなくてもいいです 。' },
        { q: '学校[がっこう] へ 　 来[き]ません 。', a: '学校[がっこう] へ 　 来[こ]なくてもいいです 。' },
        { q: 'レポート を 　 出[だ]しません 。', a: 'レポート を 　 出[だ]さなくてもいいです 。' },
        { q: '今夜[こんや] は 　 食事[しょくじ] を 　 作[つく]りません 。', a: '今夜[こんや] は 　 食事[しょくじ] を 　 作[つく]らなくてもいいです 。' },
        { q: '薬[くすり] を 　 飲[の]みません 。', a: '薬[くすり] を 　 飲[の]まなくてもいいです 。' }
      ]
    },
    {
      id: 'e17-nakereba', src: 'book', page: 133, type: 'reveal', g: '17-4', title: 'VERBE［ない］なければなりません', lead: 'Posez la question, répondez selon l’indication.',
      items: [
        { q: '現金[げんきん] で 　 払[はら]います 。 （ はい ）', a: '現金[げんきん] で 　 払[はら]わなければ 　 なりません か 。 ── はい 、 現金[げんきん] で 　 払[はら]わなければ 　 なりません 。', ex: true },
        { q: '宿題[しゅくだい] を 　 出[だ]します 。 （ いいえ ）', a: '宿題[しゅくだい] を 　 出[だ]さなければ 　 なりません か 。 ── いいえ 、 出[だ]さなくても 　 いいです 。', ex: true },
        { q: '野菜[やさい] を 　 食[た]べます 。 （ はい ）', a: '野菜[やさい] を 　 食[た]べなければ なりません か 。 ── はい 、 食[た]べなければ なりません 。' },
        { q: '駅[えき] へ 　 友達[ともだち] を 　 迎[むか]え に 　 行[い]きます 。 （ いいえ ）', a: '… 迎[むか]え に 　 行[い]かなければ なりません か 。 ── いいえ 、 行[い]かなくても いいです 。' },
        { q: '来週[らいしゅう] の 　 金曜日[きんようび] までに 　 本[ほん] を 　 返[かえ]します 。 （ はい ）', a: '… 返[かえ]さなければ なりません か 。 ── はい 、 返[かえ]さなければ なりません 。' },
        { q: 'テスト で 　 ボールペン を 　 使[つか]います 。 （ いいえ ）', a: '… 使[つか]わなければ なりません か 。 ── いいえ 、 使[つか]わなくても いいです 。' },
        { q: '予約[よやく] を 　 します 。 （ はい ）', a: '予約[よやく] を 　 しなければ なりません か 。 ── はい 、 しなければ なりません 。' },
        { q: 'カード で 　 払[はら]います 。 （ いいえ ）', a: 'カード で 　 払[はら]わなければ なりません か 。 ── いいえ 、 払[はら]わなくても いいです 。' }
      ]
    },
    {
      id: 'e17-hashi', src: 'book', page: 133, type: 'match', title: '箸で食べなければなりませんか', lead: 'Reliez le plat et la consigne.', big: true,
      pairs: [['寿司[すし]', '手[て]で食[た]べてもいいです。'], ['カレーライス', 'スプーンで食[た]べてください。'], ['スパゲッティー', 'フォークで食[た]べてください。'], ['ソフトクリーム', '箸[はし]は使[つか]いません。']]
    },
    {
      id: 'e17-kaku1', sec: 'kaku', src: 'book', page: 137, type: 'reveal', title: 'Écrivons : ない et て', lead: 'Complétez les deux formes.',
      items: [
        { q: '送[おく]ります ： この 手紙[てがみ] は どこ へ （ ＿ ）なければ なりません か 。 ── 不動産会社[ふどうさんがいしゃ] へ （ ＿ ）ください 。', a: '送[おく]ら ・ 送[おく]って', ex: true },
        { q: '持[も]って行[い]きます ： パスポート を （ ＿ ）なければ … 。 ── いいえ 、 （ ＿ ）なくてもいいです 。', a: '持[も]って行[い]か ・ 持[も]って行[い]か' },
        { q: '飲[の]みます ： この 薬[くすり] は 、 朝[あさ] 、 昼[ひる] 、 晩[ばん] （ ＿ ）なければ … 。 ── いいえ 、 昼[ひる] は （ ＿ ）なくてもいいです 。', a: '飲[の]ま ・ 飲[の]ま' },
        { q: '急[いそ]ぎます ： （ ＿ ）なければ … 。 ── いいえ 、 時間[じかん] が ありますから 、 （ ＿ ）なくてもいいです 。', a: '急[いそ]が ・ 急[いそ]が' },
        { q: '来[き]ます ： 明日[あした] も 市役所[しやくしょ] へ （ ＿ ）なければ … 。 ── 明日[あした] は （ ＿ ）なくてもいいです 。', a: '来[こ] ・ 来[こ]' },
        { q: 'します ： 駅[えき] で 待[ま]ち合[あ]わせ を （ ＿ ）なければ … 。 ── はい 、 駅[えき] で 待[ま]ち合[あ]わせ を （ ＿ ）ください 。', a: 'し ・ して' }
      ]
    },
    {
      id: 'e17-kaku2', sec: 'kaku', src: 'book', page: 138, type: 'quiz', g: '17-1', title: 'Groupe du verbe et forme ない', lead: 'Classez le verbe ; la forme ない s’affiche après la réponse.', shuffle: true,
      items: [['行[い]きます', 1, '行[い]かない'], ['買[か]います', 1, '買[か]わない'], ['急[いそ]ぎます', 1, '急[いそ]がない'], ['消[け]します', 1, '消[け]さない'], ['料理[りょうり]します', 3, '料理[りょうり]しない'], ['食[た]べます', 2, '食[た]べない'], ['借[か]ります', 2, '借[か]りない'], ['取[と]ります', 1, '取[と]らない'], ['待[ま]ちます', 1, '待[ま]たない'], ['払[はら]います', 1, '払[はら]わない'], ['立[た]ちます', 1, '立[た]たない'], ['出[だ]します', 1, '出[だ]さない'], ['話[はな]します', 1, '話[はな]さない'], ['入[はい]ります', 1, '入[はい]らない'], ['出[で]ます', 2, '出[で]ない'], ['呼[よ]びます', 1, '呼[よ]ばない'], ['返[かえ]します', 1, '返[かえ]さない'], ['休[やす]みます', 1, '休[やす]まない'], ['終[おわ]ります', 1, '終[おわ]らない'], ['脱[ぬ]ぎます', 1, '脱[ぬ]がない'], ['います', 2, 'いない'], ['会[あ]います', 1, '会[あ]わない'], ['します', 3, 'しない'], ['起[お]きます', 2, '起[お]きない'], ['置[お]きます', 1, '置[お]かない'], ['帰[かえ]ります', 1, '帰[かえ]らない'], ['来[き]ます', 3, '来[こ]ない'], ['書[か]きます', 1, '書[か]かない'], ['泳[およ]ぎます', 1, '泳[およ]がない'], ['撮[と]ります', 1, '撮[と]らない'], ['飲[の]みます', 1, '飲[の]まない'], ['吸[す]います', 1, '吸[す]わない']]
        .map(([q, g, n]) => ({ q, o: ['groupe I', 'groupe II', 'groupe III'], a: ['groupe I', 'groupe II', 'groupe III'][g - 1], why: 'forme ない : ' + n.replace(/\[[^\]]*\]/g, '') }))
    },

    // ——— 漢字 ———
    { id: 'e17-k1', sec: 'kanji', src: 'book', page: 192, type: 'match', title: 'Mots en kanji', lead: 'Reliez le mot et sa traduction.', big: true, pairs: [['問題', 'question'], ['答え', 'réponse'], ['名字', 'nom de famille'], ['正午', 'midi'], ['長所', 'qualité'], ['作家', 'auteur']] },
    {
      id: 'e17-k2', sec: 'kanji', src: 'book', page: 192, type: 'reveal', title: 'Écrivez la prononciation', lead: 'Masquez les furigana (ふりがな) avant de commencer.', plainQ: true,
      items: [
        { q: '日本語[にほんご] の 　 試験[しけん] を 　 始[はじ]めます 。', a: 'にほんご ・ しけん ・ はじ' }, { q: 'まず 、 問題[もんだい] 　 用紙[ようし] に 、 名前[なまえ] を 　 書[か]きます 。', a: 'もんだい ・ なまえ' },
        { q: '正[ただ]しい 　 答[こた]え を 　 言[い]います 。', a: 'ただ ・ こた ・ い' }, { q: '夏休[なつやす]み について 　 作文[さくぶん]してください 。', a: 'なつやす ・ さくぶん' },
        { q: '会社[かいしゃ] は 、 何時[なんじ] に 　 終[お]わります か 。', a: 'かいしゃ ・ なんじ ・ お' }
      ]
    },
    { id: 'e17-k3', sec: 'kanji', src: 'book', page: 192, type: 'reveal', title: 'Addition de kanji', lead: 'Quel kanji obtient-on ?', plainQ: true, items: [['竹 ＋ 合', '答'], ['言 ＋ 式', '試'], ['糸 ＋ 冬', '終'], ['女 ＋ 台', '始']].map(([q, a]) => ({ q, a })) },
    { id: 'e17-k4', sec: 'kanji', src: 'book', page: 193, type: 'reveal', title: 'Écrivez en kanji', lead: 'Un élève écrit au tableau.', plainQ: true, items: [['わだい', '話題'], ['さっか', '作家'], ['たいけん', '体験'], ['しょうがつ', '正月'], ['もじ', '文字'], ['しゅうてん', '終点'], ['（ぶんがく）の（もんだい）は、得意です。', '文学 ・ 問題'], ['（しょうご）に（がっこう）が（おわります）。', '正午 ・ 学校 ・ 終わります'], ['（はじめ）の（もじ）は、「あ」です。', '始め ・ 文字']].map(([q, a]) => ({ q, a })) },

    // ——— nouveaux ———
    { id: 'n17-conj', src: 'new', type: 'conj', title: 'Former la forme ない', lead: 'Pièges : 買う → 買わない, 来る → 来ない (こない), ある → ない.' },
    {
      id: 'n17-sprint', src: 'new', type: 'quiz', title: 'Sprint : ないで, なくてもいい, なければ', lead: 'Une phrase, un mot manquant.', shuffle: true,
      items: [
        { q: 'ここ で 　 たばこ を 　 ＿ 　 ください 。', o: ['吸[す]わないで', '吸[す]いないで', '吸[す]あないで', '吸[す]わなくて'], a: '吸[す]わないで', g: '17-2' },
        { q: '靴[くつ] を 　 ＿ 　 いいです 。', o: ['ぬがなくても', 'ぬがないでも', 'ぬかなくても', 'ぬぎなくても'], a: 'ぬがなくても', g: '17-3' },
        { q: '毎晩[まいばん] 　 薬[くすり] を 　 ＿ 　 なりません 。', o: ['飲[の]まなければ', '飲[の]まないで', '飲[の]みなければ', '飲[の]まなくても'], a: '飲[の]まなければ', g: '17-4' },
        { q: '明日[あした] は 　 学校[がっこう] へ 　 ＿ 　 いいです 。', o: ['来[こ]なくても', '来[き]なくても', '来[く]なくても', '来[こ]ないでも'], a: '来[こ]なくても', g: '17-1' },
        { q: '辞書[じしょ] を 　 ＿ 　 なりません 。', o: ['買[か]わなければ', '買[か]あなければ', '買[か]いなければ', '買[か]わないで'], a: '買[か]わなければ', g: '17-1' },
        { q: '火曜日[かようび] ＿ 　 レポート を 　 出[だ]さなければ なりません 。', o: ['までに', 'まで', 'から', 'で'], a: 'までに', g: '17-5' },
        { q: '{１１時|じゅういちじ} ＿ 　 教室[きょうしつ] に 　 いなければ なりません 。', o: ['まで', 'までに', 'から', 'に'], a: 'まで', g: '17-5' },
        { q: '予約[よやく] を 　 しなければ なりません か 。 … いいえ 、 ＿ 。', o: ['しなくてもいいです', 'しないでください', 'してはいけません', 'しなければなりません'], a: 'しなくてもいいです', g: '17-4' }
      ]
    },
    { id: 'n17-vocab', src: 'new', type: 'gen', gen: 'vocab', title: 'Que veut dire ce mot ?', lead: 'Mots de la leçon tirés au hasard.' }
  ],

  kanji: [
    { k: '試', bu: '言', kun: 'ため(す)', on: 'シ', fr: 'essayer', ex: [['試験[しけん]', 'examen'], ['試合[しあい]', 'match']] },
    { k: '験', bu: '馬', kun: '', on: 'ケン', fr: 'épreuve', ex: [['試験[しけん]', 'examen'], ['体験[たいけん]', 'expérience vécue']] },
    { k: '問', bu: '口', kun: 'と(う)', on: 'モン', fr: 'question', ex: [['問題[もんだい]', 'question, problème'], ['質問[しつもん]', 'question']] },
    { k: '題', bu: '頁', kun: '', on: 'ダイ', fr: 'sujet, titre', ex: [['問題[もんだい]', 'problème'], ['話題[わだい]', 'sujet de conversation'], ['宿題[しゅくだい]', 'devoirs']] },
    { k: '長', bu: '長', kun: 'なが(い)', on: 'チョウ', fr: 'long ; chef', ex: [['長所[ちょうしょ]', 'qualité'], ['社長[しゃちょう]', 'PDG']] },
    { k: '文', bu: '文', kun: 'ふみ', on: 'ブン・モン', fr: 'texte, phrase', ex: [['作文[さくぶん]', 'rédaction'], ['文学[ぶんがく]', 'littérature']] },
    { k: '字', bu: '子', kun: '', on: 'ジ', fr: 'caractère', ex: [['文字[もじ]', 'caractère, lettre'], ['名字[みょうじ]', 'nom de famille']] },
    { k: '正', bu: '止', kun: 'ただ(しい)', on: 'セイ・ショウ', fr: 'juste, correct', ex: [['正午[しょうご]', 'midi'], ['正月[しょうがつ]', 'Nouvel An']] },
    { k: '作', bu: '亻', kun: 'つく(る)', on: 'サク・サ', fr: 'faire, créer', ex: [['作家[さっか]', 'écrivain'], ['作文[さくぶん]', 'rédaction']] },
    { k: '言', bu: '言', kun: 'い(う)', on: 'ゲン・ゴン', fr: 'dire', ex: [['言葉[ことば]', 'mot, langue']] },
    { k: '始', bu: '女', kun: 'はじ(める)', on: 'シ', fr: 'commencer', ant: '終', ex: [['開始[かいし]', 'début']] },
    { k: '終', bu: '糸', kun: 'お(わる)', on: 'シュウ', fr: 'finir', ant: '始', ex: [['終点[しゅうてん]', 'terminus']] },
    { k: '答', bu: '竹', kun: 'こた(える)', on: 'トウ', fr: 'répondre', ant: '問', ex: [['答[こた]え', 'réponse'], ['回答[かいとう]', 'réponse']] }
  ],
  kanjiVerbs: []
};
})();
