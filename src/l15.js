/* Leçon 15 — 許可・禁止 AUTORISATION / INTERDICTION (Manuel débutant II, p.105-116 ; kanji p.182-185) */
(function () {
const V = window.dictAdd([
  // 語彙 p.108-109
  { k: '秋葉原[あきはばら]', r: 'あきはばら', fr: 'Akihabara (quartier de Tokyo)', c: 'lieu' },
  { k: '浅草[あさくさ]', r: 'あさくさ', fr: 'Asakusa (quartier de Tokyo)', c: 'lieu' },
  { k: 'インターネット', r: 'インターネット', fr: 'internet', c: 'nom', alt: ['インタ－ネット'] },
  { k: '上着[うわぎ]', r: 'うわぎ', fr: 'veste', c: 'vêtement' },
  { k: 'おにぎり', r: 'おにぎり', fr: 'boulette de riz', c: 'nourriture' },
  { k: 'ガム', r: 'ガム', fr: 'chewing-gum', c: 'nourriture' },
  { k: 'キヨスク', r: 'キヨスク', fr: 'kiosque', c: 'lieu' },
  { k: '着物[きもの]', r: 'きもの', fr: 'kimono', c: 'vêtement' },
  { k: '結婚[けっこん]', r: 'けっこん', fr: 'mariage', c: 'nom' },
  { k: 'ジーンズ', r: 'ジーンズ', fr: 'jean', c: 'vêtement' },
  { k: 'スーツ', r: 'スーツ', fr: 'costume', c: 'vêtement' },
  { k: '数学[すうがく]', r: 'すうがく', fr: 'mathématiques', c: 'nom' },
  { k: 'スカーフ', r: 'スカーフ', fr: 'écharpe, foulard', c: 'vêtement' },
  { k: 'スニーカー', r: 'スニーカー', fr: 'baskets', c: 'vêtement' },
  { k: '制服[せいふく]', r: 'せいふく', fr: 'uniforme', c: 'vêtement' },
  { k: '彫刻[ちょうこく]', r: 'ちょうこく', fr: 'sculpture', c: 'nom' },
  { k: 'ティーシャツ', r: 'ティーシャツ', fr: 'T-shirt', c: 'vêtement' },
  { k: '東照宮[とうしょうぐう]', r: 'とうしょうぐう', fr: 'Tōshō-gū (sanctuaire de Tokugawa Ieyasu)', c: 'lieu' },
  { k: '日光[にっこう]', r: 'にっこう', fr: 'Nikkō (ville, Tochigi)', c: 'lieu' },
  { k: '眠[ねむ]り猫[ねこ]', r: 'ねむりねこ', fr: 'le chat endormi (sculpture, trésor national)', c: 'nom' },
  { k: 'パンフレット', r: 'パンフレット', fr: 'brochure, dépliant', c: 'objet' },
  { k: 'ブーツ', r: 'ブーツ', fr: 'bottes', c: 'vêtement' },
  { k: 'ベルト', r: 'ベルト', fr: 'ceinture', c: 'vêtement' },
  { k: 'ヘルメット', r: 'ヘルメット', fr: 'casque', c: 'vêtement' },
  { k: 'ベレー', r: 'ベレー（ぼう）', fr: 'béret', c: 'vêtement', alt: ['ベレー帽', 'ベレーぼう'] },
  { k: '法律[ほうりつ]', r: 'ほうりつ', fr: 'loi, droit', c: 'nom' },
  { k: 'メール', r: 'メール', fr: 'courriel', c: 'nom', alt: ['メ－ル'] },
  { k: '眼鏡[めがね]', r: 'めがね', fr: 'lunettes', c: 'objet', alt: ['めがね'] },
  { k: 'ランドセル', r: 'ランドセル', fr: 'cartable (d’écolier)', c: 'objet' },
  { k: '旅行代理店[りょこうだいりてん]', r: 'りょこうだいりてん', fr: 'agence de voyages', c: 'lieu' },
  { k: 'ワイシャツ', r: 'ワイシャツ', fr: 'chemise', c: 'vêtement' },
  { k: 'ワンピース', r: 'ワンピース', fr: 'robe', c: 'vêtement' }
], 15);
const VB = window.dictAdd([
  { k: '売[う]る', r: 'うる', fr: 'vendre', c: 'verbe', grp: 1 },
  { k: '教[おし]える', r: 'おしえる', fr: 'enseigner, indiquer', c: 'verbe', grp: 2 },
  { k: 'かける', r: 'かける', fr: 'mettre (des lunettes)', c: 'verbe', grp: 2 },
  { k: 'かぶる', r: 'かぶる', fr: 'mettre (un chapeau)', c: 'verbe', grp: 1 },
  { k: '触[さわ]る', r: 'さわる', fr: 'toucher', c: 'verbe', grp: 1 },
  { k: '知[し]る', r: 'しる', fr: 'savoir, connaître', c: 'verbe', grp: 1, g: '15-4' },
  { k: '住[す]む', r: 'すむ', fr: 'habiter', c: 'verbe', grp: 1 },
  { k: '座[すわ]る', r: 'すわる', fr: 's’asseoir', c: 'verbe', grp: 1 },
  { k: '背負[せお]う', r: 'せおう（しょう）', fr: 'porter sur le dos', c: 'verbe', grp: 1, alt: ['せおう'] },
  { k: '使[つか]う', r: 'つかう', fr: 'utiliser', c: 'verbe', grp: 1 },
  { k: '止[と]める', r: 'とめる', fr: 'arrêter, garer', c: 'verbe', grp: 2 },
  { k: 'はく', r: 'はく', fr: 'mettre (chaussures, pantalon)', c: 'verbe', grp: 1 },
  { k: '働[はたら]く', r: 'はたらく', fr: 'travailler', c: 'verbe', grp: 1 },
  { k: 'もらう', r: 'もらう', fr: 'recevoir', c: 'verbe', grp: 1 }
], 15);
window.dictAdd([
  { k: '販売員[はんばいいん]', r: 'はんばいいん', fr: 'vendeur, vendeuse', c: 'personne' },
  { k: 'ご自由[じゆう]に', r: 'ごじゆうに', fr: 'librement, servez-vous', c: 'expression' },
  { k: 'では', r: 'では', fr: 'alors, eh bien', c: 'conjonction' },
  { k: 'いけません', r: 'いけません', fr: 'il ne faut pas', c: 'expression', g: '15-2' },
  { k: '結婚[けっこん]する', r: 'けっこんする', fr: 'se marier', c: 'verbe', grp: 3 },
  { k: '手袋[てぶくろ]', r: 'てぶくろ', fr: 'gants', c: 'vêtement' },
  { k: 'くつ下[した]', r: 'くつした', fr: 'chaussettes', c: 'vêtement' },
  { k: 'ズボン', r: 'ズボン', fr: 'pantalon', c: 'vêtement' },
  { k: 'スカート', r: 'スカート', fr: 'jupe', c: 'vêtement' },
  { k: 'コート', r: 'コート', fr: 'manteau', c: 'vêtement' },
  { k: '帽子[ぼうし]', r: 'ぼうし', fr: 'chapeau', c: 'vêtement' },
  { k: 'たばこ', r: 'たばこ', fr: 'cigarette', c: 'objet' },
  { k: '吸[す]う', r: 'すう', fr: 'fumer, aspirer', c: 'verbe', grp: 1 },
  { k: '映画館[えいがかん]', r: 'えいがかん', fr: 'cinéma', c: 'lieu' },
  { k: 'パン', r: 'パン', fr: 'pain', c: 'nourriture' },
  { k: '大学[だいがく]', r: 'だいがく', fr: 'université', c: 'lieu' },
  { k: '携帯電話[けいたいでんわ]', r: 'けいたいでんわ', fr: 'téléphone portable', c: 'objet' },
  { k: 'みんな', r: 'みんな', fr: 'tout le monde', c: 'pronom' },
  { k: '会社員[かいしゃいん]', r: 'かいしゃいん', fr: 'employé de bureau', c: 'personne' },
  { k: '中学生[ちゅうがくせい]', r: 'ちゅうがくせい', fr: 'collégien', c: 'personne' },
  { k: '高校生[こうこうせい]', r: 'こうこうせい', fr: 'lycéen', c: 'personne' },
  { k: '小学生[しょうがくせい]', r: 'しょうがくせい', fr: 'écolier', c: 'personne' },
  { k: '木村[きむら]', r: 'きむら', fr: 'Kimura (nom)', c: 'nom propre', extra: true },
  { k: '失礼[しつれい]ですが', r: 'しつれいですが', fr: 'excusez-moi, mais…', c: 'expression' },
  { k: '教師[きょうし]', r: 'きょうし', fr: 'enseignant', c: 'personne' }
], 15);

window.COURSE[15] = {
  n: 15, color: '#e9b901', bg: '#fdf2d6', bookNo: 2, book: 'Manuel débutant II', photo: 'l15-photo', photoCap: '日光東照宮 唐門［にっこうとうしょうぐう からもん］ · Porte chinoise du sanctuaire Tōshō-gū, Nikkō', pageRange: [105, 116], kanjiPages: [182, 185], vocabPage: 108,
  title: 'パンフレット を 　 もらっても いいですか 。',
  theme: '許可[きょか]・禁止[きんし]', themeFr: 'Autorisation / interdiction',
  objective: '許可[きょか]を 求[もと]める 。 禁止[きんし]する 。 家族[かぞく]や 仕事[しごと]など 身近[みぢか]な 話題[わだい]に ついて 話[はな]す 。',
  objectiveFr: 'Demander la permission. Interdire. Parler de sujets familiers (famille, travail…).',
  pages: 'Manuel débutant II, p.105-116',
  verbs: VB.concat(['書く', '借りる', '開ける', '消す', '帰る', '吸う', '撮る', '入る', '飲む', '着る', '持つ', '行く', '食べる', '来る', 'する']),
  conjForms: ['dict', 'masu', 'te'], conjFiche: '14-1',
  duel: ['conj', 'sprint', 'vocab'],
  kanjiTitle: '１５課 家族 · p.182-185',
  wordFiche: { 'いけません': '15-2', '知る': '15-4' },
  vocab: [...V, ...VB],

  structures: [
    { pat: 'VERBE［て］もいいですか。', ex: '写真[しゃしん] を 　 とっても 　 いいですか 。', g: '15-1' },
    { pat: 'VERBE［て］はいけません。', ex: '学校[がっこう] で 　 たばこ を 　 すっては 　 いけません 。', g: '15-2' },
    { pat: 'VERBE［て］います。 (état)', ex: '私[わたし] は 　 東京[とうきょう] に 　 住[す]んでいます 。', g: '15-3' },
    { pat: '知っています ⇔ 知りません', ex: '私[わたし] は 　 映画館[えいがかん] の 場所[ばしょ] を 　 知[し]っています 。', g: '15-4' }
  ],

  texts: [
    {
      id: 'kaiwa', label: '会話[かいわ]', fr: 'Conversation', page: 106,
      title: '１５課 　 パンフレット を 　 もらっても いいですか 。',
      roles: ['ニコラ', '販売員'],
      lines: [
        ['ニコラ', 'すみません 、 この 　 パンフレット を 　 もらっても いいですか 。', 'Excusez-moi, je peux prendre cette brochure ?'],
        ['販売員', 'ええ 、 ご自由[じゆう]に 　 どうぞ 。', 'Oui, servez-vous.'],
        ['ニコラ', '日光[にっこう] の 　 パンフレット は 、 あります=ある か 。', 'Vous avez une brochure sur Nikkō ?'],
        ['販売員', 'はい 、 浅草[あさくさ] の 　 パンフレット の 　 右[みぎ] に 　 あります=ある よ 。', 'Oui, à droite de celle d’Asakusa.'],
        ['販売員', '日光東照宮[にっこうとうしょうぐう] を 　 知[し]っています か 。', 'Vous connaissez le Tōshō-gū de Nikkō ?'],
        ['ニコラ', 'はい 、 知[し]っています 。', 'Oui, je connais.'],
        ['販売員', 'では 、 眠[ねむ]り猫[ねこ] を 　 知[し]っています か 。', 'Et le chat endormi, vous connaissez ?'],
        ['ニコラ', 'いいえ 、 知[し]りません=知る 。 眠[ねむ]り猫[ねこ] は 、 何[なん] です か 。', 'Non. Qu’est-ce que c’est ?'],
        ['販売員', '東照宮[とうしょうぐう] の 　 中[なか] に 　 あります=ある 。', 'C’est dans le Tōshō-gū.'],
        ['ニコラ', 'その 猫[ねこ] は 　 東照宮[とうしょうぐう] の 　 中[なか] で 　 寝[ね]ています か 。', 'Ce chat dort dans le Tōshō-gū ?'],
        ['販売員', 'いいえ 、 眠[ねむ]り猫[ねこ] は 　 彫刻[ちょうこく] です 。', 'Non, le chat endormi est une sculpture.'],
        ['ニコラ', 'へえ 、 そうですか 。', 'Ah bon !']
      ],
      questions: [
        { q: 'ニコラ さん は 、 日光[にっこう] の 　 パンフレット を 　 もらいたいです か 。', a: 'はい 、 もらいたいです 。' },
        { q: 'ニコラ さん は 、 眠[ねむ]り猫[ねこ] を 　 知[し]っています か 。', a: 'いいえ 、 知[し]りません=知る 。' }
      ]
    },
    {
      id: 'y1', label: '東京に住んでいます', fr: 'J’habite à Tokyo', page: 115, trNote: true,
      title: '東京[とうきょう] に 　 住[す]んでいます', roles: [],
      lines: [
        ['', '私[わたし] は 、 東京[とうきょう] に 　 住[す]んでいます 。', 'J’habite à Tokyo.'],
        ['', '大学[だいがく] で 　 法律[ほうりつ] を 　 勉強[べんきょう]しています 。', 'J’étudie le droit à l’université.'],
        ['', '毎日[まいにち] 、 秋葉原[あきはばら] の 　 大学[だいがく] へ 　 地下鉄[ちかてつ] で 　 行[い]きます=行く 。', 'Chaque jour, je vais à l’université d’Akihabara en métro.'],
        ['', '地下鉄[ちかてつ] や 　 電車[でんしゃ] の 中[なか] で 、 携帯電話[けいたいでんわ] で 　 話[はな]しては 　 いけません 。', 'Dans le métro et le train, il ne faut pas téléphoner.'],
        ['', 'でも 、 メール や 　 インターネット を 　 しても 　 いいです 。', 'Mais on peut envoyer des courriels ou aller sur internet.'],
        ['', '毎朝[まいあさ] 、 地下鉄[ちかてつ] に 　 人[ひと] が 　 たくさん 　 います=いる 。 みんな 　 急[いそ]いで 　 います=いる 。', 'Chaque matin, il y a beaucoup de monde dans le métro. Tout le monde se dépêche.'],
        ['', '会社員[かいしゃいん] は 、 スーツ を 　 着[き]ています 。', 'Les employés portent un costume.'],
        ['', '中学生[ちゅうがくせい] や 　 高校生[こうこうせい] は 、 制服[せいふく] を 　 着[き]ています 。', 'Les collégiens et lycéens portent l’uniforme.'],
        ['', '小学生[しょうがくせい] は 、 ランドセル を 　 せおっています 。', 'Les écoliers portent un cartable sur le dos.']
      ],
      questions: [{ q: 'あなた は 　 どこ で 　 何[なに] を 　 して います か 。', a: '（ réponse personnelle ）' }]
    }
  ],

  fiches: [
    {
      id: '15-1', num: '❶', book: 113, title: 'VERBE［て］も いいですか。',
      body: ['<b>～てもいいです</b> : on peut, on a le droit. À la forme interrogative : demander la permission.', 'Réponses : ○ はい、（～ても）いいですよ。 × いいえ、（～ては）いけません。 △ すみませんが、ちょっと…'],
      ex: [['ここ で 　 お弁当[べんとう] を 　 食[た]べても 　 いいです 。', 'Vous pouvez manger votre bentō ici.'], ['写真[しゃしん] を 　 とっても 　 いいですか 。', 'Je peux prendre des photos ?']]
    },
    { id: '15-2', num: '❷', book: 113, title: 'VERBE［て］は いけません。', body: ['Interdiction : « il ne faut pas, vous ne devez pas ».'], ex: [['病院[びょういん] の 中[なか] で 　 携帯電話[けいたいでんわ] を 　 使[つか]っては 　 いけません 。', 'Il ne faut pas utiliser son portable à l’hôpital.']] },
    {
      id: '15-3', num: '❸', book: 114, title: 'VERBE［て］います。 (habitude, état)',
      body: ['Vu en leçon 14 pour une action en cours. Ici : une <b>habitude</b>, ou un <b>état</b> résultant d’une action (profession, statut, vêtement porté…).'],
      ex: [['バス で 　 学校[がっこう] に 　 行[い]っています 。', 'Je vais à l’école en bus (habitude).'], ['ニコラ さん は 、 大阪[おおさか] に 　 行[い]っています 。', 'Nicolas est parti à Osaka (il y est encore).'], ['日本語[にほんご] を 　 教[おし]えています 。', 'J’enseigne le japonais.'], ['めがね を 　 かけています 。', 'Je porte des lunettes.']]
    },
    { id: '15-4', num: '❹', book: 114, title: '知っています ⇔ 知りません', body: ['« Je sais » est l’état qui résulte de l’action 知る : <b>知っています</b>.', 'Le négatif est <b>知りません</b> (et non 知っていません, sauf contexte particulier).'], ex: [['ニコラ さん を 　 知[し]っています か 。', 'Vous connaissez Nicolas ?'], ['はい 、 知[し]っています 。 ／ いいえ 、 知[し]りません=知る 。', 'Oui. / Non.']] },
    {
      id: '15-V', num: '服', added: true, title: 'Mettre, porter : 着る・かぶる・はく・する',
      body: ['<b>着る</b> : sur le buste (スーツ, コート, ワンピース, シャツ, セーター, 上着).', '<b>かぶる</b> : sur la tête (帽子, ベレー, ヘルメット).', '<b>はく</b> : sous la taille, aux pieds (ズボン, スカート, くつ, くつ下, ブーツ, サンダル).', '<b>する</b> : accessoires (ネクタイ, スカーフ, 手袋, ベルト, 時計). <b>かける</b> : lunettes.', 'Avec ～ています : l’état « porter ».'],
      ex: [['着物[きもの] を 　 着[き]ています 。', 'Elle porte un kimono.'], ['帽子[ぼうし] を 　 かぶっています 。', 'Il porte un chapeau.']]
    }
  ],

  vocabGroups: [
    ['all', 'Vocabulaire (p.108-109)', e => V.includes(e.base)],
    ['verbes', '辞書形 · Verbes (p.109)', e => VB.includes(e.base)]
  ],

  exercises: [
    { id: 'e15-relie', src: 'book', page: 109, type: 'match', title: 'Reliez les groupes de mots au verbe', lead: 'Formez des expressions correctes.', big: true, pairs: [['パンフレットを', 'もらう'], ['法律[ほうりつ]を', 'しる'], ['めがねを', 'かける'], ['インターネットを', 'つかう'], ['ベレーぼうを', 'かぶる'], ['浅草[あさくさ]に', 'すむ']] },
    {
      id: 'e15-temo', src: 'book', page: 110, type: 'reveal', g: '15-1', title: 'VERBE［て］も いいですか', lead: 'Demandez la permission.',
      items: [
        { q: 'その ペン を 　 借[か]ります 。', a: 'その ペン を 　 借[か]りても 　 いいですか 。', ex: true },
        { q: '窓[まど] を 　 開[あ]けます 。', a: '窓[まど] を 　 開[あ]けても 　 いいですか 。' }, { q: 'テレビ を 　 消[け]します 。', a: 'テレビ を 　 消[け]しても 　 いいですか 。' },
        { q: 'パソコン を 　 使[つか]います 。', a: 'パソコン を 　 使[つか]っても 　 いいですか 。' }, { q: 'となり に 　 座[すわ]ります 。', a: 'となり に 　 座[すわ]っても 　 いいですか 。' },
        { q: 'にもつ を 　 おきます 。', a: 'にもつ を 　 おいても 　 いいですか 。' }, { q: '帰[かえ]ります 。', a: '帰[かえ]っても 　 いいですか 。' }
      ]
    },
    {
      id: 'e15-tewa', src: 'book', page: 110, type: 'reveal', g: '15-2', title: 'VERBE［て］は いけません', lead: 'Formulez l’interdiction.',
      items: [
        { q: '美術館[びじゅつかん] で 　 絵[え] を 　 触[さわ]ります 。', a: '美術館[びじゅつかん] で 　 絵[え] を 　 触[さわ]っては 　 いけません 。', ex: true },
        { q: '教室[きょうしつ] で 　 たばこ を 　 すいます 。', a: '教室[きょうしつ] で 　 たばこ を 　 すっては 　 いけません 。' },
        { q: '映画館[えいがかん] で 　 けいたい電話[でんわ] 　 使[つか]います 。', a: '映画館[えいがかん] で 　 けいたい電話[でんわ] を 　 使[つか]っては 　 いけません 。' },
        { q: 'ここ に 　 車[くるま] を 　 止[と]めます 。', a: 'ここ に 　 車[くるま] を 　 止[と]めては 　 いけません 。' },
        { q: 'ここ で 　 写真[しゃしん] を 　 撮[と]ります 。', a: 'ここ で 　 写真[しゃしん] を 　 撮[と]っては 　 いけません 。' },
        { q: 'ここ に 　 入[はい]ります 。', a: 'ここ に 　 入[はい]っては 　 いけません 。' },
        { q: '会社[かいしゃ] で 　 お酒[さけ] を 　 飲[の]みます 。', a: '会社[かいしゃ] で 　 お酒[さけ] を 　 飲[の]んでは 　 いけません 。' }
      ]
    },
    {
      id: 'e15-teiru', src: 'book', page: 111, type: 'reveal', g: '15-3', title: 'VERBE［て］います · état, habitude', lead: 'Transformez.',
      items: [
        { q: 'パリ に 　 住[す]みます 。', a: 'パリ に 　 住[す]んで 　 います 。', ex: true },
        { q: '学校[がっこう] で 　 日本語[にほんご] を 　 教[おし]えます 。', a: '学校[がっこう] で 　 日本語[にほんご] を 　 教[おし]えています 。' },
        { q: '会社[かいしゃ] で 　 働[はたら]きます 。', a: '会社[かいしゃ] で 　 働[はたら]いています 。' },
        { q: '私[わたし] は 　 ビアンカ さん を 　 知[し]ります 。', a: '私[わたし] は 　 ビアンカ さん を 　 知[し]っています 。' },
        { q: '田中[たなか] さん は 　 結婚[けっこん]します 。', a: '田中[たなか] さん は 　 結婚[けっこん]しています 。' },
        { q: '車[くるま] を 　 持[も]ちます 。', a: '車[くるま] を 　 持[も]っています 。' },
        { q: 'コンビニ で 　 おにぎり を 　 売[う]ります 。', a: 'コンビニ で 　 おにぎり を 　 売[う]っています 。' },
        { q: '着物[きもの] を 　 着[き]ます 。', a: '着物[きもの] を 　 着[き]て 　 います 。', ex: true },
        { q: 'めがね を 　 かけます 。', a: 'めがね を 　 かけています 。' }, { q: '帽子[ぼうし] を 　 かぶります 。', a: '帽子[ぼうし] を 　 かぶっています 。' },
        { q: 'スカート を 　 はきます 。', a: 'スカート を 　 はいています 。' }, { q: '時計[とけい] を 　 します 。', a: '時計[とけい] を 　 しています 。' },
        { q: 'シャツ を 　 きます 。', a: 'シャツ を 　 きています 。' }, { q: '靴[くつ] を 　 はきます 。', a: '靴[くつ] を 　 はいています 。' },
        { q: 'スカーフ を 　 します 。', a: 'スカーフ を 　 しています 。' }, { q: '手袋[てぶくろ] を 　 します 。', a: '手袋[てぶくろ] を 　 しています 。' }
      ]
    },
    {
      id: 'e15-fuku', src: 'book', page: 112, type: 'quiz', g: '15-V', title: 'Verbes des vêtements', lead: 'Quel verbe pour ce vêtement ?', shuffle: true,
      items: [['スーツ', '着[き]る'], ['スカーフ', 'する'], ['コート', '着[き]る'], ['ズボン', 'はく'], ['ジーンズ', 'はく'], ['手袋[てぶくろ]', 'する'], ['ベルト', 'する'], ['ティーシャツ', '着[き]る'], ['帽子[ぼうし]', 'かぶる'], ['ベレー', 'かぶる'], ['ネクタイ', 'する'], ['くつ下[した]', 'はく'], ['ヘルメット', 'かぶる'], ['ワンピース', '着[き]る'], ['ワイシャツ', '着[き]る'], ['ブーツ', 'はく'], ['上着[うわぎ]', '着[き]る'], ['スカート', 'はく'], ['サンダル', 'はく'], ['スニーカー', 'はく'], ['セーター', '着[き]る']]
        .map(([q, a]) => ({ q: q + ' を 　 ＿', o: ['着[き]る', 'かぶる', 'はく', 'する'], a }))
    },
    {
      id: 'e15-kaku', sec: 'kaku', src: 'book', page: 116, type: 'reveal', title: 'Écrivons : la forme て', lead: 'Mettez le verbe à la forme て.',
      items: [
        { q: '旅行[りょこう] の 写真[しゃしん] を （ 見[み]ます → ＿ ） もいいですか 。', a: '見[み]て', ex: true },
        { q: 'ここ に 荷物[にもつ] を （ おきます → ＿ ） もいいですか 。 ── ええ 、 どうぞ （ ＿ ） ください 。', a: 'おいて ・ おいて' },
        { q: 'ここ で たばこ を （ すいます → ＿ ） もいいですか 。 ── いいえ 、 （ ＿ ） はいけません 。', a: 'すって ・ すって' },
        { q: '大学[だいがく] で 数学[すうがく] を （ 教[おし]えます → ＿ ） います 。 ／ 銀行[ぎんこう] で （ 働[はたら]きます → ＿ ） います 。', a: '教[おし]えて ・ 働[はたら]いて' },
        { q: '日本[にほん]映画[えいが] を （ 知[し]ります → ＿ ） いますか 。', a: '知[し]って' },
        { q: 'キヨスク で 何[なに] を （ 売[う]ります → ＿ ） いますか 。', a: '売[う]って' },
        { q: 'どこ で 日本語[にほんご] を （ 勉強[べんきょう]します → ＿ ） いますか 。', a: '勉強[べんきょう]して' }
      ]
    },

    // ——— 漢字 ———
    {
      id: 'e15-k1', sec: 'kanji', src: 'book', page: 184, type: 'match', title: 'La famille', lead: 'Reliez le kanji et sa lecture (sa propre famille).', big: true,
      pairs: [['祖父', 'そふ'], ['祖母', 'そぼ'], ['父', 'ちち'], ['母', 'はは'], ['兄', 'あに'], ['姉', 'あね'], ['弟', 'おとうと'], ['妹', 'いもうと'], ['夫', 'おっと'], ['妻', 'つま']]
    },
    {
      id: 'e15-k2', sec: 'kanji', src: 'book', page: 184, type: 'reveal', title: 'Écrivez la prononciation', lead: 'Masquez les furigana (ふりがな) avant de commencer.', plainQ: true,
      items: [
        { q: 'お父[とう]さん と 　 お母[かあ]さん は 、 元気[げんき] です か 。', a: 'とう ・ かあ ・ げんき' }, { q: '私[わたし] の 　 家族[かぞく] は 、 五人[ごにん] です 。', a: 'わたし ・ かぞく ・ ごにん' },
        { q: '自動車[じどうしゃ] で 　 水族館[すいぞくかん] へ 　 行[い]きました 。', a: 'じどうしゃ ・ すいぞくかん ・ い' }, { q: '夫[おっと] は 、 売店[ばいてん] で 　 働[はたら]いています 。', a: 'おっと ・ ばいてん' },
        { q: '妹[いもうと] は 、 小学生[しょうがくせい] です 。', a: 'いもうと ・ しょうがくせい' }, { q: '田中[たなか] 　 夫妻[ふさい] と 　 親[した]しい です 。', a: 'ふさい ・ した' },
        { q: '姉[あね] は 、 絵[え] が 　 上手[じょうず] です 。', a: 'あね ・ え ・ じょうず' }, { q: '弟[おとうと] と 　 兄[あに] が 、 東京[とうきょう] に 　 来[き]ます 。', a: 'おとうと ・ あに ・ とうきょう ・ き' }
      ]
    },
    { id: 'e15-k3', sec: 'kanji', src: 'book', page: 185, type: 'reveal', title: 'Écrivez en kanji', lead: 'Un élève écrit au tableau.', plainQ: true, items: [['きょうだい', '兄弟'], ['かぞく', '家族'], ['ははおや', '母親'], ['しまい', '姉妹'], ['じぶん', '自分'], ['おやこ', '親子']].map(([q, a]) => ({ q, a })) },

    // ——— nouveaux ———
    { id: 'n15-conj', src: 'new', type: 'conj', title: 'Former la forme て', lead: 'Pour ～てもいいですか et ～てはいけません.' },
    {
      id: 'n15-sprint', src: 'new', type: 'quiz', title: 'Sprint : てもいい, てはいけない, ています', lead: 'Une phrase, un mot manquant.', shuffle: true,
      items: [
        { q: '写真[しゃしん] を 　 とって ＿ 　 いいですか 。', o: ['も', 'は', 'が', 'を'], a: 'も', g: '15-1' },
        { q: '学校[がっこう] で 　 たばこ を 　 すって ＿ 　 いけません 。', o: ['は', 'も', 'が', 'に'], a: 'は', g: '15-2' },
        { q: '写真[しゃしん] を 　 とっても いいですか 。 … いいえ 、 ＿ 。', o: ['いけません', 'いいです', 'しりません', 'ちがいます'], a: 'いけません', g: '15-1' },
        { q: '私[わたし] は 　 東京[とうきょう] に 　 ＿ 。', o: ['住[す]んでいます', '住[す]みています', '住[す]っています', '住[す]んでもいいです'], a: '住[す]んでいます', g: '15-3' },
        { q: '眠[ねむ]り猫[ねこ] を 　 知[し]っています か 。 … いいえ 、 ＿ 。', o: ['知[し]りません', '知[し]っていません', '知[し]りないです', '知[し]っていない'], a: '知[し]りません', g: '15-4' },
        { q: 'めがね を 　 ＿ 。', o: ['かけています', 'きています', 'はいています', 'かぶっています'], a: 'かけています', g: '15-V' },
        { q: '帽子[ぼうし] を 　 ＿ 。', o: ['かぶっています', 'きています', 'はいています', 'かけています'], a: 'かぶっています', g: '15-V' },
        { q: '田中[たなか] さん は 　 ＿ 。 （ il est marié ）', o: ['結婚[けっこん]しています', '結婚[けっこん]します', '結婚[けっこん]しました', '結婚[けっこん]してもいいです'], a: '結婚[けっこん]しています', g: '15-3' }
      ]
    },
    { id: 'n15-vocab', src: 'new', type: 'gen', gen: 'vocab', title: 'Que veut dire ce mot ?', lead: 'Mots de la leçon tirés au hasard.' }
  ],

  kanji: [
    { k: '母', bu: '毋', kun: 'はは', on: 'ボ', fr: 'mère', ant: '父', ex: [['お母[かあ]さん', 'mère (de quelqu’un)'], ['母親[ははおや]', 'mère']] },
    { k: '父', bu: '父', kun: 'ちち', on: 'フ', fr: 'père', ant: '母', ex: [['お父[とう]さん', 'père (de quelqu’un)'], ['祖父[そふ]', 'grand-père']] },
    { k: '兄', bu: '儿', kun: 'あに', on: 'キョウ・ケイ', fr: 'grand frère', ex: [['兄弟[きょうだい]', 'frères et sœurs']] },
    { k: '弟', bu: '弓', kun: 'おとうと', on: 'ダイ・テイ', fr: 'petit frère', ex: [['兄弟[きょうだい]', 'frères et sœurs']] },
    { k: '姉', bu: '女', kun: 'あね', on: 'シ', fr: 'grande sœur', ex: [['姉妹[しまい]', 'sœurs']] },
    { k: '妹', bu: '女', kun: 'いもうと', on: 'マイ', fr: 'petite sœur', ex: [['姉妹[しまい]', 'sœurs']] },
    { k: '夫', bu: '大', kun: 'おっと', on: 'フ・フウ', fr: 'mari', ant: '妻', ex: [['夫妻[ふさい]', 'époux, couple']] },
    { k: '妻', bu: '女', kun: 'つま', on: 'サイ', fr: 'épouse', ant: '夫', ex: [['夫妻[ふさい]', 'époux, couple']] },
    { k: '家', bu: '宀', kun: 'いえ・うち', on: 'カ・ケ', fr: 'maison', ex: [['家族[かぞく]', 'famille'], ['家内[かない]', 'ma femme']] },
    { k: '族', bu: '方', kun: '', on: 'ゾク', fr: 'tribu, famille', ex: [['家族[かぞく]', 'famille'], ['水族館[すいぞくかん]', 'aquarium']] },
    { k: '親', bu: '見', kun: 'おや・した(しい)', on: 'シン', fr: 'parent ; intime', ex: [['親子[おやこ]', 'parent et enfant'], ['親切[しんせつ]', 'gentil']] },
    { k: '私', bu: '禾', kun: 'わたし', on: 'シ', fr: 'je, privé', ex: [['私立[しりつ]', 'privé (école)']] },
    { k: '自', bu: '自', kun: 'みずか(ら)', on: 'ジ・シ', fr: 'soi-même', ex: [['自分[じぶん]', 'soi-même'], ['自動車[じどうしゃ]', 'automobile']] }
  ],
  kanjiVerbs: []
};
})();
