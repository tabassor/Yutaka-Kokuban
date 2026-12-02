/* Leçon 1 — じこしょうかい PRÉSENTATION (Manuel débutant I, p.7-22 ; hiragana p.138-143) */
(function () {
const V = window.dictAdd([
  // ごい p.10
  { k: 'かいしゃ', r: 'かいしゃ', fr: 'société, entreprise', c: 'lieu' },
  { k: 'がっこう', r: 'がっこう', fr: 'école, institut', c: 'lieu' },
  { k: 'ぎんこう', r: 'ぎんこう', fr: 'banque', c: 'lieu' },
  { k: 'くに', r: 'くに', fr: 'pays', c: 'nom' },
  { k: 'コンピューター', r: 'コンピューター', fr: 'ordinateur', c: 'nom' },
  { k: 'しごと', r: 'しごと', fr: 'travail', c: 'nom' },
  { k: 'しょくぎょう', r: 'しょくぎょう', fr: 'activité professionnelle', c: 'nom' },
  { k: 'なまえ', r: 'なまえ', fr: 'nom', c: 'nom' },
  { k: 'びょういん', r: 'びょういん', fr: 'hôpital', c: 'lieu' },
  { k: 'ほんや', r: 'ほんや', fr: 'librairie', c: 'lieu' },
  { k: 'わたし', r: 'わたし', fr: 'je, moi', c: 'pronom' },
  { k: 'さん', r: '～さん', fr: 'M., Mme, Mlle (marque de respect après le nom)', c: 'suffixe', g: '1-6' },
  // しょくぎょう p.10
  { k: 'いしゃ', r: 'いしゃ', fr: 'médecin, docteur', c: 'métier' },
  { k: 'エンジニア', r: 'エンジニア', fr: 'ingénieur', c: 'métier' },
  { k: 'かいしゃいん', r: 'かいしゃいん', fr: 'employé (de société)', c: 'métier' },
  { k: 'がくせい', r: 'がくせい', fr: 'élève, étudiant', c: 'personne' },
  { k: 'かんごし', r: 'かんごし', fr: 'infirmier, infirmière', c: 'métier' },
  { k: 'きょうし', r: 'きょうし', fr: 'enseignant (quand on parle de soi-même)', c: 'métier' },
  { k: 'ぎんこういん', r: 'ぎんこういん', fr: 'banquier, banquière', c: 'métier' },
  { k: 'こうむいん', r: 'こうむいん', fr: 'fonctionnaire', c: 'métier' },
  { k: 'しゃいん', r: 'しゃいん', fr: 'employé de… (avec le nom de la société)', c: 'métier' },
  { k: 'せんせい', r: 'せんせい', fr: 'professeur, instituteur', c: 'personne' },
  { k: 'てんいん', r: 'てんいん', fr: 'vendeur, vendeuse', c: 'métier' },
  // ひょうげん p.11
  { k: 'すみません', r: 'すみません', fr: 'pardon, excusez-moi', c: 'expression', g: '1-5' },
  { k: 'はじめまして', r: 'はじめまして', fr: 'enchanté(e)', c: 'expression' },
  { k: 'よろしくおねがいします', r: 'よろしくおねがいします', fr: 'heureux de faire votre connaissance', c: 'expression' },
  { k: 'しつれいですが', r: 'しつれいですが', fr: 'excusez-moi, mais… ; pardon', c: 'expression', g: '1-5' }
], 1);
const P = window.dictAdd([
  // くに・ひと・ことば p.13
  { k: 'にほん', r: 'にほん', fr: 'Japon', c: 'pays' }, { k: 'にほんじん', r: 'にほんじん', fr: 'Japonais (personne)', c: 'nationalité' }, { k: 'にほんご', r: 'にほんご', fr: 'japonais (langue)', c: 'langue' },
  { k: 'フランス', r: 'フランス', fr: 'France', c: 'pays' }, { k: 'フランスじん', r: 'フランスじん', fr: 'Français (personne)', c: 'nationalité' }, { k: 'フランスご', r: 'フランスご', fr: 'français (langue)', c: 'langue' },
  { k: 'イギリス', r: 'イギリス', fr: 'Royaume-Uni', c: 'pays' }, { k: 'イギリスじん', r: 'イギリスじん', fr: 'Britannique', c: 'nationalité' }, { k: 'えいご', r: 'えいご', fr: 'anglais (langue)', c: 'langue' },
  { k: 'アメリカ', r: 'アメリカ', fr: 'États-Unis', c: 'pays' }, { k: 'アメリカじん', r: 'アメリカじん', fr: 'Américain', c: 'nationalité' },
  { k: 'ちゅうごく', r: 'ちゅうごく', fr: 'Chine', c: 'pays' }, { k: 'ちゅうごくじん', r: 'ちゅうごくじん', fr: 'Chinois (personne)', c: 'nationalité' }, { k: 'ちゅうごくご', r: 'ちゅうごくご', fr: 'chinois (langue)', c: 'langue' },
  { k: 'かんこく', r: 'かんこく', fr: 'Corée du Sud', c: 'pays' }, { k: 'かんこくじん', r: 'かんこくじん', fr: 'Coréen (personne)', c: 'nationalité' }, { k: 'かんこくご', r: 'かんこくご', fr: 'coréen (langue)', c: 'langue' },
  { k: 'スペイン', r: 'スペイン', fr: 'Espagne', c: 'pays' }, { k: 'スペインじん', r: 'スペインじん', fr: 'Espagnol (personne)', c: 'nationalité' }, { k: 'スペインご', r: 'スペインご', fr: 'espagnol (langue)', c: 'langue' },
  { k: 'ドイツ', r: 'ドイツ', fr: 'Allemagne', c: 'pays' }, { k: 'ドイツじん', r: 'ドイツじん', fr: 'Allemand (personne)', c: 'nationalité' }, { k: 'ドイツご', r: 'ドイツご', fr: 'allemand (langue)', c: 'langue' },
  { k: 'イタリア', r: 'イタリア', fr: 'Italie', c: 'pays' }, { k: 'イタリアじん', r: 'イタリアじん', fr: 'Italien (personne)', c: 'nationalité' }, { k: 'イタリアご', r: 'イタリアご', fr: 'italien (langue)', c: 'langue' },
  { k: 'チュニジア', r: 'チュニジア', fr: 'Tunisie', c: 'pays' }, { k: 'チュニジアじん', r: 'チュニジアじん', fr: 'Tunisien', c: 'nationalité' }, { k: 'アラビアご', r: 'アラビアご', fr: 'arabe (langue)', c: 'langue' },
  { k: 'トルコ', r: 'トルコ', fr: 'Turquie', c: 'pays' }, { k: 'トルコじん', r: 'トルコじん', fr: 'Turc (personne)', c: 'nationalité' }, { k: 'トルコご', r: 'トルコご', fr: 'turc (langue)', c: 'langue' },
  { k: 'ブラジル', r: 'ブラジル', fr: 'Brésil', c: 'pays' }, { k: 'ブラジルじん', r: 'ブラジルじん', fr: 'Brésilien', c: 'nationalité' }, { k: 'ポルトガルご', r: 'ポルトガルご', fr: 'portugais (langue)', c: 'langue' },
  { k: 'じん', r: '～じん', fr: 'suffixe : personne de (nationalité)', c: 'suffixe' }, { k: 'ご', r: '～ご', fr: 'suffixe : langue de', c: 'suffixe' }
], 1);
window.dictAdd([
  // mots des textes et exercices
  { k: 'は', r: 'は (wa)', fr: 'particule du thème', c: 'particule', g: '1-1' },
  { k: 'です', r: 'です', fr: 'être (affirmation polie)', c: 'copule', g: '1-1' },
  { k: 'の', r: 'の', fr: 'de (relie deux noms)', c: 'particule', g: '1-2' },
  { k: 'か', r: 'か', fr: 'particule de question', c: 'particule', g: '1-3' },
  { k: 'も', r: 'も', fr: 'aussi (particule inclusive)', c: 'particule', g: '1-8' },
  { k: 'こんにちは', r: 'こんにちは', fr: 'bonjour', c: 'expression' },
  { k: 'おくに', r: 'おくに', fr: 'votre pays (poli)', c: 'nom', g: '1-5' },
  { k: 'おなまえ', r: 'おなまえ', fr: 'votre nom (poli)', c: 'nom', g: '1-5' },
  { k: 'おしごと', r: 'おしごと', fr: 'votre travail (poli)', c: 'nom', g: '1-5' },
  { k: 'こくせき', r: 'こくせき', fr: 'nationalité', c: 'nom' },
  { k: 'しょぞく', r: 'しょぞく', fr: 'lieu d’activité, appartenance', c: 'nom' },
  { k: 'みょうじ', r: 'みょうじ', fr: 'nom de famille', c: 'nom', g: '1-7' },
  { k: 'あなた', r: 'あなた', fr: 'vous, toi', c: 'pronom' },
  { k: 'はい', r: 'はい', fr: 'oui', c: 'réponse' },
  { k: 'どうぞよろしく', r: 'どうぞよろしく', fr: 'enchanté (réponse plus courte)', c: 'expression' },
  { k: 'にほんごがっこう', r: 'にほんごがっこう', fr: 'école de japonais', c: 'lieu' },
  { k: 'にほんごきょうし', r: 'にほんごきょうし', fr: 'professeur de japonais', c: 'métier' },
  { k: 'えいごきょうし', r: 'えいごきょうし', fr: 'professeur d’anglais', c: 'métier' },
  { k: 'コンピューターがいしゃ', r: 'コンピューターがいしゃ', fr: 'société d’informatique', c: 'lieu' },
  { k: 'ほのぼのぎんこう', r: 'ほのぼのぎんこう', fr: 'banque Honobono (nom inventé)', c: 'nom propre', extra: true },
  { k: 'さくらびょういん', r: 'さくらびょういん', fr: 'hôpital Sakura (nom inventé)', c: 'nom propre', extra: true },
  { k: 'ＡＢＣ', r: 'エービーシー', fr: 'ABC (nom de société)', c: 'nom propre', extra: true },
  { k: 'ジー', r: 'ジー', fr: 'Ji (prénom)', c: 'nom propre', extra: true },
  { k: 'ゆうこ', r: 'ゆうこ', fr: 'Yūko (prénom)', c: 'nom propre', extra: true },
  { k: 'たなか', r: 'たなか', fr: 'Tanaka (nom de famille)', c: 'nom propre', extra: true },
  { k: 'デュポン', r: 'デュポン', fr: 'Dupont (nom de famille)', c: 'nom propre', extra: true },
  { k: 'やまだ', r: 'やまだ', fr: 'Yamada (nom de famille)', c: 'nom propre', extra: true },
  { k: 'たろう', r: 'たろう', fr: 'Tarō (prénom)', c: 'nom propre', extra: true },
  { k: 'ひと', r: 'ひと', fr: 'personne', c: 'nom', extra: true },
  { k: 'ことば', r: 'ことば', fr: 'mot, langue', c: 'nom', extra: true }
], 1);

const HIRA = [['あ', 'a'], ['い', 'i'], ['う', 'u'], ['え', 'e'], ['お', 'o'], ['か', 'ka'], ['き', 'ki'], ['く', 'ku'], ['け', 'ke'], ['こ', 'ko'],
  ['さ', 'sa'], ['し', 'shi'], ['す', 'su'], ['せ', 'se'], ['そ', 'so'], ['た', 'ta'], ['ち', 'chi'], ['つ', 'tsu'], ['て', 'te'], ['と', 'to'],
  ['な', 'na'], ['に', 'ni'], ['ぬ', 'nu'], ['ね', 'ne'], ['の', 'no'], ['は', 'ha'], ['ひ', 'hi'], ['ふ', 'fu'], ['へ', 'he'], ['ほ', 'ho'],
  ['ま', 'ma'], ['み', 'mi'], ['む', 'mu'], ['め', 'me'], ['も', 'mo'], ['や', 'ya'], ['ゆ', 'yu'], ['よ', 'yo'],
  ['ら', 'ra'], ['り', 'ri'], ['る', 'ru'], ['れ', 're'], ['ろ', 'ro'], ['わ', 'wa'], ['を', 'o (wo)'], ['ん', 'n']];
const KANA_NOTE = { は: 'particule : wa', へ: 'particule : e', を: 'particule : o' };

window.COURSE[1] = {
  n: 1, color: '#f29700', bg: '#fdecd2', bookNo: 1, book: 'Manuel débutant I', photo: 'l1-photo', photoCap: 'とうきょうとちょう［TŌKYO TOCHŌ］ · Siège du gouvernement métropolitain de Tokyo', pageRange: [7, 22], kanjiPages: [138, 143], vocabPage: 10,
  title: 'はじめまして 。',
  theme: 'じこしょうかい', themeFr: 'Présentation',
  objective: 'じこしょうかい を 　 します 。 　 ひと の なまえ 、 しごと 、 こくせき を 　 ききます 。',
  objectiveFr: 'Se présenter. Demander le nom, le métier et la nationalité.',
  pages: 'Manuel débutant I, p.7-22',
  verbs: [], conjForms: [],
  duel: ['vocab', 'sprint', 'kana'],
  kanjiTitle: '１課 ひらがな · p.138-143',
  wordFiche: { 'は': '1-1', 'です': '1-1', 'の': '1-2', 'か': '1-3', 'も': '1-8', 'さん': '1-6' },
  vocab: [...V, ...P],

  structures: [
    { pat: 'X は Y です。', ex: 'わたし は 　 セシル です 。', g: '1-1' },
    { pat: '(X は) NOM1 の NOM2 です。', ex: 'にほんごがっこう の 　 がくせい です 。', g: '1-2' },
    { pat: '(X は) Y です か。', ex: 'かいしゃいん 　 です 　 か 。', g: '1-3' },
    { pat: 'X は。', ex: 'おなまえ は 。 ／ おしごと は 。 ／ おくに は 。', g: '1-5' }
  ],

  texts: [
    {
      id: 'kaiwa', label: 'かいわ', fr: 'Conversation', page: 8,
      title: '１課 　 はじめまして 。',
      roles: ['くみ', 'セシル'],
      lines: [
        ['くみ', 'こんにちは 。', 'Bonjour.'],
        ['セシル', 'こんにちは 。', 'Bonjour.'],
        ['セシル', 'わたし は 　 セシル です 。 　 はじめまして 。', 'Je m’appelle Cécile. Enchantée.'],
        ['くみ', 'はじめまして 。 　 わたし は 　 くみ です 。', 'Enchantée. Je m’appelle Kumi.'],
        ['くみ', 'きょうし です 。', 'Je suis enseignante.'],
        ['くみ', 'しつれいですが 、 おくに は 。', 'Excusez-moi, mais quel est votre pays ?'],
        ['セシル', 'フランス です 。 　 わたし は 　 がくせい です 。', 'C’est la France. Je suis étudiante.'],
        ['セシル', 'よろしくおねがいします 。', 'Ravie de faire votre connaissance.'],
        ['くみ', 'よろしくおねがいします 。', 'Également.']
      ],
      questions: [
        { q: 'くみ さん の 　 しごと は 。', a: 'きょうし です 。' },
        { q: 'セシル さん の 　 くに は 。', a: 'フランス です 。' },
        { q: 'セシル さん は 　 がくせい です か 、 かいしゃいん です か 。', a: 'がくせい です 。' }
      ]
    },
    {
      id: 'y1', label: 'じこしょうかい', fr: 'Présentation', page: 19, trNote: true,
      title: 'じこしょうかい', roles: ['セシル', 'ヤン'],
      lines: [
        ['セシル', 'はじめまして 、 わたし は 　 セシル です 。', 'Enchantée, je m’appelle Cécile.'],
        ['セシル', 'よろしくおねがいします 。', 'Ravie de faire votre connaissance.'],
        ['ヤン', 'はじめまして 、 ヤン です 。', 'Enchanté, je m’appelle Yan.'],
        ['ヤン', 'どうぞよろしく 。', 'Ravi de vous connaître.']
      ]
    },
    {
      id: 'y2', label: 'なまえ と みょうじ', fr: 'Le prénom et le nom', page: 19, trNote: true,
      title: 'なまえ と 　 みょうじ', roles: ['くみ', 'セシル'],
      lines: [
        ['くみ', 'すみません 、 おなまえ は 。', 'Excusez-moi, votre nom ?'],
        ['セシル', 'セシル 　 デュポン です 。', 'Cécile Dupont.'],
        ['くみ', 'セシル 　 デュポン さん 　 です か 。', 'Madame Cécile Dupont ?'],
        ['セシル', 'はい 。', 'Oui.'],
        ['くみ', 'わたし は 　 たなか 　 くみ 　 です 。', 'Moi, je suis Kumi Tanaka.'],
        ['くみ', 'よろしくおねがいします 。', 'Ravie de faire votre connaissance.'],
        ['セシル', 'よろしくおねがいします 。', 'Moi de même.']
      ]
    },
    {
      id: 'y3', label: 'こくせき', fr: 'La nationalité', page: 20, trNote: true,
      title: 'こくせき', roles: ['チャールズ', 'グレゴリー'],
      lines: [
        ['チャールズ', 'グレゴリー さん 、 おくに は 。', 'Grégory, votre pays ?'],
        ['グレゴリー', 'イギリス です 。', 'Le Royaume-Uni.'],
        ['グレゴリー', 'チャールズ さん は 。', 'Et vous, Charles ?'],
        ['チャールズ', 'アメリカ です 。', 'Les États-Unis.']
      ]
    },
    {
      id: 'y4', label: 'しごと', fr: 'Le métier', page: 20, trNote: true,
      title: 'しごと', roles: ['ゆうこ', 'セシル'],
      lines: [
        ['ゆうこ', 'セシル さん 、 おしごと は 。', 'Cécile, que faites-vous ?'],
        ['セシル', 'がくせい です 。', 'Je suis étudiante.'],
        ['セシル', 'ゆうこ さん は 。', 'Et vous, Yūko ?'],
        ['ゆうこ', 'わたし も 　 がくせい です 。', 'Moi aussi, je suis étudiante.']
      ]
    },
    {
      id: 'y5', label: 'しごと と しょぞく', fr: 'Métier et lieu d’activité', page: 20, trNote: true,
      title: 'しごと と 　 しょぞく', roles: ['チャールズ', 'グレゴリー'],
      lines: [
        ['チャールズ', 'しつれいですが 、 おしごと は 。', 'Excusez-moi, quel est votre métier ?'],
        ['グレゴリー', 'わたし は 　 ほのぼのぎんこう の 　 ぎんこういん です 。', 'Je suis banquier à la banque Honobono.'],
        ['チャールズ', 'わたし は 　 さくらびょういん の 　 いしゃ です 。', 'Moi, je suis médecin à l’hôpital Sakura.']
      ]
    }
  ],

  fiches: [
    {
      id: '1-1', num: '❶', book: 17, title: 'X は Y です。',
      body: [
        'Cette forme indique que « X » est « Y ». 「。」 marque la fin de la phrase.',
        'La particule de thème <b>は</b> indique le thème de la phrase. Attention : la particule は se prononce <b>わ</b>.',
        '<b>です</b> établit un jugement ou une affirmation, et marque la politesse envers l’interlocuteur.'
      ],
      ex: [['ニコラ さん は 　 フランスじん です 。', 'Nicolas est Français.'], ['ニコラ さん は 　 がくせい です 。', 'Nicolas est étudiant.']]
    },
    {
      id: '1-2', num: '❷', book: 17, title: 'NOM1 の NOM2',
      body: ['<b>の</b> relie deux noms : le premier qualifie ou détermine le second.', 'Dans cette leçon, NOM1 indique l’appartenance de NOM2 (le lieu de travail, l’école…).'],
      ex: [['チャールズ さん は 　 さくらびょういん の 　 いしゃ です 。', 'Charles est médecin à l’hôpital Sakura.']]
    },
    {
      id: '1-3', num: '❸', book: 17, title: 'Y です か。',
      body: ['Pour poser une question, on ajoute la particule <b>か</b> à la fin de la phrase.', 'Question alternative : 「A ですか、B ですか」 = A ou B ?'],
      ex: [['ニコラ さん は 　 がくせい です か 。', 'Nicolas est-il étudiant ?'], ['ニコラ さん は 　 がくせい です か 、 かいしゃいん です か 。', 'Nicolas est-il étudiant ou employé ?']]
    },
    {
      id: '1-5', num: '❺', book: 18, title: 'X は。 ・ すみません。',
      body: [
        '「おなまえは。」「おしごとは。」「おくには。」 : question simple sur le nom, le métier, le pays. Le <b>お</b> marque le respect envers l’interlocuteur. Intonation montante.',
        '<b>すみません</b> : « excusez-moi », mais aussi « je suis désolé », « merci », « pardon » selon la situation.',
        '<b>しつれいですが</b> : « excusez-moi de vous déranger, mais… ».'
      ],
      ex: [['しつれいですが 、 おくに は 。', 'Excusez-moi, quel est votre pays ?']],
      warn: 'Le manuel passe de ❸ à ❺ : il n’y a pas de ❹ dans ce chapitre.'
    },
    {
      id: '1-6', num: '❻', book: 18, title: '～さん',
      body: ['<b>さん</b> se place après le nom d’une personne, par politesse. Pas de distinction homme / femme.', 'Autres formules : <b>ちゃん</b> (petite fille), <b>くん</b> (garçon), <b>さま</b> (client, grand respect).', 'On ne dit jamais さん pour soi-même.'],
      ex: [['セシル さん は 　 がくせい です 。', 'Cécile est étudiante.']]
    },
    {
      id: '1-7', num: '❼', book: 18, title: 'Nom et prénom',
      body: ['Un Japonais donne d’abord son nom de famille (せい、<b>みょうじ</b>), puis son prénom (めい、<b>なまえ</b>).', 'Pour un nom étranger, on garde en général l’ordre du pays : prénom puis nom pour un nom européen.'],
      ex: [['やまだ 　 たろう', 'NOM Yamada · PRÉNOM Tarō'], ['セシル 　 デュポン', 'PRÉNOM Cécile · NOM Dupont']]
    },
    {
      id: '1-8', num: '❽', book: 18, title: 'も',
      body: ['La particule <b>も</b> remplace は et ajoute le sens de « aussi ».'],
      ex: [['わたし も 　 がくせい です 。', 'Je suis étudiant aussi.']]
    }
  ],

  vocabGroups: [
    ['all', 'Vocabulaire (p.10)', e => V.slice(0, 12).includes(e.base) || ['すみません', 'はじめまして', 'よろしくおねがいします', 'しつれいですが'].includes(e.base)],
    ['metier', 'しょくぎょう · Professions', e => V.slice(12, 23).includes(e.base)],
    ['pays', 'くに · Pays', e => e.c === 'pays' && P.includes(e.base)],
    ['jin', 'ひと · Nationalités', e => e.c === 'nationalité' && P.includes(e.base)],
    ['go', 'ことば · Langues', e => e.c === 'langue' && P.includes(e.base)]
  ],

  exercises: [
    {
      id: 'e1-syll', src: 'book', page: 11, type: 'match', title: 'Reliez les syllabes', lead: 'Touchez un début de mot, puis sa fin.', big: false,
      pairs: [['きょう', 'し'], ['てん', 'いん'], ['せん', 'せい'], ['かいしゃ', 'いん'], ['がく', 'せい'], ['い', 'しゃ']]
    },
    {
      id: 'e1-ortho', src: 'book', page: 11, type: 'reveal', title: 'Corrigez l’orthographe', lead: 'Chaque mot contient une faute. Un élève l’écrit correctement au tableau.',
      items: [{ q: 'きよし', a: 'きょうし' }, { q: 'かくせい', a: 'がくせい' }, { q: 'すめません', a: 'すみません' }, { q: 'せんせ', a: 'せんせい' }, { q: 'いさ', a: 'いしゃ' }, { q: 'てにん', a: 'てんいん' }]
    },
    {
      id: 'e1-grille', src: 'book', page: 11, type: 'reveal', title: 'Retrouvez les mots dans la grille', lead: 'Ouvrez la page pour voir la grille. Ici, les mots à trouver.', plainQ: true,
      items: [{ q: 'enseignant', a: 'きょうし' }, { q: 'médecin', a: 'いしゃ' }, { q: 'employé', a: 'かいしゃいん' }, { q: 'élève', a: 'がくせい' }, { q: 'vendeur', a: 'てんいん' }, { q: 'professeur', a: 'せんせい' }, { q: 'travail', a: 'しごと' }, { q: 'hôpital', a: 'びょういん' }, { q: 'librairie', a: 'ほんや' }]
    },
    {
      id: 'e1-nom', src: 'book', page: 12, type: 'reveal', g: '1-1', title: 'Nom et métier', lead: 'Présentez-vous à la place de la personne, puis présentez-la.',
      items: [
        { q: 'セシル ／ がくせい', a: 'わたし は 　 セシル です 。 わたし は 　 がくせい です 。 セシル さん は 　 がくせい です 。', ex: true },
        { q: 'ニコラ ／ かいしゃいん', a: 'わたし は 　 ニコラ です 。 わたし は 　 かいしゃいん です 。 ニコラ さん は 　 かいしゃいん です 。' },
        { q: 'くみ ／ きょうし', a: 'わたし は 　 くみ です 。 わたし は 　 きょうし です 。 くみ さん は 　 きょうし です 。' },
        { q: 'チャールズ ／ いしゃ', a: 'わたし は 　 チャールズ です 。 わたし は 　 いしゃ です 。 チャールズ さん は 　 いしゃ です 。' },
        { q: 'グレゴリー ／ ぎんこういん', a: 'わたし は 　 グレゴリー です 。 わたし は 　 ぎんこういん です 。 グレゴリー さん は 　 ぎんこういん です 。' },
        { q: 'ビアンカ ／ てんいん', a: 'わたし は 　 ビアンカ です 。 わたし は 　 てんいん です 。 ビアンカ さん は 　 てんいん です 。' },
        { q: 'カルロス ／ エンジニア', a: 'わたし は 　 カルロス です 。 わたし は 　 エンジニア です 。 カルロス さん は 　 エンジニア です 。' }
      ]
    },
    {
      id: 'e1-kuni', src: 'book', page: 14, type: 'reveal', g: '1-5', title: 'Pays et nationalité', lead: 'A demande le pays, B répond, puis on conclut sur la nationalité.',
      items: [
        { q: 'セシル ／ フランスじん', a: 'Ａ： セシル さん 、 おくに は 。 Ｂ： フランス です 。 セシル さん は 　 フランスじん です 。', ex: true },
        { q: 'くみ ／ にほんじん', a: 'Ａ： くみ さん 、 おくに は 。 Ｂ： にほん です 。 くみ さん は 　 にほんじん です 。' },
        { q: 'グレゴリー ／ イギリスじん', a: 'Ａ： グレゴリー さん 、 おくに は 。 Ｂ： イギリス です 。 グレゴリー さん は 　 イギリスじん です 。' },
        { q: 'チャールズ ／ アメリカじん', a: 'Ａ： チャールズ さん 、 おくに は 。 Ｂ： アメリカ です 。 チャールズ さん は 　 アメリカじん です 。' },
        { q: 'ジー ／ ちゅうごくじん', a: 'Ａ： ジー さん 、 おくに は 。 Ｂ： ちゅうごく です 。 ジー さん は 　 ちゅうごくじん です 。' },
        { q: 'カルロス ／ スペインじん', a: 'Ａ： カルロス さん 、 おくに は 。 Ｂ： スペイン です 。 カルロス さん は 　 スペインじん です 。' },
        { q: 'ヤン ／ ドイツじん', a: 'Ａ： ヤン さん 、 おくに は 。 Ｂ： ドイツ です 。 ヤン さん は 　 ドイツじん です 。' }
      ]
    },
    {
      id: 'e1-shozoku', src: 'book', page: 15, type: 'reveal', g: '1-2', title: 'Métier et lieu d’activité', lead: 'Faites la phrase avec の.',
      items: [
        { q: 'セシル ／ にほんごがっこう ・ がくせい', a: 'セシル さん は 　 にほんごがっこう の 　 がくせい です 。', ex: true },
        { q: 'ヤン ／ ＡＢＣ ・ しゃいん', a: 'ヤン さん は 　 ＡＢＣ の 　 しゃいん です 。' },
        { q: 'くみ ／ にほんごがっこう ・ きょうし', a: 'くみ さん は 　 にほんごがっこう の 　 きょうし です 。' },
        { q: 'グレゴリー ／ ほのぼのぎんこう ・ ぎんこういん', a: 'グレゴリー さん は 　 ほのぼのぎんこう の 　 ぎんこういん です 。' },
        { q: 'チャールズ ／ さくらびょういん ・ いしゃ', a: 'チャールズ さん は 　 さくらびょういん の 　 いしゃ です 。' },
        { q: 'ビアンカ ／ ほんや ・ てんいん', a: 'ビアンカ さん は 　 ほんや の 　 てんいん です 。' },
        { q: 'カルロス ／ コンピューターがいしゃ ・ エンジニア', a: 'カルロス さん は 　 コンピューターがいしゃ の 　 エンジニア です 。' }
      ]
    },
    {
      id: 'e1-alt', src: 'book', page: 16, type: 'reveal', g: '1-3', title: 'Demander le métier ou la nationalité', lead: 'A pose la question « A ou B ? », B répond avec le premier mot (comme dans l’exemple du manuel).',
      items: [
        { q: 'セシル ／ がくせい ・ かいしゃいん', a: 'Ａ： セシル さん は 　 がくせい です か 、 かいしゃいん です か 。 Ｂ： がくせい です 。', ex: true },
        { q: 'ヤン ／ がくせい ・ かいしゃいん', a: 'Ａ： ヤン さん は 　 がくせい です か 、 かいしゃいん です か 。 Ｂ： がくせい です 。' },
        { q: 'くみ ／ にほんごきょうし ・ えいごきょうし', a: 'Ａ： くみ さん は 　 にほんごきょうし です か 、 えいごきょうし です か 。 Ｂ： にほんごきょうし です 。' },
        { q: 'グレゴリー ／ ぎんこういん ・ こうむいん', a: 'Ａ： グレゴリー さん は 　 ぎんこういん です か 、 こうむいん です か 。 Ｂ： ぎんこういん です 。' },
        { q: 'チャールズ ／ いしゃ ・ かんごし', a: 'Ａ： チャールズ さん は 　 いしゃ です か 、 かんごし です か 。 Ｂ： いしゃ です 。' },
        { q: 'ビアンカ ／ イタリアじん ・ イギリスじん', a: 'Ａ： ビアンカ さん は 　 イタリアじん です か 、 イギリスじん です か 。 Ｂ： イタリアじん です 。' },
        { q: 'ジー ／ にほんじん ・ ちゅうごくじん', a: 'Ａ： ジー さん は 　 にほんじん です か 、 ちゅうごくじん です か 。 Ｂ： ちゅうごくじん です 。' }
      ],
      note: 'Le manuel ne donne pas les réponses : elles suivent ce qu’on sait des personnages (Yan, Grégory, Charles, Bianca, Ji). Pour Yan, les deux réponses sont possibles.'
    },
    {
      id: 'e1-kaku1', sec: 'kaku', src: 'book', page: 21, type: 'fill', title: 'Complétez par les mots adéquats', lead: 'Touchez une case, puis le mot.',
      options: ['おしごと', 'おなまえ', 'おくに', 'がくせい', 'フランスじん', 'はじめまして'],
      items: [
        { q: '（ ＿ ） は 。 … わたし は 　 かいしゃいん です 。', a: [['おしごと']] },
        { q: 'すみません 、 （ ＿ ） は 。 … わたし は 　 ビアンカ です 。', a: [['おなまえ']] },
        { q: 'カルロス さん 、 （ ＿ ） は 。 … スペイン です 。', a: [['おくに']] },
        { q: 'ゆうこ さん は 　 きょうし です か 、 （ ＿ ） です か 。 … がくせい です 。', a: [['がくせい']] },
        { q: 'あなた は 　 （ ＿ ） です か 。 … はい 、 フランスじん です 。', a: [['フランスじん']] },
        { q: 'はじめまして 、 ジー です 。 … （ ＿ ） 、 くみ です 。', a: [['はじめまして']] }
      ]
    },
    {
      id: 'e1-kaku2', sec: 'kaku', src: 'book', page: 22, type: 'fill', title: 'Complétez les particules', lead: 'は, の ou か.',
      options: ['は', 'の', 'か', 'も'],
      items: [
        { q: 'わたし （ ＿ ） くみ です 。', a: [['は']] },
        { q: 'チャールズ さん （ ＿ ） いしゃ です 。', a: [['は']] },
        { q: 'カルロス さん は 　 コンピューターがいしゃ （ ＿ ） しゃいん です 。', a: [['の']] },
        { q: 'グレゴリー さん は 　 イギリスじん です （ ＿ ） 、 フランスじん です （ ＿ ） 。', a: [['か'], ['か']] }
      ]
    },
    {
      id: 'e1-kaku3', sec: 'kaku', src: 'book', page: 22, type: 'fill', title: 'Complétez la conversation', lead: 'Kumi rencontre Charles.',
      options: ['こんにちは', 'は', 'はじめまして', 'です', 'おくに', 'よろしくおねがいします'],
      items: [
        { q: 'くみ ： こんにちは 。 　 チャールズ ： （ ＿ ） 。', a: [['こんにちは']] },
        { q: 'わたし （ ＿ ） チャールズ です 。 はじめまして 。', a: [['は']] },
        { q: 'くみ ： （ ＿ ） 。', a: [['はじめまして']] },
        { q: 'わたし は 　 くみ （ ＿ ） 。 きょうし です 。', a: [['です']] },
        { q: 'しつれいですが 、 （ ＿ ） は 。', a: [['おくに']] },
        { q: 'チャールズ ： アメリカ です 。 わたし は 　 いしゃ です 。 （ ＿ ） 。', a: [['よろしくおねがいします']] }
      ]
    },

    // ——— ひらがな (読み・書き編) ———
    {
      id: 'e1-kana1', sec: 'kanji', src: 'book', page: 139, type: 'quiz', title: 'Choisissez la bonne prononciation', lead: 'Kana et mots courts.',
      items: [
        { q: 'は', o: ['a', 'ha'], a: 'ha' }, { q: 'つ', o: ['tsu', 'su'], a: 'tsu' }, { q: 'り', o: ['ri', 'i'], a: 'ri' }, { q: 'ぬ', o: ['nu', 'ne'], a: 'nu' },
        { q: 'やま', o: ['yama', 'yamo'], a: 'yama', why: 'やま : montagne' }, { q: 'かわ', o: ['kane', 'kawa'], a: 'kawa', why: 'かわ : rivière' },
        { q: 'いけ', o: ['ishi', 'ike'], a: 'ike', why: 'いけ : étang' }, { q: 'うみ', o: ['umi', 'ume'], a: 'umi', why: 'うみ : mer' },
        { q: 'が', o: ['ka', 'ga'], a: 'ga' }, { q: 'ぷ', o: ['pu', 'fu'], a: 'pu' }, { q: 'び', o: ['pi', 'bi'], a: 'bi' }, { q: 'じ', o: ['ze', 'ji'], a: 'ji' },
        { q: 'ぎゅう', o: ['gyū', 'gyo'], a: 'gyū' }, { q: 'ひゃく', o: ['yaku', 'hyaku'], a: 'hyaku' },
        { q: 'えんぴつ', o: ['enbitsu', 'enpitsu'], a: 'enpitsu', why: 'えんぴつ : crayon' }, { q: 'きって', o: ['kitte', 'kite'], a: 'kitte', why: 'きって : timbre' }
      ]
    },
    {
      id: 'e1-ken', src: 'book', page: 139, sec: 'kanji', type: 'match', title: 'Noms de départements japonais', lead: 'Reliez la lecture en hiragana et le rōmaji.', big: true,
      pairs: [['みえ', 'Mie'], ['とやま', 'Toyama'], ['しまね', 'Shimane'], ['おおさか', 'Ōsaka'], ['えひめ', 'Ehime'], ['くまもと', 'Kumamoto'], ['あきた', 'Akita'], ['やまなし', 'Yamanashi']]
    },
    {
      id: 'e1-eki', src: 'book', page: 139, sec: 'kanji', type: 'match', title: 'Noms de gares', lead: 'Reliez la lecture en hiragana et le rōmaji.', big: true,
      pairs: [['うえの', 'Ueno'], ['あいはら', 'Aihara'], ['ねりま', 'Nerima'], ['よつや', 'Yotsuya'], ['たちかわ', 'Tachikawa'], ['みたか', 'Mitaka'], ['ひの', 'Hino'], ['なかの', 'Nakano']]
    },
    {
      id: 'e1-kaki', src: 'book', page: 142, sec: 'kanji', type: 'reveal', title: 'Écrivez en hiragana : la table', lead: 'Un élève écrit le mot au tableau, la case montre la réponse.', plainQ: true,
      items: [
        { q: 'chawan (bol à riz)', a: 'ちゃわん' }, { q: 'gohan (riz cuit)', a: 'ごはん' }, { q: 'sara (assiette)', a: 'さら' }, { q: 'karaage (poulet frit)', a: 'からあげ' },
        { q: 'owan (bol à soupe)', a: 'おわん' }, { q: 'misoshiru (soupe miso)', a: 'みそしる' }, { q: 'yunomi (bol à thé)', a: 'ゆのみ' }, { q: 'ocha (thé japonais)', a: 'おちゃ' },
        { q: 'hashi (baguettes)', a: 'はし' }, { q: 'oshibori (serviette chaude)', a: 'おしぼり' }
      ]
    },
    {
      id: 'e1-shoku', src: 'book', page: 143, sec: 'kanji', type: 'reveal', title: 'Écrivez en hiragana : les professions', lead: 'Même principe.', plainQ: true,
      items: [
        { q: 'daigakusē (étudiant)', a: 'だいがくせい', ex: true }, { q: 'kōkōsē (lycéen)', a: 'こうこうせい' }, { q: 'chūgakusē (collégien)', a: 'ちゅうがくせい' }, { q: 'shōgakusē (écolier)', a: 'しょうがくせい' },
        { q: 'kyōshi (enseignant)', a: 'きょうし' }, { q: 'isha (médecin)', a: 'いしゃ' }, { q: 'ginkōin (banquier)', a: 'ぎんこういん' }, { q: 'ten’in (vendeur)', a: 'てんいん' },
        { q: 'kōmuin (fonctionnaire)', a: 'こうむいん' }, { q: 'kangoshi (infirmier)', a: 'かんごし' }, { q: 'taishokusha (retraité)', a: 'たいしょくしゃ' }, { q: 'kashu (chanteur)', a: 'かしゅ' },
        { q: 'haiyū (acteur)', a: 'はいゆう' }, { q: 'biyōshi (coiffeur)', a: 'びようし' }, { q: 'jūishi (vétérinaire)', a: 'じゅういし' }, { q: 'chōrishi (chef cuisinier)', a: 'ちょうりし' },
        { q: 'bengoshi (avocat)', a: 'べんごし' }, { q: 'keisatsukan (policier)', a: 'けいさつかん' }, { q: 'kenchikushi (architecte)', a: 'けんちくし' }, { q: 'shokunin (artisan)', a: 'しょくにん' },
        { q: 'kaikeishi (comptable)', a: 'かいけいし' }, { q: 'hisho (secrétaire)', a: 'ひしょ' }, { q: 'kenkyūin (chercheur)', a: 'けんきゅういん' }, { q: 'mushoku (sans emploi)', a: 'むしょく' }
      ]
    },

    // ——— nouveaux ———
    {
      id: 'n1-sprint', src: 'new', type: 'quiz', title: 'Sprint : は・の・か・も', lead: 'Une phrase, un mot manquant.', shuffle: true,
      items: [
        { q: 'わたし ＿ 　 セシル です 。', o: ['は', 'の', 'か', 'も'], a: 'は', g: '1-1' },
        { q: 'にほんごがっこう ＿ 　 がくせい です 。', o: ['の', 'は', 'か', 'も'], a: 'の', g: '1-2' },
        { q: 'かいしゃいん です ＿ 。', o: ['か', 'の', 'は', 'も'], a: 'か', g: '1-3' },
        { q: 'ゆうこ さん は 　 がくせい です 。 わたし ＿ 　 がくせい です 。', o: ['も', 'は', 'の', 'か'], a: 'も', g: '1-8' },
        { q: 'チャールズ さん は 　 さくらびょういん ＿ 　 いしゃ です 。', o: ['の', 'は', 'も', 'か'], a: 'の', g: '1-2' },
        { q: 'しつれいですが 、 おくに ＿ 。', o: ['は', 'の', 'か', 'も'], a: 'は', g: '1-5' },
        { q: 'セシル さん は 　 フランスじん です ＿ 。', o: ['か', 'の', 'は', 'さん'], a: 'か', g: '1-3' },
        { q: 'くみ ＿ 　 は 　 きょうし です 。', o: ['さん', 'の', 'か', 'も'], a: 'さん', g: '1-6' },
        { q: 'ちゅうごく の 　 ひと は 　 ＿ です 。', o: ['ちゅうごくじん', 'ちゅうごくご', 'ちゅうごく', 'にほんじん'], a: 'ちゅうごくじん' },
        { q: 'イギリス の 　 ことば は 　 ＿ です 。', o: ['えいご', 'イギリスご', 'イギリスじん', 'アメリカご'], a: 'えいご', why: 'La langue du Royaume-Uni : えいご (et non イギリスご).' },
        { q: 'ブラジル の 　 ことば は 　 ＿ です 。', o: ['ポルトガルご', 'ブラジルご', 'スペインご', 'ブラジルじん'], a: 'ポルトガルご' },
        { q: 'チュニジア の 　 ことば は 　 ＿ です 。', o: ['アラビアご', 'チュニジアご', 'フランスご', 'トルコご'], a: 'アラビアご' }
      ]
    },
    {
      id: 'n1-order', src: 'new', type: 'order', title: 'Remettez la phrase en ordre', lead: 'Touchez les morceaux dans l’ordre.',
      items: [
        { c: ['わたしは', 'セシルです。'], ok: [[0, 1]], fr: 'Je m’appelle Cécile.' },
        { c: ['セシルさんは', 'にほんごがっこうの', 'がくせいです。'], ok: [[0, 1, 2]], fr: 'Cécile est élève de l’école de japonais.' },
        { c: ['しつれいですが、', 'おくには。'], ok: [[0, 1]], fr: 'Excusez-moi, quel est votre pays ?' },
        { c: ['くみさんは', 'がくせいですか、', 'きょうしですか。'], ok: [[0, 1, 2]], fr: 'Kumi est-elle élève ou enseignante ?' },
        { c: ['わたしも', 'がくせいです。'], ok: [[0, 1]], fr: 'Moi aussi, je suis étudiant.' },
        { c: ['チャールズさんは', 'さくらびょういんの', 'いしゃです。'], ok: [[0, 1, 2]], fr: 'Charles est médecin à l’hôpital Sakura.' }
      ]
    },
    { id: 'n1-vocab', src: 'new', type: 'gen', gen: 'vocab', title: 'Que veut dire ce mot ?', lead: 'Mots de la leçon tirés au hasard.' },
    { id: 'n1-kana', src: 'new', type: 'gen', gen: 'kana', title: 'Lire les hiragana', lead: 'Un caractère, quatre lectures. Les pièges mélangent les lignes et les colonnes du tableau.' }
  ],

  kanji: HIRA.map(([k, r]) => ({ k, romaji: r, fr: KANA_NOTE[k] || 'hiragana', ex: [] })),
  kanjiVerbs: []
};
})();
