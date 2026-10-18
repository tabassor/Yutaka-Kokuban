/* Leçon 8 — 存在 PRÉSENCE (Manuel débutant II, p.5-18 ; kanji p.154-157) */
window.DICT.push(
  // vocabulaire p.8-9
  { k: 'アルバイト', r: 'アルバイト', fr: 'petit boulot', c: 'nom', l: 8 },
  { k: 'いろいろ', r: 'いろいろ（な）', fr: 'divers, varié', c: 'adjectif', l: 8, alt: ['色々', '色々な', 'いろいろな'] },
  { k: '男[おとこ]の子[こ]', r: 'おとこのこ', fr: 'petit garçon', c: 'personne', l: 8 },
  { k: 'おやつ', r: 'おやつ', fr: 'goûter', c: 'nom', l: 8 },
  { k: '女[おんな]の子[こ]', r: 'おんなのこ', fr: 'petite fille', c: 'personne', l: 8 },
  { k: '壁[かべ]', r: 'かべ', fr: 'mur', c: 'nom', l: 8, alt: ['かべ'] },
  { k: 'カラオケ', r: 'カラオケ', fr: 'karaoké', c: 'lieu', l: 8 },
  { k: '金魚[きんぎょ]ばち', r: 'きんぎょばち', fr: 'bocal à poisson rouge', c: 'nom', l: 8 },
  { k: 'こたつ', r: 'こたつ', fr: 'table chauffante couverte', c: 'nom', l: 8 },
  { k: '今週末[こんしゅうまつ]', r: 'こんしゅうまつ', fr: 'ce week-end', c: 'temps', l: 8 },
  { k: '今晩[こんばん]', r: 'こんばん', fr: 'ce soir', c: 'temps', l: 8 },
  { k: '鹿[しか]', r: 'しか', fr: 'cerf, daim', c: 'animal', l: 8 },
  { k: '質問[しつもん]', r: 'しつもん', fr: 'question', c: 'nom', l: 8 },
  { k: '島[しま]', r: 'しま', fr: 'île', c: 'lieu', l: 8 },
  { k: '神社[じんじゃ]', r: 'じんじゃ', fr: 'sanctuaire shinto', c: 'lieu', l: 8 },
  { k: 'スーツケース', r: 'スーツケース', fr: 'valise', c: 'nom', l: 8 },
  { k: 'スーパー', r: 'スーパー', fr: 'supermarché', c: 'lieu', l: 8 },
  { k: 'すしや', r: 'すしや', fr: 'restaurant de sushis', c: 'lieu', l: 8, alt: ['寿司屋'] },
  { k: 'たくさん', r: 'たくさん', fr: 'beaucoup', c: 'adverbe', l: 8 },
  { k: '建物[たてもの]', r: 'たてもの', fr: 'bâtiment', c: 'nom', l: 8 },
  { k: 'だれか', r: 'だれか', fr: 'quelqu’un', c: 'indéfini', l: 8, g: '8-4' },
  { k: 'だれも', r: 'だれも', fr: 'personne (+ négatif)', c: 'indéfini', l: 8, g: '8-4' },
  { k: '近[ちか]く', r: 'ちかく', fr: 'près de, les environs', c: 'position', l: 8 },
  { k: 'どこか', r: 'どこか（へ）', fr: 'quelque part', c: 'indéfini', l: 8, g: '8-4' },
  { k: 'どこへも', r: 'どこ（へ）も', fr: 'nulle part (+ négatif)', c: 'indéfini', l: 8, g: '8-4', alt: ['どこも'] },
  { k: 'とても', r: 'とても', fr: 'très', c: 'adverbe', l: 8 },
  { k: '鳥居[とりい]', r: 'とりい', fr: 'torii, portail de sanctuaire', c: 'nom', l: 8 },
  { k: '何[なに]か', r: 'なにか', fr: 'quelque chose', c: 'indéfini', l: 8, g: '8-4' },
  { k: '何[なに]も', r: 'なにも', fr: 'rien (+ négatif)', c: 'indéfini', l: 8, g: '8-4' },
  { k: 'バカンス', r: 'バカンス', fr: 'vacances', c: 'nom', l: 8 },
  { k: 'はこ', r: 'はこ', fr: 'boîte', c: 'nom', l: 8, alt: ['箱'] },
  { k: 'ペット', r: 'ペット', fr: 'animal de compagnie', c: 'animal', l: 8 },
  { k: 'ベッド', r: 'ベッド', fr: 'lit', c: 'nom', l: 8 },
  { k: 'ボール', r: 'ボール', fr: 'balle, ballon', c: 'nom', l: 8 },
  { k: 'ポスター', r: 'ポスター', fr: 'affiche', c: 'nom', l: 8 },
  { k: 'ポスト', r: 'ポスト', fr: 'boîte aux lettres (de la Poste)', c: 'nom', l: 8 },
  { k: 'まど', r: 'まど', fr: 'fenêtre', c: 'nom', l: 8, alt: ['窓'] },
  { k: '野生[やせい]', r: 'やせい', fr: 'sauvage', c: 'nom', l: 8 },
  { k: '春[はる]', r: 'はる', fr: 'printemps', c: 'saison', l: 8 },
  { k: '夏[なつ]', r: 'なつ', fr: 'été', c: 'saison', l: 8 },
  { k: '秋[あき]', r: 'あき', fr: 'automne', c: 'saison', l: 8 },
  { k: '冬[ふゆ]', r: 'ふゆ', fr: 'hiver', c: 'saison', l: 8 },
  // verbes d'existence
  { k: 'ある', r: 'ある', fr: 'il y a, se trouver (choses) ; avoir', c: 'verbe', grp: 1, l: 8, g: '8-1', note: 'Pour les objets, les plantes, les événements. Négatif : ありません.' },
  { k: 'いる', r: 'いる', fr: 'il y a, se trouver (personnes, animaux)', c: 'verbe', grp: 2, l: 8, g: '8-1', note: 'Pour tout ce qui bouge de soi-même.' },
  { k: 'が', r: 'が', fr: 'particule du sujet (ce qui existe)', c: 'particule', g: '8-1' },
  { k: 'や', r: 'や', fr: 'et (liste non exhaustive)', c: 'particule' },
  { k: 'よ', r: 'よ', fr: 'je vous assure (affirmation)', c: 'particule' },
  // mots des textes et exercices
  { k: '知[し]る', r: 'しる', fr: 'connaître, savoir', c: 'verbe', grp: 1, note: 'Pas encore au programme : しりません = je ne connais pas.' },
  { k: '宮島[みやじま]', r: 'みやじま', fr: 'Miyajima (île près d’Hiroshima)', c: 'lieu' },
  { k: 'くみ', r: 'くみ', fr: 'Kumi (prénom)', c: 'nom propre' },
  { k: '海[うみ]', r: 'うみ', fr: 'mer', c: 'lieu' },
  { k: '中[なか]', r: 'なか', fr: 'dedans, à l’intérieur', c: 'position', l: 6 },
  { k: '上[うえ]', r: 'うえ', fr: 'dessus, en haut', c: 'position', l: 6 },
  { k: '下[した]', r: 'した', fr: 'dessous, en bas', c: 'position', l: 6 },
  { k: '前[まえ]', r: 'まえ', fr: 'devant', c: 'position', l: 6 },
  { k: '後[うし]ろ', r: 'うしろ', fr: 'derrière', c: 'position', l: 6, alt: ['うしろ'] },
  { k: '右[みぎ]', r: 'みぎ', fr: 'droite', c: 'position', l: 6 },
  { k: '左[ひだり]', r: 'ひだり', fr: 'gauche', c: 'position', l: 6 },
  { k: 'となり', r: 'となり', fr: 'à côté (voisin)', c: 'position', l: 6 },
  { k: 'あいだ', r: 'あいだ', fr: 'entre', c: 'position', l: 6 },
  { k: '外[そと]', r: 'そと', fr: 'dehors', c: 'position', l: 6 },
  { k: 'そば', r: 'そば', fr: 'à côté, près de', c: 'position' },
  { k: '大[おお]きな', r: 'おおきな', fr: 'grand', c: 'adjectif' },
  { k: '短[みじか]い', r: 'みじかい', fr: 'court', c: 'adjectif' },
  { k: '長[なが]い', r: 'ながい', fr: 'long', c: 'adjectif', l: 5 },
  { k: '新[あたら]しい', r: 'あたらしい', fr: 'nouveau, neuf', c: 'adjectif', l: 5 },
  { k: 'にぎやか', r: 'にぎやか（な）', fr: 'animé', c: 'adjectif', l: 5, alt: ['にぎやかな'] },
  { k: 'この', r: 'この', fr: 'ce… (ci)', c: 'démonstratif', l: 3 },
  { k: 'でも', r: 'でも', fr: 'mais', c: 'conjonction', l: 5 },
  { k: 'たのしみ', r: 'たのしみ', fr: 'plaisir attendu (« j’ai hâte »)', c: 'expression' },
  { k: 'アパート', r: 'アパート', fr: 'appartement, immeuble', c: 'lieu' },
  { k: 'ところ', r: 'ところ', fr: 'endroit', c: 'nom', l: 5 },
  { k: 'コンビニ', r: 'コンビニ', fr: 'supérette ouverte 24 h/24', c: 'lieu', l: 4 },
  { k: 'ゆうびんきょく', r: 'ゆうびんきょく', fr: 'bureau de poste', c: 'lieu', alt: ['郵便局'] },
  { k: '教室[きょうしつ]', r: 'きょうしつ', fr: 'salle de classe', c: 'lieu' },
  { k: '学生[がくせい]', r: 'がくせい', fr: 'étudiant', c: 'personne', l: 1 },
  { k: '先生[せんせい]', r: 'せんせい', fr: 'professeur', c: 'personne', l: 1 },
  { k: 'ねこ', r: 'ねこ', fr: 'chat', c: 'animal', l: 4, alt: ['猫'] },
  { k: '金魚[きんぎょ]', r: 'きんぎょ', fr: 'poisson rouge', c: 'animal' },
  { k: '鳥[とり]', r: 'とり', fr: 'oiseau', c: 'animal' },
  { k: '電話[でんわ]', r: 'でんわ', fr: 'téléphone', c: 'nom' },
  { k: '入口[いりぐち]', r: 'いりぐち', fr: 'entrée', c: 'lieu' },
  { k: '食堂[しょくどう]', r: 'しょくどう', fr: 'cantine', c: 'lieu' },
  { k: 'トイレ', r: 'トイレ', fr: 'toilettes', c: 'lieu' },
  { k: 'ロビー', r: 'ロビー', fr: 'hall d’entrée', c: 'lieu' },
  { k: 'ここ', r: 'ここ', fr: 'ici', c: 'démonstratif', l: 5 },
  { k: 'そこ', r: 'そこ', fr: 'là (près de vous)', c: 'démonstratif', l: 5 },
  { k: 'あそこ', r: 'あそこ', fr: 'là-bas', c: 'démonstratif', l: 5 },
  { k: 'いす', r: 'いす', fr: 'chaise', c: 'nom', l: 6 },
  { k: 'テーブル', r: 'テーブル', fr: 'table', c: 'nom', l: 6 },
  { k: 'カメラ', r: 'カメラ', fr: 'appareil photo', c: 'nom' },
  { k: 'ケーキ', r: 'ケーキ', fr: 'gâteau', c: 'nom' },
  { k: 'テスト', r: 'テスト', fr: 'contrôle, examen', c: 'nom' },
  { k: 'パーティー', r: 'パーティー', fr: 'fête', c: 'nom' },
  { k: 'コンサート', r: 'コンサート', fr: 'concert', c: 'nom' },
  { k: '動物園[どうぶつえん]', r: 'どうぶつえん', fr: 'zoo', c: 'lieu' },
  { k: '時間[じかん]', r: 'じかん', fr: 'temps (disponible), durée', c: 'nom' },
  { k: 'はい', r: 'はい', fr: 'oui', c: 'réponse' },
  { k: 'だれ', r: 'だれ', fr: 'qui ?', c: 'interrogatif', l: 2, g: '8-2' },
  { k: 'いくつ', r: 'いくつ', fr: 'combien (d’objets) ?', c: 'interrogatif', l: 4 }
);

