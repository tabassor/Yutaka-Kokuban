/* あいさつ SALUTATIONS + きょうしつのことば (Manuel débutant I, p.4-6) */
(function () {
const G = window.dictAdd([
  { k: 'おはようございます', r: 'おはようございます', fr: 'bonjour (le matin)', c: 'salutation', alt: ['おはよう'] },
  { k: 'こんにちは', r: 'こんにちは', fr: 'bonjour (l’après-midi)', c: 'salutation' },
  { k: 'こんばんは', r: 'こんばんは', fr: 'bonsoir', c: 'salutation' },
  { k: 'おやすみなさい', r: 'おやすみなさい', fr: 'bonne nuit', c: 'salutation', alt: ['おやすみ'] },
  { k: 'はじめまして', r: 'はじめまして', fr: 'enchanté(e)', c: 'salutation' },
  { k: 'よろしくおねがいします', r: 'よろしくおねがいします', fr: 'heureux de faire votre connaissance', c: 'salutation' },
  { k: 'どうぞよろしく', r: 'どうぞよろしく', fr: 'heureux de faire votre connaissance (plus court)', c: 'salutation' },
  { k: 'ありがとうございます', r: 'ありがとうございます', fr: 'merci (poli)', c: 'salutation' },
  { k: 'ありがとう', r: 'ありがとう', fr: 'merci', c: 'salutation' },
  { k: 'どうも', r: 'どうも', fr: 'merci (décontracté)', c: 'salutation' },
  { k: 'おねがいします', r: 'おねがいします', fr: 's’il vous plaît', c: 'salutation' },
  { k: 'すみません', r: 'すみません', fr: 'excusez-moi', c: 'salutation' },
  { k: 'しつれいします', r: 'しつれいします／しつれいですが', fr: 'excusez-moi ; permettez-moi', c: 'salutation', alt: ['しつれいですが'] },
  { k: 'ごめんなさい', r: 'ごめんなさい', fr: 'pardon, je suis désolé(e)', c: 'salutation' },
  { k: 'さようなら', r: 'さようなら', fr: 'au revoir', c: 'salutation' },
  { k: 'じゃあ、また', r: 'じゃあ、また', fr: 'à la prochaine', c: 'salutation', alt: ['じゃあまた'] },
  { k: 'おさきにしつれいします', r: 'おさきに しつれいします', fr: 'permettez-moi de partir avant vous', c: 'salutation', alt: ['おさきに'] },
  { k: 'いってきます', r: 'いってきます', fr: 'j’y vais (en quittant la maison)', c: 'salutation' },
  { k: 'いってらっしゃい', r: 'いってらっしゃい', fr: 'bonne route (réponse à いってきます)', c: 'salutation' },
  { k: 'ただいま', r: 'ただいま', fr: 'je suis rentré(e)', c: 'salutation' },
  { k: 'おかえりなさい', r: 'おかえりなさい', fr: 'bon retour (réponse à ただいま)', c: 'salutation', alt: ['おかえり'] },
  { k: 'いただきます', r: 'いただきます', fr: '(remerciement avant le repas)', c: 'salutation' },
  { k: 'ごちそうさま', r: 'ごちそうさま', fr: '(remerciement après le repas)', c: 'salutation', alt: ['ごちそうさまでした'] }
], 0);
const K = window.dictAdd([
  { k: 'はじめましょう', r: 'はじめましょう', fr: 'commençons', c: 'classe', alt: ['始めましょう'] },
  { k: 'おわりましょう', r: 'おわりましょう', fr: 'terminons', c: 'classe', alt: ['終わりましょう'] },
  { k: 'きゅうけいしましょう', r: 'きゅうけいしましょう／やすみましょう', fr: 'faisons une pause', c: 'classe', alt: ['休憩しましょう', 'やすみましょう', '休みましょう'] },
  { k: 'しつもんはありますか', r: 'しつもんは ありますか', fr: 'avez-vous des questions ?', c: 'classe', alt: ['質問はありますか'] },
  { k: 'わかりますか', r: 'わかりますか', fr: 'comprenez-vous ?', c: 'classe', alt: ['分かりますか'] },
  { k: 'わかります', r: 'はい、わかります', fr: 'oui, je comprends', c: 'classe', alt: ['分かります'] },
  { k: 'わかりません', r: 'いいえ、わかりません', fr: 'non, je ne comprends pas', c: 'classe', alt: ['分かりません'] },
  { k: 'けっこうです', r: 'けっこうです', fr: 'c’est bon ; non merci', c: 'classe', alt: ['結構です'] },
  { k: 'いいです', r: 'いいです', fr: 'c’est bon, c’est correct', c: 'classe' },
  { k: 'だめです', r: 'だめです', fr: 'ce n’est pas bon', c: 'classe', alt: ['駄目です'] },
  { k: 'よんでください', r: 'よんでください', fr: 'lisez, s’il vous plaît', c: 'classe', alt: ['読んで下さい', '読んでください'] },
  { k: 'かいてください', r: 'かいてください', fr: 'écrivez, s’il vous plaît', c: 'classe', alt: ['書いて下さい', '書いてください'] },
  { k: 'こたえてください', r: 'こたえてください', fr: 'répondez, s’il vous plaît', c: 'classe', alt: ['答えて下さい'] },
  { k: 'きいてください', r: 'きいてください', fr: 'écoutez, s’il vous plaît', c: 'classe', alt: ['聞いて下さい', '聞いてください'] },
  { k: 'くりかえしてください', r: 'くりかえしてください', fr: 'répétez, s’il vous plaît', c: 'classe', alt: ['繰り返して下さい'] },
  { k: 'しつもん', r: 'しつもん', fr: 'question', c: 'nom', alt: ['質問'] },
  { k: 'れい', r: 'れい', fr: 'exemple', c: 'nom', alt: ['例'] },
  { k: 'こたえ', r: 'こたえ', fr: 'réponse', c: 'nom', alt: ['答え'] },
  { k: 'しゅくだい', r: 'しゅくだい', fr: 'devoirs', c: 'nom', alt: ['宿題'] },
  { k: 'しけん', r: 'しけん', fr: 'examen', c: 'nom', alt: ['試験'] }
], 0);

const L = (j, fr) => ['', j, fr];
window.COURSE[0] = {
  n: 0, color: '#f29700', bg: '#fdecd2', bookNo: 1, book: 'Manuel débutant I', photo: '', photoCap: '', pageRange: [4, 6], kanjiPages: [138, 143], vocabPage: 4,
  title: 'あいさつ',
  theme: 'あいさつ', themeFr: 'Salutations',
  objective: 'まいにち の 　 あいさつ 。 きょうしつ の 　 ことば 。',
  objectiveFr: 'Les salutations de tous les jours et les mots de la classe.',
  pages: 'Manuel débutant I, p.4-6',
  verbs: [], conjForms: [],
  duel: ['vocab', 'sprint'],
  kanjiTitle: 'ひらがな · voir la leçon 1',
  wordFiche: {},
  vocab: [...G, ...K],
  structures: [
    { pat: 'Le matin, l’après-midi, le soir', ex: 'おはようございます 。 ／ こんにちは 。 ／ こんばんは 。', g: '0-1' },
    { pat: 'Partir, rentrer', ex: 'いってきます 。 ── いってらっしゃい 。', g: '0-1' },
    { pat: 'À table', ex: 'いただきます 。 ／ ごちそうさま 。', g: '0-1' },
    { pat: 'En classe', ex: 'しつもんはありますか 。 ── わかりません 。', g: '0-2' }
  ],
  texts: [
    {
      id: 'kaiwa', label: 'あいさつ', fr: 'Salutations', page: 4, trNote: false,
      title: 'まいにち の 　 あいさつ', roles: [],
      lines: [
        L('おはようございます 。', 'Bonjour (le matin).'), L('こんにちは 。', 'Bonjour (l’après-midi).'), L('こんばんは 。', 'Bonsoir.'), L('おやすみなさい 。', 'Bonne nuit.'),
        L('はじめまして 。', 'Enchanté(e).'), L('よろしくおねがいします 。', 'Heureux de faire votre connaissance.'), L('どうぞよろしく 。', 'Heureux de faire votre connaissance.'),
        L('ありがとうございます 。', 'Merci (poli).'), L('ありがとう 。', 'Merci.'), L('どうも 。', 'Merci (décontracté).'), L('おねがいします 。', 'S’il vous plaît.'),
        L('すみません 。', 'Excusez-moi.'), L('しつれいします 。 ／ しつれいですが 。', 'Excusez-moi. / Permettez-moi…'), L('ごめんなさい 。', 'Excusez-moi, je suis désolé(e).'),
        L('さようなら 。', 'Au revoir.'), L('じゃあ、また 。', 'À la prochaine.'), L('おさきにしつれいします 。', 'Permettez-moi de partir avant vous.'),
        L('いってきます 。', 'J’y vais (en partant de la maison).'), L('いってらっしゃい 。', 'Bonne route (réponse à いってきます).'),
        L('ただいま 。', 'Je suis rentré(e).'), L('おかえりなさい 。', 'Bon retour (à celui qui rentre).'),
        L('いただきます 。', '(Remerciement avant le repas.)'), L('ごちそうさま 。', '(Remerciement après le repas.)')
      ]
    },
    {
      id: 'y1', label: 'きょうしつのことば', fr: 'Les mots de la classe', page: 6,
      title: 'きょうしつ の 　 ことば', roles: [],
      lines: [
        L('はじめましょう 。', 'Commençons.'), L('おわりましょう 。', 'Terminons.'), L('きゅうけいしましょう 。 ／ やすみましょう 。', 'Faisons une pause.'),
        L('しつもんはありますか 。', 'Avez-vous des questions ?'), L('わかりますか 。', 'Comprenez-vous ?'), L('はい 、 わかります 。 ／ いいえ 、 わかりません 。', 'Oui, je comprends. / Non, je ne comprends pas.'),
        L('けっこうです 。 ／ いいです 。', 'C’est bon. (けっこうです veut aussi dire « non merci ».)'), L('だめです 。', 'Ce n’est pas bon.'),
        L('よんでください 。', 'Lisez, s’il vous plaît.'), L('かいてください 。', 'Écrivez, s’il vous plaît.'), L('こたえてください 。', 'Répondez, s’il vous plaît.'),
        L('きいてください 。', 'Écoutez, s’il vous plaît.'), L('くりかえしてください 。', 'Répétez, s’il vous plaît.')
      ]
    }
  ],
  fiches: [
    {
      id: '0-1', num: '挨拶', added: true, title: 'Quelle salutation, quand ?',
      body: ['<b>おはようございます</b> le matin, <b>こんにちは</b> la journée, <b>こんばんは</b> le soir, <b>おやすみなさい</b> au coucher.', 'En partant de chez soi : <b>いってきます</b> → on répond <b>いってらっしゃい</b>. En rentrant : <b>ただいま</b> → <b>おかえりなさい</b>.', 'À table : <b>いただきます</b> avant, <b>ごちそうさま</b> après.', 'Le は de こんにちは et こんばんは se prononce わ.'],
      ex: [['いってきます 。 ── いってらっしゃい 。', 'J’y vais. — Bonne route.'], ['ただいま 。 ── おかえりなさい 。', 'Je suis rentré. — Bon retour.']]
    },
    { id: '0-2', num: '教室', added: true, title: 'Les consignes de la classe', body: ['Les consignes du professeur finissent souvent par <b>～てください</b> (« faites… s’il vous plaît ») ou <b>～ましょう</b> (« faisons… »). Ces formes seront étudiées plus tard (leçons 10 et 14).'], ex: [['よんでください 。', 'Lisez, s’il vous plaît.'], ['はじめましょう 。', 'Commençons.']] }
  ],
  vocabGroups: [
    ['all', 'あいさつ · Salutations (p.4-5)', e => G.includes(e.base)],
    ['classe', 'きょうしつのことば (p.6)', e => K.includes(e.base)]
  ],
  exercises: [
    {
      id: 'e0-match', src: 'new', type: 'match', g: '0-1', title: 'Salutation et réponse', lead: 'Reliez chaque phrase à la réponse attendue.', big: true,
      pairs: [['いってきます', 'いってらっしゃい'], ['ただいま', 'おかえりなさい'], ['はじめまして', 'よろしくおねがいします'], ['ありがとうございます', 'どういたしまして'], ['おはようございます', 'おはようございます ']]
    },
    {
      id: 'n0-sprint', src: 'new', type: 'quiz', g: '0-1', title: 'Sprint : quelle salutation ?', lead: 'Choisissez la phrase qui convient à la situation.', shuffle: true,
      items: [
        { q: '８:００ 、 école ＿', o: ['おはようございます', 'こんばんは', 'おやすみなさい', 'ただいま'], a: 'おはようございます' },
        { q: '１４:００ ＿', o: ['こんにちは', 'おはようございます', 'こんばんは', 'いってきます'], a: 'こんにちは' },
        { q: '２０:００ ＿', o: ['こんばんは', 'こんにちは', 'おはようございます', 'いただきます'], a: 'こんばんは' },
        { q: 'Avant de dormir ＿', o: ['おやすみなさい', 'さようなら', 'ごちそうさま', 'こんばんは'], a: 'おやすみなさい' },
        { q: 'On quitte la maison ＿', o: ['いってきます', 'いってらっしゃい', 'ただいま', 'さようなら'], a: 'いってきます' },
        { q: 'On rentre à la maison ＿', o: ['ただいま', 'おかえりなさい', 'いってきます', 'こんにちは'], a: 'ただいま' },
        { q: 'Avant le repas ＿', o: ['いただきます', 'ごちそうさま', 'おねがいします', 'どうも'], a: 'いただきます' },
        { q: 'Après le repas ＿', o: ['ごちそうさま', 'いただきます', 'ありがとう', 'すみません'], a: 'ごちそうさま' },
        { q: 'On part du bureau avant les collègues ＿', o: ['おさきにしつれいします', 'いってきます', 'じゃあ、また', 'ただいま'], a: 'おさきにしつれいします' },
        { q: 'Le professeur : on fait une pause ＿', o: ['きゅうけいしましょう', 'はじめましょう', 'おわりましょう', 'くりかえしてください'], a: 'きゅうけいしましょう' },
        { q: 'Le professeur : répétez ＿', o: ['くりかえしてください', 'かいてください', 'こたえてください', 'よんでください'], a: 'くりかえしてください' },
        { q: 'On ne comprend pas ＿', o: ['わかりません', 'わかりますか', 'けっこうです', 'だめです'], a: 'わかりません' }
      ]
    },
    { id: 'n0-vocab', src: 'new', type: 'gen', gen: 'vocab', title: 'Que veut dire cette phrase ?', lead: 'Salutations et mots de la classe tirés au hasard.' }
  ],
  kanji: [],
  kanjiVerbs: []
};
window.dictAdd([{ k: 'どういたしまして', r: 'どういたしまして', fr: 'je vous en prie (réponse à merci)', c: 'salutation', extra: true }], 0);
})();
