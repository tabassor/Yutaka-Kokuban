/* Leçon 3 — 注文 COMMANDER ET DEMANDER UN PRIX (Manuel débutant I, p.39-58 ; kanji des nombres p.152-157) */
(function () {
const V = window.dictAdd([
  // 語彙 p.42-43
  { k: 'いす', r: 'いす', fr: 'chaise', c: 'objet' },
  { k: 'いちご', r: 'いちご', fr: 'fraise', c: 'nourriture' },
  { k: 'ウーロン茶[ちゃ]', r: 'ウーロンちゃ', fr: 'thé oolong', c: 'boisson', alt: ['ウーロンちゃ'] },
  { k: '円[えん]', r: 'えん', fr: 'yen (monnaie du Japon)', c: 'nom' },
  { k: 'オレンジ', r: 'オレンジ', fr: 'orange', c: 'nourriture' },
  { k: 'おかし', r: 'おかし', fr: 'gâteau sec, biscuit, bonbon', c: 'nourriture' },
  { k: '会計[かいけい]', r: 'かいけい', fr: 'addition', c: 'nom', alt: ['お会計', 'おかいけい'] },
  { k: 'お会計[かいけい]', r: 'おかいけい', fr: 'l’addition (poli)', c: 'nom', extra: true },
  { k: 'カード', r: 'カード', fr: 'carte', c: 'objet' },
  { k: '革[かわ]', r: 'かわ', fr: 'cuir', c: 'nom' },
  { k: '客[きゃく]', r: 'きゃく', fr: 'client', c: 'personne' },
  { k: '牛肉[ぎゅうにく]', r: 'ぎゅうにく', fr: 'bœuf', c: 'nourriture' },
  { k: '果物[くだもの]', r: 'くだもの', fr: 'fruits', c: 'nourriture' },
  { k: '計算機[けいさんき]', r: 'けいさんき', fr: 'calculatrice', c: 'objet' },
  { k: 'ケーキ', r: 'ケーキ', fr: 'pâtisserie (occidentale)', c: 'nourriture' },
  { k: '紅茶[こうちゃ]', r: 'こうちゃ', fr: 'thé (occidental)', c: 'boisson' },
  { k: 'コーヒー', r: 'コーヒー', fr: 'café', c: 'boisson' },
  { k: '魚[さかな]', r: 'さかな', fr: 'poisson', c: 'nourriture' },
  { k: 'さくら', r: 'さくら', fr: 'cerisier', c: 'nom', alt: ['桜'] },
  { k: '酒[さけ]', r: 'さけ', fr: 'alcool (en général)', c: 'boisson' },
  { k: 'ジュース', r: 'ジュース', fr: 'jus (de fruit)', c: 'boisson' },
  { k: '全部[ぜんぶ]', r: 'ぜんぶ', fr: 'total, tout', c: 'nom', g: '3-2' },
  { k: '食[た]べ物[もの]', r: 'たべもの', fr: 'nourriture', c: 'nourriture' },
  { k: '卵[たまご]', r: 'たまご', fr: 'œuf', c: 'nourriture' },
  { k: '机[つくえ]', r: 'つくえ', fr: 'bureau (meuble)', c: 'objet' },
  { k: '何[なに]', r: 'なに／なん', fr: 'quoi ? que ?', c: 'interrogatif', g: '3-1' },
  { k: '肉[にく]', r: 'にく', fr: 'viande', c: 'nourriture' },
  { k: '日本酒[にほんしゅ]', r: 'にほんしゅ', fr: 'saké, alcool japonais', c: 'boisson' },
  { k: '人参[にんじん]', r: 'にんじん', fr: 'carotte', c: 'nourriture' },
  { k: '飲[の]み物[もの]', r: 'のみもの', fr: 'boisson', c: 'boisson', alt: ['お飲み物', 'のみもの'] },
  { k: '花[はな]', r: 'はな', fr: 'fleur', c: 'nom' },
  { k: 'ビール', r: 'ビール', fr: 'bière', c: 'boisson' },
  { k: 'ぶた肉[にく]', r: 'ぶたにく', fr: 'porc', c: 'nourriture' },
  { k: 'ボールペン', r: 'ボールペン', fr: 'stylo à bille', c: 'objet' },
  { k: 'マグロ', r: 'マグロ', fr: 'thon', c: 'nourriture' },
  { k: '野菜[やさい]', r: 'やさい', fr: 'légumes', c: 'nourriture' },
  { k: '料理[りょうり]', r: 'りょうり', fr: 'cuisine, plat', c: 'nourriture' },
  { k: '緑茶[りょくちゃ]', r: 'りょくちゃ', fr: 'thé vert japonais', c: 'boisson' },
  { k: 'りんご', r: 'りんご', fr: 'pomme', c: 'nourriture' }
], 3);
const D = window.dictAdd([
  { k: 'これ', r: 'これ', fr: 'ceci (près de moi)', c: 'démonstratif', g: '3-1' },
  { k: 'それ', r: 'それ', fr: 'cela (près de vous)', c: 'démonstratif', g: '3-1' },
  { k: 'あれ', r: 'あれ', fr: 'cela, là-bas (loin de nous deux)', c: 'démonstratif', g: '3-1' },
  { k: 'この', r: 'この', fr: 'ce… (près de moi)', c: 'démonstratif', g: '3-1' },
  { k: 'その', r: 'その', fr: 'ce… (près de vous)', c: 'démonstratif', g: '3-1' },
  { k: 'あの', r: 'あの', fr: 'ce… là-bas', c: 'démonstratif', g: '3-1' },
  { k: 'いくら', r: 'いくら', fr: 'combien (prix) ?', c: 'interrogatif', g: '3-2' }
], 3);
window.dictAdd([
  { k: '店員[てんいん]', r: 'てんいん', fr: 'vendeur, serveur', c: 'personne' },
  { k: 'いらっしゃいませ', r: 'いらっしゃいませ', fr: 'bienvenue (dans un magasin)', c: 'expression' },
  { k: 'とんかつ', r: 'とんかつ', fr: 'tonkatsu (porc pané)', c: 'nourriture' },
  { k: 'すきやき', r: 'すきやき', fr: 'sukiyaki (bœuf et légumes mijotés)', c: 'nourriture' },
  { k: 'うどん', r: 'うどん', fr: 'udon (nouilles épaisses)', c: 'nourriture' },
  { k: 'へえ', r: 'へえ', fr: 'tiens ! (surprise)', c: 'expression' },
  { k: 'と', r: 'と', fr: 'et (entre deux noms)', c: 'particule', g: '3-3' },
  { k: 'を', r: 'を', fr: 'particule du complément d’objet', c: 'particule', g: '3-3' },
  { k: 'おねがいします', r: 'おねがいします', fr: 's’il vous plaît (je demande)', c: 'expression', g: '3-3' },
  { k: 'ね', r: 'ね', fr: 'n’est-ce pas (confirmation)', c: 'particule' },
  { k: 'ごちそうさま', r: 'ごちそうさま', fr: 'merci pour le repas (après avoir mangé)', c: 'expression', alt: ['ごちそうさまです'] },
  { k: '全部[ぜんぶ]で', r: 'ぜんぶで', fr: 'en tout, au total', c: 'expression', g: '3-2' },
  { k: 'ピザ', r: 'ピザ', fr: 'pizza', c: 'nourriture' },
  { k: 'コーラ', r: 'コーラ', fr: 'cola', c: 'boisson', alt: ['コーラー'] },
  { k: 'ラーメン', r: 'ラーメン', fr: 'ramen', c: 'nourriture' },
  { k: 'ぎょうざ', r: 'ぎょうざ', fr: 'raviolis grillés', c: 'nourriture' },
  { k: 'ねぎとろどん', r: 'ねぎとろどん', fr: 'bol de riz au thon haché', c: 'nourriture' },
  { k: 'みそしる', r: 'みそしる', fr: 'soupe miso', c: 'nourriture' },
  { k: 'すし', r: 'すし', fr: 'sushis', c: 'nourriture' },
  { k: 'ごはん', r: 'ごはん', fr: 'riz cuit ; repas', c: 'nourriture' },
  { k: 'スパゲッティー', r: 'スパゲッティー', fr: 'spaghettis', c: 'nourriture' },
  { k: 'オムライス', r: 'オムライス', fr: 'omelette au riz', c: 'nourriture' },
  { k: 'かつどん', r: 'かつどん', fr: 'bol de riz au porc pané et à l’œuf', c: 'nourriture' },
  { k: '財布[さいふ]', r: 'さいふ', fr: 'portefeuille', c: 'objet' },
  { k: '雑誌[ざっし]', r: 'ざっし', fr: 'magazine', c: 'objet' },
  { k: '辞書[じしょ]', r: 'じしょ', fr: 'dictionnaire', c: 'objet' },
  { k: '新聞[しんぶん]', r: 'しんぶん', fr: 'journal', c: 'objet' },
  { k: '本[ほん]', r: 'ほん', fr: 'livre', c: 'objet' },
  { k: '写真[しゃしん]', r: 'しゃしん', fr: 'photographie', c: 'objet' },
  { k: '家族[かぞく]', r: 'かぞく', fr: 'famille', c: 'famille' },
  { k: '会社[かいしゃ]', r: 'かいしゃ', fr: 'société', c: 'lieu' },
  { k: '銀行[ぎんこう]', r: 'ぎんこう', fr: 'banque', c: 'lieu' },
  { k: '車[くるま]', r: 'くるま', fr: 'voiture', c: 'objet' },
  { k: '時計[とけい]', r: 'とけい', fr: 'horloge, montre', c: 'objet' },
  { k: '電話[でんわ]', r: 'でんわ', fr: 'téléphone', c: 'objet' },
  { k: 'けいたい電話[でんわ]', r: 'けいたいでんわ', fr: 'téléphone portable', c: 'objet' },
  { k: 'ワイン', r: 'ワイン', fr: 'vin', c: 'boisson' },
  { k: 'ソニー', r: 'ソニー', fr: 'Sony', c: 'nom propre', extra: true },
  { k: 'モーツァルト', r: 'モーツァルト', fr: 'Mozart', c: 'nom propre', extra: true },
  { k: 'ＣＤ', r: 'シーディー', fr: 'CD', c: 'objet', alt: ['CD'] },
  { k: 'フランス語[ご]', r: 'フランスご', fr: 'français (langue)', c: 'langue' },
  { k: '日本語[にほんご]', r: 'にほんご', fr: 'japonais (langue)', c: 'langue' },
  { k: '日本[にほん]', r: 'にほん', fr: 'Japon', c: 'pays' }
], 3);
const N = window.dictAdd([
  { k: '一[いち]', r: 'いち', fr: '1', c: 'nombre' }, { k: '二[に]', r: 'に', fr: '2', c: 'nombre' }, { k: '三[さん]', r: 'さん', fr: '3', c: 'nombre' },
  { k: '四[よん]', r: 'よん／し', fr: '4', c: 'nombre' }, { k: '五[ご]', r: 'ご', fr: '5', c: 'nombre' }, { k: '六[ろく]', r: 'ろく', fr: '6', c: 'nombre' },
  { k: '七[なな]', r: 'なな／しち', fr: '7', c: 'nombre' }, { k: '八[はち]', r: 'はち', fr: '8', c: 'nombre' }, { k: '九[きゅう]', r: 'きゅう／く', fr: '9', c: 'nombre' },
  { k: '十[じゅう]', r: 'じゅう', fr: '10', c: 'nombre' }, { k: '百[ひゃく]', r: 'ひゃく（びゃく・ぴゃく）', fr: '100', c: 'nombre' },
  { k: '千[せん]', r: 'せん（ぜん）', fr: '1 000', c: 'nombre' }, { k: '万[まん]', r: 'まん', fr: '10 000', c: 'nombre' }
], 3);

window.COURSE[3] = {
  n: 3, color: '#e6002e', bg: '#fcdad0', bookNo: 1, book: 'Manuel débutant I', photo: 'l3-photo', photoCap: 'レストランのディスプレイ · Vitrine d’un restaurant', pageRange: [39, 58], kanjiPages: [152, 157], vocabPage: 42,
  title: 'これ は 　 何[なん] です か 。',
  theme: '注文[ちゅうもん]', themeFr: 'Commander et demander un prix',
  objective: '物事[ものごと]を 指[さ]し示[しめ]して 、 その 名前[なまえ]を 聞[き]きます 。 物[もの]の 値段[ねだん]を 聞[き]いて 、 注文[ちゅうもん] または 購入[こうにゅう]します 。',
  objectiveFr: 'Désigner une chose et en demander le nom. Demander un prix, commander et acheter.',
  pages: 'Manuel débutant I, p.39-58',
  verbs: [], conjForms: [],
  duel: ['number', 'sprint', 'vocab'],
  numRange: [10, 99999], numFiche: '3-N',
  kanjiTitle: '３課 数字 · p.152-157',
  wordFiche: { 'と': '3-3', 'を': '3-3', '何': '3-1', 'いくら': '3-2' },
  vocab: [...V, ...D, ...N],

  structures: [
    { pat: 'これ／それ／あれ は X です。', ex: 'これ は 　 財布[さいふ] 　 です 。', g: '3-1' },
    { pat: 'これ／それ／あれ は 何 ですか。', ex: 'これ は 　 何[なん] です か 。', g: '3-1' },
    { pat: 'これ／それ／あれ は 何 の X ですか。', ex: 'これ は 　 何[なん] の 　 本[ほん] です か 。', g: '3-1' },
    { pat: 'X は いくら ですか。', ex: 'この 　 料理[りょうり] は 　 いくら 　 です か 。', g: '3-2' }
  ],

  texts: [
    {
      id: 'kaiwa', label: '会話[かいわ]', fr: 'Conversation', page: 40,
      title: '３課 　 これ は 　 何[なん] です か 。',
      roles: ['店員', 'ニコラ'],
      lines: [
        ['店員', 'いらっしゃいませ 。 こんにちは 。', 'Bienvenue. Bonjour.'],
        ['ニコラ', 'すみません 。 　 これ は 　 何[なん] です か 。', 'Excusez-moi. Qu’est-ce que c’est ?'],
        ['店員', 'とんかつ です 。 　 ぶた肉[にく] の 　 料理[りょうり] です 。', 'C’est du tonkatsu. Un plat à base de porc.'],
        ['ニコラ', 'へえ 、 ぶた肉[にく] です か 。 　 あれ は 　 何[なん] です か 。', 'Ah, du porc. Et ça, là-bas, qu’est-ce que c’est ?'],
        ['店員', 'すきやき です 。 　 野菜[やさい] と 　 牛肉[ぎゅうにく] と 　 うどん です 。', 'Du sukiyaki. Des légumes, du bœuf et des udon.'],
        ['ニコラ', 'じゃあ 、 すきやき は 　 いくら です か 。', 'Alors, le sukiyaki, c’est combien ?'],
        ['店員', '{９００|きゅうひゃく} 円[えん] です 。', '900 yens.'],
        ['ニコラ', 'ビール は 　 いくら です か 。', 'Et la bière, c’est combien ?'],
        ['店員', 'ビール は 　 {３５０|さんびゃくごじゅう} 円[えん] です 。', 'La bière, c’est 350 yens.'],
        ['ニコラ', 'すきやき と 　 ビール 、 おねがいします 。', 'Un sukiyaki et une bière, s’il vous plaît.'],
        ['店員', 'はい 、 すきやき と 　 ビール です ね 。', 'Bien, un sukiyaki et une bière.'],
        ['ニコラ', 'すみません 、 お会計[かいけい] おねがいします 。', 'Excusez-moi, l’addition, s’il vous plaît.'],
        ['店員', 'はい 、 全部[ぜんぶ]で {１,２５０|せんにひゃくごじゅう} 円[えん] です 。', 'Oui, cela fait 1 250 yens en tout.'],
        ['ニコラ', 'はい 。', 'Voilà.'],
        ['店員', 'ありがとうございます 。', 'Merci.'],
        ['ニコラ', 'ごちそうさま 。', 'Merci pour le repas.']
      ],
      questions: [
        { q: 'とんかつ は 　 何[なん] です か 。', a: 'ぶた肉[にく] の 　 料理[りょうり] です 。' },
        { q: 'すきやき は 　 何[なん] です か 。', a: '野菜[やさい] と 　 牛肉[ぎゅうにく] と 　 うどん です 。' },
        { q: 'すきやき は 　 いくら です か 。', a: '{９００|きゅうひゃく} 円[えん] です 。' },
        { q: 'すきやき と 　 ビール で 、 いくら です か 。', a: '全部[ぜんぶ]で {１,２５０|せんにひゃくごじゅう} 円[えん] です 。' }
      ]
    },
    {
      id: 'y1', label: 'これは何ですか', fr: 'Qu’est-ce que c’est ?', page: 54, trNote: true,
      title: 'これ は 　 何[なん] です か 。', roles: ['客', '店員'],
      lines: [
        ['客', 'それ は 　 何[なん] です か 。', 'Qu’est-ce que c’est ?'],
        ['店員', 'これ は 　 魚[さかな] です 。', 'C’est du poisson.'],
        ['客', '何[なん] の 　 魚[さかな] です か 。', 'Quel poisson ?'],
        ['店員', 'この 　 魚[さかな] は 　 マグロ です 。', 'Ce poisson, c’est du thon.']
      ]
    },
    {
      id: 'y2', label: 'いくらですか', fr: 'C’est combien ?', page: 54, trNote: true,
      title: 'いくら です か 。', roles: ['客', '店員'],
      lines: [['客', 'ビール は 　 いくら です か 。', 'La bière, c’est combien ?'], ['店員', '{３５０|さんびゃくごじゅう} 円[えん] です 。', '350 yens.']]
    },
    {
      id: 'y3', label: 'お飲み物は', fr: 'Quelle boisson ?', page: 54, trNote: true,
      title: 'お飲[の]み物[もの] は 。', roles: ['客', '店員'],
      lines: [
        ['客', 'ケーキ を 　 おねがいします 。', 'Une pâtisserie, s’il vous plaît.'],
        ['店員', 'はい 、 ケーキ です ね 。 お飲[の]み物[もの] は 。', 'Bien, une pâtisserie. Et comme boisson ?'],
        ['客', '飲[の]み物[もの] は 　 紅茶[こうちゃ] を 　 おねがいします 。', 'Comme boisson, un thé, s’il vous plaît.']
      ]
    }
  ],

  fiches: [
    {
      id: '3-1', num: '❶', book: 52, title: 'これ／それ／あれ ・ この／その／あの',
      body: [
        '<b>これ・それ・あれ</b> désignent des choses et fonctionnent comme des noms.',
        '<b>この・その・あの</b> se placent devant un nom.',
        'これ／この : près de celui qui parle. それ／その : près de celui qui écoute. あれ／あの : loin des deux.',
        'Rappel : 何[なん] devant です et の.'
      ],
      ex: [['それ は 　 じしょ 　 です か 。', 'Est-ce un dictionnaire ?'], ['この 　 本[ほん] を 　 ください 。', 'Ce livre, s’il vous plaît.'], ['これ は 　 何[なん] の 　 本[ほん] です か 。', 'C’est un livre sur quoi ?']]
    },
    {
      id: '3-2', num: '❷', book: 53, title: 'X は いくら ですか。',
      body: ['Pour demander le prix de X.', 'Le total : <b>全部[ぜんぶ]で</b> … 円です.'],
      ex: [['コーヒー は 　 いくら です か 。', 'Combien coûte un café ?'], ['全部[ぜんぶ]で {１,２５０|せんにひゃくごじゅう} 円[えん] です 。', 'Cela fait 1 250 yens en tout.']]
    },
    {
      id: '3-3', num: '❸', book: 53, title: 'NOM1 と NOM2 を おねがいします。',
      body: ['<b>と</b> relie deux noms : « et ».', '<b>おねがいします</b> s’emploie pour demander quelque chose au restaurant ou dans un magasin.', 'À l’oral, la particule <b>を</b> est souvent omise.'],
      ex: [['コーヒー と 　 ケーキ を 　 おねがいします 。', 'Un café et une pâtisserie, s’il vous plaît.'], ['コーヒー と 　 ケーキ 、 おねがいします 。', '(même sens, を omis)']]
    },
    {
      id: '3-N', num: '数', added: true, title: 'Les nombres (p.48)', counters: false,
      body: [
        'Deux lectures pour 4, 7, 9 : よん／し, なな／しち, きゅう／く.',
        'Centaines : <b>さんびゃく</b> (300), <b>ろっぴゃく</b> (600), <b>はっぴゃく</b> (800).',
        'Milliers : <b>さんぜん</b> (3 000), <b>はっせん</b> (8 000). 10 000 = <b>いちまん</b> (jamais まん seul).',
        'On compte par 万 : 150 000 = 十五万 (じゅうごまん).'
      ],
      ex: [['{１,２４５|せんにひゃくよんじゅうご}', '1 245'], ['{９,６５８|きゅうせんろっぴゃくごじゅうはち}', '9 658'], ['{３８,５９４|さんまんはっせんごひゃくきゅうじゅうよん}', '38 594']]
    }
  ],

  vocabGroups: [
    ['all', 'Vocabulaire (p.42-43)', e => V.includes(e.base)],
    ['demo', 'これ・この・いくら', e => D.includes(e.base)],
    ['num', '数字 · Nombres (p.48)', e => N.includes(e.base)]
  ],

  exercises: [
    {
      id: 'e3-intrus', src: 'book', page: 43, type: 'intrus', title: 'Trouvez l’intrus', lead: 'Touchez le mot qui ne va pas avec les autres.',
      items: [
        { words: ['かぎ', 'コーヒー', 'のみもの', 'ジュース'], a: 0, why: 'Les autres sont des boissons.' },
        { words: ['くだもの', 'にく', 'とけい', 'さかな'], a: 2, why: 'Les autres se mangent.' },
        { words: ['ウーロンちゃ', 'コーヒー', 'こうちゃ', 'ケーキ'], a: 3, why: 'Les autres se boivent.' },
        { words: ['ノート', 'えんぴつ', 'りょうり', 'ボールペン'], a: 2, why: 'Les autres servent à écrire.' },
        { words: ['オレンジ', 'いちご', 'にんじん', 'りんご'], a: 2, why: 'にんじん est un légume, les autres des fruits.' }
      ]
    },
    {
      id: 'e3-ortho', src: 'book', page: 43, type: 'reveal', title: 'Corrigez l’orthographe', lead: 'Chaque mot contient une faute.',
      items: [{ q: 'あな (fleur)', a: 'はな' }, { q: 'いつ (chaise)', a: 'いす' }, { q: 'さがな', a: 'さかな' }, { q: 'りんこ', a: 'りんご' }, { q: 'りょり', a: 'りょうり' }, { q: 'くたもの', a: 'くだもの' }]
    },
    {
      id: 'e3-nan', src: 'book', page: 44, type: 'reveal', g: '3-1', img: 'l3-objets', title: '何ですか · Identifier un objet', lead: 'Montrez un dessin : これは 何ですか。',
      items: [
        { q: 'れい ： これ は 　 何[なん] です か 。', a: '机[つくえ] です 。', ex: true },
        { q: '1) これ は 　 何[なん] です か 。', a: 'いす です 。' }, { q: '2) これ は 　 何[なん] です か 。', a: '花[はな] です 。' },
        { q: '3) これ は 　 何[なん] です か 。', a: 'ビール です 。' }, { q: '4) これ は 　 何[なん] です か 。', a: '魚[さかな] です 。' },
        { q: '5) これ は 　 何[なん] です か 。', a: 'ケーキ です 。' }, { q: '6) これ は 　 何[なん] です か 。', a: '人参[にんじん] です 。' }
      ]
    },
    {
      id: 'e3-hitei', src: 'book', page: 44, type: 'reveal', g: '3-1', title: '否定 · La négation', lead: 'A se trompe, B corrige.',
      items: [
        { q: 'これ は 　 ビール です か 。 （ ジュース ）', a: 'いいえ 、 ビール じゃありません 。 … 何[なん] です か 。 … ジュース です 。', ex: true },
        { q: 'これ は 　 人参[にんじん] です か 。 （ いちご ）', a: 'いいえ 、 人参[にんじん] じゃありません 。 いちご です 。' },
        { q: 'これ は 　 ケーキ です か 。 （ おかし ）', a: 'いいえ 、 ケーキ じゃありません 。 おかし です 。' },
        { q: 'これ は 　 肉[にく] です か 。 （ 魚[さかな] ）', a: 'いいえ 、 ちがいます 。 魚[さかな] です 。' },
        { q: 'これ は 　 ボールペン です か 。 （ えんぴつ ）', a: 'いいえ 、 ボールペン じゃありません 。 えんぴつ です 。' },
        { q: 'これ は 　 本[ほん] です か 。 （ 雑誌[ざっし] ）', a: 'いいえ 、 ちがいます 。 雑誌[ざっし] です 。' },
        { q: 'これ は 　 けいたい電話[でんわ] です か 。 （ 計算機[けいさんき] ）', a: 'いいえ 、 けいたい電話[でんわ] じゃありません 。 計算機[けいさんき] です 。' }
      ]
    },
    {
      id: 'e3-kosoa', src: 'book', page: 45, type: 'reveal', g: '3-1', title: 'これ／それ／あれ', lead: 'Attention au point de vue : la question avec それ appelle une réponse avec これ.',
      items: [
        { q: 'これ は 　 何[なん] です か 。 （ いす ）', a: 'それ は 　 いす 　 です 。', ex: true },
        { q: 'それ は 　 何[なん] です か 。 （ かばん ）', a: 'これ は 　 かばん 　 です 。' },
        { q: 'これ は 　 何[なん] です か 。 （ はな ）', a: 'それ は 　 はな 　 です 。' },
        { q: 'あれ は 　 何[なん] です か 。 （ さかな ）', a: 'あれ は 　 さかな 　 です 。' },
        { q: 'これ は 　 何[なん] です か 。 （ ケーキ ）', a: 'それ は 　 ケーキ 　 です 。' },
        { q: 'それ は 　 何[なん] です か 。 （ 新聞[しんぶん] ）', a: 'これ は 　 新聞[しんぶん] 　 です 。' },
        { q: 'あれ は 　 何[なん] です か 。 （ コンピューター ）', a: 'あれ は 　 コンピューター 　 です 。' }
      ]
    },
    {
      id: 'e3-kono', src: 'book', page: 46, type: 'reveal', g: '3-1', title: 'この／その／あの', lead: 'Transformez la phrase.',
      items: [
        { q: 'これ は 　 りんご の 　 ジュース です 。', a: 'この 　 ジュース は 　 りんご の 　 ジュース です 。', ex: true },
        { q: 'これ は 　 車[くるま] の 　 かぎ です 。', a: 'この 　 かぎ は 　 車[くるま] の 　 かぎ です 。' },
        { q: 'それ は 　 ソニー の 　 けいたい電話[でんわ] です 。', a: 'その 　 けいたい電話[でんわ] は 　 ソニー の 　 けいたい電話[でんわ] です 。' },
        { q: 'あれ は 　 人参[にんじん] の 　 ケーキ です 。', a: 'あの 　 ケーキ は 　 人参[にんじん] の 　 ケーキ です 。' },
        { q: 'これ は 　 フランス の 　 料理[りょうり] です 。', a: 'この 　 料理[りょうり] は 　 フランス の 　 料理[りょうり] です 。' },
        { q: 'それ は 　 いちご の 　 酒[さけ] です 。', a: 'その 　 酒[さけ] は 　 いちご の 　 酒[さけ] です 。' },
        { q: 'あれ は 　 日本[にほん] の 　 花[はな] です 。', a: 'あの 　 花[はな] は 　 日本[にほん] の 　 花[はな] です 。' }
      ]
    },
    {
      id: 'e3-nanno', src: 'book', page: 46, type: 'reveal', g: '3-1', title: '何の · Identifier un objet', lead: 'Demandez de quoi il s’agit.',
      items: [
        { q: '新聞[しんぶん] ／ フランス語[ご] の 新聞[しんぶん]', a: 'それ は 　 何[なん] の 　 新聞[しんぶん] です か 。 ── フランス語[ご] の 　 新聞[しんぶん] です 。', ex: true },
        { q: '雑誌[ざっし] ／ 車[くるま] の 雑誌[ざっし]', a: 'それ は 　 何[なん] の 　 雑誌[ざっし] です か 。 ── 車[くるま] の 　 雑誌[ざっし] です 。' },
        { q: '辞書[じしょ] ／ 日本語[にほんご] と フランス語[ご] の 辞書[じしょ]', a: 'それ は 　 何[なん] の 　 辞書[じしょ] です か 。 ── 日本語[にほんご] と 　 フランス語[ご] の 　 辞書[じしょ] です 。' },
        { q: '花[はな] ／ 桜[さくら] の 花[はな]', a: 'それ は 　 何[なん] の 　 花[はな] です か 。 ── 桜[さくら] の 　 花[はな] です 。' },
        { q: 'ＣＤ ／ モーツァルト の ＣＤ', a: 'それ は 　 何[なん] の 　 ＣＤ です か 。 ── モーツァルト の 　 ＣＤ です 。' },
        { q: '料理[りょうり] ／ 魚[さかな] の 料理[りょうり]', a: 'それ は 　 何[なん] の 　 料理[りょうり] です か 。 ── 魚[さかな] の 　 料理[りょうり] です 。' },
        { q: 'ジュース ／ 果物[くだもの] の ジュース', a: 'それ は 　 何[なん] の 　 ジュース です か 。 ── 果物[くだもの] の 　 ジュース です 。' }
      ]
    },
    {
      id: 'e3-nan2', src: 'book', page: 47, type: 'reveal', g: '3-1', title: '何ですか／何の', lead: 'Deux questions : 何ですか, puis 何の ～ですか.',
      items: [
        { q: 'ジュース ／ やさい の ジュース', a: 'それ は 　 何[なん] です か 。 ── ジュース です 。 ── 何[なん] の 　 ジュース です か 。 ── やさい の 　 ジュース です 。', ex: true },
        { q: '肉[にく] ／ 牛肉[ぎゅうにく]', a: '何[なん] です か 。 ── 肉[にく] です 。 ── 何[なん] の 　 肉[にく] です か 。 ── 牛肉[ぎゅうにく] です 。' },
        { q: '魚[さかな] ／ マグロ', a: '何[なん] です か 。 ── 魚[さかな] です 。 ── 何[なん] の 　 魚[さかな] です か 。 ── マグロ です 。' },
        { q: '酒[さけ] ／ ワイン', a: '何[なん] です か 。 ── 酒[さけ] です 。 ── 何[なん] の 　 酒[さけ] です か 。 ── ワイン です 。' },
        { q: '写真[しゃしん] ／ 家族[かぞく] の 写真[しゃしん]', a: '何[なん] です か 。 ── 写真[しゃしん] です 。 ── 何[なん] の 　 写真[しゃしん] です か 。 ── 家族[かぞく] の 　 写真[しゃしん] です 。' },
        { q: 'かぎ ／ 会社[かいしゃ] の かぎ', a: '何[なん] です か 。 ── かぎ です 。 ── 何[なん] の 　 かぎ です か 。 ── 会社[かいしゃ] の 　 かぎ です 。' },
        { q: '本[ほん] ／ ナポレオン の 本[ほん]', a: '何[なん] です か 。 ── 本[ほん] です 。 ── 何[なん] の 　 本[ほん] です か 。 ── ナポレオン の 　 本[ほん] です 。' },
        { q: 'カード ／ 銀行[ぎんこう] の カード', a: '何[なん] です か 。 ── カード です 。 ── 何[なん] の 　 カード です か 。 ── 銀行[ぎんこう] の 　 カード です 。' },
        { q: 'ケーキ ／ いちご の ケーキ', a: '何[なん] です か 。 ── ケーキ です 。 ── 何[なん] の 　 ケーキ です か 。 ── いちご の 　 ケーキ です 。' }
      ]
    },
    {
      id: 'e3-suji', src: 'book', page: 48, type: 'reveal', g: '3-N', title: 'Écrivez les chiffres', lead: 'Lisez la suite de kana, un élève écrit le nombre.', plainQ: true,
      items: [
        { q: 'きゅうひゃくはちじゅう', a: '{９８０|きゅうひゃくはちじゅう}', ex: true },
        { q: 'いちまんはっせんさん', a: '{１８,００３|いちまんはっせんさん}' }, { q: 'じゅうごまんせんななじゅうご', a: '{１５１,０７５|じゅうごまんせんななじゅうご}' },
        { q: 'にじゅうきゅうまん', a: '{２９０,０００|にじゅうきゅうまん}' }, { q: 'さんぜんはっぴゃくにじゅう', a: '{３,８２０|さんぜんはっぴゃくにじゅう}' }
      ]
    },
    {
      id: 'e3-yomi', src: 'book', page: 49, type: 'reveal', g: '3-N', title: 'Écrivez la prononciation en hiragana', lead: 'Lisez le nombre à voix haute, puis écrivez-le.', plainQ: true,
      items: [
        { q: '１,２４５', a: 'せんにひゃくよんじゅうご', ex: true }, { q: '９,６５８', a: 'きゅうせんろっぴゃくごじゅうはち' },
        { q: '３８,５９４', a: 'さんまんはっせんごひゃくきゅうじゅうよん' }, { q: '７０,０２３', a: 'ななまんにじゅうさん' }, { q: '１０,２０３', a: 'いちまんにひゃくさん' }
      ]
    },
    {
      id: 'e3-ikura', src: 'book', page: 49, type: 'reveal', g: '3-2', title: 'いくらですか · C’est combien ?', lead: 'Le client montre l’objet près du vendeur (その), le vendeur répond avec これ.',
      items: [
        { q: 'ノート ／ {２００|にひゃく}円[えん]', a: '客[きゃく] ： その 　 ノート は 　 いくら です か 。 店員[てんいん] ： これ は 　 {２００|にひゃく} 円[えん] です 。', ex: true },
        { q: 'ボールペン ／ {１５０|ひゃくごじゅう}円[えん]', a: 'その 　 ボールペン は 　 いくら です か 。 ── これ は 　 {１５０|ひゃくごじゅう} 円[えん] です 。' },
        { q: 'かさ ／ {２８０|にひゃくはちじゅう}円[えん]', a: 'その 　 かさ は 　 いくら です か 。 ── これ は 　 {２８０|にひゃくはちじゅう} 円[えん] です 。' },
        { q: '時計[とけい] ／ {２,０００|にせん}円[えん]', a: 'その 　 時計[とけい] は 　 いくら です か 。 ── これ は 　 {２,０００|にせん} 円[えん] です 。' },
        { q: 'さいふ ／ {６００|ろっぴゃく}円[えん]', a: 'その 　 さいふ は 　 いくら です か 。 ── これ は 　 {６００|ろっぴゃく} 円[えん] です 。' },
        { q: '机[つくえ] ／ {１０,０００|いちまん}円[えん]', a: 'その 　 机[つくえ] は 　 いくら です か 。 ── これ は 　 {１０,０００|いちまん} 円[えん] です 。' },
        { q: 'かばん ／ {２５０|にひゃくごじゅう}円[えん]', a: 'その 　 かばん は 　 いくら です か 。 ── これ は 　 {２５０|にひゃくごじゅう} 円[えん] です 。' }
      ]
    },
    {
      id: 'e3-chumon', src: 'book', page: 51, type: 'reveal', g: '3-3', title: '注文 · Commander', lead: 'Avec le menu de la page 50 : le professeur fixe les prix, les élèves commandent.',
      items: [
        { q: 'ピザ ／ コーラ', a: '客[きゃく] ： ピザ は 　 いくら です か 。 店員[てんいん] ： ピザ は 　 {８８０|はっぴゃくはちじゅう} 円[えん] です 。 … じゃあ 、 ピザ と コーラ 、 おねがいします 。', ex: true },
        { q: 'ラーメン ／ ぎょうざ', a: 'ラーメン は 　 いくら です か 。 … ぎょうざ は 　 いくら です か 。 … じゃあ 、 ラーメン と ぎょうざ 、 おねがいします 。', open: true },
        { q: 'ねぎとろどん ／ みそしる', a: '… じゃあ 、 ねぎとろどん と みそしる 、 おねがいします 。', open: true },
        { q: 'すし ／ りょくちゃ', a: '… じゃあ 、 すし と りょくちゃ 、 おねがいします 。', open: true },
        { q: 'とんかつ ／ ごはん', a: '… じゃあ 、 とんかつ と ごはん 、 おねがいします 。', open: true },
        { q: 'スパゲッティー ／ コーヒー', a: '… じゃあ 、 スパゲッティー と コーヒー 、 おねがいします 。', open: true },
        { q: 'オムライス ／ ウーロンちゃ', a: '… じゃあ 、 オムライス と ウーロンちゃ 、 おねがいします 。', open: true }
      ],
      note: 'La page 50 du manuel montre les plats sans les prix. Le manuel écrit « コーラー » ; on dit コーラ.'
    },
    {
      id: 'e3-kaikei', src: 'book', page: 51, type: 'reveal', g: '3-2', title: '会計 · L’addition', lead: 'Reprenez les commandes de l’exercice précédent et faites le total.',
      items: [
        { q: 'ピザ {８８０|はっぴゃくはちじゅう}円[えん] ＋ コーラ {４００|よんひゃく}円[えん]', a: 'すみません 、 お会計[かいけい] 　 おねがいします 。 ── はい 。 全部[ぜんぶ]で {１,２８０|せんにひゃくはちじゅう} 円[えん] です 。 ── はい 。 ごちそうさま 。', ex: true },
        { q: 'ラーメン ＋ ぎょうざ', a: 'すみません 、 お会計[かいけい] 　 おねがいします 。 ── 全部[ぜんぶ]で … 円[えん] です 。', open: true }
      ]
    },
    {
      id: 'e3-kaku1', sec: 'kaku', src: 'book', page: 55, type: 'quiz', title: 'Choisissez le mot qui convient', lead: 'Lisez la réponse pour trouver la question.',
      items: [
        { q: 'それ は 　 （ ＿ ） です か 。 ・・・ 本[ほん] です 。', o: ['だれ', '何[なん]', '本[ほん]'], a: '何[なん]' },
        { q: 'それ は 　 （ ＿ ） の 　 雑誌[ざっし] です か 。 ・・・ カメラ の 　 雑誌[ざっし] です 。', o: ['ニコラさん', 'これ', '何[なん]'], a: '何[なん]' },
        { q: 'あれ は 　 （ ＿ ） です か 。 ・・・ カメラ です 。', o: ['それ', '何[なん]', 'この'], a: '何[なん]' },
        { q: 'この 　 本[ほん] は 　 （ ＿ ） です か 。 ・・・ {１０００|せん} 円[えん] です 。', o: ['いくら', '何[なん]', 'それ'], a: 'いくら' },
        { q: 'これ は 　 何[なん] の 　 （ ＿ ） です か 。 ・・・ 肉[にく] の 　 料理[りょうり] です 。', o: ['車[くるま]', '料理[りょうり]', '花[はな]'], a: '料理[りょうり]' },
        { q: 'これ は 　 （ ＿ ） です か 。 ・・・ はい 、 魚[さかな] です 。', o: ['魚[さかな]', 'いくら', '何[なん]'], a: '魚[さかな]', why: 'La réponse commence par はい : la question n’avait pas d’interrogatif.' }
      ]
    },
    {
      id: 'e3-kaku2', sec: 'kaku', src: 'book', page: 56, type: 'order', title: 'Mettez les mots dans l’ordre', lead: 'Touchez les morceaux dans l’ordre.',
      items: [
        { c: ['これ', 'は', '本[ほん]', 'です'], ok: [[0, 1, 2, 3]], fr: 'C’est un livre. (exemple)' },
        { c: ['それ', 'は', '肉[にく]', 'です'], ok: [[0, 1, 2, 3]], fr: 'C’est de la viande.' },
        { c: ['この', '辞書[じしょ]', 'は', 'フランス語[ご]', 'の', '辞書[じしょ]', 'です'], ok: [[0, 1, 2, 3, 4, 5, 6], [0, 5, 2, 3, 4, 1, 6]], fr: 'Ce dictionnaire est un dictionnaire de français.' },
        { c: ['その', '本[ほん]', 'は', '何[なん]', 'の', '本[ほん]', 'です', 'か'], ok: [[0, 1, 2, 3, 4, 5, 6, 7], [0, 5, 2, 3, 4, 1, 6, 7]], fr: 'Ce livre, c’est un livre sur quoi ?' },
        { c: ['この', '料理[りょうり]', 'は', '何[なん]', 'です', 'か'], ok: [[0, 1, 2, 3, 4, 5]], fr: 'Qu’est-ce que ce plat ?' },
        { c: ['これ', 'は', 'いくら', 'です', 'か'], ok: [[0, 1, 2, 3, 4]], fr: 'Combien ça coûte ?' },
        { c: ['コーヒー', 'は', '５００', '円[えん]', 'です'], ok: [[0, 1, 2, 3, 4]], fr: 'Le café coûte 500 yens.' }
      ],
      note: 'Le manuel donne une seule fois 辞書 et 本 dans les étiquettes 2) et 3) mais deux fois dans la phrase : les deux places sont acceptées.'
    },
    {
      id: 'e3-kaku3', sec: 'kaku', src: 'book', page: 57, type: 'fill', title: 'Complétez par les mots manquants', lead: 'Au magasin : un parapluie et un portefeuille en cuir.',
      options: ['いらっしゃいませ', 'それ', 'かさ', 'いくら', 'です', 'この 財布', 'その 財布', 'おねがいします'],
      items: [
        { q: '店員[てんいん] ： （ ＿ ） 。', a: [['いらっしゃいませ']] },
        { q: '客[きゃく] ： （ ＿ ） は 　 かさ です か 。', a: [['それ']] },
        { q: '店員[てんいん] ： はい 、 それ は 　 （ ＿ ） です 。', a: [['かさ']] },
        { q: '客[きゃく] ： この 　 かさ は 　 （ ＿ ） です か 。', a: [['いくら']] },
        { q: '店員[てんいん] ： {２５０|にひゃくごじゅう} 円[えん] （ ＿ ） 。', a: [['です']] },
        { q: '客[きゃく] ： その 　 財布[さいふ] は （ ＿ ） です か 。', a: [['いくら']] },
        { q: '店員[てんいん] ： （ ＿ ） は 　 {１２５０|せんにひゃくごじゅう} 円[えん] です 。', a: [['この 財布']] },
        { q: '客[きゃく] ： じゃ 、 この かさ と （ ＿ ） を （ ＿ ） 。', a: [['その 財布'], ['おねがいします']] }
      ]
    },
    {
      id: 'e3-kaku4', sec: 'kaku', src: 'book', page: 58, type: 'order', title: 'Constituez la conversation', lead: 'Chaque réplique : remettez les mots dans l’ordre.',
      items: [
        { c: ['これ', 'は', '何[なん]', 'です', 'か'], ok: [[0, 1, 2, 3, 4]], fr: '客 : すみません。これは何ですか。' },
        { c: ['とんかつ', 'と', 'ごはん', 'と', '卵[たまご]', 'です'], ok: [[0, 1, 2, 3, 4, 5], [0, 1, 4, 3, 2, 5], [2, 1, 0, 3, 4, 5], [2, 1, 4, 3, 0, 5], [4, 1, 0, 3, 2, 5], [4, 1, 2, 3, 0, 5]], fr: '店員 : かつどんです。とんかつとごはんと卵です。' },
        { c: ['あれ', 'は', 'コーラ', 'です', 'か'], ok: [[0, 1, 2, 3, 4]], fr: '客 : あれはコーラですか。' },
        { c: ['あれ', 'は', 'ウーロン茶[ちゃ]', 'です'], ok: [[0, 1, 2, 3]], fr: '店員 : あれはウーロン茶です。' },
        { c: ['ウーロン茶[ちゃ]', 'は', 'いくら', 'です', 'か'], ok: [[0, 1, 2, 3, 4]], fr: '客 : ウーロン茶はいくらですか。' },
        { c: ['ウーロン茶[ちゃ]', 'は', '３５０', '円[えん]', 'です'], ok: [[0, 1, 2, 3, 4]], fr: '店員 : ウーロン茶は３５０円です。' },
        { c: ['かつどん', 'と', 'ウーロン茶[ちゃ]', '、', 'おねがいします'], ok: [[0, 1, 2, 3, 4]], fr: '客 : かつどんとウーロン茶、おねがいします。' },
        { c: ['はい', '、', 'かつどん', 'と', 'ウーロン茶[ちゃ]', 'です', 'ね'], ok: [[0, 1, 2, 3, 4, 5, 6]], fr: '店員 : はい、かつどんとウーロン茶ですね。' },
        { c: ['すみません', '、', 'お会計[かいけい]', 'おねがいします'], ok: [[0, 1, 2, 3]], fr: '客 : すみません、お会計おねがいします。' },
        { c: ['はい', '、', '全部[ぜんぶ]で', '７５０', '円[えん]', 'です'], ok: [[0, 1, 2, 3, 4, 5]], fr: '店員 : はい、全部で７５０円です。' }
      ]
    },

    // ——— 漢字 : nombres ———
    { id: 'e3-k1', sec: 'kanji', src: 'book', page: 154, type: 'match', title: 'Reliez les kanji et les chiffres', lead: 'Touchez un nombre en kanji, puis le même en chiffres.', big: true, pairs: [['十一', '１１'], ['百三十八', '１３８'], ['二十三', '２３'], ['千九百一', '１９０１'], ['六百十九', '６１９'], ['一万四十五', '１００４５'], ['三百九', '３０９']] },
    {
      id: 'e3-k2', sec: 'kanji', src: 'book', page: 154, type: 'reveal', title: 'Écrivez la prononciation en hiragana', lead: 'Lisez les mots en kanji.', plainQ: true,
      items: [
        { q: '千[ち]よがみ は 　 一[いち]まい で 　 七十円[ななじゅうえん] 　 です 。', a: 'ち ・ いちまい ・ ななじゅうえん' },
        { q: 'みかん を 　 六[むっ]つ 　 と 　 バナナ 　 を 　 七[なな]ほん 　 ください 。', a: 'むっつ ・ ななほん' },
        { q: 'この 　 かばん は 　 九千八百円[きゅうせんはっぴゃくえん] 　 です 。', a: 'きゅうせんはっぴゃくえん' },
        { q: 'カロリーヌ さん は 　 三[み]つ子[ご] の 　 三[さん]じょ です 。', a: 'みつご ・ さんじょ' },
        { q: 'あれ は 　 八百[やお]や 　 です 。', a: 'やおや' },
        { q: 'わたし は 　 二十二[にじゅうに] 　 さい 　 です 。', a: 'にじゅうに' }
      ],
      note: 'Masquez les furigana (bouton ふりがな) pour faire l’exercice.'
    },
    {
      id: 'e3-k3', sec: 'kanji', src: 'book', page: 155, type: 'reveal', title: 'Écrivez en kanji', lead: 'Un élève écrit au tableau.', plainQ: true,
      items: [
        { q: 'さんびゃく', a: '三百' }, { q: 'じゅうよん', a: '十四' }, { q: 'ななひゃく', a: '七百' }, { q: 'ここのつ', a: '九つ' }, { q: 'いつか', a: '五日' }, { q: 'いちまん', a: '一万' },
        { q: '￥３０', a: '三十円', ex: false }, { q: '￥５７７', a: '五百七十七円' }, { q: '￥１,２４５', a: '千二百四十五円' }, { q: '￥７０,０２３', a: '七万二十三円' },
        { q: '￥１９８', a: '百九十八円' }, { q: '￥３,６２１', a: '三千六百二十一円' }, { q: 'ろっぴゃくじゅうきゅうえん', a: '六百十九円' },
        { q: 'さんびゃくにえん', a: '三百二円' }, { q: 'ごまんごじゅうななえん', a: '五万五十七円' }, { q: 'ひゃくさんじゅうはち', a: '百三十八' }
      ]
    },

    // ——— nouveaux ———
    { id: 'n3-number', src: 'new', type: 'gen', gen: 'number', g: '3-N', title: 'Lire les prix', lead: 'Pièges : さんびゃく, ろっぴゃく, はっぴゃく, さんぜん, はっせん, いちまん.' },
    {
      id: 'n3-sprint', src: 'new', type: 'quiz', title: 'Sprint : これ・この・何・いくら', lead: 'Une phrase, un mot manquant.', shuffle: true,
      items: [
        { q: '＿ 　 本[ほん] は 　 いくら です か 。', o: ['この', 'これ', '何[なん]', 'と'], a: 'この', g: '3-1' },
        { q: '＿ は 　 何[なん] です か 。', o: ['これ', 'この', 'いくら', 'の'], a: 'これ', g: '3-1' },
        { q: 'これ は 　 ＿ の 　 ジュース です か 。 … りんご の 　 ジュース です 。', o: ['何[なん]', 'いくら', 'だれ', 'これ'], a: '何[なん]', g: '3-1' },
        { q: 'コーヒー は 　 ＿ です か 。 … {４００|よんひゃく} 円[えん] です 。', o: ['いくら', '何[なん]', 'だれ', 'どれ'], a: 'いくら', g: '3-2' },
        { q: 'コーヒー ＿ 　 ケーキ を 　 おねがいします 。', o: ['と', 'の', 'は', 'も'], a: 'と', g: '3-3' },
        { q: 'それ は 　 何[なん] です か 。 … ＿ 　 は 　 いす です 。 （ l’objet est près de moi ）', o: ['これ', 'それ', 'あれ', 'この'], a: 'これ', g: '3-1' },
        { q: '＿ 　 は 　 何[なん] です か 。 （ loin de nous deux ）', o: ['あれ', 'それ', 'これ', 'あの'], a: 'あれ', g: '3-1' },
        { q: 'すみません 、 お会計[かいけい] 　 ＿ 。', o: ['おねがいします', 'ください', 'ちがいます', 'どうぞ'], a: 'おねがいします', g: '3-3' },
        { q: '全部[ぜんぶ] ＿ 　 {１,２５０|せんにひゃくごじゅう} 円[えん] です 。', o: ['で', 'の', 'と', 'は'], a: 'で', g: '3-2' },
        { q: '３００ 円[えん] 　 ＝ 　 ＿ えん', o: ['さんびゃく', 'さんひゃく', 'さんぴゃく', 'みひゃく'], a: 'さんびゃく', g: '3-N' },
        { q: '８,０００ 円[えん] 　 ＝ 　 ＿ えん', o: ['はっせん', 'はちせん', 'はちぜん', 'やせん'], a: 'はっせん', g: '3-N' }
      ]
    },
    { id: 'n3-vocab', src: 'new', type: 'gen', gen: 'vocab', title: 'Que veut dire ce mot ?', lead: 'Mots de la leçon tirés au hasard.' }
  ],

  kanji: [
    { k: '一', bu: '一', kun: 'ひと(つ)', on: 'イチ・イッ', fr: 'un', ex: [['一月[いちがつ]', 'janvier'], ['一人[ひとり]', 'une personne'], ['一[ひと]つ', 'un (objet)']] },
    { k: '二', bu: '二', kun: 'ふた(つ)', on: 'ニ・ジ', fr: 'deux', ex: [['二月[にがつ]', 'février'], ['二人[ふたり]', 'deux personnes'], ['二[ふた]つ', 'deux (objets)']] },
    { k: '三', bu: '一', kun: 'み・みっ(つ)', on: 'サン', fr: 'trois', ex: [['三月[さんがつ]', 'mars'], ['三角[さんかく]', 'triangle'], ['三[み]つ子[ご]', 'triplés']] },
    { k: '四', bu: '囗', kun: 'よ・よっ(つ)・よん', on: 'シ', fr: 'quatre', ex: [['四月[しがつ]', 'avril'], ['四季[しき]', 'quatre saisons'], ['四十[よんじゅう]', 'quarante']] },
    { k: '五', bu: '二', kun: 'いつ(つ)', on: 'ゴ', fr: 'cinq', ex: [['五月[ごがつ]', 'mai'], ['七五三[しちごさん]', 'fête des enfants de 7, 5 et 3 ans'], ['五日[いつか]', 'le 5 (du mois)']] },
    { k: '六', bu: '八', kun: 'む・むっ(つ)・むい', on: 'ロク・ロッ', fr: 'six', ex: [['六月[ろくがつ]', 'juin'], ['六角形[ろっかくけい]', 'hexagone'], ['六日[むいか]', 'le 6 (du mois)']] },
    { k: '七', bu: '一', kun: 'なな(つ)・なの', on: 'シチ', fr: 'sept', ex: [['七月[しちがつ]', 'juillet'], ['七百[ななひゃく]', '700'], ['七夕[たなばた]', 'fête des étoiles']] },
    { k: '八', bu: '八', kun: 'や・やっ(つ)', on: 'ハチ・ハッ', fr: 'huit', ex: [['八月[はちがつ]', 'août'], ['八百[はっぴゃく]', '800'], ['八百屋[やおや]', 'primeur']] },
    { k: '九', bu: '乙', kun: 'ここの(つ)', on: 'キュウ・ク', fr: 'neuf', ex: [['九月[くがつ]', 'septembre'], ['九千[きゅうせん]', '9 000'], ['九日[ここのか]', 'le 9 (du mois)']] },
    { k: '十', bu: '十', kun: 'とお・と', on: 'ジュウ・ジュッ', fr: 'dix', ex: [['十時[じゅうじ]', '10 heures'], ['十日[とおか]', 'le 10 (du mois)'], ['十字架[じゅうじか]', 'croix']] },
    { k: '百', bu: '白', kun: '', on: 'ヒャク・ビャク・ピャク', fr: 'cent', ex: [['百円[ひゃくえん]', '100 yens'], ['三百[さんびゃく]', '300'], ['六百[ろっぴゃく]', '600']] },
    { k: '千', bu: '十', kun: 'ち', on: 'セン・ゼン', fr: 'mille', ex: [['千円[せんえん]', '1 000 yens'], ['三千[さんぜん]', '3 000'], ['千代紙[ちよがみ]', 'papier à origami']] },
    { k: '万', bu: '一', kun: '', on: 'マン', fr: 'dix mille', ex: [['一万円[いちまんえん]', '10 000 yens'], ['十万[じゅうまん]', '100 000']] },
    { k: '円', bu: '冂', kun: 'まる(い)', on: 'エン', fr: 'cercle ; yen', ex: [['百円[ひゃくえん]', '100 yens'], ['円[まる]み', 'arrondi']] }
  ],
  kanjiVerbs: []
};
})();
