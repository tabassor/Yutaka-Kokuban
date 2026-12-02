/* Leçon 10 — 勧誘 INVITATION (Manuel débutant II, p.35-48 ; kanji p.162-165) */
(function () {
const V = window.dictAdd([
  // 語彙 p.38
  { k: '一緒[いっしょ]に', r: 'いっしょに', fr: 'ensemble', c: 'adverbe', alt: ['いっしょに'] },
  { k: '泳[およ]ぐ', r: 'およぐ', fr: 'nager', c: 'verbe', grp: 1 },
  { k: '観光[かんこう]', r: 'かんこう', fr: 'tourisme', c: 'nom' },
  { k: '北口[きたぐち]', r: 'きたぐち', fr: 'sortie nord', c: 'lieu' },
  { k: 'クラスメート', r: 'クラスメート', fr: 'camarade de classe', c: 'personne' },
  { k: 'ゲーム', r: 'ゲーム', fr: 'jeu, jeu vidéo', c: 'nom' },
  { k: 'コンサート', r: 'コンサート', fr: 'concert', c: 'nom' },
  { k: '今度[こんど]', r: 'こんど', fr: 'la prochaine fois', c: 'temps' },
  { k: '散歩[さんぽ]', r: 'さんぽ', fr: 'promenade, balade', c: 'nom' },
  { k: '試合[しあい]', r: 'しあい', fr: 'match', c: 'nom' },
  { k: '修理[しゅうり]', r: 'しゅうり', fr: 'réparation', c: 'nom' },
  { k: '水道屋[すいどうや]', r: 'すいどうや', fr: 'plombier', c: 'personne', alt: ['水道屋さん'] },
  { k: 'スポーツバー', r: 'スポーツバー', fr: 'bar des sports', c: 'lieu' },
  { k: '掃除[そうじ]', r: 'そうじ', fr: 'ménage, nettoyage', c: 'nom', alt: ['そうじ'] },
  { k: 'それに', r: 'それに', fr: 'en plus (de cela)', c: 'conjonction' },
  { k: '大会[たいかい]', r: 'たいかい', fr: 'concours, tournoi', c: 'nom' },
  { k: '誕生日会[たんじょうびかい]', r: 'たんじょうびかい', fr: 'fête d’anniversaire', c: 'nom', alt: ['たんじょう日会'] },
  { k: 'チーズ', r: 'チーズ', fr: 'fromage', c: 'nourriture' },
  { k: 'ちょっと', r: 'ちょっと', fr: 'un peu ; (refus poli) « c’est-à-dire… »', c: 'adverbe', g: '10-9' },
  { k: '展覧会[てんらんかい]', r: 'てんらんかい', fr: 'exposition', c: 'nom' },
  { k: '豆腐[とうふ]', r: 'とうふ', fr: 'tofu', c: 'nourriture' },
  { k: 'ドライブ', r: 'ドライブ', fr: 'promenade en voiture', c: 'nom' },
  { k: '納豆[なっとう]', r: 'なっとう', fr: 'natto (soja fermenté)', c: 'nourriture' },
  { k: '日時[にちじ]', r: 'にちじ', fr: 'date et heure', c: 'nom' },
  { k: '乗[の]り物[もの]', r: 'のりもの', fr: 'véhicule, moyen de transport', c: 'nom' },
  { k: 'ハイキング', r: 'ハイキング', fr: 'randonnée', c: 'nom' },
  { k: '早[はや]い', r: 'はやい', fr: 'tôt ; (速い) rapide', c: 'adjectif', at: 'i', alt: ['速い'] },
  { k: '美術[びじゅつ]', r: 'びじゅつ', fr: 'beaux-arts', c: 'nom' },
  { k: '美術館[びじゅつかん]', r: 'びじゅつかん', fr: 'musée des beaux-arts', c: 'lieu' },
  { k: 'プール', r: 'プール', fr: 'piscine', c: 'lieu' },
  { k: '山登[やまのぼ]り', r: 'やまのぼり', fr: 'alpinisme, ascension', c: 'nom' }
], 10);
const A = window.dictAdd([
  // 副詞・な形容詞 p.39
  { k: 'とても', r: 'とても', fr: 'très', c: 'adverbe', g: '10-2' },
  { k: 'まあまあ', r: 'まあまあ', fr: 'assez, moyennement', c: 'adverbe', g: '10-2' },
  { k: 'あまり', r: 'あまり（＋ négatif）', fr: 'pas très', c: 'adverbe', g: '10-2' },
  { k: 'ぜんぜん', r: 'ぜんぜん（＋ négatif）', fr: 'pas du tout', c: 'adverbe', g: '10-2', alt: ['全然'] },
  { k: '好[す]き', r: 'すき（な）', fr: 'aimé, qu’on aime', c: 'adjectif', at: 'na', g: '10-1', alt: ['好きな', 'すき'] },
  { k: 'きらい', r: 'きらい（な）', fr: 'détesté', c: 'adjectif', at: 'na', g: '10-1', alt: ['嫌い', 'きらいな'] },
  { k: '上手[じょうず]', r: 'じょうず（な）', fr: 'habile, doué', c: 'adjectif', at: 'na', g: '10-3', alt: ['じょうず', '上手な'] },
  { k: '下手[へた]', r: 'へた（な）', fr: 'malhabile, mauvais', c: 'adjectif', at: 'na', g: '10-3', alt: ['へた'] },
  { k: 'とくい', r: 'とくい（な）', fr: 'doué, à l’aise', c: 'adjectif', at: 'na', g: '10-3', alt: ['得意'] },
  { k: '苦手[にがて]', r: 'にがて（な）', fr: 'pas doué, mal à l’aise', c: 'adjectif', at: 'na', g: '10-3', alt: ['にがて'] }
], 10);
window.dictAdd([
  { k: '週末[しゅうまつ]', r: 'しゅうまつ', fr: 'week-end', c: 'temps' },
  { k: 'ときどき', r: 'ときどき', fr: 'de temps en temps', c: 'adverbe' },
  { k: 'ゴルフ', r: 'ゴルフ', fr: 'golf', c: 'nom' },
  { k: 'スポーツ', r: 'スポーツ', fr: 'sport', c: 'nom' },
  { k: 'サッカー', r: 'サッカー', fr: 'football', c: 'nom' },
  { k: '友達[ともだち]', r: 'ともだち', fr: 'ami(e)', c: 'personne', alt: ['友だち'] },
  { k: '渋谷[しぶや]', r: 'しぶや', fr: 'Shibuya', c: 'lieu' },
  { k: '東口[ひがしぐち]', r: 'ひがしぐち', fr: 'sortie est', c: 'lieu' },
  { k: '西口[にしぐち]', r: 'にしぐち', fr: 'sortie ouest', c: 'lieu' },
  { k: 'どうですか', r: 'どうですか', fr: 'que diriez-vous de… ?', c: 'expression' },
  { k: 'いいですね', r: 'いいですね', fr: 'bonne idée !', c: 'expression' },
  { k: '帽子[ぼうし]', r: 'ぼうし', fr: 'chapeau', c: 'objet' },
  { k: '面白[おもしろ]い', r: 'おもしろい', fr: 'intéressant', c: 'adjectif', at: 'i' },
  { k: '建物[たてもの]', r: 'たてもの', fr: 'bâtiment', c: 'nom' },
  { k: '色[いろ]', r: 'いろ', fr: 'couleur', c: 'nom' },
  { k: 'ピアノ', r: 'ピアノ', fr: 'piano', c: 'nom' },
  { k: '数学[すうがく]', r: 'すうがく', fr: 'mathématiques', c: 'nom' },
  { k: '生[い]け花[ばな]', r: 'いけばな', fr: 'ikebana, art floral', c: 'nom' },
  { k: '絵[え]', r: 'え', fr: 'peinture, dessin', c: 'nom' },
  { k: '歌[うた]', r: 'うた', fr: 'chanson, chant', c: 'nom' },
  { k: '漢字[かんじ]', r: 'かんじ', fr: 'kanji', c: 'nom' },
  { k: 'ステーキ', r: 'ステーキ', fr: 'steak', c: 'nourriture' },
  { k: '食事[しょくじ]', r: 'しょくじ', fr: 'repas', c: 'nom' },
  { k: '勉強[べんきょう]', r: 'べんきょう', fr: 'étude', c: 'nom' },
  { k: '勉強[べんきょう]する', r: 'べんきょうする', fr: 'étudier', c: 'verbe', grp: 3 },
  { k: '家族[かぞく]', r: 'かぞく', fr: 'famille', c: 'famille' },
  { k: '花見[はなみ]', r: 'はなみ', fr: 'contemplation des cerisiers en fleur', c: 'nom' },
  { k: 'あさって', r: 'あさって', fr: 'après-demain', c: 'temps', alt: ['明後日'] },
  { k: 'マネ', r: 'マネ', fr: 'Manet', c: 'nom propre', extra: true },
  { k: '上野公園[うえのこうえん]', r: 'うえのこうえん', fr: 'parc d’Ueno', c: 'lieu' },
  { k: '竹橋駅[たけばしえき]', r: 'たけばしえき', fr: 'gare de Takebashi', c: 'lieu' },
  { k: '花火[はなび]', r: 'はなび', fr: 'feu d’artifice', c: 'nom' },
  { k: '天[てん]ぷら', r: 'てんぷら', fr: 'tempura', c: 'nourriture' },
  { k: '水族館[すいぞくかん]', r: 'すいぞくかん', fr: 'aquarium', c: 'lieu' },
  { k: 'ジャズ', r: 'ジャズ', fr: 'jazz', c: 'nom' },
  { k: '冬休[ふゆやす]み', r: 'ふゆやすみ', fr: 'vacances d’hiver', c: 'temps' },
  { k: 'スキー', r: 'スキー', fr: 'ski', c: 'nom' },
  { k: 'ポップス', r: 'ポップス', fr: 'musique pop', c: 'nom' },
  { k: 'セザンヌ', r: 'セザンヌ', fr: 'Cézanne', c: 'nom propre', extra: true },
  { k: '野球[やきゅう]', r: 'やきゅう', fr: 'base-ball', c: 'nom' },
  { k: 'バスケットボール', r: 'バスケットボール', fr: 'basket-ball', c: 'nom' },
  { k: '焼[や]き鳥[とり]', r: 'やきとり', fr: 'brochettes de poulet', c: 'nourriture' },
  { k: '仕事[しごと]', r: 'しごと', fr: 'travail', c: 'nom' },
  { k: '歌[うた]う', r: 'うたう', fr: 'chanter', c: 'verbe', grp: 1 },
  { k: '歩[ある]く', r: 'あるく', fr: 'marcher', c: 'verbe', grp: 1 },
  { k: '走[はし]る', r: 'はしる', fr: 'courir', c: 'verbe', grp: 1 },
  { k: '話[はな]す', r: 'はなす', fr: 'parler', c: 'verbe', grp: 1 },
  { k: '撮[と]る', r: 'とる', fr: 'prendre (une photo)', c: 'verbe', grp: 1 },
  { k: '場所[ばしょ]', r: 'ばしょ', fr: 'lieu', c: 'nom' },
  { k: '飯田橋駅[いいだばしえき]', r: 'いいだばしえき', fr: 'gare d’Iidabashi', c: 'lieu' },
  { k: 'か', r: 'か', fr: 'ou (A か B)', c: 'particule', g: '10-6' }
], 10);

window.COURSE[10] = {
  n: 10, color: '#0085a4', bg: '#d8e5ed', bookNo: 2, book: 'Manuel débutant II', photo: 'l10-photo', photoCap: '浅草寺の五重塔［せんそうじ の ごじゅうのとう］ · Pagode du Sensō-ji, Tokyo', pageRange: [35, 48], kanjiPages: [162, 165], vocabPage: 38,
  title: 'サッカー を 見[み]に 行[い]きませんか 。',
  theme: '勧誘[かんゆう]', themeFr: 'Invitation',
  objective: '誘[さそ]う 、 誘[さそ]いに 応[こた]える ／ 断[ことわ]る 。',
  objectiveFr: 'Inviter, répondre à une invitation, refuser.',
  pages: 'Manuel débutant II, p.35-48',
  verbs: ['飲む', '聞く', '読む', '書く', '買う', '泳ぐ', '歌う', '歩く', '走る', '話す', '撮る', '行く', '帰る', '会う', '食べる', '見る', '浴びる', '来る', 'する'],
  conjForms: ['dict', 'masu', 'neg', 'past', 'pastneg'],
  duel: ['conj', 'sprint', 'vocab'],
  kanjiTitle: '１０課 趣味 · p.162-165',
  wordFiche: { 'が': '10-1', 'に': '10-5', 'か': '10-6', 'どの': '10-4', 'どれ': '10-4' },
  vocab: [...V, ...A],

  structures: [
    { pat: 'NOM が 好きです。', ex: '私[わたし] は 　 チーズ が 　 好[す]き です 。 （ とても ／ まあまあ ／ あまり ／ ぜんぜん ）', g: '10-1' },
    { pat: 'NOM が 上手／とくい です。', ex: 'ジー さん は 　 絵[え] が 　 上手[じょうず] です 。', g: '10-3' },
    { pat: 'どの NOM が ADJECTIF ですか。', ex: 'どの 絵[え] が 　 好[す]き です か 。', g: '10-4' },
    { pat: 'VERBE［ます］／NOM に 行きます／来ます／帰ります。', ex: 'プール へ 　 およぎ に 　 行[い]きます=行く 。', g: '10-5' },
    { pat: 'VERBE［ます］ませんか。', ex: '日曜日[にちようび] 、 カラオケ に 　 行[い]きませんか=行く 。', g: '10-7' },
    { pat: 'VERBE［ます］ましょう（か）。', ex: 'いいですね 。 行[い]きましょう=行く 。', g: '10-8' }
  ],

  texts: [
    {
      id: 'kaiwa', label: '会話[かいわ]', fr: 'Conversation', page: 36,
      title: '１０課 　 サッカー を 　 見[み]に 行[い]きませんか=行く 。',
      roles: ['カルロス', 'チャールズ'],
      lines: [
        ['カルロス', 'チャールズ さん 、 週末[しゅうまつ] は 　 何[なに] を 　 します=する か 。', 'Charles, qu’est-ce que vous faites le week-end ?'],
        ['チャールズ', 'ときどき 　 ゴルフ を 　 します=する 。 今度[こんど] 　 いっしょに 　 行[い]きませんか=行く 。', 'Je joue parfois au golf. Vous ne voulez pas venir avec moi la prochaine fois ?'],
        ['カルロス', 'いいですね 。 　 でも 　 私[わたし] は … 、 ゴルフ は 　 ちょっと … 。', 'Bonne idée. Mais moi… le golf, ce n’est pas trop mon truc.'],
        ['チャールズ', 'そうですか 。 カルロス さん は 、 どんな スポーツ が 　 好[す]き です か 。', 'Ah bon. Quel sport aimez-vous, Carlos ?'],
        ['カルロス', 'サッカー が 　 好[す]き です 。 土曜日[どようび] 、 イギリス と スペイン の 試合[しあい] が 　 あります=ある 。', 'J’aime le football. Samedi, il y a un match Angleterre-Espagne.'],
        ['カルロス', '友達[ともだち] と 　 スポーツバー へ 　 サッカー を 　 見[み]に 行[い]きます=行く 。', 'Je vais le regarder dans un bar des sports avec des amis.'],
        ['カルロス', 'チャールズ さん も 　 いっしょに 　 行[い]きませんか=行く 。', 'Vous ne voulez pas venir avec nous, Charles ?'],
        ['カルロス', 'それに 、 スポーツバー の ビール は 、 とても おいしい です よ 。', 'En plus, la bière du bar des sports est très bonne.'],
        ['チャールズ', 'それは 　 いいですね 。 　 行[い]きましょう=行く 。', 'C’est une bonne idée. Allons-y.'],
        ['チャールズ', '土曜日[どようび] 、 何時[なんじ] に 　 どこ で 　 会[あ]います=会う か 。', 'Samedi, on se retrouve à quelle heure, et où ?'],
        ['カルロス', '{８時|はちじ} に 　 渋谷駅[しぶやえき] の 東口[ひがしぐち] は 　 どうですか 。', 'À 8 heures, à la sortie est de la gare de Shibuya, ça vous va ?'],
        ['チャールズ', 'わかりました 。 　 じゃあ 　 土曜日[どようび] 。', 'Entendu. À samedi, alors.'],
        ['カルロス', 'じゃあ 、 また 。', 'À plus.']
      ],
      questions: [
        { q: '土曜日[どようび] 、 何[なに] が 　 あります=ある か 。', a: 'イギリス と スペイン の 試合[しあい] が 　 あります=ある 。' },
        { q: 'チャールズ さん と 　 カルロス さん は 、 土曜日[どようび] 　 どこ へ 　 行[い]きます=行く か 。', a: 'スポーツバー へ 　 サッカー を 　 見[み]に 行[い]きます=行く 。' },
        { q: '何時[なんじ] に 　 どこ で 　 会[あ]います=会う か 。', a: '{８時|はちじ} に 　 渋谷駅[しぶやえき] の 東口[ひがしぐち] で 　 会[あ]います=会う 。' },
        { q: 'カルロス さん は 、 ゴルフ が 　 好[す]き です か 。', a: 'いいえ 、 あまり 　 好[す]きじゃありません 。' },
        { q: 'カルロス さん は 、 どんな 　 スポーツ が 　 好[す]き です か 。', a: 'サッカー が 　 好[す]き です 。' }
      ]
    },
    {
      id: 'y1', label: 'ポップスが好きです', fr: 'Bianca aime la pop', page: 47, trNote: true,
      title: 'ビアンカ さん は 　 ポップス が 　 好[す]き です 。', roles: ['セシル', 'ビアンカ'],
      lines: [
        ['セシル', 'ビアンカ さん 、 どんな 音楽[おんがく] が 　 好[す]き です か 。', 'Bianca, quelle musique aimez-vous ?'],
        ['ビアンカ', 'ポップス が 　 好[す]き です 。', 'J’aime la pop.'],
        ['セシル', 'ジャズ は 　 どうですか 。', 'Et le jazz ?'],
        ['ビアンカ', 'ええ 、 まあまあ 好[す]き です 。', 'Oui, j’aime bien.'],
        ['セシル', '金曜日[きんようび] か 土曜日[どようび] に 、 いっしょに 　 ジャズ を 聞[き]きに 　 行[い]きませんか=行く 。', 'Vendredi ou samedi, on va écouter du jazz ensemble ?'],
        ['ビアンカ', 'いいですね 。 行[い]きましょう=行く 。', 'Bonne idée. Allons-y.']
      ]
    }
  ],

  fiches: [
    { id: '10-1', num: '❶', book: 44, title: 'NOM が 好きです。', body: ['Pour dire ce qu’on aime ou pas. <b>好き（な）</b> est un adjectif en な : négatif 好きじゃありません.', 'Ce qu’on aime est marqué par <b>が</b>.'], ex: [['ニコラ さん は 　 チーズ が 　 好[す]き です 。', 'Nicolas aime le fromage.']] },
    {
      id: '10-2', num: '❷', book: 44, title: 'とても／まあまあ／あまり／ぜんぜん', body: ['Adverbes de degré, placés devant l’adjectif.', '<b>あまり</b> et <b>ぜんぜん</b> s’emploient avec un négatif.'],
      ex: [['とても 　 チーズ が 　 好[す]き です 。', 'J’aime beaucoup le fromage.'], ['まあまあ 　 肉[にく] が 　 好[す]き です 。', 'J’aime bien la viande.'], ['あまり 　 魚[さかな] が 　 好[す]きじゃありません 。', 'Je n’aime pas trop le poisson.'], ['ぜんぜん 　 納豆[なっとう] が 　 好[す]きじゃありません 。', 'Je n’aime pas du tout le natto.']]
    },
    {
      id: '10-3', num: '❸', book: 44, title: 'NOM が 上手／下手／とくい／苦手 です。',
      body: ['<b>上手・下手</b> : compétence vue de l’extérieur, plutôt objective. On ne dit pas 上手 de soi-même.', '<b>とくい・苦手</b> : compétence ressentie, subjective ; employés pour parler de soi.', '苦手 sert aussi, plus poliment que きらい, à décliner une offre.'],
      ex: [['ジー さん は 　 絵[え] が 　 上手[じょうず] です 。', 'Ji est doué pour la peinture.'], ['ジー さん は 　 歌[うた] が 　 下手[へた] です 。', 'Ji chante mal.'], ['私[わたし] は 　 納豆[なっとう] が 　 苦手[にがて] です 。', 'Je ne suis pas à l’aise avec le natto.']]
    },
    { id: '10-4', num: '❹', book: 45, title: 'どの + NOM ／ どれ', body: ['Pour faire choisir parmi au moins trois choses.'], ex: [['どの 帽子[ぼうし] が 　 好[す]き です か 。', 'Quel chapeau vous plaît ?'], ['どれ が 　 好[す]き です か 。', 'Lequel vous plaît ?']] },
    {
      id: '10-5', num: '❺', book: 45, title: 'DESTINATION へ VERBE［ます］に 行きます／来ます／帰ります。',
      body: ['Pour exprimer le <b>but</b> d’un déplacement : radical du verbe en ます (ou nom d’action) + <b>に</b> + 行きます／来ます／帰ります.', 'Question : 何を しに 行きますか.'],
      ex: [['仕事[しごと] 　 に 　 行[い]きます=行く 。', 'Je pars au travail.'], ['写真[しゃしん] を 　 撮[と]り 　 に 　 行[い]きます=行く 。', 'Je vais prendre des photos.'], ['うち へ 　 食[た]べ 　 に 　 帰[かえ]ります=帰る 。', 'Je rentre manger à la maison.']]
    },
    { id: '10-6', num: '❻', book: 45, title: 'A か B', body: ['<b>か</b> entre deux noms présente une alternative : « A ou B ».'], ex: [['明日[あした] 　 か 　 あさって 、 図書館[としょかん] へ 　 行[い]きます=行く 。', 'Je vais à la bibliothèque demain ou après-demain.']] },
    { id: '10-7', num: '❼', book: 46, title: 'VERBE［ます］ませんか。', body: ['Pour <b>inviter</b> : « ça vous dirait de… ? ».', 'Accepter : いいですね。～ましょう。 Refuser : すみませんが、ちょっと…。'], ex: [['テニス を 　 しませんか=する 。', 'Ça vous dirait de jouer au tennis ?'], ['いいですね 。 しましょう=する 。', 'Bonne idée. Jouons.']] },
    { id: '10-8', num: '❽', book: 46, title: 'VERBE［ます］ましょう（か）。', body: ['Pour décider ensemble : « faisons… ».', '～ましょうか avec une intonation plate ou descendante : « et si on… ? ». Avec une intonation montante, c’est une offre d’aide (leçon 14).'], ex: [['一緒[いっしょ]に 　 買[か]い物[もの] に 　 行[い]きましょうか=行く 。', 'On va faire des courses ensemble ?'], ['新宿[しんじゅく] へ 　 行[い]きましょう=行く 。', 'Allons à Shinjuku.']] },
    { id: '10-9', num: '❾', book: 46, title: 'ちょっと', body: ['Sens propre : « un peu, un instant ».', 'Pour refuser poliment, on laisse la phrase en suspens : すみませんが、ちょっと… L’autre comprend la suite négative.'], ex: [['すみませんが 、 ちょっと … 。', 'Excusez-moi, mais… (je suis occupé / je n’aime pas).']] }
  ],

  vocabGroups: [
    ['all', 'Vocabulaire (p.38)', e => V.includes(e.base)],
    ['adv', '副詞・な形容詞 (p.39)', e => A.includes(e.base)]
  ],

  exercises: [
    { id: 'e10-syll', src: 'book', page: 39, type: 'match', title: 'Reliez les syllabes', lead: 'Touchez un début de mot, puis sa fin.', pairs: [['かん', 'こう'], ['さん', 'ぽ'], ['しあ', 'い'], ['しゅ', 'うり'], ['そう', 'じ'], ['たい', 'かい'], ['たて', 'もの'], ['び', 'じゅつ']] },
    { id: 'e10-ortho', src: 'book', page: 39, type: 'reveal', title: 'Corrigez l’orthographe', lead: 'Chaque mot contient une faute.', items: [['やまのぶり', 'やまのぼり'], ['すいどや', 'すいどうや'], ['えんらんかい', 'てんらんかい'], ['びじつかん', 'びじゅつかん'], ['アイキング', 'ハイキング'], ['きたくち', 'きたぐち'], ['そうし', 'そうじ']].map(([q, a]) => ({ q, a })) },
    {
      id: 'e10-intrus', src: 'book', page: 39, type: 'intrus', title: 'Cherchez l’intrus', lead: 'Touchez le mot qui ne va pas avec les autres.',
      items: [
        { words: ['ハイキング', 'やまのぼり', 'ドライブ', 'さんぽ', 'クラスメート'], a: 4, why: 'Les autres sont des activités de plein air.' },
        { words: ['てんらんかい', 'すいどうや', 'たいかい', 'たんじょうびかい'], a: 1, why: 'Les autres sont des événements.' },
        { words: ['とうふ', 'チーズ', 'なっとう', 'ちょっと', 'おちゃ'], a: 3, why: 'Les autres se mangent ou se boivent.' },
        { words: ['しあい', 'コンサート', 'ゲーム', 'はやい', 'しゅうり'], a: 3, why: 'はやい est un adjectif.' }
      ]
    },
    {
      id: 'e10-suki', src: 'book', page: 40, type: 'reveal', g: '10-2', img: 'l10-suki', title: 'NOM が 好きです', lead: 'Les cœurs donnent le degré.',
      items: [
        { q: '例 ♥♥', a: 'ジー さん は 、 お茶[ちゃ] が 　 好[す]き です 。', ex: true },
        { q: '1) ♥', a: 'ジー さん は 、 魚[さかな] が 　 まあまあ 　 好[す]き です 。' },
        { q: '2) ♥♥', a: 'ジー さん は 、 ワイン が 　 好[す]き です 。' },
        { q: '3) ♥♥♥', a: 'ジー さん は 、 テニス が 　 とても 　 好[す]き です 。' },
        { q: '4) ♡♡♡', a: 'ジー さん は 、 歌[うた] が 　 ぜんぜん 　 好[す]きじゃありません 。', open: true },
        { q: '5) ♡', a: 'ジー さん は 、 水泳[すいえい] が 　 あまり 　 好[す]きじゃありません 。' }
      ],
      note: 'Dessin 4 : quelqu’un chante (歌 ou カラオケ), ma lecture.'
    },
    {
      id: 'e10-dono', src: 'book', page: 40, type: 'reveal', g: '10-4', img: 'l10-dono', title: 'どの NOM が ADJECTIF ですか', lead: 'Un élève pose la question, un autre montre et répond avec この.',
      items: [
        { q: '帽子[ぼうし] ／ 好[す]き', a: 'どの 帽子[ぼうし] が 　 好[す]き です か 。 ── この 帽子[ぼうし] が 　 好[す]き です 。', ex: true },
        ...[['料理[りょうり]', 'おいしい'], ['本[ほん]', '面白[おもしろ]い'], ['魚[さかな]', '高[たか]い'], ['色[いろ]', '好[す]き'], ['乗[の]り物[もの]', '速[はや]い'], ['建物[たてもの]', '有名[ゆうめい]']]
          .map(([n, a]) => ({ q: n + ' ／ ' + a, a: 'どの ' + n + ' が 　 ' + a + ' です か 。 ── この ' + n + ' が 　 ' + a + ' です 。', open: true }))
      ]
    },
    {
      id: 'e10-jozu', src: 'book', page: 41, type: 'reveal', g: '10-3', title: '上手／下手 · とくい／苦手', lead: 'Faites les trois phrases : ○ affirmative, × négative, × contraire.',
      items: [
        { q: '料理[りょうり] ／ 上手[じょうず]', a: '山田[やまだ] さん は 　 料理[りょうり] が 　 上手[じょうず] です 。 ／ 上手[じょうず]じゃありません 。 ／ 下手[へた] です 。', ex: true },
        { q: 'ピアノ ／ 上手[じょうず]', a: 'ピアノ が 　 上手[じょうず] です 。 ／ 上手[じょうず]じゃありません 。 ／ 下手[へた] です 。' },
        { q: '数学[すうがく] ／ とくい', a: '数学[すうがく] が 　 とくい です 。 ／ とくいじゃありません 。 ／ 苦手[にがて] です 。' },
        { q: '生[い]け花[ばな] ／ 上手[じょうず]', a: '生[い]け花[ばな] が 　 上手[じょうず] です 。 ／ 上手[じょうず]じゃありません 。 ／ 下手[へた] です 。' },
        { q: 'テニス ／ 下手[へた]', a: 'テニス が 　 下手[へた] です 。 ／ 下手[へた]じゃありません 。 ／ 上手[じょうず] です 。' },
        { q: 'スポーツ ／ とくい', a: 'スポーツ が 　 とくい です 。 ／ とくいじゃありません 。 ／ 苦手[にがて] です 。' },
        { q: 'そうじ ／ 苦手[にがて]', a: 'そうじ が 　 苦手[にがて] です 。 ／ 苦手[にがて]じゃありません 。 ／ とくい です 。' }
      ]
    },
    {
      id: 'e10-ni', src: 'book', page: 41, type: 'reveal', g: '10-5', title: 'VERBE［ます］／NOM に 行きます', lead: 'Réunissez les deux phrases en une.',
      items: [
        { q: '京都[きょうと] へ 　 行[い]きます 。 お寺[てら] を 　 見[み]ます 。', a: '京都[きょうと] へ 　 お寺[てら] を 　 見[み]に 　 行[い]きます=行く 。', ex: true },
        { q: 'デパート へ 　 行[い]きます 。 〔 買[か]い物[もの] 〕', a: 'デパート へ 　 買[か]い物[もの] に 　 行[い]きます=行く 。', ex: true },
        { q: '郵便局[ゆうびんきょく] へ 　 行[い]きます 。 切手[きって] を 　 買[か]います 。', a: '郵便局[ゆうびんきょく] へ 　 切手[きって] を 　 買[か]い に 　 行[い]きます=行く 。' },
        { q: 'レストラン へ 　 行[い]きます 。 ステーキ を 　 食[た]べます 。', a: 'レストラン へ 　 ステーキ を 　 食[た]べ に 　 行[い]きます=行く 。' },
        { q: 'レストラン へ 　 行[い]きます 。 〔 食事[しょくじ] 〕', a: 'レストラン へ 　 食事[しょくじ] に 　 行[い]きます=行く 。' },
        { q: '図書館[としょかん] へ 　 行[い]きます 。 〔 勉強[べんきょう] 〕', a: '図書館[としょかん] へ 　 勉強[べんきょう] に 　 行[い]きます=行く 。' },
        { q: '公園[こうえん] へ 　 行[い]きます 。 〔 散歩[さんぽ] 〕', a: '公園[こうえん] へ 　 散歩[さんぽ] に 　 行[い]きます=行く 。' },
        { q: '国[くに] へ 　 帰[かえ]ります 。 家族[かぞく] に 　 会[あ]います 。', a: '国[くに] へ 　 家族[かぞく] に 　 会[あ]い に 　 帰[かえ]ります=帰る 。' },
        { q: '水道屋[すいどうや] さん は 　 うち へ 　 来[き]ます 。 〔 修理[しゅうり] 〕', a: '水道屋[すいどうや] さん は 　 うち へ 　 修理[しゅうり] に 　 来[き]ます=来る 。' }
      ]
    },
    {
      id: 'e10-masenka', src: 'book', page: 42, type: 'reveal', g: '10-7', title: 'VERBE［ます］ませんか', lead: 'A invite, B accepte.',
      items: [
        { q: '金曜日[きんようび] の 夜[よる] ／ 映画[えいが] を 見[み]ます', a: 'Ａ： 金曜日[きんようび] の 夜[よる] 、 いっしょに 　 映画[えいが] を 見[み]に 　 行[い]きませんか=行く 。 Ｂ： いいですね 。 行[い]きましょう=行く 。', ex: true },
        { q: '今晩[こんばん] ／ 花見[はなみ]', a: '今晩[こんばん] 、 いっしょに 　 花見[はなみ] に 　 行[い]きませんか=行く 。 ── いいですね 。 行[い]きましょう=行く 。' },
        { q: '来週[らいしゅう] ／ おいしい おすし を 食[た]べます', a: '来週[らいしゅう] 、 いっしょに 　 おいしい おすし を 　 食[た]べに 　 行[い]きませんか=行く 。 ── いいですね 。 行[い]きましょう=行く 。' },
        { q: 'あさって ／ マネ の 絵[え] を 見[み]ます', a: 'あさって 、 いっしょに 　 マネ の 絵[え] を 　 見[み]に 　 行[い]きませんか=行く 。 ── いいですね 。 行[い]きましょう=行く 。' },
        { q: '土曜日[どようび] ／ クラシック を 聞[き]きます', a: '土曜日[どようび] 、 いっしょに 　 クラシック を 　 聞[き]きに 　 行[い]きませんか=行く 。 ── いいですね 。 行[い]きましょう=行く 。' },
        { q: '夏休[なつやす]み ／ 山登[やまのぼ]り', a: '夏休[なつやす]み 、 いっしょに 　 山登[やまのぼ]り に 　 行[い]きませんか=行く 。 ── いいですね 。 行[い]きましょう=行く 。' },
        { q: '日曜日[にちようび] ／ ドライブ を します', a: '日曜日[にちようび] 、 いっしょに 　 ドライブ を 　 しませんか=する 。 ── いいですね 。 しましょう=する 。' }
      ]
    },
    {
      id: 'e10-masho', src: 'book', page: 42, type: 'reveal', g: '10-8', title: 'VERBE［ます］ましょう', lead: 'A demande, B décide.',
      items: [
        { q: '何[なに] を ・ 見[み]ます ／ フランス の 映画[えいが]', a: 'Ａ： 何[なに] を 　 見[み]ましょうか=見る 。 Ｂ： フランス の 映画[えいが] を 　 見[み]ましょう=見る 。', ex: true },
        { q: 'どこ へ ・ 行[い]きます ／ 上野公園[うえのこうえん]', a: 'どこ へ 　 行[い]きましょうか=行く 。 ── 上野公園[うえのこうえん] へ 　 行[い]きましょう=行く 。' },
        { q: 'いつ ・ 行[い]きます ／ 水曜日[すいようび] の 夜[よる]', a: 'いつ 　 行[い]きましょうか=行く 。 ── 水曜日[すいようび] の 夜[よる] 　 行[い]きましょう=行く 。' },
        { q: '何時[なんじ] に ・ 会[あ]います ／ {６時|ろくじ}', a: '何時[なんじ] に 　 会[あ]いましょうか=会う 。 ── {６時|ろくじ} に 　 会[あ]いましょう=会う 。' },
        { q: 'どこ で ・ 会[あ]います ／ 竹橋駅[たけばしえき] の 北口[きたぐち]', a: 'どこ で 　 会[あ]いましょうか=会う 。 ── 竹橋駅[たけばしえき] の 北口[きたぐち] で 　 会[あ]いましょう=会う 。' },
        { q: '何時[なんじ] に ・ 行[い]きます ／ {９時|くじ}', a: '何時[なんじ] に 　 行[い]きましょうか=行く 。 ── {９時|くじ} に 　 行[い]きましょう=行く 。' },
        { q: 'だれ と ・ します ／ クラスメート', a: 'だれ と 　 しましょうか=する 。 ── クラスメート と 　 しましょう=する 。' }
      ]
    },
    {
      id: 'e10-dou', src: 'book', page: 43, type: 'reveal', g: '10-9', title: 'NOM は どうですか', lead: 'C refuse avec ちょっと, A propose autre chose, C accepte.',
      items: [
        { q: '金曜日[きんようび] の 夜[よる] ／ 映画[えいが] → 土曜日[どようび] ／ コンサート', a: 'Ｃ： すみませんが 、 金曜日[きんようび] の 夜[よる] は 　 ちょっと … 。 Ａ： じゃあ 、 土曜日[どようび] は どうですか 。 Ｃ： ええ 、 土曜日[どようび] 、 行[い]きましょう=行く 。', ex: true },
        ...[['明日[あした]', '花火[はなび]'], ['今週[こんしゅう]', '天[てん]ぷら'], ['今日[きょう]', '水族館[すいぞくかん]'], ['日曜日[にちようび]', 'ジャズ'], ['冬休[ふゆやす]み', 'スキー'], ['土曜日[どようび]', 'ハイキング']]
          .map(([t, n]) => ({ q: t + ' ／ ' + n, a: '… じゃあ 、 ' + t + ' は 　 どうですか 。 ／ ' + n + ' は 　 どうですか 。 ── いいですね 、 行[い]きましょう=行く 。', open: true }))
      ]
    },
    {
      id: 'e10-yomu1', sec: 'yomu', src: 'book', page: 47, type: 'reveal', g: '10-7', title: 'Inviter selon les goûts', lead: 'Sur le modèle du dialogue de Cécile et Bianca.',
      items: [
        ['映画[えいが]', '日本[にほん] の 映画[えいが]', 'フランス の 映画[えいが]', '映画[えいが] を 　 見[み]に'], ['飲[の]み物[もの]', 'お酒[さけ]', 'ワイン', 'ワイン を 　 飲[の]みに'],
        ['美術[びじゅつ]', 'イタリア の 絵[え]', 'フランス の 絵[え]', 'セザンヌ の 展覧会[てんらんかい] を 　 見[み]に'], ['スポーツ', '野球[やきゅう]', 'バスケットボール', 'バスケットボール を 　 し に'], ['食[た]べ物[もの]', '魚[さかな]', '肉[にく]', '焼[や]き鳥[とり] を 　 食[た]べに']
      ].map(([t, a, b, v]) => ({ q: t + ' ／ ' + a + ' ／ ' + b, a: 'どんな ' + t + ' が 　 好[す]き です か 。 ── ' + a + ' が 　 好[す]き です 。 ── ' + b + ' は 　 どうですか 。 ── ええ 、 まあまあ 好[す]き です 。 ── … いっしょに 　 ' + v + ' 　 行[い]きませんか=行く 。' }))
    },
    {
      id: 'e10-yomu2', sec: 'yomu', src: 'book', page: 47, type: 'reveal', g: '10-5', title: '日本へ 何をしに 来ましたか', lead: 'Q : 日本へ 何を しに 来ましたか。',
      items: [
        { q: '日本語[にほんご] の 勉強[べんきょう]', a: '私[わたし] は 　 日本語[にほんご] の 勉強[べんきょう] に 　 来[き]ました=来る 。', ex: true },
        { q: '観光[かんこう]', a: '観光[かんこう] に 　 来[き]ました=来る 。' }, { q: '友達[ともだち] に 会[あ]います', a: '友達[ともだち] に 　 会[あ]い に 　 来[き]ました=来る 。' },
        { q: 'ゲーム と マンガ を 買[か]います', a: 'ゲーム と マンガ を 　 買[か]い に 　 来[き]ました=来る 。' }, { q: '仕事[しごと]', a: '仕事[しごと] に 　 来[き]ました=来る 。' },
        { q: '野球[やきゅう] を します', a: '野球[やきゅう] を 　 し に 　 来[き]ました=来る 。' }, { q: 'お寺[てら] を 見[み]ます', a: 'お寺[てら] を 　 見[み]に 　 来[き]ました=来る 。' }
      ]
    },
    {
      id: 'e10-kaku', sec: 'kaku', src: 'book', page: 48, type: 'reveal', g: '10-7', title: 'Écrivons une invitation', lead: 'Remplacez les éléments ① à ⑩ de la lettre de Cécile.',
      items: [
        { q: 'Modèle (lettre de Cécile)', a: 'くみ 先生[せんせい] 、 こんにちは 。 来週[らいしゅう] 、 ビアンカ さん の たんじょう日会[びかい] が 　 あります=ある 。 いっしょに 行[い]きませんか=行く 。 日時[にちじ] ： {８月２０日|はちがつはつか} 土曜日[どようび] 午後[ごご]{７時|しちじ} から 。 場所[ばしょ] ： レストラン サンマルタン 。 {６時半|ろくじはん} に 　 飯田橋駅[いいだばしえき] の 西口[にしぐち] で 　 会[あ]いましょう=会う 。 セシル', ex: true },
        { q: 'À vous', a: '（友[とも]だち の 名前[なまえ]） さん 、 こんにちは 。 来月[らいげつ] 、 花火大会[はなびたいかい] が 　 あります=ある 。 いっしょに 行[い]きませんか=行く 。 日時[にちじ] ： {８月３０日|はちがつさんじゅうにち} 日曜日[にちようび] 午後[ごご]{６時半|ろくじはん} から {９時半|くじはん} まで 。 場所[ばしょ] ： すみ田川[だがわ] 。 {６時|ろくじ} に 　 あさくさえき で 　 会[あ]いましょう=会う 。', open: true }
      ]
    },

    // ——— 漢字 ———
    { id: 'e10-k1', sec: 'kanji', src: 'book', page: 164, type: 'match', title: 'Les verbes', lead: 'Reliez le verbe et sa traduction.', big: true, pairs: [['歩きます', 'marcher'], ['飲みます', 'boire'], ['歌います', 'chanter'], ['走ります', 'courir'], ['会います', 'rencontrer']] },
    {
      id: 'e10-k2', sec: 'kanji', src: 'book', page: 164, type: 'reveal', title: 'Écrivez la prononciation', lead: 'Masquez les furigana (ふりがな) avant de commencer.', plainQ: true,
      items: [
        { q: 'アメリカ 映画[えいが] と 、 ヨーロッパ の 　 古[ふる]い 　 音楽[おんがく] が 、 好[す]き です 。', a: 'えいが ・ おんがく ・ す' },
        { q: '夜[よる] は 、 カラオケ で 、 たくさん 　 歌[うた] を 　 歌[うた]いました 。', a: 'よる ・ うた ・ うた' },
        { q: '毎朝[まいあさ] 、 犬[いぬ] と 　 走[はし]ります 。', a: 'まいあさ ・ いぬ ・ はし' },
        { q: '歩[ある]いて 　 お酒[さけ] を 　 飲[の]みに 　 行[い]きます 。', a: 'ある ・ の ・ い' },
        { q: '友[とも]だち と 　 電話[でんわ] で 　 話[はな]しました 。', a: 'とも ・ でんわ ・ はな' },
        { q: '料理[りょうり] は 、 とても 楽[たの]しい です 。', a: 'りょうり ・ たの' }
      ]
    },
    {
      id: 'e10-k3', sec: 'kanji', src: 'book', page: 165, type: 'reveal', title: 'Écrivez en kanji', lead: 'Un élève écrit au tableau.', plainQ: true,
      items: [['りょうり', '料理'], ['きょうそう', '競走'], ['おんがく', '音楽'], ['えいが', '映画'], ['ゆうじん', '友人'], ['かしゅ', '歌手'], ['かいわ', '会話'], ['こうぶつ', '好物'],
        ['（おんがく）が （すきです）か。', '音楽 ・ 好きです'], ['（の）み物の （りょうきん）は、いくらですか。', '飲 ・ 料金'], ['バカンスの計（かく）を （はなします）。', '画 ・ 話します'],
        ['マラソンのせん（しゅ）が、（はしります）。', '手 ・ 走ります'], ['ハリウッド（えいが）の （じょうえいかい）があります。', '映画 ・ 上映会'], ['日曜日、（とも）達に （あいます）。', '友 ・ 会います']].map(([q, a]) => ({ q, a }))
    },

    // ——— nouveaux ———
    { id: 'n10-conj', src: 'new', type: 'conj', title: 'Conjuguer : ます・ません・ました・ませんでした', lead: 'Verbes vus jusqu’à la leçon 10.' },
    {
      id: 'n10-sprint', src: 'new', type: 'quiz', title: 'Sprint : が・に・か, ませんか／ましょう', lead: 'Une phrase, un mot manquant.', shuffle: true,
      items: [
        { q: '私[わたし] は 　 チーズ ＿ 　 好[す]き です 。', o: ['が', 'を', 'は', 'に'], a: 'が', g: '10-1' },
        { q: 'ジー さん は 　 絵[え] が 　 ＿ です 。', o: ['上手[じょうず]', 'とくい', '好[す]き', 'きらい'], a: '上手[じょうず]', g: '10-3', why: 'Le talent d’un autre, vu de l’extérieur : 上手.' },
        { q: '私[わたし] は 　 料理[りょうり] が 　 ＿ です 。 （ je suis à l’aise ）', o: ['とくい', '上手[じょうず]', 'へた', 'にがて'], a: 'とくい', g: '10-3' },
        { q: 'あまり 　 魚[さかな] が 　 ＿ 。', o: ['好[す]きじゃありません', '好[す]きです', '好[す]きくないです', '好[す]きません'], a: '好[す]きじゃありません', g: '10-2' },
        { q: 'プール へ 　 およぎ ＿ 　 行[い]きます=行く 。', o: ['に', 'へ', 'で', 'を'], a: 'に', g: '10-5' },
        { q: '写真[しゃしん] を 　 ＿ に 　 行[い]きます=行く 。', o: ['撮[と]り', '撮[と]る', '撮[と]ります', '撮[と]って'], a: '撮[と]り', g: '10-5' },
        { q: '日曜日[にちようび] 、 カラオケ に 　 ＿ 。 （ invitation ）', o: ['行[い]きませんか', '行[い]きましょう', '行[い]きません', '行[い]きましたか'], a: '行[い]きませんか', g: '10-7' },
        { q: 'いいですね 。 ＿ 。', o: ['行[い]きましょう', '行[い]きませんか', '行[い]きません', '行[い]きました'], a: '行[い]きましょう', g: '10-8' },
        { q: '明日[あした] ＿ 　 あさって 、 図書館[としょかん] へ 　 行[い]きます=行く 。', o: ['か', 'と', 'や', 'も'], a: 'か', g: '10-6' },
        { q: 'すみませんが 、 金曜日[きんようび] は 　 ＿ … 。', o: ['ちょっと', 'とても', 'いっしょに', 'まあまあ'], a: 'ちょっと', g: '10-9' },
        { q: '＿ 　 絵[え] が 　 好[す]き です か 。', o: ['どの', 'どれ', 'どこ', 'どう'], a: 'どの', g: '10-4' },
        { q: '{８時|はちじ} に 　 渋谷駅[しぶやえき] は 　 ＿ 。', o: ['どうですか', 'どれですか', 'どんなですか', 'いくらですか'], a: 'どうですか' }
      ]
    },
    { id: 'n10-vocab', src: 'new', type: 'gen', gen: 'vocab', title: 'Que veut dire ce mot ?', lead: 'Mots de la leçon tirés au hasard.' }
  ],

  kanji: [
    { k: '話', bu: '言', kun: 'はな(す)・はなし', on: 'ワ', fr: 'parler', ex: [['会話[かいわ]', 'conversation'], ['電話[でんわ]', 'téléphone']] },
    { k: '友', bu: '又', kun: 'とも', on: 'ユウ', fr: 'ami', ex: [['友[とも]だち', 'ami'], ['友人[ゆうじん]', 'ami']] },
    { k: '歩', bu: '止', kun: 'ある(く)', on: 'ホ', fr: 'marcher', ex: [['散歩[さんぽ]', 'promenade'], ['歩道[ほどう]', 'trottoir']] },
    { k: '走', bu: '走', kun: 'はし(る)', on: 'ソウ', fr: 'courir', ex: [['競走[きょうそう]', 'course']] },
    { k: '料', bu: '斗', kun: '', on: 'リョウ', fr: 'matière ; frais', ex: [['料理[りょうり]', 'cuisine'], ['料金[りょうきん]', 'tarif']] },
    { k: '理', bu: '王', kun: '', on: 'リ', fr: 'raison, logique', ex: [['料理[りょうり]', 'cuisine'], ['理由[りゆう]', 'raison']] },
    { k: '映', bu: '日', kun: 'うつ(る)', on: 'エイ', fr: 'refléter, projeter', ex: [['映画[えいが]', 'film'], ['上映[じょうえい]', 'projection']] },
    { k: '画', bu: '田', kun: '', on: 'ガ・カク', fr: 'image ; trait', ex: [['映画[えいが]', 'film'], ['計画[けいかく]', 'projet']] },
    { k: '音', bu: '音', kun: 'おと', on: 'オン', fr: 'son', ex: [['音楽[おんがく]', 'musique']] },
    { k: '楽', bu: '木', kun: 'たの(しい)', on: 'ガク・ラク', fr: 'plaisir ; musique', ex: [['音楽[おんがく]', 'musique'], ['楽[たの]しい', 'agréable']] },
    { k: '歌', bu: '欠', kun: 'うた・うた(う)', on: 'カ', fr: 'chanson, chanter', ex: [['歌手[かしゅ]', 'chanteur']] },
    { k: '飲', bu: '食', kun: 'の(む)', on: 'イン', fr: 'boire', ex: [['飲[の]み物[もの]', 'boisson']] },
    { k: '好', bu: '女', kun: 'す(き)', on: 'コウ', fr: 'aimer', ex: [['好物[こうぶつ]', 'plat préféré']] }
  ],
  kanjiVerbs: []
};
})();
