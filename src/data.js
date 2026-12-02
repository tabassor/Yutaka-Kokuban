/* =====================================================================
   豊かな日本語 — Mode classe
   Données de la leçon 7 (manuel débutant I, p.115-134 + lecture-écriture p.176-177)
   Format de texte japonais (« markup ») :
     - les mots sont séparés par une espace ASCII ;
     - « 　 » (espace pleine chasse) seule = blanc visuel, comme dans le manuel ;
     - 漢字[よみ] = furigana sur le groupe de kanji qui précède ;
     - {base|lecture} = furigana sur une base quelconque (chiffres…) ;
     - mot=clé  = renvoi explicite au dictionnaire (formes conjuguées) ;
     - ＿ = trou à compléter (exercices).
   ===================================================================== */

window.LESSONS = [
  { n: 0, jp: 'あいさつ', fr: 'Salutations', book: 1, ready: true },
  { n: 1, jp: 'じこしょうかい', fr: 'Présentation', book: 1, ready: true },
  { n: 2, jp: 'さがしもの', fr: "L'objet perdu", book: 1, ready: true },
  { n: 3, jp: '注文', fr: 'Commander', book: 1, ready: true },
  { n: 4, jp: 'コンビニ', fr: 'Konbini', book: 1, ready: true },
  { n: 5, jp: '住まい', fr: 'Habitat', book: 1, ready: true },
  { n: 6, jp: '人や物の存在', fr: 'Existence', book: 1, ready: true },
  { n: 7, jp: '習慣', fr: 'Habitude', book: 1, ready: true },
  { n: 8, jp: '存在', fr: 'Présence', book: 2, ready: true },
  { n: 9, jp: '過去', fr: 'Passé', book: 2, ready: true },
  { n: 10, jp: '勧誘', fr: 'Invitation', book: 2, ready: true },
  { n: 11, jp: '特徴', fr: 'Caractéristique', book: 2, ready: true },
  { n: 12, jp: '形容詞の過去形', fr: 'Adjectifs au passé', book: 2, ready: true },
  { n: 13, jp: '比較', fr: 'Comparaison', book: 2, ready: true },
  { n: 14, jp: '依頼・申し出', fr: 'Demande / offre', book: 2, ready: true },
  { n: 15, jp: '許可・禁止', fr: 'Autorisation / interdiction', book: 2, ready: true },
  { n: 16, jp: '継起', fr: 'Forme suspensive', book: 2, ready: true },
  { n: 17, jp: '義務・必要', fr: 'Obligation / nécessité', book: 2, ready: true },
  { n: 18, jp: '推量・意見', fr: 'Supposition / avis', book: 2, ready: true }
];

/* ---------------------------------------------------------------------
   Dictionnaire. k = forme de base (markup), r = lecture, fr = sens,
   c = catégorie, l = leçon d'apparition (index du manuel), g = fiche liée,
   grp = groupe verbal, alt = autres graphies reconnues.
   --------------------------------------------------------------------- */