window.COURSE[8] = {
  n: 8, color: '#005ead', bg: '#d7dcef', bookNo: 2, book: 'Manuel débutant II', photo: 'l8-photo', photoCap: '宮島の大鳥居［みやじまのおおとりい］ · Le torii de Miyajima, Hiroshima', pageRange: [5, 18], kanjiPages: [154, 157],
  columns: [{ title: '自動販売機[じどうはんばいき]', fr: 'Distributeur automatique', img: 'l8-jihanki', page: 13 }],
  title: '島[しま]に 　 鹿[しか]が 　 います。',
  theme: '存在[そんざい]', themeFr: 'Présence',
  objective: '人[ひと]（動物[どうぶつ]）や 物[もの]の 存在[そんざい]を 示[しめ]す。',
  objectiveFr: 'Indiquer l’existence ou la présence d’une chose ou d’une personne (d’un animal).',
  pages: 'Manuel débutant II, p.5-18',
  verbs: ['飲む', '聞く', '読む', '書く', '行く', '帰る', '食べる', '見る', '来る', 'する', 'ある', 'いる'],
  conjForms: ['dict', 'masu', 'neg'],
  duel: ['aruiru', 'counter', 'sprint'],
  kanjiTitle: '８課 季節 · p.154-155',
  wordFiche: { 'が': '8-1', 'に': '8-1', 'か': '8-4', 'も': '8-4', 'の': '8-P' },

  structures: [
    { pat: 'NOM が あります。／ 何が ありますか。', ex: 'あそこ に 　 ポスト が 　 あります=ある 。', g: '8-1' },
    { pat: 'NOM が います。／ だれが いますか。', ex: 'ドア の 前[まえ] に 　 先生[せんせい] が 　 います=いる 。', g: '8-2' },
    { pat: '何か ありますか。… 何も ありません。', ex: 'はこ の 中[なか] に 　 何[なに]か 　 あります=ある か 。', g: '8-4' },
    { pat: 'だれか いますか。… だれも いません。', ex: '教室[きょうしつ] に 　 だれか 　 います=いる か 。', g: '8-4' },
    { pat: 'LIEU に NOM が + nombre + あります／います。', ex: 'クラス に 　 学生[がくせい] が 　 {２０人|にじゅうにん} 　 います=いる 。', g: '8-3' }
  ],

  texts: [
    {
      id: 'kaiwa', label: '会話[かいわ]', fr: 'Conversation', page: 6, img: 'l8-miyajima',
      title: '８課[はちか] 　 島[しま] に 　 鹿[しか] が 　 います=いる 。',
      roles: ['ニコラ', 'くみ'],
      lines: [
        ['ニコラ', '日本[にほん] に 　 バカンス が 　 あります=ある か 。', 'Est-ce qu’il y a des vacances au Japon ?'],
        ['くみ', 'はい 、 あります=ある よ 。 　 でも 、 とても 　 短[みじか]い です 。', 'Oui, il y en a. Mais elles sont très courtes.'],
        ['くみ', 'フランス の バカンス は 　 長[なが]い です ね 。', 'En France, elles sont longues, n’est-ce pas ?'],
        ['ニコラ', 'はい 、 夏[なつ] に 　 長[なが]い 　 バカンス が 　 あります=ある 。', 'Oui, il y a de longues vacances en été.'],
        ['ニコラ', 'くみ さん は 、 この 夏[なつ] 、 どこか へ 　 行[い]きます=行く か 。', 'Et vous, Kumi, vous partez quelque part cet été ?'],
        ['くみ', 'いいえ 、 どこへも 　 行[い]きません=行く 。 　 ニコラ さん は 。', 'Non, je ne vais nulle part. Et vous, Nicolas ?'],
        ['ニコラ', '宮島[みやじま] へ 　 行[い]きます=行く 。 でも 、 あまり 　 しりません=知る 。', 'Je vais à Miyajima. Mais je ne connais pas bien.'],
        ['ニコラ', '宮島[みやじま] に 　 何[なに] が 　 あります=ある か 。', 'Qu’est-ce qu’il y a à Miyajima ?'],
        ['くみ', 'お寺[てら] や 　 神社[じんじゃ] が 　 あります=ある よ 。', 'Il y a des temples et des sanctuaires shinto.'],
        ['くみ', '海[うみ] の 中[なか] に 　 大[おお]きな 　 鳥居[とりい] も 　 あります=ある 。', 'Il y a aussi un grand torii dans la mer.'],
        ['くみ', 'それから 、 島[しま] に 　 野生[やせい] の 鹿[しか] が 　 たくさん 　 います=いる 。', 'Et puis, il y a beaucoup de cerfs sauvages sur l’île.'],
        ['ニコラ', 'そうですか 。 　 たのしみ です 。', 'Ah bon ! J’ai hâte d’y aller.']
      ],
      questions: [
        { q: 'バカンス に 、 ニコラ さん は 　 どこか へ 　 行[い]きます=行く か 。', a: 'はい 、 宮島[みやじま] へ 　 行[い]きます=行く 。' },
        { q: '宮島[みやじま] に 　 何[なに] が 　 あります=ある か 。', a: 'お寺[てら] や 　 神社[じんじゃ] が 　 あります=ある 。 海[うみ] の 中[なか] に 　 大[おお]きな 　 鳥居[とりい] も 　 あります=ある 。' },
        { q: '島[しま] に 　 何[なに]か 　 います=いる か 。', a: 'はい 、 野生[やせい] の 鹿[しか] が 　 たくさん 　 います=いる 。' }
      ]
    },
    {
      id: 'uchi', label: 'どこにうちが', fr: 'Où est ma maison ?', page: 16, img: 'l8-rue', trNote: true,
      title: 'どこ に 　 うち が 　 あります=ある か 。',
      roles: [],
      lines: [
        ['', '私[わたし] の 　 新[あたら]しい 　 アパート は 　 にぎやかな 　 ところ に 　 あります=ある 。', 'Mon nouvel appartement se trouve dans un quartier animé.'],
        ['', 'アパート の 下[した] に 　 すしや が 　 あります=ある 。', 'En bas de l’immeuble, il y a un restaurant de sushis.'],
        ['', 'アパート の となり に 　 コンビニ が 　 あります=ある 。', 'À côté de l’immeuble, il y a une supérette.'],
        ['', 'コンビニ の となり に 　 ゆうびんきょく が 　 あります=ある 。', 'À côté de la supérette, il y a la poste.'],
        ['', 'ゆうびんきょく の となり に 　 カラオケ が 　 あります=ある 。', 'À côté de la poste, il y a un karaoké.'],
        ['', 'カラオケ の 前[まえ] に 　 駅[えき] が 　 あります=ある 。', 'Devant le karaoké, il y a la gare.']
      ]
    }
  ],

  fiches: [
    {
      id: '8-1', num: '①', book: 14, title: 'NOM が あります／います。', aruiru: true,
      body: [
        'Le <b>lieu</b> où se trouve quelqu’un ou quelque chose est marqué par <b>に</b> ; ce qui existe est marqué par <b>が</b>.',
        '<b>あります</b> : choses inanimées (objets, bâtiments, plantes).',
        '<b>います</b> : personnes et animaux.',
        'あります sert aussi à dire ce qu’on <b>a</b> (時間[じかん]があります) et qu’un événement <b>a lieu</b> (テストがあります).'
      ],
      ex: [
        ['動物園[どうぶつえん] に 　 レストラン が 　 あります=ある 。', 'Il y a un restaurant dans le zoo.'],
        ['動物園[どうぶつえん] に 　 パンダ が 　 います=いる 。', 'Il y a un panda dans le zoo.'],
        ['今週末[こんしゅうまつ] 　 時間[じかん] が 　 あります=ある か 。', 'Avez-vous du temps ce week-end ?'],
        ['月曜日[げつようび] に 　 テスト が 　 あります=ある 。', 'Il y a un contrôle lundi.']
      ]
    },
    {
      id: '8-2', num: '②', book: 14, title: 'LIEU に だれ／何 が いますか。',
      body: [
        'Pour demander quelle <b>personne</b> est présente : <b>だれ</b>.',
        'Pour un <b>animal</b> : <b>何[なに]</b>, avec います.',
        'Pour un objet : 何が ありますか.'
      ],
      ex: [
        ['動物園[どうぶつえん] に 　 だれ が 　 います=いる か 。', 'Qui y a-t-il dans le zoo ?'],
        ['動物園[どうぶつえん] に 　 何[なに] が 　 います=いる か 。', 'Quels animaux y a-t-il dans le zoo ?']
      ]
    },
    {
      id: '8-P', num: '②+', added: true, title: 'NOM の POSITION に', positions: true,
      body: [
        'Pour situer précisément : <b>repère の position に</b> NOM が あります／います.',
        'Positions vues en leçon 6 : 上[うえ]・下[した]・中[なか]・外[そと]・前[まえ]・後[うし]ろ・右[みぎ]・左[ひだり]・となり・あいだ.',
        'あいだ se construit avec deux repères : A と B の あいだ.'
      ],
      ex: [
        ['はこ の 　 前[まえ] に 　 女[おんな]の子[こ] が 　 います=いる 。', 'Il y a une petite fille devant la boîte.'],
        ['犬[いぬ] と 　 ねこ の 　 あいだ に 　 はこ が 　 あります=ある 。', 'Il y a une boîte entre le chien et le chat.']
      ]
    },
    {
      id: '8-3', num: '③', book: 15, title: 'LIEU に NOM が + nombre + あります／います。', counters: true,
      body: [
        'Le nombre avec son <b>auxiliaire numéral</b> se place <b>juste avant le verbe</b>, sans particule.',
        'Rappel des auxiliaires (leçon 4) : ～つ (objets), ～人[にん] (personnes), ～ひき (petits animaux), ～まい (objets plats), ～本[ほん] (objets longs), ～さつ (livres), ～台[だい] (machines), ～そく (paires de chaussures, chaussettes).'
      ],
      ex: [
        ['テーブル の 上[うえ] に 　 おさら が 　 {５まい|ごまい} 　 あります=ある 。', 'Il y a cinq assiettes sur la table.'],
        ['教室[きょうしつ] に 　 学生[がくせい] が 　 {５人|ごにん} 　 います=いる 。', 'Il y a cinq étudiants dans la salle.']
      ]
    },
    {
      id: '8-4', num: '④', book: 15, title: '何か／何も ・ だれか／だれも ・ どこか／どこも', indef: true,
      body: [
        'Interrogatif + <b>か</b> : quelque chose, quelqu’un, quelque part. La réponse commence par はい ou いいえ.',
        'Interrogatif + <b>も</b> + verbe <b>négatif</b> : rien, personne, nulle part.',
        'La particule de lieu se place <b>entre</b> どこ et も : どこ<b>へ</b>も 行きません.'
      ],
      ex: [
        ['Ｑ：何[なに]か 　 あります=ある か 。', 'Il y a quelque chose ?'],
        ['Ａ：はい 、 ケーキ が 　 あります=ある 。 ／ いいえ 、 何[なに]も 　 ありません=ある 。', 'Oui, il y a un gâteau. / Non, il n’y a rien.'],
        ['Ｑ：どこか へ 　 行[い]きます=行く か 。 　 Ａ：いいえ 、 どこへも 　 行[い]きません=行く 。', 'Vous allez quelque part ? — Non, nulle part.']
      ]
    }
  ],

  extraVocab: ['春', '夏', '秋', '冬'],
  vocabGroups: [
    ['all', 'Vocabulaire (p.8-9)', e => e.l === 8 && !['saison', 'verbe', 'indéfini'].includes(e.c)],
    ['indef', 'Indéfinis', e => e.c === 'indéfini'],
    ['pos', 'Positions (rappel L6)', e => e.c === 'position'],
    ['season', 'Saisons (四季)', e => e.c === 'saison', 'l8-saisons'],
    ['verbe', 'あります／います', e => ['ある', 'いる'].includes(e.base)]
  ],

  exercises: [
    {
      id: 'e8-intrus', src: 'book', page: 9, type: 'intrus', title: 'Cherchez l’intrus',
      lead: 'Touchez le mot qui ne va pas avec les autres.',
      items: [
        { words: ['かべ', 'こたつ', 'まど', 'ペット', 'きんぎょばち'], a: 3, why: 'ペット est vivant : on dit います. Les autres : あります.' },
        { words: ['がっこう', 'すしや', 'じんじゃ', 'スーパー', 'ポスト'], a: 4, why: 'Les autres sont des lieux où l’on entre.' },
        { words: ['バカンス', 'スーツケース', 'ベッド', 'ポスター', 'ボール'], a: 0, why: 'Les autres sont des objets.' },
        { words: ['こんしゅうまつ', 'きのう', 'やせい', 'こんばん', 'ふゆ'], a: 2, why: 'Les autres sont des moments.' }
      ]
    },
    {
      id: 'e8-lieu', src: 'book', page: 10, type: 'reveal', g: '8-1', title: 'LIEU に NOM が います／あります',
      lead: 'Faites la phrase : います pour les êtres vivants, あります pour les choses.',
      items: [
        { q: '教室[きょうしつ] ／ 学生[がくせい]', a: '教室[きょうしつ] に 　 学生[がくせい] が 　 います=いる 。', ex: true },
        { q: '映画館[えいがかん] ／ ニコラ', a: '映画館[えいがかん] に 　 ニコラ さん が 　 います=いる 。' },
        { q: 'ロビー ／ 電話[でんわ]', a: 'ロビー に 　 電話[でんわ] が 　 あります=ある 。' },
        { q: 'そこ ／ 入口[いりぐち]', a: 'そこ に 　 入口[いりぐち] が 　 あります=ある 。' },
        { q: 'あそこ ／ 鳥[とり]', a: 'あそこ に 　 鳥[とり] が 　 います=いる 。' },
        { q: '食堂[しょくどう] ／ くみ', a: '食堂[しょくどう] に 　 くみ さん が 　 います=いる 。' },
        { q: 'ここ ／ トイレ', a: 'ここ に 　 トイレ が 　 あります=ある 。' }
      ]
    },
    {
      id: 'e8-pos', src: 'book', page: 10, type: 'reveal', g: '8-P', img: 'l8-positions', title: 'NOM の POSITION に',
      lead: 'Regardez les trois dessins et situez le second nom par rapport au premier.',
      items: [
        { q: 'はこ ・ 女[おんな]の子[こ]', a: 'はこ の 　 前[まえ] に 　 女[おんな]の子[こ] が 　 います=いる 。', ex: true },
        { q: 'ボール ・ 犬[いぬ]', a: 'ボール の 　 上[うえ] に 　 犬[いぬ] が 　 います=いる 。' },
        { q: 'ねこ ・ 犬[いぬ]', a: 'ねこ の 　 下[した] に 　 犬[いぬ] が 　 います=いる 。' },
        { q: 'ボール と 犬[いぬ] ・ ねこ', a: 'ボール と 　 犬[いぬ] の 　 あいだ に 　 ねこ が 　 います=いる 。' },
        { q: 'ノート ・ えんぴつ', a: 'ノート の 　 右[みぎ] に 　 えんぴつ が 　 あります=ある 。' },
        { q: 'ノート ・ はさみ', a: 'ノート の 　 左[ひだり] に 　 はさみ が 　 あります=ある 。' },
        { q: 'けしゴム ・ ノート', a: 'けしゴム の 　 下[した] に 　 ノート が 　 あります=ある 。' },
        { q: 'はこ ・ ケーキ', a: 'はこ の 　 中[なか] に 　 ケーキ が 　 あります=ある 。' },
        { q: 'はこ ・ フォーク', a: 'はこ の 　 右[みぎ] に 　 フォーク が 　 あります=ある 。' },
        { q: 'はこ ・ 女[おんな]の子[こ]', a: 'はこ の 　 後[うし]ろ に 　 女[おんな]の子[こ] が 　 います=いる 。' }
      ]
    },
    {
      id: 'e8-nani', src: 'book', page: 11, type: 'reveal', g: '8-2', img: 'l8-salle', title: '何が ありますか／いますか。だれが いますか。',
      lead: 'Posez la question, un élève répond en regardant le dessin.',
      items: [
        { q: 'いす の 下[した] ／ 何[なに]', a: 'いす の 下[した] に 　 何[なに] が 　 います=いる か 。 ── ねこ が 　 います=いる 。' },
        { q: 'テーブル の 上[うえ] ／ 何[なに]', a: 'テーブル の 上[うえ] に 　 何[なに] が 　 あります=ある か 。 ── 金魚[きんぎょ]ばち と 　 カメラ が 　 あります=ある 。' },
        { q: 'テーブル の 後[うし]ろ ／ だれ', a: 'テーブル の 後[うし]ろ に 　 だれ が 　 います=いる か 。 ── 男[おとこ] の 人[ひと] が 　 います=いる 。' },
        { q: 'カメラ の 左[ひだり] ／ 何[なに]', a: 'カメラ の 左[ひだり] に 　 何[なに] が 　 あります=ある か 。 ── 金魚[きんぎょ]ばち が 　 あります=ある 。' },
        { q: '金魚[きんぎょ]ばち の 中[なか] ／ 何[なに]', a: '金魚[きんぎょ]ばち の 中[なか] に 　 何[なに] が 　 います=いる か 。 ── 金魚[きんぎょ] が 　 います=いる 。' },
        { q: 'テーブル の 前[まえ] ／ 何[なに]', a: 'テーブル の 前[まえ] に 　 何[なに] が 　 います=いる か 。 ── 犬[いぬ] が 　 います=いる 。' }
      ]
    },
    {
      id: 'e8-ka', src: 'book', page: 11, type: 'reveal', g: '8-4', img: 'l8-salle', title: '何か／だれか ・ 何も／だれも',
      lead: 'Même dessin. Répondez par はい ou いいえ.',
      items: [
        { q: 'いす の 下[した] に 　 何[なに]か 　 います=いる か 。 → はい 、 ＿', a: 'ねこ が 　 います=いる 。' },
        { q: 'テーブル の 前[まえ] に 　 だれか 　 います=いる か 。 → いいえ 、 ＿', a: 'だれも 　 いません=いる 。' },
        { q: 'テーブル の 下[した] に 　 何[なに]か 　 あります=ある か 。 → いいえ 、 ＿', a: '何[なに]も 　 ありません=ある 。' },
        { q: 'まど の 外[そと] に 　 何[なに]か 　 います=いる か 。 → はい 、 ＿', a: '鳥[とり] が 　 います=いる 。' }
      ]
    },
    {
      id: 'e8-josushi', src: 'book', page: 12, type: 'reveal', g: '8-3', img: 'l8-chambre', title: 'Auxiliaires numéraux',
      lead: 'Comptez sur le dessin. Les nombres sont ma lecture du dessin : vérifiez-les avec la classe.',
      items: [
        { q: 'こたつ の 上[うえ] に 　 みかん が 　 いくつ 　 あります=ある か 。', a: '{３つ|みっつ} 　 あります=ある 。', ex: true },
        { q: 'へや の 中[なか] に 　 ねこ が 　 {何|なん}びき 　 います=いる か 。', a: '{５ひき|ごひき} 　 います=いる 。' },
        { q: 'かべ に 　 ポスター が 　 {何|なん}まい 　 あります=ある か 。', a: '{３まい|さんまい} 　 あります=ある 。' },
        { q: 'たな の 上[うえ] に 　 えんぴつ が 　 {何|なん}ぼん 　 あります=ある か 。', a: '{４本|よんほん} 　 あります=ある 。' },
        { q: 'ベッド の 上[うえ] に 　 本[ほん] が 　 {何|なん}さつ 　 あります=ある か 。', a: '{３さつ|さんさつ} 　 あります=ある 。' },
        { q: 'たな に 　 テレビ が 　 {何台|なんだい} 　 あります=ある か 。', a: '{１台|いちだい} 　 あります=ある 。' },
        { q: 'まど の そば に 　 くつした が 　 {何|なん}そく 　 あります=ある か 。', a: '{３そく|さんぞく} 　 あります=ある 。（ et une chaussette seule ! ）', open: true }
      ]
    },
    {
      id: 'e8-dokoka', src: 'book', page: 13, type: 'reveal', g: '8-4', title: '何か／何も ・ だれか／だれも ・ どこか／どこも',
      lead: 'Répondez avec l’indication entre parenthèses.',
      items: [
        { q: '夏休[なつやす]み に 　 どこか へ 　 行[い]きます=行く か 。（はい・トルコ）', a: 'はい 、 トルコ へ 　 行[い]きます=行く 。' },
        { q: '今晩[こんばん] 　 どこか へ 　 行[い]きます=行く か 。（いいえ）', a: 'いいえ 、 どこへも 　 行[い]きません=行く 。' },
        { q: '朝[あさ]ごはん に 　 何[なに]か 　 のみます=飲む か 。（はい・コーヒー）', a: 'はい 、 コーヒー を 　 のみます=飲む 。' },
        { q: 'おやつ に 　 何[なに]か 　 食[た]べます=食べる か 。（はい・ケーキ）', a: 'はい 、 ケーキ を 　 食[た]べます=食べる 。' },
        { q: 'デパート で 　 何[なに]か 　 買[か]います=買う か 。（いいえ）', a: 'いいえ 、 何[なに]も 　 買[か]いません=買う 。' },
        { q: '何[なに]か 　 スポーツ を 　 します=する か 。（はい・テニス）', a: 'はい 、 テニス を 　 します=する 。' },
        { q: 'だれか 　 ゴルフ を 　 します=する か 。（はい・グレゴリー）', a: 'はい 、 グレゴリー さん が 　 します=する 。' },
        { q: 'だれか 　 ラグビー を 　 します=する か 。（いいえ）', a: 'いいえ 、 だれも 　 しません=する 。' },
        { q: '何[なに]か 　 質問[しつもん] が 　 あります=ある か 。（いいえ）', a: 'いいえ 、 何[なに]も 　 ありません=ある 。' }
      ]
    },
    {
      id: 'e8-agenda', sec: 'yomu', src: 'book', page: 17, type: 'reveal', g: '8-1', title: '月曜日に 日本語のテストが あります',
      lead: 'Lisez l’agenda, puis répondez.', agenda: [['月', '日本語[にほんご]のテスト'], ['火', 'アルバイト'], ['水', 'ロックのコンサート'], ['木', 'アルバイト'], ['金', 'パーティー'], ['土', 'デパートで買[か]い物[もの]'], ['日', '動物園[どうぶつえん]']],
      items: [
        { q: '火曜日[かようび] に 　 テスト が 　 あります=ある か 。', a: 'いいえ 、 ありません=ある 。 アルバイト が 　 あります=ある 。' },
        { q: '水曜日[すいようび] に 　 何[なに]か 　 あります=ある か 。', a: 'はい 、 ロック の 　 コンサート が 　 あります=ある 。' },
        { q: '木曜日[もくようび] に 　 何[なに] が 　 あります=ある か 。', a: 'アルバイト が 　 あります=ある 。' },
        { q: '金曜日[きんようび] に 　 何[なに]か 　 あります=ある か 。', a: 'はい 、 パーティー が 　 あります=ある 。' },
        { q: '土曜日[どようび] に 　 何[なに]か 　 します=する か 。', a: 'はい 、 デパート で 　 買[か]い物[もの] を 　 します=する 。' },
        { q: '日曜日[にちようび] に 　 どこか へ 　 行[い]きます=行く か 。', a: 'はい 、 動物園[どうぶつえん] へ 　 行[い]きます=行く 。' }
      ]
    },
    {
      id: 'e8-ecrire', sec: 'kaku', src: 'book', page: 17, type: 'fill', g: '8-4', title: 'Complétez avec le mot qui convient',
      lead: 'Touchez une case, puis le mot.',
      options: ['何か', '何が', '何も', 'だれか', 'だれが', 'だれも', 'どこへも', '何台', '何人'],
      items: [
        { q: 'はこ の 中[なか] に 　 ＿ 　 あります=ある か 。 … はい 、 ケーキ が 　 あります=ある 。', a: [['何か']] },
        { q: 'いす の 下[した] に 　 ＿ 　 います=いる か 。 … 犬[いぬ] が 　 います=いる 。', a: [['何が']] },
        { q: '海[うみ] の 中[なか] に 　 ＿ 　 あります=ある か 。 … 大[おお]きな 　 鳥居[とりい] が 　 あります=ある 。', a: [['何が']] },
        { q: '事務室[じむしつ] に 　 だれか 　 います=いる か 。 … ＿ 　 いません=いる 。', a: [['だれも']] },
        { q: '日曜日[にちようび] に 　 どこか へ 　 行[い]きます=行く か 。 … ＿ 　 行[い]きません=行く 。', a: [['どこへも']] },
        { q: 'うち に 　 ＿ 　 います=いる か 。 … 母[はは] が 　 います=いる 。', a: [['だれが']] },
        { q: '会社[かいしゃ] に 　 ＿ 　 車[くるま] が 　 あります=ある か 。 … {２台|にだい} 　 あります=ある 。', a: [['何台']] },
        { q: '学校[がっこう] に 　 ＿ 　 先生[せんせい] が 　 います=いる か 。 … {８人|はちにん} 　 います=いる 。', a: [['何人']] },
        { q: 'うち に 　 ＿ 　 います=いる か 。 … はい 、 犬[いぬ] が 　 います=いる 。', a: [['何か']] },
        { q: '朝[あさ]ごはん に 　 何[なに]か 　 食[た]べます=食べる か 。 … いいえ 、 ＿ 　 食[た]べません=食べる 。', a: [['何も']] }
      ],
      note: 'Indice : si la réponse commence par はい ou いいえ, la question demandait 何か ou だれか.'
    },
    {
      id: 'e8-questions', sec: 'kaku', src: 'book', page: 18, type: 'reveal', title: 'Répondez aux questions',
      lead: 'Questions personnelles : un élève répond à l’oral, la case montre un exemple.',
      items: [
        { q: 'へや に 　 だれか 　 います=いる か 。', a: 'いいえ 、 だれも 　 いません=いる 。', open: true },
        { q: 'うち の 近[ちか]く に 　 スーパー が 　 あります=ある か 。', a: 'はい 、 あります=ある 。', open: true },
        { q: 'あなた の うち に 　 ペット が 　 います=いる か 。', a: 'はい 、 ねこ が 　 {２ひき|にひき} 　 います=いる 。', open: true },
        { q: '今週末[こんしゅうまつ] に 　 何[なに]か 　 あります=ある か 。', a: 'はい 、 パーティー が 　 あります=ある 。', open: true },
        { q: 'バカンス に 　 どこか へ 　 行[い]きます=行く か 。', a: 'いいえ 、 どこへも 　 行[い]きません=行く 。', open: true }
      ]
    },
    {
      id: 'e8-kanji', sec: 'kanji', src: 'book', page: 156, type: 'reveal', title: 'Lisez les kanji',
      lead: 'Lisez la phrase sans furigana ; la case affiche la lecture.', plainQ: true,
      items: [
        { q: 'もうすぐ 夏休[なつやす]み です 。', a: 'もうすぐ 夏休[なつやす]み です 。' },
        { q: '海[うみ] へ 行[い]きます 。', a: '海[うみ] へ 行[い]きます 。' },
        { q: '毎日[まいにち] 、 お米[こめ] を 食[た]べます 。', a: '毎日[まいにち] 、 お米[こめ] を 食[た]べます 。' },
        { q: '市場[いちば] まで 　 バス で 　 来[き]ます 。', a: '市場[いちば] まで 　 バス で 　 来[き]ます 。' },
        { q: '先週[せんしゅう] 、 南[みなみ] の 島[しま] に 　 行[い]きました 。', a: '先週[せんしゅう] 、 南[みなみ] の 島[しま] に 　 行[い]きました 。' },
        { q: '来月[らいげつ] 、 休日[きゅうじつ] は 　 あります か 。', a: '来月[らいげつ] 、 休日[きゅうじつ] は 　 あります か 。' },
        { q: '日本[にほん] の 冬[ふゆ] は 、 さむい です か 。', a: '日本[にほん] の 冬[ふゆ] は 、 さむい です か 。' },
        { q: '春休[はるやす]み は 、 海外[かいがい] へ 　 行[い]きます 。', a: '春休[はるやす]み は 、 海外[かいがい] へ 　 行[い]きます 。' }
      ]
    },

    // ——— nouveaux ———
    { id: 'n8-aruiru', src: 'new', type: 'gen', gen: 'aruiru', g: '8-1', title: 'あります ou います ?', lead: 'Phrases tirées au hasard : vivant → います, chose ou événement → あります.' },
    { id: 'n8-scene', src: 'new', type: 'gen', gen: 'scene', g: '8-P', title: 'Où est-il ?', lead: 'Regardez la scène et choisissez la bonne phrase. Droite et gauche : du point de vue de la classe.' },
    { id: 'n8-counter', src: 'new', type: 'gen', gen: 'counter', g: '8-3', title: 'Lire les auxiliaires numéraux', lead: 'Les pièges : いっぴき, さんぼん, ろっぽん, はっさつ, さんぞく, ひとり, ふたり…' },
    {
      id: 'n8-sprint', src: 'new', type: 'quiz', title: 'Sprint : が・に・か・も', lead: 'Une phrase, un mot manquant.', shuffle: true,
      items: [
        { q: '島[しま] に 　 鹿[しか] ＿ 　 います=いる 。', o: ['が', 'を', 'で', 'も'], a: 'が', g: '8-1' },
        { q: '教室[きょうしつ] ＿ 　 学生[がくせい] が 　 います=いる 。', o: ['に', 'を', 'が', 'へ'], a: 'に', g: '8-1' },
        { q: 'いいえ 、 何[なに] ＿ 　 ありません=ある 。', o: ['も', 'か', 'が', 'を'], a: 'も', g: '8-4' },
        { q: 'いいえ 、 だれ ＿ 　 いません=いる 。', o: ['も', 'か', 'が', 'に'], a: 'も', g: '8-4' },
        { q: 'いいえ 、 どこ へ ＿ 　 行[い]きません=行く 。', o: ['も', 'か', 'が', 'に'], a: 'も', g: '8-4' },
        { q: '日曜日[にちようび] に 　 どこ ＿ へ 　 行[い]きます=行く か 。', o: ['か', 'も', 'が', 'に'], a: 'か', g: '8-4' },
        { q: '月曜日[げつようび] に 　 テスト ＿ 　 あります=ある 。', o: ['が', 'を', 'に', 'へ'], a: 'が', g: '8-1' },
        { q: 'はこ の 中[なか] ＿ 　 ケーキ が 　 あります=ある 。', o: ['に', 'で', 'を', 'へ'], a: 'に', g: '8-P' },
        { q: '動物園[どうぶつえん] に 　 パンダ が 　 ＿ 。', o: ['います=いる', 'あります=ある'], a: 'います=いる', g: '8-1' },
        { q: 'あそこ に 　 ポスト が 　 ＿ 。', o: ['あります=ある', 'います=いる'], a: 'あります=ある', g: '8-1' },
        { q: '今週末[こんしゅうまつ] 　 時間[じかん] が 　 ＿ 。', o: ['あります=ある', 'います=いる'], a: 'あります=ある', g: '8-1' },
        { q: 'テーブル の 上[うえ] に 　 おさら が 　 {５まい|ごまい} 　 ＿ 。', o: ['あります=ある', 'います=いる'], a: 'あります=ある', g: '8-3' },
        { q: 'いす の 下[した] に 　 ＿ 　 います=いる か 。 … はい 、 ねこ が 　 います=いる 。', o: ['何[なに]か', '何[なに]も', 'だれも', 'どこか'], a: '何[なに]か', g: '8-4' },
        { q: '男[おとこ]の子[こ] の 後[うし]ろ に 　 ＿ 　 います=いる か 。 … 先生[せんせい] が 　 います=いる 。', o: ['だれが', 'だれも', '何[なに]も', 'どこが'], a: 'だれが', g: '8-2' }
      ]
    },
    {
      id: 'n8-order', src: 'new', type: 'order', title: 'Remettez la phrase en ordre', lead: 'Touchez les morceaux dans l’ordre.',
      items: [
        { c: ['島[しま]に', '野生[やせい]の鹿[しか]が', 'たくさん', 'います。'], ok: [[0, 1, 2, 3]], fr: 'Il y a beaucoup de cerfs sauvages sur l’île.' },
        { c: ['海[うみ]の中[なか]に', '大[おお]きな鳥居[とりい]が', 'あります。'], ok: [[0, 1, 2]], fr: 'Il y a un grand torii dans la mer.' },
        { c: ['テーブルの上[うえ]に', 'おさらが', '５まい', 'あります。'], ok: [[0, 1, 2, 3]], fr: 'Il y a cinq assiettes sur la table.' },
        { c: ['いいえ、', 'どこへも', '行[い]きません。'], ok: [[0, 1, 2]], fr: 'Non, je ne vais nulle part.' },
        { c: ['犬[いぬ]と', 'ねこの', 'あいだに', 'はこが', 'あります。'], ok: [[0, 1, 2, 3, 4]], fr: 'Il y a une boîte entre le chien et le chat.' },
        { c: ['アパートの', 'となりに', 'コンビニが', 'あります。'], ok: [[0, 1, 2, 3]], fr: 'Il y a une supérette à côté de l’immeuble.' }
      ]
    }
  ],

  kanji: [
    { k: '春', bu: '日', kun: 'はる', on: 'シュン', fr: 'printemps', ex: [['春風[はるかぜ]', 'vent de printemps'], ['立春[りっしゅん]', 'début du printemps']] },
    { k: '夏', bu: '夊', kun: 'なつ', on: 'カ・ゲ', fr: 'été', ex: [['夏休[なつやす]み', 'vacances d’été'], ['夏至[げし]', 'solstice d’été']] },
    { k: '秋', bu: '禾', kun: 'あき', on: 'シュウ', fr: 'automne', ex: [['秋風[あきかぜ]', 'vent d’automne'], ['秋分[しゅうぶん]', 'équinoxe d’automne']] },
    { k: '冬', bu: '冫', kun: 'ふゆ', on: 'トウ', fr: 'hiver', ex: [['冬休[ふゆやす]み', 'vacances d’hiver'], ['冬眠[とうみん]', 'hibernation']] },
    { k: '海', bu: '氵', kun: 'うみ', on: 'カイ', fr: 'mer', ex: [['海外[かいがい]', 'l’étranger'], ['海水浴[かいすいよく]', 'bain de mer']] },
    { k: '島', bu: '山', kun: 'しま', on: 'トウ', fr: 'île', ex: [['宮島[みやじま]', 'Miyajima'], ['列島[れっとう]', 'archipel']] },
    { k: '休', bu: '亻', kun: 'やす(む)', on: 'キュウ', fr: 'repos', ex: [['休日[きゅうじつ]', 'jour de repos'], ['夏休[なつやす]み', 'vacances d’été']] },
    { k: '食', bu: '食', kun: 'た(べる)', on: 'ショク', fr: 'manger', ex: [['食事[しょくじ]', 'repas'], ['食堂[しょくどう]', 'cantine']] },
    { k: '行', bu: '行', kun: 'い(く)・おこな(う)', on: 'コウ・ギョウ', fr: 'aller', ex: [['旅行[りょこう]', 'voyage'], ['銀行[ぎんこう]', 'banque']] },
    { k: '来', bu: '木', kun: 'く(る)', on: 'ライ', fr: 'venir', ex: [['来年[らいねん]', 'l’an prochain'], ['来月[らいげつ]', 'le mois prochain']] },
    { k: '市', bu: '巾', kun: 'いち', on: 'シ', fr: 'marché, ville', ex: [['市場[いちば]', 'marché'], ['市役所[しやくしょ]', 'mairie']] },
    { k: '先', bu: '儿', kun: 'さき', on: 'セン', fr: 'avant, pointe', ex: [['先生[せんせい]', 'professeur'], ['先週[せんしゅう]', 'la semaine dernière']] },
    { k: '毎', bu: '毋', kun: '', on: 'マイ', fr: 'chaque', ex: [['毎日[まいにち]', 'tous les jours'], ['毎月[まいつき]', 'tous les mois']] }
  ],
  kanjiVerbs: []
};
