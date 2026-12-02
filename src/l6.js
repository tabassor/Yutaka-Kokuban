/* Leçon 6 — 人や物の存在 EXISTENCE (Manuel débutant I, p.97-114 ; kanji de position p.172-175) */
(function () {
const V = window.dictAdd([
  // 語彙 p.100-101
  { k: '今[いま]', r: 'いま', fr: 'maintenant', c: 'temps' },
  { k: '駅[えき]', r: 'えき', fr: 'gare', c: 'lieu' },
  { k: 'カレンダー', r: 'カレンダー', fr: 'calendrier', c: 'objet' },
  { k: '教科書[きょうかしょ]', r: 'きょうかしょ', fr: 'manuel scolaire', c: 'objet' },
  { k: '消[け]しゴム', r: 'けしゴム', fr: 'gomme', c: 'objet' },
  { k: '下駄箱[げたばこ]', r: 'げたばこ', fr: 'armoire à chaussures', c: 'objet' },
  { k: 'ごみばこ', r: 'ごみばこ', fr: 'poubelle', c: 'objet' },
  { k: '事務所[じむしょ]', r: 'じむしょ', fr: 'bureau (bâtiment)', c: 'lieu' },
  { k: '社長[しゃちょう]', r: 'しゃちょう', fr: 'président, gérant', c: 'personne' },
  { k: 'スリッパ', r: 'スリッパ', fr: 'chaussons', c: 'objet' },
  { k: '石[せっ]けん', r: 'せっけん', fr: 'savon', c: 'objet' },
  { k: '洗面台[せんめんだい]', r: 'せんめんだい', fr: 'lavabo', c: 'objet' },
  { k: '大使館[たいしかん]', r: 'たいしかん', fr: 'ambassade', c: 'lieu' },
  { k: 'タオル', r: 'タオル', fr: 'serviette', c: 'objet' },
  { k: 'たな', r: 'たな', fr: 'étagère', c: 'objet' },
  { k: 'テーブル', r: 'テーブル', fr: 'table', c: 'objet' },
  { k: 'デジカメ', r: 'デジカメ', fr: 'appareil photo numérique', c: 'objet' },
  { k: '電話[でんわ]', r: 'でんわ', fr: 'téléphone', c: 'objet' },
  { k: '動物園[どうぶつえん]', r: 'どうぶつえん', fr: 'zoo', c: 'lieu' },
  { k: '図書館[としょかん]', r: 'としょかん', fr: 'bibliothèque', c: 'lieu' },
  { k: '仲居[なかい]', r: 'なかい', fr: 'serveuse d’étage dans un ryokan', c: 'personne' },
  { k: 'はさみ', r: 'はさみ', fr: 'ciseaux', c: 'objet' },
  { k: 'パソコン', r: 'パソコン', fr: 'ordinateur personnel', c: 'objet' },
  { k: '歯[は]ブラシ', r: 'はブラシ', fr: 'brosse à dents', c: 'objet' },
  { k: '引[ひ]き出[だ]し', r: 'ひきだし', fr: 'tiroir', c: 'objet' },
  { k: 'ファイル', r: 'ファイル', fr: 'classeur', c: 'objet' },
  { k: '店[みせ]', r: 'みせ', fr: 'magasin', c: 'lieu', alt: ['お店'] },
  { k: '郵便局[ゆうびんきょく]', r: 'ゆうびんきょく', fr: 'bureau de poste', c: 'lieu' },
  { k: '浴衣[ゆかた]', r: 'ゆかた', fr: 'kimono de coton', c: 'objet' },
  { k: '旅館[りょかん]', r: 'りょかん', fr: 'auberge traditionnelle japonaise', c: 'lieu' }
], 6);
const R = window.dictAdd([
  // 部屋 · 階 p.101
  { k: '受付[うけつけ]', r: 'うけつけ', fr: 'réception, accueil', c: 'lieu' },
  { k: 'コピー室[しつ]', r: 'コピーしつ', fr: 'salle de photocopie', c: 'lieu' },
  { k: '事務室[じむしつ]', r: 'じむしつ', fr: 'bureau (pièce)', c: 'lieu' },
  { k: '社長室[しゃちょうしつ]', r: 'しゃちょうしつ', fr: 'bureau du président', c: 'lieu' },
  { k: '食堂[しょくどう]', r: 'しょくどう', fr: 'cantine, salle à manger', c: 'lieu' },
  { k: 'ロビー', r: 'ロビー', fr: 'hall', c: 'lieu' },
  { k: '階[かい]', r: '～かい（がい）', fr: 'étage', c: 'compteur' },
  { k: '屋上[おくじょう]', r: 'おくじょう', fr: 'toit-terrasse', c: 'lieu' },
  { k: '地下[ちか]', r: 'ちか', fr: 'sous-sol', c: 'lieu' }
], 6);
const P = window.dictAdd([
  // 位置詞 p.102
  { k: '上[うえ]', r: 'うえ', fr: 'en haut, dessus, sur', c: 'position', g: '6-P' },
  { k: '下[した]', r: 'した', fr: 'en bas, dessous, sous', c: 'position', g: '6-P' },
  { k: '中[なか]', r: 'なか', fr: 'dans, au milieu', c: 'position', g: '6-P' },
  { k: '外[そと]', r: 'そと', fr: 'dehors', c: 'position', g: '6-P' },
  { k: '前[まえ]', r: 'まえ', fr: 'devant', c: 'position', g: '6-P' },
  { k: '後[うし]ろ', r: 'うしろ', fr: 'derrière', c: 'position', g: '6-P' },
  { k: '右[みぎ]', r: 'みぎ', fr: 'droite', c: 'position', g: '6-P' },
  { k: '左[ひだり]', r: 'ひだり', fr: 'gauche', c: 'position', g: '6-P' },
  { k: '間[あいだ]', r: 'あいだ', fr: 'entre, milieu', c: 'position', g: '6-P', alt: ['あいだ'] },
  { k: 'そば', r: 'そば', fr: 'près', c: 'position', g: '6-P' },
  { k: 'となり', r: 'となり', fr: 'à côté', c: 'position', g: '6-P' }
], 6);
window.dictAdd([
  { k: 'ある', r: 'ある（あります）', fr: 'il y a, se trouver (choses)', c: 'verbe', grp: 1, g: '6-1', alt: ['あります', 'ありません'] },
  { k: 'いる', r: 'いる（います）', fr: 'il y a, se trouver (êtres vivants)', c: 'verbe', grp: 2, g: '6-2', alt: ['います', 'いません'] },
  { k: 'に', r: 'に', fr: 'à, dans (lieu où l’on se trouve)', c: 'particule', g: '6-1' },
  { k: 'や', r: 'や', fr: 'et (liste non exhaustive)', c: 'particule', g: '6-3' },
  { k: 'よ', r: 'よ', fr: 'je vous assure (information nouvelle)', c: 'particule', g: '6-3' },
  { k: 'ええと', r: 'ええと', fr: 'euh, voyons', c: 'expression' },
  { k: 'あのう', r: 'あのう', fr: 'euh, excusez-moi (hésitation)', c: 'expression' },
  { k: 'わかりました', r: 'わかりました', fr: 'entendu, j’ai compris', c: 'expression' },
  { k: 'わかりません', r: 'わかりません', fr: 'je ne sais pas, je ne comprends pas', c: 'expression' },
  { k: 'お茶[ちゃ]', r: 'おちゃ', fr: 'thé', c: 'boisson' },
  { k: '冷蔵庫[れいぞうこ]', r: 'れいぞうこ', fr: 'réfrigérateur', c: 'objet' },
  { k: '上野動物園[うえのどうぶつえん]', r: 'うえのどうぶつえん', fr: 'zoo d’Ueno', c: 'lieu' },
  { k: 'パンダ', r: 'パンダ', fr: 'panda', c: 'animal' },
  { k: 'エレベーター', r: 'エレベーター', fr: 'ascenseur', c: 'objet' },
  { k: 'いちばん', r: 'いちばん', fr: 'le plus', c: 'adverbe' },
  { k: '段目[だんめ]', r: 'だんめ', fr: '-ième rayon, niveau', c: 'compteur' },
  { k: '鎌倉[かまくら]', r: 'かまくら', fr: 'Kamakura', c: 'lieu' },
  { k: '山川[やまかわ]', r: 'やまかわ', fr: 'Yamakawa (nom)', c: 'nom propre', extra: true },
  { k: '田中[たなか]', r: 'たなか', fr: 'Tanaka (nom)', c: 'nom propre', extra: true },
  { k: 'ルーシー', r: 'ルーシー', fr: 'Lucie', c: 'nom propre', extra: true },
  { k: '病院[びょういん]', r: 'びょういん', fr: 'hôpital', c: 'lieu' },
  { k: '銀行[ぎんこう]', r: 'ぎんこう', fr: 'banque', c: 'lieu' }
], 6);

window.COURSE[6] = {
  n: 6, color: '#cb4f98', bg: '#f5e1ed', bookNo: 1, book: 'Manuel débutant I', photo: 'l6-photo', photoCap: '鹿苑寺（金閣寺）、京都［ろくおんじ（きんかくじ）、きょうと］ · Kinkaku-ji, le pavillon d’or, Kyoto', pageRange: [97, 114], kanjiPages: [172, 175], vocabPage: 100,
  title: 'セシル さん は 　 います か 。',
  theme: '人[ひと]や物[もの]の存在[そんざい]', themeFr: 'Existence',
  objective: '人[ひと] （ 動物[どうぶつ] ） や 物[もの]の 所在[しょざい]を 言[い]います 。',
  objectiveFr: 'Dire où se trouve une chose ou une personne (un animal).',
  pages: 'Manuel débutant I, p.97-114',
  verbs: ['ある', 'いる'], conjForms: ['masu', 'neg'],
  duel: ['aruiru', 'scene', 'sprint'],
  kanjiTitle: '６課 位置 · p.172-175',
  wordFiche: { 'に': '6-1', 'や': '6-3', 'よ': '6-3', 'どこ': '6-1' },
  vocab: [...V, ...R, ...P],

  structures: [
    { pat: 'X は Y に あります。', ex: 'おさら は 　 テーブル の 上[うえ] に 　 あります=ある 。', g: '6-1' },
    { pat: 'X は Y に います。', ex: '学生[がくせい] 　 は 　 教室[きょうしつ] 　 に 　 います=いる 。', g: '6-2' },
    { pat: 'X は どこ に ありますか。', ex: 'おさら は 　 どこ 　 に 　 あります=ある か 。', g: '6-1' },
    { pat: 'X は Y に ありません／いません。', ex: '学生[がくせい] 　 は 　 教室[きょうしつ] 　 に 　 いません=いる 。', g: '6-2' }
  ],

  texts: [
    {
      id: 'kaiwa', label: '会話[かいわ]１', fr: 'À l’école', page: 98,
      title: '６課 　 セシル さん は 　 います か 。',
      roles: ['ジー', 'くみ'],
      lines: [
        ['ジー', 'くみ さん 、 セシル さん は 　 います=いる か 。', 'Kumi, Cécile est là ?'],
        ['くみ', 'いいえ 、 いません=いる 。', 'Non, elle n’est pas là.'],
        ['ジー', 'どこ に 　 います=いる か 。', 'Où est-elle ?'],
        ['くみ', 'ええと 、 今[いま] は 　 京都[きょうと] に 　 います=いる よ 。', 'Euh, en ce moment, elle est à Kyoto.'],
        ['ジー', 'ああ 、 そうですか 。', 'Ah, je vois.']
      ],
      questions: [
        { q: 'セシル は 　 学校[がっこう] に 　 います=いる か 。', a: 'いいえ 、 いません=いる 。' },
        { q: 'セシル は 　 どこ に 　 います=いる か 。', a: '京都[きょうと] に 　 います=いる 。' }
      ]
    },
    {
      id: 'kaiwa2', label: '会話[かいわ]２', fr: 'Au ryokan à Kyoto', page: 99,
      title: '京都[きょうと] の 旅館[りょかん] にて', roles: ['仲居', 'セシル'],
      lines: [
        ['仲居', '浴衣[ゆかた] と 　 タオル は 　 この 引[ひ]き出[だ]し の 　 中[なか] に 　 あります=ある 。', 'Le yukata et les serviettes sont dans ce tiroir.'],
        ['仲居', '歯[は]ブラシ や 　 石[せっ]けん は 　 洗面台[せんめんだい] の 　 上[うえ] に 　 あります=ある 。', 'La brosse à dents, le savon… sont sur le lavabo.'],
        ['セシル', 'はい 。 　 あのう 、 スリッパ は 　 どこ に 　 あります=ある か 。', 'D’accord. Euh, où sont les chaussons ?'],
        ['仲居', 'この 下駄箱[げたばこ] の 　 中[なか] に 　 あります=ある よ 。', 'Ils sont dans ce meuble à chaussures.'],
        ['セシル', 'お茶[ちゃ] は 　 あります=ある か 。', 'Est-ce qu’il y a du thé ?'],
        ['仲居', 'はい 、 テレビ の 　 右[みぎ] に 　 あります=ある 。', 'Oui, à droite de la télévision.'],
        ['セシル', 'わかりました 。 ありがとう 。', 'Entendu. Merci.']
      ],
      questions: [
        { q: 'タオル は 　 あります=ある か 。', a: 'はい 、 あります=ある 。 引[ひ]き出[だ]し の 　 中[なか] に 　 あります=ある 。' },
        { q: '石[せっ]けん は 　 どこ に 　 あります=ある か 。', a: '洗面台[せんめんだい] の 　 上[うえ] に 　 あります=ある 。' },
        { q: 'スリッパ は 　 どこ に 　 あります=ある か 。', a: '下駄箱[げたばこ] の 　 中[なか] に 　 あります=ある 。' }
      ]
    },
    {
      id: 'y1', label: '赤いペン、ありますか', fr: 'Tu as un stylo rouge ?', page: 111, trNote: true,
      title: '赤[あか]い ペン 、 あります=ある か 。', roles: ['ジー', 'ヤン'],
      lines: [
        ['ジー', 'ヤン さん 、 赤[あか]い ペン 、 あります=ある か 。', 'Yan, tu as un stylo rouge ?'],
        ['ヤン', '赤[あか]い ペン 。 どうぞ 。', 'Un stylo rouge… Tiens.'],
        ['ジー', 'あ 、 どうも 。', 'Ah, merci.']
      ]
    },
    {
      id: 'y2', label: 'どこにいますか', fr: 'Où est-il ?', page: 111, trNote: true,
      title: 'チャールズ さん は 　 どこ に 　 います=いる か 。', roles: ['カルロス', 'グレゴリー', 'ジー'],
      lines: [
        ['カルロス', 'チャールズ さん は 　 どこ に 　 います=いる か 。', 'Où est Charles ?'],
        ['グレゴリー', 'ええと … 　 わかりません 。 ジー さん 、 チャールズ さん は 。', 'Euh… je ne sais pas. Ji, Charles ?'],
        ['ジー', '{３階|さんがい} の 　 事務室[じむしつ] に 　 います=いる よ 。', 'Il est au bureau du 3e étage.'],
        ['カルロス', '{３階|さんがい} の 　 事務室[じむしつ] 　 です ね 。 　 どうも 。', 'Au bureau du 3e étage. Merci.'],
        ['ジー', 'いいえ 。', 'De rien.']
      ]
    }
  ],

  fiches: [
    { id: '6-1', num: '❶', book: 110, title: 'X は LIEU に あります。', aruiru: true, body: ['Pour dire où se trouvent les <b>choses</b> (inanimées) : X は LIEU <b>に</b> あります.', 'Négatif : ありません. Question : X は どこに ありますか.'], ex: [['エッフェルとう は 　 パリ に 　 あります=ある 。', 'La tour Eiffel est à Paris.']] },
    { id: '6-2', num: '❷', book: 110, title: 'X は LIEU に います。', body: ['Pour les <b>personnes et les animaux</b> : います. Négatif : いません.'], ex: [['パンダ は 　 上野動物園[うえのどうぶつえん] に 　 います=いる 。', 'Les pandas sont au zoo d’Ueno.']] },
    {
      id: '6-3', num: '❸', book: 110, title: 'X や Y は LIEU に あります／います（よ）。',
      body: ['<b>や</b> relie des éléments d’une même famille, sans en faire la liste complète (« et entre autres »).', '<b>よ</b> en fin de phrase : on donne une information que l’autre ne connaît pas.'],
      ex: [['ジュース 　 や 　 ビール 　 は 　 冷蔵庫[れいぞうこ] の 　 中[なか] に 　 あります=ある よ 。', 'Il y a des jus et des bières dans le réfrigérateur.'], ['パンダ 　 や 　 ぞう 　 は 　 上野動物園[うえのどうぶつえん] に 　 います=いる よ 。', 'Il y a des pandas et des éléphants au zoo d’Ueno.']]
    },
    { id: '6-P', num: '位置', added: true, title: 'NOM の POSITION に', positions: true, body: ['Pour situer précisément : <b>repère の position に</b>.', 'あいだ se construit avec deux repères : A と B の あいだ.', 'Le manuel donne aussi <b>そば</b> (près de).'], ex: [['テーブル の 　 下[した] に 　 ねこ が 　 います=いる 。', 'Il y a un chat sous la table.'], ['お父[とう]さん と 　 お母[かあ]さん の 　 間[あいだ]', 'entre le père et la mère']] }
  ],

  vocabGroups: [
    ['all', 'Vocabulaire (p.100-101)', e => V.includes(e.base)],
    ['heya', '部屋・階 · Pièces, étages', e => R.includes(e.base)],
    ['pos', '位置詞 · Positions (p.102)', e => P.includes(e.base)]
  ],

  exercises: [
    { id: 'e6-syll', src: 'book', page: 103, type: 'match', title: 'Reliez les syllabes', lead: 'Touchez un début de mot, puis sa fin.', pairs: [['ごみ', 'ばこ'], ['ひき', 'だし'], ['りょ', 'かん'], ['じむ', 'しつ'], ['おく', 'じょう'], ['うけ', 'つけ'], ['せっ', 'けん'], ['としょ', 'かん']] },
    { id: 'e6-ortho', src: 'book', page: 103, type: 'reveal', title: 'Corrigez l’orthographe', lead: 'Chaque mot contient une faute.', items: [['じむしょう', 'じむしょ'], ['ろょかん', 'りょかん'], ['うけちけ', 'うけつけ'], ['しょくど', 'しょくどう'], ['エレベター', 'エレベーター'], ['どしょかん', 'としょかん'], ['おくじゅう', 'おくじょう'], ['ゆうびんかく', 'ゆうびんきょく'], ['はちみ', 'はさみ'], ['ひきたし', 'ひきだし']].map(([q, a]) => ({ q, a })) },
    {
      id: 'e6-intrus', src: 'book', page: 103, type: 'intrus', title: 'Cherchez l’intrus', lead: 'Touchez le mot qui ne va pas avec les autres.',
      items: [
        { words: ['はさみ', 'ファイル', 'エレベーター', 'カレンダー', 'きょうかしょ'], a: 2, why: 'Les autres sont des fournitures de bureau.' },
        { words: ['きょうしつ', 'しょくどう', 'ロビー', 'コピーしつ', 'たな'], a: 4, why: 'Les autres sont des pièces.' },
        { words: ['りょかん', 'ゆうびんきょく', 'どうぶつえん', 'せっけん', 'としょかん'], a: 3, why: 'Les autres sont des lieux.' },
        { words: ['うえ', 'なか', 'みせ', 'した', 'うしろ'], a: 2, why: 'Les autres sont des positions.' },
        { words: ['みぎ', 'ちか', 'まえ', 'そと', 'ひだり'], a: 1, why: 'ちか (sous-sol) est un lieu ; les autres sont des positions.' }
      ],
      note: 'Le manuel écrit « ゆうびんきょ » à la ligne 3.'
    },
    {
      id: 'e6-grille', src: 'book', page: 104, type: 'reveal', title: 'Retrouvez les mots dans la grille', lead: 'Ouvrez la page pour voir la grille. Ici, les mots à trouver.', plainQ: true,
      items: [['gare', 'えき'], ['poubelle', 'ごみばこ'], ['savon', 'せっけん'], ['ambassade', 'たいしかん'], ['étagère', 'たな'], ['zoo', 'どうぶつえん'], ['bibliothèque', 'としょかん'], ['ciseaux', 'はさみ'], ['tiroir', 'ひきだし'], ['magasin', 'みせ'], ['cantine', 'しょくどう'], ['sous-sol', 'ちか']].map(([q, a]) => ({ q, a }))
    },
    {
      id: 'e6-aru', src: 'book', page: 105, type: 'reveal', g: '6-1', title: 'はい、あります · Présence d’une chose', lead: 'Posez la question, répondez はい.',
      items: [
        { q: 'ノート ／ つくえ の 上[うえ]', a: 'ノート は 　 つくえ の 上[うえ] に 　 あります=ある か 。 ── はい 、 あります=ある 。', ex: true },
        ...[['電話[でんわ]', 'たな の 上[うえ]'], ['パソコン', 'つくえ の 上[うえ]'], ['ペン', 'ノート の 右[みぎ]'], ['はさみ', '引[ひ]き出[だ]し の 中[なか]'], ['かばん', 'つくえ の 下[した]'], ['ごみばこ', 'つくえ の となり'], ['カレンダー', '電話[でんわ] の 左[ひだり]'], ['デジカメ', 'パソコン の 前[まえ]']]
          .map(([o, l]) => ({ q: o + ' ／ ' + l, a: o + ' は 　 ' + l + ' に 　 あります=ある か 。 ── はい 、 あります=ある 。' }))
      ]
    },
    {
      id: 'e6-arimasen', src: 'book', page: 105, type: 'reveal', g: '6-1', title: 'いいえ、ありません · Absence d’une chose', lead: 'Répondez いいえ, puis donnez le bon endroit (celui de l’exercice précédent).',
      items: [
        { q: 'ノート ／ かばん の 中[なか]', a: 'いいえ 、 ありません=ある 。 　 つくえ の 　 上[うえ] に あります=ある 。', ex: true },
        ...[['電話[でんわ]', 'つくえ の 上[うえ]', 'たな の 上[うえ]'], ['パソコン', 'たな の 上[うえ]', 'つくえ の 上[うえ]'], ['ペン', '電話[でんわ] の そば', 'ノート の 右[みぎ]'], ['はさみ', 'かばん の 中[なか]', '引[ひ]き出[だ]し の 中[なか]'], ['かばん', '引[ひ]き出[だ]し の 上[うえ]', 'つくえ の 下[した]'], ['ごみばこ', 'つくえ の 下[した]', 'つくえ の となり'], ['カレンダー', 'デジカメ の 後[うし]ろ', '電話[でんわ] の 左[ひだり]'], ['デジカメ', '引[ひ]き出[だ]し の 中[なか]', 'パソコン の 前[まえ]']]
          .map(([o, l, ok]) => ({ q: o + ' は 　 ' + l + ' に 　 あります=ある か 。', a: 'いいえ 、 ありません=ある 。 ' + ok + ' に 　 あります=ある 。' }))
      ]
    },
    {
      id: 'e6-doko', src: 'book', page: 106, type: 'reveal', g: '6-1', img: 'l6-heya', title: 'どこに ありますか', lead: 'Regardez la chambre. Ma lecture du dessin : à vérifier avec la classe.',
      items: [
        { q: 'ノート は 　 どこ に 　 あります=ある か 。', a: 'ノート は 　 つくえ の 上[うえ] に 　 あります=ある 。', ex: true },
        { q: '花[はな]', a: '花[はな] は 　 たな の 上[うえ] に 　 あります=ある 。' }, { q: 'さら', a: 'さら は 　 つくえ の 上[うえ] に 　 あります=ある 。' },
        { q: 'スリッパ', a: 'スリッパ は 　 いす の 下[した] に 　 あります=ある 。' }, { q: '雑誌[ざっし]', a: '雑誌[ざっし] は 　 たな の 中[なか] に 　 あります=ある 。', open: true },
        { q: 'いす', a: 'いす は 　 つくえ の 前[まえ] に 　 あります=ある 。' }, { q: 'はさみ', a: 'はさみ は 　 引[ひ]き出[だ]し の 中[なか] に 　 あります=ある 。' },
        { q: '本[ほん]', a: '本[ほん] は 　 たな の 中[なか] に 　 あります=ある 。' }, { q: 'ファイル', a: 'ファイル は 　 つくえ の 上[うえ] に 　 あります=ある 。', open: true },
        { q: 'りんご', a: 'りんご は 　 さら の 上[うえ] に 　 あります=ある 。' }
      ]
    },
    {
      id: 'e6-iru', src: 'book', page: 107, type: 'reveal', g: '6-2', title: 'はい、います ／ いいえ、いません', lead: 'D’abord はい ; puis, avec le second lieu, いいえ et le bon lieu.',
      items: [
        { q: 'セシル ／ 学校[がっこう]', a: 'セシル さん は 　 学校[がっこう] に 　 います=いる か 。 ── はい 、 います=いる 。', ex: true },
        ...[['グレゴリー', 'うち', 'レストラン'], ['チャールズ', 'レストラン', '事務所[じむしょ]'], ['ヤン', '事務所[じむしょ]', '公園[こうえん]'], ['ジー', '公園[こうえん]', '駅[えき]'], ['ビアンカ', '駅[えき]', 'うち'], ['カルロス', '銀行[ぎんこう]', '教室[きょうしつ]']]
          .map(([p, ok, bad]) => ({ q: p + ' ／ ' + ok + ' （ ' + bad + ' ? ）', a: p + ' さん は 　 ' + ok + ' に 　 います=いる か 。 ── はい 、 います=いる 。 ／ ' + bad + ' に 　 います=いる か 。 ── いいえ 、 いません=いる 。 ' + ok + ' に 　 います=いる 。' }))
      ]
    },
    {
      id: 'e6-dokoiru', src: 'book', page: 108, type: 'reveal', g: '6-2', title: 'どこに いますか', lead: 'Q : ～さんは どこに いますか。',
      items: [
        { q: 'セシル ／ 学校[がっこう]', a: '学校[がっこう] に 　 います=いる 。', ex: true },
        ...[['グレゴリー', 'うち'], ['チャールズ', 'レストラン'], ['ヤン', '事務所[じむしょ]'], ['ジー', '公園[こうえん]'], ['ビアンカ', '駅[えき]'], ['カルロス', '銀行[ぎんこう]']].map(([p, l]) => ({ q: p + ' さん は 　 どこ に 　 います=いる か 。', a: l + ' に 　 います=いる 。' }))
      ]
    },
    {
      id: 'e6-sagasu', src: 'book', page: 109, type: 'reveal', g: '6-2', title: 'Chercher quelqu’un ou quelque chose', lead: 'Jouez la scène avec le lieu ou l’étagère indiqués.',
      items: [
        { q: 'ビアンカ ／ 食堂[しょくどう]', a: 'Ａ： すみません 、 ビアンカ さん は 　 います=いる か 。 Ｂ： いいえ 、 いません=いる 。 食堂[しょくどう] に 　 います=いる 。 Ａ： そうですか 。 どうも 。', ex: true },
        ...['お店[みせ]', '事務室[じむしつ]', 'うち', '銀行[ぎんこう]', '大使館[たいしかん]', '公園[こうえん]'].map(l => ({ q: '… ／ ' + l, a: 'いいえ 、 いません=いる 。 ' + l + ' に 　 います=いる 。' })),
        { q: '日本語[にほんご] の 辞書[じしょ] ／ いちばん 上[うえ]', a: 'Ａ： すみません 。 日本語[にほんご] の 辞書[じしょ] は 　 あります=ある か 。 Ｂ： 日本語[にほんご] の 辞書[じしょ] です か 。 あの 　 いちばん 　 上[うえ] の 　 たな です 。', ex: true },
        { q: 'ノート ／ 上[うえ] から 　 {２|に}だん目[め]', a: 'ノート です か 。 あの 　 上[うえ] から 　 {２|に}だん目[め] の 　 たな です 。' },
        { q: 'ペン ／ 下[した] から 　 {２|に}だん目[め]', a: 'ペン です か 。 あの 　 下[した] から 　 {２|に}だん目[め] の 　 たな です 。' },
        { q: 'ファイル ／ いちばん 　 下[した]', a: 'ファイル です か 。 あの 　 いちばん 　 下[した] の 　 たな です 。' }
      ]
    },
    {
      id: 'e6-yomu1', sec: 'yomu', src: 'book', page: 111, type: 'reveal', title: 'Demander un objet', lead: 'Sur le modèle « 赤いペン、ありますか ».',
      items: ['青[あお]い ペン', '教科書[きょうかしょ]', '消[け]しゴム', '辞書[じしょ]', '白[しろ]い 紙[かみ]', '{５０|ごじゅう} 円[えん]'].map(o => ({ q: o, a: '～さん 、 ' + o + ' 、 あります=ある か 。 ── ' + o + ' 。 どうぞ 。 ── あ 、 どうも 。' }))
    },
    {
      id: 'e6-yomu2', sec: 'yomu', src: 'book', page: 111, type: 'reveal', title: 'Où est-il ?', lead: 'Sur le modèle de la conversation « チャールズさんは どこに いますか ».',
      items: [['ビアンカ', '{４階|よんかい} の コピー室[しつ]'], ['くみ', '{２階|にかい} の ロビー'], ['ヤン', '地下[ちか] の 食堂[しょくどう]'], ['田中[たなか]', '受付[うけつけ]'], ['山川[やまかわ]', '病院[びょういん]'], ['ニコラ', 'コンビニ']]
        .map(([p, l]) => ({ q: p + ' ／ ' + l, a: p + ' さん は 　 どこ に 　 います=いる か 。 ── ' + l + ' に 　 います=いる よ 。 ── ' + l + ' です ね 。 どうも 。' }))
    },
    {
      id: 'e6-kaku1', sec: 'kaku', src: 'book', page: 112, type: 'reveal', g: '6-P', img: 'l6-machi', title: 'Complétez les suites de phrases', lead: 'Regardez le plan du quartier.',
      items: [
        { q: 'コンビニ は', a: 'ホテル の 　 となり に 　 あります=ある 。', ex: true },
        { q: 'びょういん は', a: 'ホテル の 　 左[ひだり] に 　 あります=ある 。' },
        { q: 'ゆうびんきょく は', a: 'がっこう の 　 となり に 　 あります=ある 。' },
        { q: 'ホテル は', a: 'びょういん と 　 コンビニ の 　 間[あいだ] に 　 あります=ある 。' },
        { q: 'ぎんこう は', a: 'えき の 　 となり に 　 あります=ある 。' },
        { q: 'としょかん は', a: 'ほんや の 　 となり に 　 あります=ある 。' },
        { q: 'えき は', a: 'ぎんこう の 　 左[ひだり] に 　 あります=ある 。' }
      ],
      note: 'Plusieurs réponses possibles (となり, 右, 左, 前…).'
    },
    {
      id: 'e6-kaku3', sec: 'kaku', src: 'book', page: 113, type: 'quiz', title: 'Entourez le bon choix', lead: 'あります ou います, の ou に.',
      items: [
        { q: 'くみ さん は 　 どこ に 　 ＿ か 。', o: ['あります=ある', 'います=いる'], a: 'います=いる' },
        { q: 'はさみ は 　 {２階|にかい} の 　 受付[うけつけ] に 　 ＿ 。', o: ['あります=ある', 'います=いる'], a: 'あります=ある' },
        { q: 'パンダ は 　 上野動物園[うえのどうぶつえん] に 　 ＿ 。', o: ['あります=ある', 'います=いる'], a: 'います=いる' },
        { q: '牛乳[ぎゅうにゅう] は 　 冷蔵庫[れいぞうこ] の 　 中[なか] ＿ 　 あります=ある 。', o: ['の', 'に'], a: 'に' },
        { q: '辞書[じしょ] は 　 いちばん 　 下[した] ＿ 　 たな 　 です 。', o: ['の', 'に'], a: 'の' }
      ]
    },
    {
      id: 'e6-kaku4', sec: 'kaku', src: 'book', page: 114, type: 'reveal', title: 'Corrigez la faute', lead: 'Trouvez l’erreur dans chaque échange.',
      items: [
        { q: 'これ は 　 どれ の 本[ほん] です か 。 … 私[わたし] の です 。', a: 'どれ の → だれ の', ex: true },
        { q: 'これ 人[ひと] は 　 だれ です か 。 … ルーシー さん です 。', a: 'これ 人[ひと] → この 人[ひと]' },
        { q: '社長[しゃちょう] は 　 どこ に 　 あります か 。 … 社長室[しゃちょうしつ] に 　 います 。', a: 'あります → います' },
        { q: '鎌倉[かまくら] は 　 何[なん] ところ 　 です か 。 … 便利[べんり]な 　 ところ です 。', a: '何[なん] ところ → どんな ところ' },
        { q: 'かぎ は 　 どこ に 　 あります か 。 … 中[なか] の 　 かばん に 　 あります 。', a: '中[なか] の かばん に → かばん の 中[なか] に' },
        { q: 'その 本[ほん] は 　 おもしろい です か 。 … はい 、 そうです 。', a: 'はい 、 そうです → はい 、 おもしろい です' },
        { q: 'すみません 、 ケーキ を ください 。 … はい 、 いくら です か 。', a: 'いくら → いくつ' }
      ]
    },

    // ——— 漢字 ———
    { id: 'e6-k1', sec: 'kanji', src: 'book', page: 174, type: 'match', title: 'Les points cardinaux', lead: 'Reliez le kanji et sa lecture.', big: true, pairs: [['東', 'ひがし · est'], ['西', 'にし · ouest'], ['南', 'みなみ · sud'], ['北', 'きた · nord']] },
    {
      id: 'e6-k2', sec: 'kanji', src: 'book', page: 174, type: 'reveal', title: 'Écrivez la prononciation', lead: 'Masquez les furigana (ふりがな) avant de commencer.', plainQ: true,
      items: [
        { q: '石[いし] の 上[うえ] にも 　 三[さん]ねん 。', a: 'いし ・ うえ ・ さん' }, { q: 'エレベーター は 　 ５かい に 　 上[あ]がります 。', a: 'あ' },
        { q: '東京[とうきょう]えき で 　 下車[げしゃ] 　 します 。', a: 'とうきょう ・ げしゃ' }, { q: '大学[だいがく] の 　 北口[きたぐち] は 　 どこ です か 。', a: 'だいがく ・ きたぐち' },
        { q: 'あなた は 　 中学生[ちゅうがくせい] 　 です か 。', a: 'ちゅうがくせい' }
      ]
    },

    // ——— nouveaux ———
    { id: 'n6-aruiru', src: 'new', type: 'gen', gen: 'aruiru', g: '6-1', title: 'あります ou います ?', lead: 'Vivant → います, chose ou événement → あります.' },
    { id: 'n6-scene', src: 'new', type: 'gen', gen: 'scene', g: '6-P', title: 'Où est-il ?', lead: 'Regardez la scène et choisissez la bonne phrase. Droite et gauche : du point de vue de la classe.' },
    {
      id: 'n6-sprint', src: 'new', type: 'quiz', title: 'Sprint : に・の・あります／います', lead: 'Une phrase, un mot manquant.', shuffle: true,
      items: [
        { q: 'おさら は 　 テーブル の 上[うえ] ＿ 　 あります=ある 。', o: ['に', 'の', 'で', 'を'], a: 'に', g: '6-1' },
        { q: 'おさら は 　 テーブル ＿ 　 上[うえ] に 　 あります=ある 。', o: ['の', 'に', 'は', 'と'], a: 'の', g: '6-P' },
        { q: '学生[がくせい] は 　 教室[きょうしつ] に 　 ＿ 。', o: ['います=いる', 'あります=ある'], a: 'います=いる', g: '6-2' },
        { q: 'エッフェルとう は 　 パリ に 　 ＿ 。', o: ['あります=ある', 'います=いる'], a: 'あります=ある', g: '6-1' },
        { q: 'セシル さん は 　 学校[がっこう] に 　 ＿ 。 京都[きょうと] に 　 います=いる 。', o: ['いません=いる', 'ありません=ある', 'います=いる', 'あります=ある'], a: 'いません=いる', g: '6-2' },
        { q: 'ジュース ＿ 　 ビール は 　 冷蔵庫[れいぞうこ] の 中[なか] に 　 あります=ある よ 。', o: ['や', 'の', 'に', 'は'], a: 'や', g: '6-3' },
        { q: 'スリッパ は 　 ＿ 　 に 　 あります=ある か 。', o: ['どこ', 'どれ', 'どの', 'だれ'], a: 'どこ', g: '6-1' },
        { q: 'ホテル は 　 びょういん と 　 コンビニ の 　 ＿ に 　 あります=ある 。', o: ['間[あいだ]', '中[なか]', 'となり', '上[うえ]'], a: '間[あいだ]', g: '6-P' }
      ]
    },
    { id: 'n6-vocab', src: 'new', type: 'gen', gen: 'vocab', title: 'Que veut dire ce mot ?', lead: 'Mots de la leçon tirés au hasard.' }
  ],

  kanji: [
    { k: '上', bu: '一', kun: 'うえ・あ(がる)・のぼ(る)', on: 'ジョウ', fr: 'haut, dessus', ant: '下', ex: [['上野[うえの]', 'Ueno'], ['屋上[おくじょう]', 'toit-terrasse'], ['頂上[ちょうじょう]', 'sommet']] },
    { k: '下', bu: '一', kun: 'した・さ(がる)・くだ(る)', on: 'ゲ・カ', fr: 'bas, dessous', ant: '上', ex: [['地下[ちか]', 'sous-sol'], ['下車[げしゃ]', 'descendre d’un véhicule'], ['下駄[げた]', 'socques en bois']] },
    { k: '中', bu: '丨', kun: 'なか', on: 'チュウ・ジュウ', fr: 'dedans, milieu', ex: [['中学生[ちゅうがくせい]', 'collégien'], ['中国[ちゅうごく]', 'Chine']] },
    { k: '右', bu: '口', kun: 'みぎ', on: 'ウ・ユウ', fr: 'droite', ant: '左', ex: [['右手[みぎて]', 'main droite'], ['左右[さゆう]', 'gauche et droite']] },
    { k: '左', bu: '工', kun: 'ひだり', on: 'サ', fr: 'gauche', ant: '右', ex: [['左[ひだり]きき', 'gaucher'], ['左目[ひだりめ]', 'œil gauche']] },
    { k: '外', bu: '夕', kun: 'そと', on: 'ガイ・ゲ', fr: 'dehors', ant: '内', ex: [['外国[がいこく]', 'pays étranger'], ['海外旅行[かいがいりょこう]', 'voyage à l’étranger']] },
    { k: '内', bu: '入', kun: 'うち', on: 'ナイ', fr: 'intérieur', ant: '外', ex: [['内気[うちき]', 'timide'], ['家内[かない]', 'ma femme']] },
    { k: '間', bu: '門', kun: 'あいだ・ま', on: 'カン・ケン', fr: 'entre, intervalle', ex: [['時間[じかん]', 'temps, heure'], ['人間[にんげん]', 'être humain']] },
    { k: '東', bu: '木', kun: 'ひがし', on: 'トウ', fr: 'est', ant: '西', ex: [['東京[とうきょう]', 'Tokyo'], ['関東[かんとう]', 'Kantō']] },
    { k: '西', bu: '襾', kun: 'にし', on: 'セイ・サイ', fr: 'ouest', ant: '東', ex: [['西口[にしぐち]', 'sortie ouest'], ['関西[かんさい]', 'Kansai']] },
    { k: '北', bu: '匕', kun: 'きた', on: 'ホク', fr: 'nord', ant: '南', ex: [['北海道[ほっかいどう]', 'Hokkaidō'], ['北極[ほっきょく]', 'pôle Nord']] },
    { k: '南', bu: '十', kun: 'みなみ', on: 'ナン', fr: 'sud', ant: '北', ex: [['南米[なんべい]', 'Amérique du Sud'], ['南極[なんきょく]', 'pôle Sud']] },
    { k: '入', bu: '入', kun: 'はい(る)・い(れる)', on: 'ニュウ', fr: 'entrer', ant: '出', ex: [['入口[いりぐち]', 'entrée'], ['入院[にゅういん]', 'hospitalisation']] },
    { k: '出', bu: '凵', kun: 'で(る)・だ(す)', on: 'シュツ', fr: 'sortir', ant: '入', ex: [['出口[でぐち]', 'sortie'], ['出張[しゅっちょう]', 'voyage d’affaires']] },
    { k: '花', bu: '艹', kun: 'はな', on: 'カ', fr: 'fleur', ex: [['花火[はなび]', 'feu d’artifice'], ['花見[はなみ]', 'contempler les cerisiers']] }
  ],
  kanjiVerbs: []
};
})();