window.DICT = [
  // — vocabulaire de la leçon 7 (p.118)
  { k: '朝[あさ]ごはん', r: 'あさごはん', fr: 'petit déjeuner', c: 'nom', l: 7, alt: ['朝ご飯'] },
  { k: '映画館[えいがかん]', r: 'えいがかん', fr: 'cinéma (salle)', c: 'nom', l: 7 },
  { k: '音楽[おんがく]', r: 'おんがく', fr: 'musique', c: 'nom', l: 7 },
  { k: '買[か]い物[もの]', r: 'かいもの', fr: 'courses, shopping', c: 'nom', l: 7 },
  { k: 'シャワー', r: 'シャワー', fr: 'douche', c: 'nom', l: 7 },
  { k: '宿題[しゅくだい]', r: 'しゅくだい', fr: 'devoirs', c: 'nom', l: 7 },
  { k: 'スポーツ', r: 'スポーツ', fr: 'sport', c: 'nom', l: 7 },
  { k: 'たばこ', r: 'たばこ', fr: 'tabac, cigarette', c: 'nom', l: 7 },
  { k: 'たんじょう日[び]', r: 'たんじょうび', fr: 'anniversaire', c: 'nom', l: 7, alt: ['たん生日', '誕生日'] },
  { k: '手紙[てがみ]', r: 'てがみ', fr: 'lettre', c: 'nom', l: 7 },
  { k: 'デパート', r: 'デパート', fr: 'grand magasin', c: 'nom', l: 7 },
  { k: '友[とも]だち', r: 'ともだち', fr: 'ami(e)', c: 'nom', l: 7 },
  { k: '夏休[なつやす]み', r: 'なつやすみ', fr: "vacances d'été", c: 'nom', l: 7 },
  { k: '日記[にっき]', r: 'にっき', fr: 'journal intime', c: 'nom', l: 7 },
  { k: '歯[は]', r: 'は', fr: 'dent', c: 'nom', l: 7 },
  { k: '花火[はなび]', r: 'はなび', fr: "feu d'artifice", c: 'nom', l: 7 },
  { k: '晩[ばん]ごはん', r: 'ばんごはん', fr: 'dîner', c: 'nom', l: 7, alt: ['晩ご飯'] },
  { k: '昼[ひる]ごはん', r: 'ひるごはん', fr: 'déjeuner', c: 'nom', l: 7, alt: ['昼ご飯'] },
  { k: '勉強[べんきょう]', r: 'べんきょう', fr: 'études, travail scolaire', c: 'nom', l: 7, note: '勉強します : étudier' },
  { k: 'ラジオ', r: 'ラジオ', fr: 'radio', c: 'nom', l: 7 },
  { k: '旅行[りょこう]', r: 'りょこう', fr: 'voyage', c: 'nom', l: 7, note: '旅行をします : voyager' },
  // — transports (p.118)
  { k: '新幹線[しんかんせん]', r: 'しんかんせん', fr: 'shinkansen (TGV japonais)', c: 'transport', l: 7 },
  { k: 'タクシー', r: 'タクシー', fr: 'taxi', c: 'transport', l: 7 },
  { k: '地下鉄[ちかてつ]', r: 'ちかてつ', fr: 'métro', c: 'transport', l: 7 },
  { k: '電車[でんしゃ]', r: 'でんしゃ', fr: 'train', c: 'transport', l: 7 },
  { k: 'バス', r: 'バス', fr: 'bus', c: 'transport', l: 7 },
  { k: '飛行機[ひこうき]', r: 'ひこうき', fr: 'avion', c: 'transport', l: 7 },
  // — verbes (p.119)
  { k: '飲[の]む', r: 'のむ', fr: 'boire', c: 'verbe', grp: 1, l: 7 },
  { k: '聞[き]く', r: 'きく', fr: 'écouter, entendre', c: 'verbe', grp: 1, l: 7 },
  { k: '読[よ]む', r: 'よむ', fr: 'lire', c: 'verbe', grp: 1, l: 7 },
  { k: '書[か]く', r: 'かく', fr: 'écrire', c: 'verbe', grp: 1, l: 7 },
  { k: '買[か]う', r: 'かう', fr: 'acheter', c: 'verbe', grp: 1, l: 7 },
  { k: '吸[す]う', r: 'すう', fr: 'fumer (une cigarette)', c: 'verbe', grp: 1, l: 7 },
  { k: '撮[と]る', r: 'とる', fr: 'prendre (une photo)', c: 'verbe', grp: 1, l: 7 },
  { k: 'みがく', r: 'みがく', fr: 'brosser (les dents), récurer', c: 'verbe', grp: 1, l: 7 },
  { k: '行[い]く', r: 'いく', fr: 'aller', c: 'verbe', grp: 1, l: 7, g: 'f7' },
  { k: '帰[かえ]る', r: 'かえる', fr: 'rentrer, revenir chez soi', c: 'verbe', grp: 1, l: 7, g: 'f7', note: 'Se termine par る mais appartient au groupe I.' },
  { k: '食[た]べる', r: 'たべる', fr: 'manger', c: 'verbe', grp: 2, l: 7 },
  { k: '見[み]る', r: 'みる', fr: 'voir, regarder', c: 'verbe', grp: 2, l: 7 },
  { k: 'ねる', r: 'ねる', fr: 'dormir, se coucher', c: 'verbe', grp: 2, l: 7 },
  { k: '浴[あ]びる', r: 'あびる', fr: 'prendre (une douche)', c: 'verbe', grp: 2, l: 7 },
  { k: '来[く]る', r: 'くる', fr: 'venir', c: 'verbe', grp: 3, l: 7, g: 'f7' },
  { k: 'する', r: 'する', fr: 'faire', c: 'verbe', grp: 3, l: 7 },
  // — mots-outils et grammaire de la leçon
  { k: 'を', r: 'を (o)', fr: "particule de l'objet direct", c: 'particule', g: 'f1' },
  { k: 'へ', r: 'へ (e)', fr: 'particule de direction : vers, à', c: 'particule', g: 'f4' },
  { k: 'で', r: 'で', fr: "lieu de l'action / moyen de transport", c: 'particule', g: 'fL' },
  { k: 'に', r: 'に', fr: 'particule de temps (date) ou de destination', c: 'particule', g: 'f6' },
  { k: 'と', r: 'と', fr: 'avec (quelqu’un)', c: 'particule', g: 'fT' },
  { k: 'から', r: 'から', fr: 'depuis, de (point de départ)', c: 'particule' },
  { k: 'は', r: 'は (wa)', fr: 'particule du thème', c: 'particule', l: 1 },
  { k: 'も', r: 'も', fr: 'aussi', c: 'particule' },
  { k: 'の', r: 'の', fr: 'de (complément du nom)', c: 'particule', l: 1 },
  { k: 'か', r: 'か', fr: 'marque de la question', c: 'particule', l: 1 },
  { k: 'ね', r: 'ね', fr: "n'est-ce pas ? (recherche d'accord)", c: 'particule' },
  { k: 'です', r: 'です', fr: 'être (copule polie)', c: 'copule', l: 1 },
  { k: 'どんな', r: 'どんな', fr: 'quel genre de…', c: 'interrogatif', l: 5, g: 'f3' },
  { k: 'いつ', r: 'いつ', fr: 'quand ?', c: 'interrogatif', g: 'fI' },
  { k: 'どこ', r: 'どこ', fr: 'où ?', c: 'interrogatif', l: 5 },
  { k: '何[なに]', r: 'なに／なん', fr: 'quoi ? que ?', c: 'interrogatif', l: 3 },
  { k: 'それから', r: 'それから', fr: 'ensuite, et puis', c: 'conjonction', l: 7, g: 'f8' },
  { k: 'よく', r: 'よく', fr: 'souvent', c: 'adverbe', l: 7, g: 'f9' },
  { k: 'ときどき', r: 'ときどき', fr: 'de temps en temps', c: 'adverbe', l: 7, g: 'f9', alt: ['時々'] },
  { k: 'あまり', r: 'あまり', fr: 'pas très souvent (+ négatif)', c: 'adverbe', l: 7, g: 'f9' },
  { k: 'ぜんぜん', r: 'ぜんぜん', fr: 'jamais, pas du tout (+ négatif)', c: 'adverbe', l: 7, g: 'f9', alt: ['全然'] },
  { k: '毎日[まいにち]', r: 'まいにち', fr: 'tous les jours', c: 'temps', g: 'f9' },
  { k: '毎朝[まいあさ]', r: 'まいあさ', fr: 'tous les matins', c: 'temps' },
  // — mots des textes (leçons précédentes ou noms propres)
  { k: '私[わたし]', r: 'わたし', fr: 'je, moi', c: 'pronom', l: 1 },
  { k: 'さん', r: 'さん', fr: 'M. / Mme (suffixe de politesse)', c: 'suffixe', l: 1 },
  { k: 'いい', r: 'いい', fr: 'bon, bien', c: 'adjectif', l: 5 },
  { k: 'いいえ', r: 'いいえ', fr: 'non', c: 'réponse' },
  { k: 'そうですか', r: 'そうですか', fr: 'ah bon ? je vois', c: 'expression' },
  { k: 'そうですねえ', r: 'そうですねえ', fr: 'voyons… (réflexion)', c: 'expression' },
  { k: 'セシル', r: 'セシル', fr: 'Cécile (prénom)', c: 'nom propre' },
  { k: 'ビアンカ', r: 'ビアンカ', fr: 'Bianca (prénom)', c: 'nom propre' },
  { k: 'グレゴリー', r: 'グレゴリー', fr: 'Grégory (prénom)', c: 'nom propre' },
  { k: 'ニコラ', r: 'ニコラ', fr: 'Nicolas (prénom)', c: 'nom propre' },
  { k: 'イタリア', r: 'イタリア', fr: 'Italie', c: 'pays', l: 1 },
  { k: 'アメリカ', r: 'アメリカ', fr: 'États-Unis', c: 'pays', l: 1 },
  { k: '日本[にほん]', r: 'にほん', fr: 'Japon', c: 'pays', l: 1 },
  { k: 'フランス', r: 'フランス', fr: 'France', c: 'pays', l: 1 },
  { k: '富士山[ふじさん]', r: 'ふじさん', fr: 'mont Fuji', c: 'lieu', l: 5 },
  { k: '京都[きょうと]', r: 'きょうと', fr: 'Kyoto', c: 'lieu' },
  { k: 'お寺[てら]', r: 'おてら', fr: 'temple bouddhique', c: 'lieu', l: 5 },
  { k: '休[やす]みの日[ひ]', r: 'やすみのひ', fr: 'jour de repos', c: 'expression' },
  { k: 'ゴルフ', r: 'ゴルフ', fr: 'golf', c: 'nom' },
  { k: '映画[えいが]', r: 'えいが', fr: 'film', c: 'nom', l: 5 },
  { k: '会社[かいしゃ]', r: 'かいしゃ', fr: 'entreprise, bureau', c: 'nom', l: 1 },
  { k: '夜[よる]', r: 'よる', fr: 'soir, nuit', c: 'temps' },
  { k: 'ジョギング', r: 'ジョギング', fr: 'jogging', c: 'nom', l: 7 },
  { k: '野菜[やさい]', r: 'やさい', fr: 'légumes', c: 'nom', l: 3 },
  { k: 'ビール', r: 'ビール', fr: 'bière', c: 'nom', l: 3 },
  { k: 'コーヒー', r: 'コーヒー', fr: 'café', c: 'nom', l: 3 },
  { k: 'ワイン', r: 'ワイン', fr: 'vin', c: 'nom', l: 4 },
  { k: 'テレビ', r: 'テレビ', fr: 'télévision', c: 'nom', l: 2 },
  { k: '本[ほん]', r: 'ほん', fr: 'livre', c: 'nom' },
  { k: '学校[がっこう]', r: 'がっこう', fr: 'école', c: 'lieu', l: 1 },
  { k: 'うち', r: 'うち', fr: 'maison, chez soi', c: 'lieu', l: 5 },
  { k: '図書館[としょかん]', r: 'としょかん', fr: 'bibliothèque', c: 'lieu', l: 6 },
  { k: 'レストラン', r: 'レストラン', fr: 'restaurant', c: 'lieu' },
  { k: '公園[こうえん]', r: 'こうえん', fr: 'parc', c: 'lieu', l: 5 },
  { k: '病院[びょういん]', r: 'びょういん', fr: 'hôpital', c: 'lieu', l: 1 },
  { k: '駅[えき]', r: 'えき', fr: 'gare', c: 'lieu', l: 6 },
  { k: '弟[おとうと]', r: 'おとうと', fr: 'petit frère', c: 'famille', l: 2 },
  { k: '妹[いもうと]', r: 'いもうと', fr: 'petite sœur', c: 'famille', l: 2 },
  { k: '姉[あね]', r: 'あね', fr: 'grande sœur', c: 'famille', l: 2 },
  { k: '母[はは]', r: 'はは', fr: 'ma mère', c: 'famille', l: 2 },
  { k: '父[ちち]', r: 'ちち', fr: 'mon père', c: 'famille', l: 2 },
  { k: '犬[いぬ]', r: 'いぬ', fr: 'chien', c: 'nom' },
  { k: '写真[しゃしん]', r: 'しゃしん', fr: 'photographie', c: 'nom', l: 2 },
  { k: '車[くるま]', r: 'くるま', fr: 'voiture', c: 'transport', l: 2 },
  { k: '来月[らいげつ]', r: 'らいげつ', fr: 'le mois prochain', c: 'temps', g: 'f6' },
  { k: '日曜日[にちようび]', r: 'にちようび', fr: 'dimanche', c: 'temps' },
  { k: 'テニス', r: 'テニス', fr: 'tennis', c: 'nom' },
  { k: '奈良[なら]', r: 'なら', fr: 'Nara', c: 'lieu' },
  { k: '広島[ひろしま]', r: 'ひろしま', fr: 'Hiroshima', c: 'lieu' },
  { k: 'すし', r: 'すし', fr: 'sushi', c: 'nom' },
  { k: '肉[にく]', r: 'にく', fr: 'viande', c: 'nom' },
  { k: '魚[さかな]', r: 'さかな', fr: 'poisson', c: 'nom' },
  { k: '牛乳[ぎゅうにゅう]', r: 'ぎゅうにゅう', fr: 'lait', c: 'nom' },
  { k: '日本料理[にほんりょうり]', r: 'にほんりょうり', fr: 'cuisine japonaise', c: 'nom' },
  { k: '水泳[すいえい]', r: 'すいえい', fr: 'natation', c: 'sport' },
  // — compléments p.126-127 (genres)
  { k: 'クラシック', r: 'クラシック', fr: 'musique classique', c: 'musique' },
  { k: 'ジャズ', r: 'ジャズ', fr: 'jazz', c: 'musique' },
  { k: 'ロック', r: 'ロック', fr: 'rock', c: 'musique' },
  { k: 'ポップス', r: 'ポップス', fr: 'pop', c: 'musique' },
  { k: '民謡[みんよう]', r: 'みんよう', fr: 'musique folklorique', c: 'musique' },
  { k: '演歌[えんか]', r: 'えんか', fr: 'enka (chanson sentimentale)', c: 'musique' },
  { k: '小説[しょうせつ]', r: 'しょうせつ', fr: 'roman', c: 'livre' },
  { k: '文学[ぶんがく]', r: 'ぶんがく', fr: 'littérature', c: 'livre' },
  { k: '哲学[てつがく]', r: 'てつがく', fr: 'philosophie', c: 'livre' },
  { k: '科学[かがく]', r: 'かがく', fr: 'sciences', c: 'livre' },
  { k: 'サッカー', r: 'サッカー', fr: 'football', c: 'sport' },
  { k: 'スキー', r: 'スキー', fr: 'ski', c: 'sport' },
  { k: '野球[やきゅう]', r: 'やきゅう', fr: 'base-ball', c: 'sport' },
  { k: '柔道[じゅうどう]', r: 'じゅうどう', fr: 'judo', c: 'sport' },
  { k: '卓球[たっきゅう]', r: 'たっきゅう', fr: 'tennis de table', c: 'sport' },
  { k: 'ホラー', r: 'ホラー', fr: "film d'horreur", c: 'film' },
  { k: 'アクション', r: 'アクション', fr: "film d'action", c: 'film' },
  { k: 'コメディー', r: 'コメディー', fr: 'comédie', c: 'film' },
  { k: 'アニメ', r: 'アニメ', fr: "film d'animation", c: 'film' }
];

/* ---------------------------------------------------------------------
   Contenu de la leçon 7
   --------------------------------------------------------------------- */
/* ---------------------------------------------------------------------
   dictAdd(liste, leçon) : ajoute des mots au dictionnaire sans doublon.
   Si le mot existe déjà (même forme, autre graphie, ou même lecture en kana),
   la forme nouvelle devient une graphie reconnue (alt) de l'entrée existante.
   Renvoie la liste des formes de base des entrées, pour le vocabulaire de la leçon.
   --------------------------------------------------------------------- */
window.dictAdd = function (list, lesson) {
  const strip = s => s.replace(/\{([^|}]+)\|[^}]+\}/g, '$1').replace(/\[[^\]]*\]/g, '');
  const kanaR = s => (s || '').replace(/[（(].*$/, '').split('／')[0].trim();
  const isKana = s => /^[ぁ-ゖァ-ヺー〜～・]+$/.test(s);
  return list.map(e => {
    const base = strip(e.k);
    let hit = window.DICT.find(d => { const b = strip(d.k); return b === base || (d.alt || []).includes(base) || (e.alt || []).includes(b); });
    if (!hit && isKana(base) && !e.nomerge) hit = window.DICT.find(d => d.c === e.c && kanaR(d.r) === base);
    if (hit) {
      const b = strip(hit.k);
      if (b !== base) hit.alt = [...new Set([...(hit.alt || []), base])];
      (e.alt || []).forEach(a => { if (a !== b) hit.alt = [...new Set([...(hit.alt || []), a])]; });
      ['g', 'grp', 'at', 'note'].forEach(f => { if (e[f] != null && hit[f] == null) hit[f] = e[f]; });
      if (hit.l == null && lesson != null) hit.l = lesson;
      return b;
    }
    const n = Object.assign({}, e); if (n.l == null && lesson != null && !e.extra) n.l = lesson;
    window.DICT.push(n);
    return base;
  });
};

window.COURSE = window.COURSE || {};
window.COURSE[7] = {
  n: 7, color: '#767cbb', bg: '#e4e4f2', bookNo: 1, book: 'Manuel débutant I', photo: 'l7-photo', photoCap: '芸者、舞子［げいしゃ、まいこ］ · Geisha et maiko', pageRange: [115, 134], kanjiPages: [176, 179],
  verbs: ['飲む','聞く','読む','書く','買う','吸う','撮る','みがく','行く','帰る','食べる','見る','ねる','浴びる','来る','する'],
  conjForms: ['dict','masu','neg'], duel: ['conj','sprint'], kanjiTitle: '７課 動物 · p.176-177',
  title: 'ときどき 　 旅行[りょこう]を 　 します。',
  theme: '習慣[しゅうかん]',
  themeFr: 'Habitude',
  objective: '日常生活[にちじょうせいかつ]の ごく 基本的[きほんてき]な 行動[こうどう]が 言[い]える。',
  objectiveFr: 'Exprimer des activités de base de la vie quotidienne.',
  pages: 'Manuel débutant I, p.115-134',

  structures: [
    { pat: 'NOM を VERBE ます。', ex: '私[わたし]は 　 本[ほん]を 　 読[よ]みます=読む 。', g: 'f1' },
    { pat: 'LIEU で VERBE ます。', ex: 'レストラン で 　 晩[ばん]ごはん を 　 食[た]べます=食べる 。', g: 'fL' },
    { pat: 'どんな NOM を VERBE ますか。', ex: 'どんな 音楽[おんがく] を 　 聞[き]きます=聞く か 。', g: 'f3' },
    { pat: 'LIEU へ 行きます／来ます／帰ります。', ex: '日本[にほん] へ 　 来[き]ます=来る 。', g: 'f4' },
    { pat: 'いつ', ex: 'いつ 　 日本[にほん] へ 　 行[い]きます=行く か 。', g: 'fI' }
  ],

  /* ----- textes ----- */
  texts: [
    {
      id: 'kaiwa', label: '会話[かいわ]', fr: 'Conversation', page: 116, img: 'l7-bd',
      title: '７課[ななか] 　 ときどき 　 旅行[りょこう] を 　 します=する 。',
      roles: ['セシル', 'ビアンカ'],
      lines: [
        ['セシル', '夏休[なつやす]み 、 どこ へ 　 行[い]きます=行く か 。', "Où allez-vous pendant les vacances d'été ?"],
        ['ビアンカ', '私[わたし] は 　 イタリア へ 　 帰[かえ]ります=帰る 。', 'Je rentre en Italie.'],
        ['ビアンカ', 'セシル さん は 　 どこ へ 　 行[い]きます=行く か 。', 'Et vous, Cécile, où allez-vous ?'],
        ['セシル', '私[わたし] は 　 富士山[ふじさん] へ 　 行[い]きます=行く 。', 'Je vais au mont Fuji.'],
        ['セシル', 'それから 、 京都[きょうと] へ 　 行[い]きます=行く 。', 'Ensuite, je vais à Kyoto.'],
        ['ビアンカ', 'いい です ね 。 京都[きょうと] で 　 何[なに] を 　 します=する か 。', "C'est bien. Que faites-vous à Kyoto ?"],
        ['セシル', 'お寺[てら] へ 　 行[い]きます=行く 。 それから 、 花火[はなび] を 　 見[み]ます=見る 。', "Je vais au temple. Ensuite, je regarde le feu d'artifice."],
        ['ビアンカ', 'そうですか 。', 'Ah bon.'],
        ['ビアンカ', 'セシル さん は 　 よく 　 旅行[りょこう] を 　 します=する か 。', 'Cécile, vous voyagez souvent ?'],
        ['セシル', 'ときどき 　 します=する 。', 'De temps en temps.'],
        ['セシル', 'ビアンカ さん も 　 旅行[りょこう] を 　 します=する か 。', 'Et vous, Bianca, vous voyagez aussi ?'],
        ['ビアンカ', 'いいえ 、 あまり 　 しません=する 。', 'Non, pas très souvent.']
      ],
      questions: [
        { q: 'ビアンカ さん は 　 どこ へ 　 行[い]きます=行く か 。', a: 'イタリア へ 　 帰[かえ]ります=帰る 。' },
        { q: 'セシル さん は 　 京都[きょうと] で 　 何[なに] を 　 します=する か 。', a: 'お寺[てら] へ 　 行[い]きます=行く 。 それから 、 花火[はなび] を 　 見[み]ます=見る 。' },
        { q: 'ビアンカ さん は 　 よく 　 旅行[りょこう] を 　 します=する か 。', a: 'いいえ 、 あまり 　 しません=する 。' }
      ]
    },
    {
      id: 'yasumi', label: '休[やす]みの日[ひ]', fr: 'Le jour de repos', page: 132, trNote: true,
      roles: ['セシル', 'グレゴリー'],
      lines: [
        ['セシル', 'グレゴリー さん 、 休[やす]みの日[ひ] 、 何[なに] を 　 します=する か 。', 'Grégory, que faites-vous les jours de repos ?'],
        ['グレゴリー', 'ゴルフ を 　 します=する 。', 'Je fais du golf.'],
        ['グレゴリー', 'セシル さん は 、 ゴルフ を 　 します=する か 。', 'Et vous, Cécile, vous faites du golf ?'],
        ['セシル', 'いいえ 、 ぜんぜん 　 しません=する 。', 'Non, jamais.'],
        ['セシル', '私[わたし] は 、 休[やす]みの日[ひ] 、 よく 　 映画館[えいがかん] へ 　 行[い]きます=行く 。', 'Les jours de repos, je vais souvent au cinéma.'],
        ['グレゴリー', 'どんな 　 映画[えいが] を 　 見[み]ます=見る か 。', 'Quel genre de films regardez-vous ?'],
        ['セシル', 'そうですねえ 、 アメリカ の 映画[えいが] を 　 見[み]ます=見る 。', 'Voyons… je regarde des films américains.'],
        ['グレゴリー', '日本[にほん] の 映画[えいが] を 　 見[み]ます=見る か 。', 'Vous regardez des films japonais ?'],
        ['セシル', 'ときどき 　 見[み]ます=見る 。', 'De temps en temps.']
      ]
    },
    {
      id: 'nicolas', label: 'ニコラさんの一日[いちにち]', fr: 'Une journée de Nicolas', page: 132, trNote: true,
      roles: [],
      lines: [
        ['', 'ニコラ さん は 　 毎日[まいにち] 　 地下鉄[ちかてつ] で 　 会社[かいしゃ] に 　 行[い]きます=行く 。', 'Nicolas va au bureau en métro tous les jours.'],
        ['', '夜[よる] 、 ジョギング を 　 します=する 。', 'Le soir, il fait du jogging.'],
        ['', 'それから 、 晩[ばん]ご飯[はん] を 　 食[た]べます=食べる 。', 'Ensuite, il dîne.'],
        ['', 'あまり 　 野菜[やさい] を 　 食[た]べません=食べる 。', 'Il ne mange pas beaucoup de légumes.'],
        ['', 'よく 　 ビール を 　 飲[の]みます=飲む 。', 'Il boit souvent de la bière.']
      ]
    }
  ],

  /* ----- fiches de grammaire ----- */
  fiches: [
    {
      id: 'f1', num: '①', book: 129, title: 'NOM を VERBE ます。',
      body: [
        "C'est la phrase verbale polie. La forme en ～ます exprime une action <b>habituelle</b> ou une action <b>future</b>.",
        'La particule <b>を</b> se place après le nom : elle marque le <b>complément d’objet direct</b>.',
        'を se prononce « o », comme お. On ne l’écrit qu’en particule.'
      ],
      ex: [
        ['私[わたし] は 　 明日[あした] 　 映画[えいが] を 　 見[み]ます=見る 。', 'Je vais regarder un film demain.'],
        ['田中[たなか] さん は 　 よく 　 ジャズ を 　 聞[き]きます=聞く 。', 'M. Tanaka écoute souvent du jazz.']
      ]
    },
    {
      id: 'f2', num: '②', book: 129, title: 'Les trois groupes de verbes', conj: true,
      body: [
        '<b>Groupe I</b> (verbes en -u) : on remplace le « u » final par « i » puis on ajoute ます. のむ → の<u>み</u>ます.',
        '<b>Groupe II</b> (verbes en -eru / -iru) : on enlève る puis on ajoute ます. たべる → たべます.',
        '<b>Groupe III</b> (irréguliers) : する → します, くる → きます.',
        'Négatif : on remplace ます par <b>ません</b>. Question : on ajoute <b>か</b>.'
      ],
      warn: '帰[かえ]る=帰る se termine par る mais il est du groupe I : 帰[かえ]ります.'
    },
    {
      id: 'f3', num: '③', book: 130, title: 'どんな NOM を VERBE ますか。',
      body: ['どんな sert à demander le <b>genre</b>, la sorte de chose.'],
      ex: [
        ['どんな 　 お酒[さけ] を 　 飲[の]みます=飲む か 。', "Quel genre d'alcool buvez-vous ?"],
        ['どんな 　 音楽[おんがく] を 　 聞[き]きます=聞く か 。', 'Quel genre de musique écoutez-vous ?']
      ]
    },
    {
      id: 'f4', num: '④', book: 130, title: 'LIEU へ 行きます／来ます／帰ります。',
      body: [
        'La particule <b>へ</b> après un lieu indique la <b>direction</b> du déplacement.',
        'Elle se prononce « e » mais s’écrit へ.'
      ],
      ex: [['奈良[なら] へ 　 行[い]きます=行く 。', 'Je vais à Nara.']]
    },
    {
      id: 'fL', num: '④+', added: true, title: 'LIEU で VERBE ます。',
      body: [
        'Avec un verbe d’action, <b>で</b> après un lieu indique <b>où se passe l’action</b>.',
        'Ne pas confondre avec へ, qui indique où l’on va.'
      ],
      ex: [
        ['レストラン で 　 晩[ばん]ごはん を 　 食[た]べます=食べる 。', 'Je dîne au restaurant.'],
        ['図書館[としょかん] で 　 本[ほん] を 　 読[よ]みます=読む 。', 'Je lis à la bibliothèque.']
      ]
    },
    {
      id: 'f5', num: '⑤', book: 130, title: 'NOM で 行きます／来ます／帰ります。',
      body: [
        'Avec un verbe de déplacement, <b>で</b> indique le <b>moyen de transport</b>.',
        'À pied, on ne dit pas 足[あし]で mais <b>歩[ある]いて</b> (« en marchant »).'
      ],
      ex: [
        ['バス で 　 奈良[なら] へ 　 行[い]きます=行く 。', 'Je vais à Nara en bus.'],
        ['歩[ある]いて 　 うち へ 　 帰[かえ]ります=帰る 。', 'Je rentre à pied.']
      ]
    },
    {
      id: 'f6', num: '⑥', book: 130, title: 'DATE（に）VERBE ます。',
      body: [
        '<b>に</b> marque un moment précis : une date, une heure.',
        'Pas de に avec les expressions relatives : 明日[あした], 来月[らいげつ], 毎日[まいにち]…',
        'Avec les jours de la semaine, に est possible mais facultatif.'
      ],
      ex: [
        ['{五月五日|ごがついつか} に 　 フランス へ 　 帰[かえ]ります=帰る 。', 'Je rentre en France le 5 mai.'],
        ['来月[らいげつ] 　 フランス へ 　 帰[かえ]ります=帰る 。', 'Je rentre en France le mois prochain.']
      ]
    },
    {
      id: 'fI', num: '⑥+', added: true, title: 'いつ　— quand ?',
      body: [
        'いつ pose la question du moment. Il se place en général en début de phrase, sans particule.',
        'Dans la réponse, on reprend le verbe avec la date (+ に si c’est une date précise).'
      ],
      ex: [
        ['いつ 　 日本[にほん] へ 　 行[い]きます=行く か 。', 'Quand allez-vous au Japon ?'],
        ['{９月|くがつ} に 　 行[い]きます=行く 。', 'En septembre.']
      ]
    },
    {
      id: 'f7', num: '⑦', book: 131, title: '行きます／来ます／帰ります',
      body: [
        'Ces verbes suivent le point de vue de <b>celui qui parle</b>.',
        'Si quelqu’un vous demande « vous venez chez moi ? », on répond en japonais « oui, <b>j’y vais</b> » : 行[い]きます=行く , car on s’éloigne de l’endroit où l’on se trouve.',
        '帰[かえ]ります=帰る : rentrer à l’endroit d’où l’on vient (chez soi, dans son pays).'
      ],
      ex: [
        ['Ｑ：明日[あした] 　 うち へ 　 来[き]ます=来る か 。', 'Vous venez chez moi demain ?'],
        ['Ａ：はい 、 行[い]きます=行く 。', 'Oui, je viens (j’y vais).']
      ]
    },
    {
      id: 'fT', num: '⑦+', added: true, title: 'PERSONNE と VERBE ます。',
      body: ['<b>と</b> après une personne (ou un animal) signifie « avec ».'],
      ex: [
        ['友[とも]だち と 　 学校[がっこう] へ 　 行[い]きます=行く 。', 'Je vais à l’école avec un ami.'],
        ['犬[いぬ] と 　 ジョギング を 　 します=する 。', 'Je fais du jogging avec mon chien.']
      ]
    },
    {
      id: 'f8', num: '⑧', book: 131, title: 'それから',
      body: ['それから relie deux actions : « ensuite, et puis ». Il se place en tête de la deuxième phrase.'],
      ex: [['毎朝[まいあさ] 　 歯[は] を 　 みがきます=みがく 。 それから 　 学校[がっこう] へ 　 行[い]きます=行く 。', 'Tous les matins, je me brosse les dents. Ensuite, je vais à l’école.']]
    },
    {
      id: 'f9', num: '⑨', book: 131, title: 'よく／ときどき／あまり／ぜんぜん', freq: true,
      body: [
        'Les adverbes de fréquence se placent avant le verbe ou en début de phrase.',
        '<b>あまり</b> et <b>ぜんぜん</b> s’emploient <b>toujours avec un verbe au négatif</b> (～ません).'
      ],
      ex: [
        ['よく 　 音楽[おんがく] を 　 聞[き]きます=聞く 。', "J'écoute souvent de la musique."],
        ['ぜんぜん 　 テレビ を 　 見[み]ません=見る 。', 'Je ne regarde jamais la télévision.']
      ]
    }
  ],

  /* ----- vocabulaire complémentaire (genres, p.126-127) ----- */
  extraVocab: ['クラシック', 'ジャズ', 'ロック', 'ポップス', '民謡', '演歌', '小説', '文学', '哲学', '科学', 'サッカー', 'スキー', '野球', '柔道', '卓球', '水泳', 'ホラー', 'アクション', 'コメディー', 'アニメ'],

  /* ----- exercices ----- */
  exercises: [
    // ——— exercices du manuel ———
    {
      id: 'e-voc1', src: 'book', page: 120, type: 'match', title: 'Reliez les syllabes',
      lead: 'Touchez une syllabe à gauche puis sa fin à droite.',
      pairs: [['おん', 'がく'], ['かい', 'もの'], ['しゅく', 'だい'], ['てが', 'み'], ['とも', 'だち'], ['にっ', 'き'], ['はな', 'び'], ['べん', 'きょう'], ['りょ', 'こう'], ['でん', 'しゃ'], ['ひこ', 'うき']]
    },
    {
      id: 'e-voc2', src: 'book', page: 120, type: 'reveal', title: 'Corrigez l’orthographe',
      lead: 'Trouvez la faute, puis touchez la case pour voir la correction.',
      items: [
        { q: 'ラディオ', a: 'ラジオ' }, { q: 'スポー', a: 'スポーツ' }, { q: 'しょくだい', a: 'しゅくだい' },
        { q: 'ほんがく', a: 'おんがく' }, { q: 'につき', a: 'にっき' }, { q: 'てかみ', a: 'てがみ' },
        { q: 'あなび', a: 'はなび' }, { q: 'デーパト', a: 'デパート' }, { q: 'べんぎょう', a: 'べんきょう' },
        { q: 'かりもの', a: 'かいもの' }
      ]
    },
    {
      id: 'e-voc3', src: 'book', page: 120, type: 'intrus', title: 'Cherchez l’intrus',
      lead: 'Touchez le mot qui ne va pas avec les autres.',
      items: [
        { words: ['しんかんせん', 'でんしゃ', 'ひこうき', 'にっき', 'バス'], a: 3, why: 'Les autres sont des moyens de transport.' },
        { words: ['おんがく', 'スポーツ', 'えいがかん', 'べんきょう', 'りょこう'], a: 2, why: 'えいがかん est un lieu ; les autres sont des activités.' },
        { words: ['きます', 'みがきます', 'いきます', 'かえります'], a: 1, why: 'Les autres sont des verbes de déplacement.' },
        { words: ['にっき', 'ばんごはん', 'てがみ', 'ざっし', 'ほん'], a: 1, why: 'Les autres se lisent ou s’écrivent.' },
        { words: ['たんじょうび', 'なつやすみ', 'あした', 'たばこ', 'にちようび'], a: 3, why: 'Les autres sont des moments.' }
      ]
    },
    {
      id: 'e-wo', src: 'book', page: 121, type: 'reveal', g: 'f1', img: 'l7-verbes', title: 'NOM を VERBE ます',
      lead: 'Complétez avec le verbe : みる・きく・かく・たべる・のむ・する.',
      items: [
        { q: '父[ちち] は 　 新聞[しんぶん] を 　 ＿ 。', a: 'よみます=読む', ex: true },
        { q: '絵[え] を 　 ＿ 。', a: 'みます=見る' },
        { q: 'ラジオ を 　 ＿ 。', a: 'ききます=聞く' },
        { q: '手紙[てがみ] を 　 ＿ 。', a: 'かきます=書く' },
        { q: 'すし を 　 ＿ 。', a: 'たべます=食べる' },
        { q: 'コーヒー を 　 ＿ 。', a: 'のみます=飲む' },
        { q: 'ジョギング を 　 ＿ 。', a: 'します=する' }
      ]
    },
    {
      id: 'e-wo-neg', src: 'book', page: 121, type: 'reveal', g: 'f2', img: 'l7-verbes-neg', title: 'NOM を VERBE ません',
      lead: 'Même verbes, à la forme négative.',
      items: [
        { q: '母[はは] は 　 新聞[しんぶん] を 　 ＿ 。', a: 'よみません=読む', ex: true },
        { q: 'テレビ を 　 ＿ 。', a: 'みません=見る' },
        { q: '音楽[おんがく] を 　 ＿ 。', a: 'ききません=聞く' },
        { q: '日記[にっき] を 　 ＿ 。', a: 'かきません=書く' },
        { q: '肉[にく] を 　 ＿ 。', a: 'たべません=食べる' },
        { q: 'ワイン を 　 ＿ 。', a: 'のみません=飲む' },
        { q: 'スポーツ を 　 ＿ 。', a: 'しません=する' }
      ]
    },
    {
      id: 'e-ka', src: 'book', page: 122, type: 'reveal', g: 'f2', title: 'NOM を VERBE ますか',
      lead: 'Répondez selon l’indication : ○ はい ／ × いいえ.',
      items: [
        { q: 'フランス の 　 映画[えいが] を 　 見[み]ます=見る か 。（○）', a: 'はい 、 見[み]ます=見る 。' },
        { q: 'ワイン を 　 飲[の]みます=飲む か 。（× ビール）', a: 'いいえ 、 飲[の]みません=飲む 。 ビール を 　 飲[の]みます=飲む 。' },
        { q: 'やきゅう を 　 します=する か 。（× テニス）', a: 'いいえ 、 しません=する 。 テニス を 　 します=する 。' },
        { q: 'まんが を 　 よみます=読む か 。（○）', a: 'はい 、 よみます=読む 。' },
        { q: '肉[にく] を 　 食[た]べます=食べる か 。（× 魚[さかな]）', a: 'いいえ 、 食[た]べません=食べる 。 魚[さかな] を 　 食[た]べます=食べる 。' },
        { q: '日本語[にほんご] を 　 勉強[べんきょう] します=する か 。（○）', a: 'はい 、 勉強[べんきょう] します=する 。' }
      ]
    },
    {
      id: 'e-de', src: 'book', page: 123, type: 'reveal', g: 'fL', title: 'LIEU で VERBE ます',
      lead: 'Posez la question avec どこで, puis répondez.',
      items: [
        { q: '本[ほん]・読[よ]みます=読む ／ 図書館[としょかん]', a: 'どこ で 　 本[ほん] を 　 読[よ]みます=読む か 。 ── 図書館[としょかん] で 　 読[よ]みます=読む 。' },
        { q: '朝[あさ]ご飯[はん]・食[た]べます=食べる ／ うち', a: 'どこ で 　 朝[あさ]ご飯[はん] を 　 食[た]べます=食べる か 。 ── うち で 　 食[た]べます=食べる 。' },
        { q: '勉強[べんきょう]・します=する ／ 学校[がっこう]', a: 'どこ で 　 勉強[べんきょう] します=する か 。 ── 学校[がっこう] で 　 します=する 。' },
        { q: '牛丼[ぎゅうどん]・食[た]べます=食べる ／ レストラン', a: 'どこ で 　 牛丼[ぎゅうどん] を 　 食[た]べます=食べる か 。 ── レストラン で 　 食[た]べます=食べる 。' },
        { q: '宿題[しゅくだい]・します=する ／ 友[とも]だちのうち', a: 'どこ で 　 宿題[しゅくだい] を 　 します=する か 。 ── 友[とも]だち の うち で 　 します=する 。' },
        { q: '写真[しゃしん]・撮[と]ります=撮る ／ 公園[こうえん]', a: 'どこ で 　 写真[しゃしん] を 　 撮[と]ります=撮る か 。 ── 公園[こうえん] で 　 撮[と]ります=撮る 。' }
      ]
    },
    {
      id: 'e-he', src: 'book', page: 123, type: 'reveal', g: 'f4', title: 'LIEU へ 行きます・来ます・帰ります',
      lead: 'Faites la phrase.',
      items: [
        { q: '私[わたし] ／ レストラン ／ 行[い]きます=行く', a: '私[わたし] は 　 レストラン へ 　 行[い]きます=行く 。' },
        { q: '弟[おとうと] ／ 学校[がっこう] ／ 行[い]きます=行く', a: '弟[おとうと] は 　 学校[がっこう] へ 　 行[い]きます=行く 。' },
        { q: '友[とも]だち ／ うち ／ 来[き]ます=来る', a: '友[とも]だち は 　 うち へ 　 来[き]ます=来る 。' },
        { q: '姉[あね] ／ フランス ／ 帰[かえ]ります=帰る', a: '姉[あね] は 　 フランス へ 　 帰[かえ]ります=帰る 。' }
      ]
    },
    {
      id: 'e-transport', src: 'book', page: 124, type: 'reveal', g: 'f5', title: 'MOYEN DE TRANSPORT で',
      lead: 'Faites la phrase.',
      items: [
        { q: '病院[びょういん] ／ バス・行[い]きます=行く', a: '病院[びょういん] へ 　 バス で 　 行[い]きます=行く 。' },
        { q: '大阪[おおさか] ／ 飛行機[ひこうき]・来[き]ます=来る', a: '大阪[おおさか] へ 　 飛行機[ひこうき] で 　 来[き]ます=来る 。' },
        { q: '駅[えき] ／ タクシー・行[い]きます=行く', a: '駅[えき] へ 　 タクシー で 　 行[い]きます=行く 。' },
        { q: 'うち ／ 電車[でんしゃ]・帰[かえ]ります=帰る', a: 'うち へ 　 電車[でんしゃ] で 　 帰[かえ]ります=帰る 。' }
      ]
    },
    {
      id: 'e-itsu', src: 'book', page: 125, type: 'reveal', g: 'fI', title: 'いつ',
      lead: 'Répondez avec l’indication entre parenthèses.',
      items: [
        { q: 'あなた の 　 たんじょう日[び] は 　 いつ 　 です か 。', a: '{５月１０日|ごがつとおか} です 。', open: true },
        { q: 'いつ 　 日本語[にほんご] の 　 勉強[べんきょう] を 　 します=する か 。（夜[よる]）', a: '夜[よる] 　 します=する 。' },
        { q: 'いつ 　 日本[にほん] へ 　 帰[かえ]ります=帰る か 。（{６月１５日|ろくがつじゅうごにち}）', a: '{６月１５日|ろくがつじゅうごにち} に 　 帰[かえ]ります=帰る 。' },
        { q: 'いつ 　 暇[ひま] です か 。（日曜日[にちようび]）', a: '日曜日[にちようび] です 。' }
      ],
      note: 'L’item 2 du manuel (来ましたか) utilise le passé, vu en leçon 9 : il est retiré ici.'
    },
    {
      id: 'e-to', src: 'book', page: 125, type: 'reveal', g: 'fT', title: '～ と (avec)',
      lead: 'Ajoutez la personne avec と.',
      items: [
        { q: 'うち へ 帰[かえ]ります=帰る （母[はは]）', a: 'うち へ 　 母[はは] と 　 帰[かえ]ります=帰る 。' },
        { q: '昼[ひる]ごはん を 食[た]べます=食べる （くみ さん）', a: 'くみ さん と 　 昼[ひる]ごはん を 　 食[た]べます=食べる 。' },
        { q: 'ジョギング を します=する （犬[いぬ]）', a: '犬[いぬ] と 　 ジョギング を 　 します=する 。' },
        { q: '映画[えいが] を 見[み]ます=見る （ヤン さん）', a: 'ヤン さん と 　 映画[えいが] を 　 見[み]ます=見る 。' }
      ]
    },
    {
      id: 'e-donna', src: 'book', page: 126, type: 'reveal', g: 'f3', title: 'どんな',
      lead: 'Posez la question avec どんな ; un élève répond (genres p.126-127).',
      items: [
        { q: '映画[えいが] ／ 見[み]ます=見る', a: 'どんな 　 映画[えいが] を 　 見[み]ます=見る か 。' },
        { q: '音楽[おんがく] ／ 聞[き]きます=聞く', a: 'どんな 　 音楽[おんがく] を 　 聞[き]きます=聞く か 。' },
        { q: 'スポーツ ／ します=する', a: 'どんな 　 スポーツ を 　 します=する か 。' },
        { q: '本[ほん] ／ 読[よ]みます=読む', a: 'どんな 　 本[ほん] を 　 読[よ]みます=読む か 。' },
        { q: '料理[りょうり] ／ します=する', a: 'どんな 　 料理[りょうり] を 　 します=する か 。' },
        { q: '料理[りょうり] ／ 食[た]べます=食べる', a: 'どんな 　 料理[りょうり] を 　 食[た]べます=食べる か 。' }
      ]
    },
    {
      id: 'e-freq', src: 'book', page: 127, type: 'reveal', g: 'f9', title: 'よく・ときどき・あまり・ぜんぜん',
      lead: 'Faites la phrase.',
      items: [
        { q: '毎朝[まいあさ]・コーヒー ／ 飲[の]みます=飲む', a: '毎朝[まいあさ] 　 コーヒー を 　 飲[の]みます=飲む 。' },
        { q: 'ときどき・テレビ ／ 見[み]ます=見る', a: 'ときどき 　 テレビ を 　 見[み]ます=見る 。' },
        { q: 'あまり・水泳[すいえい] ／ しません=する', a: 'あまり 　 水泳[すいえい] を 　 しません=する 。' },
        { q: 'ぜんぜん・本[ほん] ／ 読[よ]みません=読む', a: 'ぜんぜん 　 本[ほん] を 　 読[よ]みません=読む 。' },
        { q: 'よく・日本料理[にほんりょうり] ／ 食[た]べます=食べる', a: 'よく 　 日本料理[にほんりょうり] を 　 食[た]べます=食べる 。' },
        { q: 'あまり・牛乳[ぎゅうにゅう] ／ 飲[の]みません=飲む', a: 'あまり 　 牛乳[ぎゅうにゅう] を 　 飲[の]みません=飲む 。' }
      ]
    },
    {
      id: 'e-sorekara', src: 'book', page: 128, type: 'reveal', g: 'f8', title: 'それから',
      lead: 'Continuez avec une activité de la liste a-g. Réponses possibles, pas uniques.',
      items: [
        { q: '朝[あさ] 、 歯[は] を 　 みがきます=みがく 。 それから 　 ＿ 。', a: 'シャワー を 　 浴[あ]びます=浴びる', open: true },
        { q: '会社[かいしゃ] へ 　 行[い]きます=行く 。 それから 　 ＿ 。', a: '仕事[しごと] を 　 します=する', open: true },
        { q: '夜[よる] 、 うち へ 　 帰[かえ]ります=帰る 。 それから 　 ＿ 。', a: 'テレビ を 　 見[み]ます=見る', open: true },
        { q: '晩[ばん]ごはん を 　 食[た]べます=食べる 。 それから 　 ＿ 。', a: '歯[は] を 　 みがきます=みがく', open: true },
        { q: '＿ 。 それから 、 ねます=ねる 。', a: '本[ほん] を 　 読[よ]みます=読む', open: true },
        { q: '土曜日[どようび] 、 買[か]い物[もの] を 　 します=する 。 それから 、 ＿ 。', a: 'カラオケ へ 　 行[い]きます=行く', open: true }
      ]
    },
    {
      id: 'e-particles', sec: 'kaku', src: 'book', page: 133, type: 'fill', g: 'f1', title: 'Complétez avec la particule',
      lead: 'Touchez une case, puis la particule.',
      options: ['は', 'を', 'へ', 'で', 'に', 'と'],
      items: [
        { q: 'ヤン さん ＿ 　 毎朝[まいあさ] 　 コーヒー ＿ 　 飲[の]みます=飲む 。', a: [['は'], ['を']] },
        { q: '私[わたし] は 　 学校[がっこう] ＿ 　 バス ＿ 　 行[い]きます=行く 。', a: [['へ', 'に'], ['で']] },
        { q: 'セシル さん は 　 ぜんぜん 　 ゴルフ ＿ 　 しません=する 。', a: [['を']] },
        { q: 'よく 　 図書館[としょかん] ＿ 　 宿題[しゅくだい] ＿ 　 します=する 。', a: [['で'], ['を']] },
        { q: '{８月２０日|はちがつはつか} ＿ 　 フランス ＿ 　 帰[かえ]ります=帰る 。', a: [['に'], ['へ', 'に']] },
        { q: '動物園[どうぶつえん] ＿ 　 チャールズ さん ＿ 　 行[い]きます=行く 。', a: [['へ', 'に'], ['と']] }
      ]
    },
    {
      id: 'e-questions', sec: 'kaku', src: 'book', page: 134, type: 'reveal', title: 'Répondez aux questions',
      lead: 'Questions personnelles : un élève répond à l’oral, la case montre un exemple.',
      items: [
        { q: '毎朝[まいあさ] 　 新聞[しんぶん] を 　 よみます=読む か 。', a: 'はい 、 よみます=読む 。 ／ いいえ 、 よみません=読む 。', open: true },
        { q: 'いつ 　 日本語[にほんご] の 　 勉強[べんきょう] を 　 します=する か 。', a: '日曜日[にちようび] に 　 します=する 。', open: true },
        { q: 'よく 　 旅行[りょこう] を 　 します=する か 。', a: 'いいえ 、 あまり 　 しません=する 。', open: true },
        { q: '休[やす]みの日[ひ] 、 何[なに] を 　 します=する か 。', a: '映画館[えいがかん] へ 　 行[い]きます=行く 。', open: true }
      ]
    },

    // ——— nouveaux exercices ———
    { id: 'n-conj', src: 'new', type: 'conj', g: 'f2', title: 'Conjugueur', lead: 'Choisissez la bonne forme. Les questions sont tirées au hasard parmi les 16 verbes de la leçon.' },
    {
      id: 'n-sprint', src: 'new', type: 'quiz', title: 'Sprint des particules', lead: 'Une phrase, une particule. Allez vite !', shuffle: true,
      items: [
        { q: '私[わたし] は 　 毎朝[まいあさ] 　 コーヒー ＿ 　 飲[の]みます=飲む 。', o: ['を', 'で', 'へ', 'と'], a: 'を', g: 'f1' },
        { q: '母[はは] は 　 デパート ＿ 　 買[か]い物[もの] を 　 します=する 。', o: ['で', 'を', 'と', 'へ'], a: 'で', g: 'fL' },
        { q: '弟[おとうと] は 　 学校[がっこう] ＿ 　 行[い]きます=行く 。', o: ['へ', 'を', 'で', 'と'], a: 'へ', g: 'f4' },
        { q: 'バス ＿ 　 奈良[なら] へ 　 行[い]きます=行く 。', o: ['で', 'を', 'に', 'へ'], a: 'で', g: 'f5' },
        { q: '{５月５日|ごがついつか} ＿ 　 日本[にほん] へ 　 来[き]ます=来る 。', o: ['に', 'を', 'で', 'へ'], a: 'に', g: 'f6' },
        { q: '友[とも]だち ＿ 　 映画[えいが] を 　 見[み]ます=見る 。', o: ['と', 'を', 'へ', 'に'], a: 'と', g: 'fT' },
        { q: 'どんな 　 音楽[おんがく] ＿ 　 聞[き]きます=聞く か 。', o: ['を', 'で', 'へ', 'と'], a: 'を', g: 'f3' },
        { q: '図書館[としょかん] ＿ 　 本[ほん] を 　 読[よ]みます=読む 。', o: ['で', 'を', 'と', 'から'], a: 'で', g: 'fL' },
        { q: '地下鉄[ちかてつ] ＿ 　 会社[かいしゃ] へ 　 行[い]きます=行く 。', o: ['で', 'を', 'と', 'に'], a: 'で', g: 'f5' },
        { q: '犬[いぬ] ＿ 　 ジョギング を 　 します=する 。', o: ['と', 'へ', 'に', 'から'], a: 'と', g: 'fT' },
        { q: '{９月|くがつ} ＿ 　 日本[にほん] へ 　 行[い]きます=行く 。', o: ['に', 'を', 'で', 'と'], a: 'に', g: 'f6' },
        { q: 'ビアンカ さん も 　 旅行[りょこう] ＿ 　 します=する か 。', o: ['を', 'へ', 'で', 'に'], a: 'を', g: 'f1' },
        { q: 'レストラン ＿ 　 晩[ばん]ごはん を 　 食[た]べます=食べる 。', o: ['で', 'へ', 'を', 'と'], a: 'で', g: 'fL' },
        { q: '京都[きょうと] で 　 何[なに] ＿ 　 します=する か 。', o: ['を', 'で', 'へ', 'と'], a: 'を', g: 'f1' },
        { q: '新幹線[しんかんせん] ＿ 　 広島[ひろしま] へ 　 行[い]きます=行く 。', o: ['で', 'を', 'と', 'から'], a: 'で', g: 'f5' },
        { q: '妹[いもうと] は 　 フランス ＿ 　 来[き]ます=来る 。', o: ['から', 'を', 'で', 'と'], a: 'から', g: 'f4' },
        { q: '公園[こうえん] ＿ 　 写真[しゃしん] を 　 撮[と]ります=撮る 。', o: ['で', 'へ', 'を', 'と'], a: 'で', g: 'fL' },
        { q: 'いつ 　 日本[にほん] へ 　 行[い]きます=行く ＿ 。', o: ['か', 'を', 'へ', 'と'], a: 'か', g: 'fI' },
        { q: '夜[よる] 、 うち ＿ 　 帰[かえ]ります=帰る 。', o: ['へ', 'を', 'で', 'と'], a: 'へ', g: 'f4' },
        { q: 'シャワー ＿ 　 浴[あ]びます=浴びる 。', o: ['を', 'で', 'へ', 'に'], a: 'を', g: 'f1' }
      ]
    },
    {
      id: 'n-order', src: 'new', type: 'order', title: 'Remettez la phrase en ordre',
      lead: 'Touchez les morceaux dans l’ordre. Touchez un morceau placé pour le retirer.',
      items: [
        { c: ['私[わたし]は', '電車[でんしゃ]で', '会社[かいしゃ]へ', '行[い]きます。'], ok: [[0, 1, 2, 3], [0, 2, 1, 3]], fr: 'Je vais au bureau en train.' },
        { c: ['セシルさんは', 'よく', 'アメリカの映画[えいが]を', '見[み]ます。'], ok: [[0, 1, 2, 3]], fr: 'Cécile regarde souvent des films américains.' },
        { c: ['日曜日[にちようび]、', '友[とも]だちと', 'デパートで', '買[か]い物[もの]を', 'します。'], ok: [[0, 1, 2, 3, 4], [0, 2, 1, 3, 4]], fr: 'Dimanche, je fais les courses au grand magasin avec un ami.' },
        { c: ['いつ', '日本[にほん]へ', '行[い]きますか。'], ok: [[0, 1, 2]], fr: 'Quand allez-vous au Japon ?' },
        { c: ['ニコラさんは', '毎日[まいにち]', '地下鉄[ちかてつ]で', '会社[かいしゃ]に', '行[い]きます。'], ok: [[0, 1, 2, 3, 4], [0, 1, 3, 2, 4], [1, 0, 2, 3, 4]], fr: 'Nicolas va au bureau en métro tous les jours.' },
        { c: ['どんな', '音楽[おんがく]を', '聞[き]きますか。'], ok: [[0, 1, 2]], fr: 'Quel genre de musique écoutez-vous ?' },
        { c: ['私[わたし]は', 'ぜんぜん', 'テレビを', '見[み]ません。'], ok: [[0, 1, 2, 3]], fr: 'Je ne regarde jamais la télévision.' }
      ]
    },
    {
      id: 'n-ikukuru', src: 'new', type: 'quiz', g: 'f7', title: '行きます・来ます・帰ります',
      lead: 'Choisissez le verbe selon le point de vue de celui qui parle.',
      items: [
        { q: 'Ｑ：明日[あした] 　 うち へ 　 来[き]ます=来る か 。 Ａ：はい 、 ＿ 。', o: ['行[い]きます=行く', '来[き]ます=来る', '帰[かえ]ります=帰る'], a: '行[い]きます=行く', why: 'Celui qui répond se déplace vers chez l’autre : il y « va ».' },
        { q: '（Je suis à la maison.） 友[とも]だち は 　 明日[あした] 　 うち へ 　 ＿ 。', o: ['行[い]きます=行く', '来[き]ます=来る', '帰[かえ]ります=帰る'], a: '来[き]ます=来る', why: 'L’ami se rapproche de celui qui parle.' },
        { q: '私[わたし] は 　 毎日[まいにち] 　 会社[かいしゃ] へ 　 ＿ 。', o: ['行[い]きます=行く', '来[き]ます=来る', '帰[かえ]ります=帰る'], a: '行[い]きます=行く' },
        { q: '夜[よる] 、 うち へ 　 ＿ 。', o: ['行[い]きます=行く', '来[き]ます=来る', '帰[かえ]ります=帰る'], a: '帰[かえ]ります=帰る', why: 'On rentre chez soi.' },
        { q: '（Bianca est italienne.） 夏休[なつやす]み 、 ビアンカ さん は 　 イタリア へ 　 ＿ 。', o: ['行[い]きます=行く', '来[き]ます=来る', '帰[かえ]ります=帰る'], a: '帰[かえ]ります=帰る', why: 'Elle rentre dans son pays.' },
        { q: '（Je suis à Paris.） 姉[あね] は 　 来月[らいげつ] 　 パリ へ 　 ＿ 。', o: ['行[い]きます=行く', '来[き]ます=来る', '帰[かえ]ります=帰る'], a: '来[き]ます=来る', why: 'Elle vient là où se trouve celui qui parle.' }
      ]
    },
    {
      id: 'n-freq', src: 'new', type: 'quiz', g: 'f9', title: 'Fréquence et négation',
      lead: 'あまり et ぜんぜん demandent un verbe négatif.',
      items: [
        { q: '私[わたし] は 　 ぜんぜん 　 テレビ を 　 ＿ 。', o: ['見[み]ます=見る', '見[み]ません=見る'], a: '見[み]ません=見る' },
        { q: 'セシル さん は 　 よく 　 映画館[えいがかん] へ 　 ＿ 。', o: ['行[い]きます=行く', '行[い]きません=行く'], a: '行[い]きます=行く' },
        { q: 'ニコラ さん は 　 あまり 　 野菜[やさい] を 　 ＿ 。', o: ['食[た]べます=食べる', '食[た]べません=食べる'], a: '食[た]べません=食べる' },
        { q: 'ときどき 　 手紙[てがみ] を 　 ＿ 。', o: ['書[か]きます=書く', '書[か]きません=書く'], a: '書[か]きます=書く' },
        { q: '＿ 　 たばこ を 　 吸[す]いません=吸う 。', o: ['よく', 'ときどき', 'ぜんぜん'], a: 'ぜんぜん' },
        { q: '＿ 　 シャワー を 　 浴[あ]びます=浴びる 。', o: ['毎朝[まいあさ]', 'あまり', 'ぜんぜん'], a: '毎朝[まいあさ]' }
      ]
    },
    {
      id: 'n-kanjiread', src: 'new', type: 'match', title: 'Kanji et lectures', lead: 'Reliez chaque kanji de la leçon à sa lecture.', big: true,
      pairs: [['牛', 'うし'], ['馬', 'うま'], ['鳥', 'とり'], ['魚', 'さかな'], ['羊', 'ひつじ'], ['犬', 'いぬ'], ['米', 'こめ'], ['貝', 'かい'], ['竹', 'たけ'], ['森', 'もり'], ['糸', 'いと'], ['力', 'ちから']]
    }
  ],

  /* ----- kanji (読み・書き編, p.176-177) ----- */
  kanji: [
    { k: '牛', kun: 'うし', on: 'ギュウ', fr: 'bœuf, vache', ex: [['牛乳[ぎゅうにゅう]', 'lait'], ['牛肉[ぎゅうにく]', 'viande de bœuf']] },
    { k: '馬', kun: 'うま', on: 'バ', fr: 'cheval', ex: [['乗馬[じょうば]', 'équitation'], ['馬車[ばしゃ]', 'calèche']] },
    { k: '鳥', kun: 'とり', on: 'チョウ', fr: 'oiseau', ex: [['焼[や]き鳥[とり]', 'brochettes de poulet'], ['白鳥[はくちょう]', 'cygne']] },
    { k: '魚', kun: 'さかな・うお', on: 'ギョ', fr: 'poisson', ex: [['魚屋[さかなや]', 'poissonnerie'], ['金魚[きんぎょ]', 'poisson rouge']] },
    { k: '羊', kun: 'ひつじ', on: 'ヨウ', fr: 'mouton', ex: [['羊毛[ようもう]', 'laine']] },
    { k: '犬', kun: 'いぬ', on: 'ケン', fr: 'chien', ex: [['子犬[こいぬ]', 'chiot'], ['秋田犬[あきたけん]', 'akita-inu']] },
    { k: '肉', kun: '', on: 'ニク', fr: 'viande', ex: [['鶏肉[とりにく]', 'viande de poulet'], ['筋肉[きんにく]', 'muscle']] },
    { k: '茶', kun: '', on: 'チャ・サ', fr: 'thé', ex: [['紅茶[こうちゃ]', 'thé noir'], ['茶道[さどう]', 'cérémonie du thé']] },
    { k: '米', kun: 'こめ', on: 'マイ・ベイ', fr: 'riz (grain)', ex: [['玄米[げんまい]', 'riz complet'], ['米国[べいこく]', 'États-Unis']] },
    { k: '貝', kun: 'かい', on: '', fr: 'coquillage', ex: [['貝殻[かいがら]', 'coquille'], ['ムール貝[がい]', 'moule']] },
    { k: '竹', kun: 'たけ', on: 'チク', fr: 'bambou', ex: [['竹林[ちくりん]', 'bambouseraie']] },
    { k: '林', kun: 'はやし', on: 'リン', fr: 'bois', ex: [['山林[さんりん]', 'montagnes et forêts']] },
    { k: '森', kun: 'もり', on: 'シン', fr: 'forêt', ex: [['森林[しんりん]', 'forêt'], ['青森[あおもり]', 'Aomori']] },
    { k: '糸', kun: 'いと', on: 'シ', fr: 'fil', ex: [['糸口[いとぐち]', 'début d’un fil, indice']] },
    { k: '力', kun: 'ちから', on: 'リョク・リキ', fr: 'force', ex: [['協力[きょうりょく]', 'coopération'], ['力士[りきし]', 'lutteur de sumo']] }
  ],
  kanjiVerbs: [
    { k: '行', kun: 'い(く)', on: 'コウ', fr: 'aller', ex: [['行[い]きます', 'aller']] },
    { k: '来', kun: 'く(る)・き(ます)', on: 'ライ', fr: 'venir', ex: [['来[き]ます', 'venir'], ['来月[らいげつ]', 'le mois prochain']] },
    { k: '帰', kun: 'かえ(る)', on: 'キ', fr: 'rentrer', ex: [['帰[かえ]ります', 'rentrer']] },
    { k: '見', kun: 'み(る)', on: 'ケン', fr: 'voir', ex: [['見[み]ます', 'regarder']] },
    { k: '食', kun: 'た(べる)', on: 'ショク', fr: 'manger', ex: [['食[た]べます', 'manger']] },
    { k: '飲', kun: 'の(む)', on: 'イン', fr: 'boire', ex: [['飲[の]みます', 'boire']] },
    { k: '読', kun: 'よ(む)', on: 'ドク', fr: 'lire', ex: [['読[よ]みます', 'lire']] },
    { k: '書', kun: 'か(く)', on: 'ショ', fr: 'écrire', ex: [['書[か]きます', 'écrire']] },
    { k: '買', kun: 'か(う)', on: 'バイ', fr: 'acheter', ex: [['買[か]い物[もの]', 'courses']] }
  ]
};
