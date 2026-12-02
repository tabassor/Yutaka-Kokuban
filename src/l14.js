/* Leçon 14 — 依頼・申し出 DEMANDE / OFFRE (Manuel débutant II, p.93-104 ; kanji p.178-181) */
(function () {
const VB = window.dictAdd([
  // 辞書形 p.96
  { k: '開[あ]ける', r: 'あける', fr: 'ouvrir', c: 'verbe', grp: 2 },
  { k: '急[いそ]ぐ', r: 'いそぐ', fr: 'se dépêcher', c: 'verbe', grp: 1 },
  { k: '起[お]きる', r: 'おきる', fr: 'se lever', c: 'verbe', grp: 2 },
  { k: '置[お]く', r: 'おく', fr: 'poser (un objet)', c: 'verbe', grp: 1 },
  { k: '泳[およ]ぐ', r: 'およぐ', fr: 'nager', c: 'verbe', grp: 1 },
  { k: '書[か]く', r: 'かく', fr: 'écrire ; (描く) dessiner', c: 'verbe', grp: 1, alt: ['描く'] },
  { k: '貸[か]す', r: 'かす', fr: 'prêter', c: 'verbe', grp: 1 },
  { k: '借[か]りる', r: 'かりる', fr: 'emprunter', c: 'verbe', grp: 2 },
  { k: '頑張[がんば]る', r: 'がんばる', fr: 'faire de son mieux', c: 'verbe', grp: 1, alt: ['がんばる'] },
  { k: '着[き]る', r: 'きる', fr: 's’habiller, mettre (un vêtement)', c: 'verbe', grp: 2 },
  { k: '曇[くも]る', r: 'くもる', fr: 'se couvrir (nuages)', c: 'verbe', grp: 1 },
  { k: '込[こ]む', r: 'こむ', fr: 'être bondé', c: 'verbe', grp: 1, alt: ['混む'] },
  { k: '閉[し]める', r: 'しめる', fr: 'fermer', c: 'verbe', grp: 2 },
  { k: '消[け]す', r: 'けす', fr: 'éteindre, effacer', c: 'verbe', grp: 1 },
  { k: '立[た]つ', r: 'たつ', fr: 'se lever, se mettre debout', c: 'verbe', grp: 1 },
  { k: '着[つ]く', r: 'つく', fr: 'arriver', c: 'verbe', grp: 1 },
  { k: '点[つ]ける', r: 'つける', fr: 'allumer ; appliquer', c: 'verbe', grp: 2, alt: ['付ける'] },
  { k: '手伝[てつだ]う', r: 'てつだう', fr: 'aider', c: 'verbe', grp: 1 },
  { k: '鳴[な]る', r: 'なる', fr: 'sonner, retentir (tonnerre)', c: 'verbe', grp: 1 },
  { k: '脱[ぬ]ぐ', r: 'ぬぐ', fr: 'enlever (un vêtement)', c: 'verbe', grp: 1, alt: ['ぬぐ'] },
  { k: '寝[ね]る', r: 'ねる', fr: 'se coucher, dormir', c: 'verbe', grp: 2, alt: ['ねる'] },
  { k: '乗[の]る', r: 'のる', fr: 'prendre, monter (dans un véhicule)', c: 'verbe', grp: 1 },
  { k: '運[はこ]ぶ', r: 'はこぶ', fr: 'transporter', c: 'verbe', grp: 1 },
  { k: '話[はな]す', r: 'はなす', fr: 'parler', c: 'verbe', grp: 1 },
  { k: '晴[は]れる', r: 'はれる', fr: 'faire beau', c: 'verbe', grp: 2 },
  { k: '降[ふ]る', r: 'ふる', fr: 'tomber (pluie, neige)', c: 'verbe', grp: 1 },
  { k: '曲[ま]がる', r: 'まがる', fr: 'tourner', c: 'verbe', grp: 1 },
  { k: '持[も]つ', r: 'もつ', fr: 'porter, tenir', c: 'verbe', grp: 1 },
  { k: '待[ま]つ', r: 'まつ', fr: 'attendre', c: 'verbe', grp: 1 },
  { k: '呼[よ]ぶ', r: 'よぶ', fr: 'appeler (quelqu’un)', c: 'verbe', grp: 1 }
], 14);
const V = window.dictAdd([
  // 語彙 p.98
  { k: '足元[あしもと]', r: 'あしもと', fr: 'les pieds, la marche', c: 'nom' },
  { k: '行[い]き先[さき]', r: 'いきさき', fr: 'destination', c: 'nom' },
  { k: 'おつり', r: 'おつり', fr: 'monnaie rendue', c: 'nom' },
  { k: '改札[かいさつ]', r: 'かいさつ（き）', fr: 'contrôle des billets, portillon', c: 'lieu', alt: ['改札機'] },
  { k: '雷[かみなり]', r: 'かみなり', fr: 'foudre, tonnerre', c: 'météo' },
  { k: '曇[くも]り', r: 'くもり', fr: 'nuageux', c: 'météo' },
  { k: '玄関[げんかん]', r: 'げんかん', fr: 'entrée (de la maison)', c: 'lieu' },
  { k: 'サイン', r: 'サイン', fr: 'signature', c: 'nom' },
  { k: 'シートベルト', r: 'シートベルト', fr: 'ceinture de sécurité', c: 'objet' },
  { k: 'チケット', r: 'チケット', fr: 'billet', c: 'objet' },
  { k: '地図[ちず]', r: 'ちず', fr: 'plan, carte', c: 'objet' },
  { k: '注意[ちゅうい]', r: 'ちゅうい', fr: 'attention', c: 'nom' },
  { k: '荷物[にもつ]', r: 'にもつ', fr: 'bagage', c: 'objet' },
  { k: '後[のち]', r: 'のち', fr: 'ensuite (météo)', c: 'nom', nomerge: true },
  { k: '晴[は]れ', r: 'はれ', fr: 'beau temps', c: 'météo' },
  { k: '弁当[べんとう]', r: 'べんとう', fr: 'bentō, panier-repas', c: 'nourriture' },
  { k: 'ゆっくり', r: 'ゆっくり', fr: 'lentement', c: 'adverbe' }
], 14);
window.dictAdd([
  { k: 'ください', r: 'ください', fr: 's’il vous plaît (～てください)', c: 'expression', g: '14-2' },
  { k: 'タクシー', r: 'タクシー', fr: 'taxi', c: 'nom' },
  { k: 'お願[ねが]いします', r: 'おねがいします', fr: 's’il vous plaît', c: 'expression' },
  { k: '運転手[うんてんしゅ]', r: 'うんてんしゅ', fr: 'chauffeur', c: 'personne' },
  { k: '空港[くうこう]', r: 'くうこう', fr: 'aéroport', c: 'lieu' },
  { k: 'から', r: 'から', fr: 'parce que', c: 'particule' },
  { k: '道[みち]', r: 'みち', fr: 'route, chemin', c: 'lieu' },
  { k: 'ちゃんと', r: 'ちゃんと', fr: 'bien, correctement', c: 'adverbe' },
  { k: '係員[かかりいん]', r: 'かかりいん', fr: 'agent, employé', c: 'personne' },
  { k: 'もう少[すこ]し', r: 'もうすこし', fr: 'un peu plus', c: 'adverbe' },
  { k: '見[み]せる', r: 'みせる', fr: 'montrer', c: 'verbe', grp: 2 },
  { k: '飛行機[ひこうき]', r: 'ひこうき', fr: 'avion', c: 'nom' },
  { k: 'どうして', r: 'どうして', fr: 'pourquoi ?', c: 'interrogatif' },
  { k: '窓[まど]', r: 'まど', fr: 'fenêtre', c: 'objet' },
  { k: '電気[でんき]', r: 'でんき', fr: 'électricité, lumière', c: 'nom' },
  { k: '傘[かさ]', r: 'かさ', fr: 'parapluie', c: 'objet' },
  { k: 'アラン', r: 'アラン', fr: 'Alain', c: 'nom propre', extra: true },
  { k: 'くん', r: '～くん', fr: 'suffixe pour un garçon', c: 'suffixe' },
  { k: '方[かた]', r: '～かた', fr: 'manière de…', c: 'suffixe', g: '14-5' },
  { k: 'まず', r: 'まず', fr: 'd’abord', c: 'adverbe' },
  { k: '料金[りょうきん]', r: 'りょうきん', fr: 'tarif', c: 'nom' },
  { k: '確認[かくにん]する', r: 'かくにんする', fr: 'vérifier', c: 'verbe', grp: 3 },
  { k: '入[い]れる', r: 'いれる', fr: 'mettre, introduire', c: 'verbe', grp: 2 },
  { k: 'ボタン', r: 'ボタン', fr: 'bouton', c: 'objet' },
  { k: '押[お]す', r: 'おす', fr: 'appuyer', c: 'verbe', grp: 1 },
  { k: '出[で]る', r: 'でる', fr: 'sortir', c: 'verbe', grp: 2 },
  { k: '教[おし]える', r: 'おしえる', fr: 'enseigner, indiquer', c: 'verbe', grp: 2 }
], 14);

window.COURSE[14] = {
  n: 14, color: '#6fb92e', bg: '#e9f1d9', bookNo: 2, book: 'Manuel débutant II', photo: 'l14-photo', photoCap: '天橋立［あまのはしだて］ · Amanohashidate, l’un des trois paysages célèbres du Japon (Kyoto)', pageRange: [93, 104], kanjiPages: [178, 181], vocabPage: 98,
  title: 'ちょっと 待[ま]って ください 。',
  theme: '依頼[いらい]・申[もう]し出[で]', themeFr: 'Demande / offre',
  objective: '頼[たの]む 、 指示[しじ]する 、 勧[すす]める 。 現在進行形[げんざいしんこうけい]を 述[の]べる 。',
  objectiveFr: 'Demander, donner une consigne, proposer. Dire ce qui est en train de se passer.',
  pages: 'Manuel débutant II, p.93-104',
  verbs: VB.concat(['飲む', '行く', '帰る', '買う', '食べる', '見る', '来る', 'する', '入れる', '出る', '見せる']),
  conjForms: ['dict', 'masu', 'te'], conjFiche: '14-1',
  duel: ['conj', 'sprint', 'vocab'],
  kanjiTitle: '１４課 空港 · p.178-181',
  wordFiche: { 'ください': '14-2', 'ましょうか': '14-4' },
  vocab: [...VB, ...V],

  structures: [
    { pat: 'VERBE［て］ください。', ex: 'ここ に 　 名前[なまえ] を 　 書[か]いてください 。', g: '14-2' },
    { pat: 'VERBE［て］います。 (action en cours)', ex: '今[いま] 　 雨[あめ] が 　 降[ふ]っています 。', g: '14-3' },
    { pat: 'VERBE［ます］ましょうか。 (offre)', ex: 'その 荷物[にもつ] を 　 持[も]ちましょうか 。', g: '14-4' }
  ],

  texts: [
    {
      id: 'kaiwa', label: '会話[かいわ]１', fr: 'Le réveil', page: 94,
      title: '１４課 　 ちょっと 待[ま]って ください 。', roles: ['ビアンカ', 'セシル'],
      lines: [
        ['ビアンカ', '{７時|しちじ} です 。 おきて 　 ください 。', 'Il est 7 heures. Réveillez-vous.'],
        ['セシル', 'え 、 {７時|しちじ} 。 時間[じかん] が 　 ありません=ある 。', 'Quoi, 7 heures ? Je n’ai pas le temps.'],
        ['セシル', 'すみませんが 、 タクシー を 　 呼[よ]んでください 。', 'Excusez-moi, appelez un taxi, s’il vous plaît.'],
        ['ビアンカ', 'はい 、 わかりました 。 荷物[にもつ] を 　 運[はこ]びましょうか 。', 'Oui, d’accord. Voulez-vous que je porte vos bagages ?'],
        ['セシル', 'はい 、 お願[ねが]いします 。', 'Oui, s’il vous plaît.']
      ],
      questions: [
        { q: 'セシル さん は 、 どこ へ 　 行[い]きたいです か 。', a: '空港[くうこう] へ 　 行[い]きたいです 。' },
        { q: 'どうして 　 急[いそ]いで います か 。', a: '時間[じかん] が 　 ありません=ある から 。' }
      ]
    },
    {
      id: 'kaiwa2', label: '会話[かいわ]２', fr: 'Dans le taxi', page: 94,
      title: 'タクシー の 中[なか]', roles: ['運転手', 'セシル'],
      lines: [
        ['運転手', 'どこ へ 　 行[い]きます=行く か 。', 'Où allez-vous ?'],
        ['セシル', '空港[くうこう] へ 　 行[い]って 　 ください 。', 'À l’aéroport, s’il vous plaît.'],
        ['セシル', '時間[じかん] が 　 ありません=ある から 、 急[いそ]いで 　 います=いる 。', 'Je suis pressée, je n’ai pas le temps.'],
        ['運転手', 'わかりました 。 でも 、 道[みち] が 　 少[すこ]し 　 混[こ]んで います=いる 。', 'Entendu. Mais la route est un peu chargée.'],
        ['運転手', 'シートベルト を 　 ちゃんと 　 閉[し]めてください ね 。', 'Attachez bien votre ceinture, s’il vous plaît.']
      ]
    },
    {
      id: 'kaiwa3', label: '会話[かいわ]３', fr: 'À l’aéroport', page: 95,
      title: '空港[くうこう] で', roles: ['係員', 'セシル'],
      lines: [
        ['係員', 'ごにょごにょごにょ 。', '(paroles incompréhensibles)'],
        ['セシル', 'すみませんが 、 もう少[すこ]し 　 ゆっくり 　 話[はな]して 　 ください 。', 'Excusez-moi, pourriez-vous parler un peu plus lentement ?'],
        ['係員', 'パスポート 　 と 　 チケット を 　 見[み]せてください 。', 'Montrez-moi votre passeport et votre billet, s’il vous plaît.'],
        ['セシル', 'はい 。', 'Voici.'],
        ['係員', 'これ は 　 明日[あした] の 　 飛行機[ひこうき] です 。 明日[あした] 、 また 　 来[き]て 　 ください 。', 'C’est le vol de demain. Revenez demain, s’il vous plaît.']
      ]
    },
    {
      id: 'y1', label: '切符を買って電車に乗ります', fr: 'Acheter un billet et prendre le train', page: 103, trNote: true,
      title: '切符[きっぷ] を 買[か]って 　 電車[でんしゃ] に 乗[の]ります=乗る 。', roles: [],
      lines: [
        ['', 'まず 、 行[い]き先[さき] を 　 見[み]てください 。', 'D’abord, regardez la destination.'],
        ['', '行[い]き先[さき] まで の 料金[りょうきん] を 　 確認[かくにん]してください 。', 'Vérifiez le tarif jusqu’à la destination.'],
        ['', 'それから 、 お金[かね] を 　 入[い]れてください 。', 'Ensuite, mettez l’argent.'],
        ['', '行[い]き先[さき] の 　 料金[りょうきん] の 　 ボタン を 　 押[お]してください 。', 'Appuyez sur le bouton du tarif de votre destination.'],
        ['', '切符[きっぷ] と おつり を 　 とってください 。', 'Prenez le billet et la monnaie.'],
        ['', '改札[かいさつ] に 　 切符[きっぷ] を 　 入[い]れてください 。', 'Introduisez le billet dans le portillon.'],
        ['', '電車[でんしゃ] に 　 乗[の]ってください 。', 'Montez dans le train.'],
        ['', '足元[あしもと] に 　 注意[ちゅうい]してください 。', 'Attention à la marche.'],
        ['', '駅[えき] に 　 ついて から 　 切符[きっぷ] を 　 また 　 改札機[かいさつき] に 入[い]れてください 。', 'Une fois arrivé, remettez le billet dans le portillon.'],
        ['', 'そして 　 外[そと] に 　 出[で]てください 。', 'Et sortez.']
      ],
      questions: [{ q: 'あなた の 町[まち] の 　 切符[きっぷ] の 買[か]い方[かた] を 　 教[おし]えてください 。', a: '（ réponse personnelle ）' }]
    }
  ],

  fiches: [
    {
      id: '14-1', num: '❶', book: 101, title: 'Les groupes de verbes · la forme て', conjTe: true,
      body: [
        'Groupe 1 : son [i] devant ます (かきます). Groupe 2 : son [e] devant ます (ねます), et quelques verbes en [i] (みます, おきます). Groupe 3 : します et きます.',
        'Forme て, groupe 1 (tableau p.97) : い・ち・り → <b>って</b> ; み・び → <b>んで</b> ; き → <b>いて</b> ; ぎ → <b>いで</b> ; し → <b>して</b>. Exception : いきます → <b>いって</b>.',
        'Groupe 2 : ます → <b>て</b> (たべて, みて). Groupe 3 : して, きて.'
      ],
      ex: [['かいます → かって ・ まちます → まって ・ のります → のって', ''], ['のみます → のんで ・ よびます → よんで', ''], ['かきます → かいて ・ およぎます → およいで ・ はなします → はなして', ''], ['いきます → いって （ exception ）', '']]
    },
    {
      id: '14-2', num: '❷', book: 101, title: 'VERBE［て］ください',
      body: ['Pour inviter quelqu’un à faire quelque chose, l’encourager, lui demander ou lui donner une consigne.'],
      ex: [['どうぞ 　 食[た]べて 　 ください 。', 'Je vous en prie, mangez.'], ['すみません 。 ペン を 　 貸[か]して 　 ください 。', 'Excusez-moi, prêtez-moi un stylo.'], ['宿題[しゅくだい] を 　 して 　 ください 。', 'Faites vos devoirs.']]
    },
    { id: '14-3', num: '❸', book: 102, title: 'VERBE［て］います。', body: ['Une action en train de se dérouler.'], ex: [['今[いま] 　 雪[ゆき] が 　 降[ふ]っています 。', 'Il neige en ce moment.']] },
    { id: '14-4', num: '❹', book: 102, title: 'VERBE［ます］ましょうか。 (offre)', body: ['En leçon 10 : décider ensemble. Ici : <b>proposer son aide</b>, avec une intonation montante.', 'Réponses : はい、おねがいします。／ いいえ、けっこうです。'], ex: [['かばん を 　 持[も]ちましょうか 。', 'Voulez-vous que je porte votre sac ?'], ['はい 、 おねがいします 。 ／ いいえ 、 けっこうです 。', 'Oui, s’il vous plaît. / Non merci.']] },
    { id: '14-5', num: '❺', book: 102, title: '～方[かた]', body: ['Radical en ます + <b>方[かた]</b> : la manière de faire.'], ex: [['食[た]べ方[かた]', 'la manière de manger'], ['切符[きっぷ] の 買[か]い方[かた]', 'comment acheter un billet']] }
  ],

  vocabGroups: [
    ['verbes', '辞書形 · Verbes (p.96)', e => VB.includes(e.base)],
    ['all', 'Vocabulaire (p.98)', e => V.includes(e.base)]
  ],

  exercises: [
    {
      id: 'e14-anto', src: 'book', page: 98, type: 'reveal', title: 'Antonymes et forme du dictionnaire', lead: 'Donnez le contraire, puis la forme du dictionnaire.',
      items: [
        { q: '窓[まど] を あける ⇔', a: '窓[まど] を しめる' }, { q: 'シャツ を きる ⇔', a: 'シャツ を ぬぐ' }, { q: '電気[でんき] を つける ⇔', a: '電気[でんき] を けす' },
        { q: '傘[かさ] を かりる ⇔', a: '傘[かさ] を かす' }, { q: '{９時|くじ} に ねる ⇔', a: '{７時|しちじ} に おきる', open: true },
        { q: '右[みぎ] に まがります →', a: 'まがる' }, { q: '空港[くうこう] で まちます →', a: 'まつ' }, { q: '荷物[にもつ] を もちます →', a: 'もつ' },
        { q: '海[うみ] で およぎます →', a: 'およぐ' }, { q: '友達[ともだち] に はなします →', a: 'はなす' }
      ]
    },
    {
      id: 'e14-shiji', src: 'book', page: 99, type: 'reveal', g: '14-2', img: 'l14-shiji', title: '指示 · Indications', lead: 'Donnez la consigne qui correspond au dessin. Ma lecture des dessins : à valider avec la classe.',
      items: [
        { q: '例', a: '右[みぎ] へ 　 曲[ま]がって 　 ください 。', ex: true },
        { q: '1)', a: 'ここ に 　 書[か]いて 　 ください 。', open: true }, { q: '2)', a: '薬[くすり] を 　 飲[の]んで 　 ください 。' },
        { q: '3)', a: 'ここ を 　 読[よ]んで 　 ください 。', open: true }, { q: '4)', a: '起[お]きて 　 ください 。' },
        { q: '5)', a: 'ここ に 　 入[い]れて 　 ください 。', open: true }, { q: '6)', a: '電車[でんしゃ] に 　 乗[の]って 　 ください 。', open: true },
        { q: '7)', a: '荷物[にもつ] を 　 見[み]せて 　 ください 。' }, { q: '8)', a: 'シートベルト を 　 閉[し]めて 　 ください 。', open: true }
      ]
    },
    {
      id: 'e14-irai', src: 'book', page: 99, type: 'reveal', g: '14-2', title: '依頼 · Demande', lead: 'Transformez en demande.',
      items: [
        { q: 'ちょっと 　 待[ま]ちます 。', a: 'ちょっと 　 待[ま]って 　 ください 。', ex: true },
        { q: '窓[まど] を 　 開[あ]けます 。', a: '窓[まど] を 　 開[あ]けて 　 ください 。' }, { q: '手伝[てつだ]います 。', a: '手伝[てつだ]って 　 ください 。' },
        { q: 'ペン を 　 貸[か]します 。', a: 'ペン を 　 貸[か]して 　 ください 。' }, { q: '地図[ちず] を 　 描[か]きます 。', a: '地図[ちず] を 　 描[か]いて 　 ください 。' },
        { q: '玄関[げんかん] で 　 くつ を 　 ぬぎます 。', a: '玄関[げんかん] で 　 くつ を 　 ぬいで 　 ください 。' }, { q: '写真[しゃしん] を 　 とります 。', a: '写真[しゃしん] を 　 とって 　 ください 。' },
        { q: 'がんばります 。', a: 'がんばって 　 ください 。' }
      ]
    },
    {
      id: 'e14-teiru', src: 'book', page: 100, type: 'reveal', g: '14-3', img: 'l14-iru', title: 'VERBE［て］います', lead: 'Q : ～は、何を していますか。 Ma lecture des dessins : à valider avec la classe.',
      items: [
        { q: 'アラン くん', a: 'マンガ を 　 描[か]いています 。', ex: true },
        { q: 'カルロス さん', a: '音楽[おんがく] を 　 聞[き]いています 。' }, { q: 'いぬ', a: '走[はし]っています 。' }, { q: 'ねこ', a: '寝[ね]ています 。' },
        { q: 'チャールズ さん', a: '新聞[しんぶん] を 　 読[よ]んでいます 。' }, { q: 'ニコラ さん', a: '手紙[てがみ] を 　 書[か]いています 。', open: true },
        { q: 'ジー さん', a: 'だれか を 　 待[ま]っています 。', open: true }, { q: 'くみ さん', a: 'ごはん を 　 食[た]べています 。' }
      ]
    },
    {
      id: 'e14-masho', src: 'book', page: 100, type: 'reveal', g: '14-4', title: 'VERBE［ます］ましょうか · offre', lead: 'A propose, B accepte ou refuse poliment.',
      items: [
        { q: '電気[でんき] を 　 消[け]します 。', a: 'Ａ： 電気[でんき] を 　 消[け]しましょうか 。 Ｂ： すみません 。 お願[ねが]いします 。 ／ いいえ 、 けっこうです 。', ex: true },
        { q: '風[かぜ] が 　 強[つよ]い ですね 。 窓[まど] を 　 閉[し]めます 。', a: '窓[まど] を 　 閉[し]めましょうか 。' },
        { q: '荷物[にもつ] が 　 たくさん 　 ありますね 。 ひとつ 　 持[も]ちます 。', a: 'ひとつ 　 持[も]ちましょうか 。' },
        { q: '写真[しゃしん] を 　 とります 。', a: '写真[しゃしん] を 　 とりましょうか 。' },
        { q: '飲[の]み物[もの] を 　 持[も]ってきます 。', a: '飲[の]み物[もの] を 　 持[も]ってきましょうか 。' },
        { q: '手伝[てつだ]います 。', a: '手伝[てつだ]いましょうか 。' },
        { q: 'ドア を 　 開[あ]けます 。', a: 'ドア を 　 開[あ]けましょうか 。' }
      ]
    },
    {
      id: 'e14-kaku', sec: 'kaku', src: 'book', page: 104, type: 'reveal', g: '14-2', title: 'Écrivons', lead: 'Mettez le verbe à la bonne forme.',
      items: [
        { q: 'あそこ で 新[あたら]しい 映画[えいが] を （ 見[み]ます → ＿ ）', a: '見[み]ませんか 。 ── いいですね 、 見[み]ましょう 。', ex: true },
        { q: 'すみませんが 、 ペン を （ 貸[か]します → ＿ ） ください 。', a: '貸[か]して' },
        { q: '右[みぎ] へ （ 曲[ま]がります → ＿ ） ください 。', a: '曲[ま]がって' },
        { q: 'どうぞ たくさん （ 食[た]べます → ＿ ） ください ね 。', a: '食[た]べて' },
        { q: 'あなた は 、 今[いま] 何[なに] を して います か 。', a: '日本語[にほんご] を 　 勉強[べんきょう]しています 。', open: true },
        { q: '今[いま] 、 雪[ゆき] が （ ふります → ＿ ） いますか 。', a: 'ふって ── いいえ 、 ふっていません 。', open: true }
      ]
    },
    {
      id: 'e14-tenki', sec: 'kaku', src: 'book', page: 104, type: 'reveal', g: '14-3', title: '天気 · Météo', lead: 'Regardez la carte de la page 104 et complétez.',
      items: [
        { q: '札幌[さっぽろ] と 仙台[せんだい] は 、 ＿', a: '雪[ゆき] が 降[ふ]っています 。', open: true },
        { q: '新潟[にいがた] は 、 雷[かみなり] が 　 鳴[な]っています 。', a: '（ donné ）', ex: true },
        { q: '東京[とうきょう] と 金沢[かなざわ] は 、 ＿', a: '曇[くも]っています 。', open: true },
        { q: '広島[ひろしま] と 福岡[ふくおか] は 、 ＿', a: '雨[あめ] が 降[ふ]っています 。', open: true }
      ],
      note: 'Les réponses dépendent des symboles de la carte : à lire sur la page du manuel.'
    },

    // ——— 漢字 ———
    { id: 'e14-k1', sec: 'kanji', src: 'book', page: 180, type: 'match', title: 'Les verbes', lead: 'Reliez le verbe et sa traduction.', big: true, pairs: [['飛びます', 'voler'], ['開けます', 'ouvrir'], ['閉めます', 'fermer'], ['売ります', 'vendre'], ['買います', 'acheter'], ['着ます', 's’habiller']] },
    {
      id: 'e14-k2', sec: 'kanji', src: 'book', page: 180, type: 'reveal', title: 'Écrivez la prononciation', lead: 'Masquez les furigana (ふりがな) avant de commencer.', plainQ: true,
      items: [
        { q: '東京[とうきょう] は 、 外国人[がいこくじん] が 　 多[おお]い です 。', a: 'とうきょう ・ がいこくじん ・ おお' }, { q: '部屋[へや] は 、 暗[くら]い です 。 電気[でんき] を つけて ください 。', a: 'へや ・ くら ・ でんき' },
        { q: '売店[ばいてん] で 　 下着[したぎ] を 　 買[か]いました 。', a: 'ばいてん ・ したぎ ・ か' }, { q: '空港[くうこう] まで 　 タクシー で 行[い]きます 。', a: 'くうこう ・ い' },
        { q: '鳥[とり] は 、 空[そら] を 　 飛[と]びます 。', a: 'とり ・ そら ・ と' }, { q: '花屋[はなや] は 、 何時[なんじ] に 　 閉[し]まります か 。', a: 'はなや ・ なんじ ・ し' },
        { q: '暑[あつ]い です 。 まど を 　 開[あ]けましょう 。', a: 'あつ ・ あ' }
      ]
    },
    { id: 'e14-k3', sec: 'kanji', src: 'book', page: 181, type: 'reveal', title: 'Écrivez en kanji', lead: 'Un élève écrit au tableau.', plainQ: true, items: [['くうこう', '空港'], ['ひこうじょう', '飛行場'], ['とうきょう', '東京'], ['とうちゃく', '到着'], ['へいてん', '閉店'], ['おくじょう', '屋上'], ['（でんしゃ）で（りょこう）をします。', '電車 ・ 旅行']].map(([q, a]) => ({ q, a })) },

    // ——— nouveaux ———
    { id: 'n14-conj', src: 'new', type: 'conj', title: 'Former la forme て', lead: 'Pièges : いく → いって, およぐ → およいで, はなす → はなして, groupe 2 sans って.' },
    {
      id: 'n14-sprint', src: 'new', type: 'quiz', title: 'Sprint : てください, ています, ましょうか', lead: 'Une phrase, un mot manquant.', shuffle: true,
      items: [
        { q: 'ちょっと 　 ＿ 　 ください 。', o: ['待[ま]って', '待[ま]ちて', '待[ま]んで', '待[ま]いて'], a: '待[ま]って', g: '14-1' },
        { q: 'タクシー を 　 ＿ 　 ください 。', o: ['呼[よ]んで', '呼[よ]って', '呼[よ]びて', '呼[よ]いて'], a: '呼[よ]んで', g: '14-1' },
        { q: '空港[くうこう] へ 　 ＿ 　 ください 。', o: ['行[い]って', '行[い]いて', '行[い]きて', '行[い]んで'], a: '行[い]って', g: '14-1', why: 'Exception : いく → いって.' },
        { q: 'もう少[すこ]し 　 ゆっくり 　 ＿ 　 ください 。', o: ['話[はな]して', '話[はな]いて', '話[はな]って', '話[はな]んで'], a: '話[はな]して', g: '14-1' },
        { q: '海[うみ] で 　 ＿ 　 ください 。', o: ['泳[およ]いで', '泳[およ]いて', '泳[およ]んで', '泳[およ]って'], a: '泳[およ]いで', g: '14-1' },
        { q: 'パスポート を 　 ＿ 　 ください 。', o: ['見[み]せて', '見[み]せって', '見[み]して', '見[み]せんで'], a: '見[み]せて', g: '14-1' },
        { q: '今[いま] 　 雨[あめ] が 　 ＿ 。', o: ['降[ふ]っています', '降[ふ]りています', '降[ふ]んでいます', '降[ふ]りましょうか'], a: '降[ふ]っています', g: '14-3' },
        { q: '荷物[にもつ] を 　 ＿ 。 … はい 、 お願[ねが]いします 。', o: ['持[も]ちましょうか', '持[も]ってください', '持[も]っています', '持[も]ちませんか'], a: '持[も]ちましょうか', g: '14-4' },
        { q: 'いいえ 、 ＿ 。 （ refus poli d’une offre ）', o: ['けっこうです', 'ちがいます', 'いいですね', 'わかりました'], a: 'けっこうです', g: '14-4' }
      ]
    },
    { id: 'n14-vocab', src: 'new', type: 'gen', gen: 'vocab', title: 'Que veut dire ce mot ?', lead: 'Mots de la leçon tirés au hasard.' }
  ],

  kanji: [
    { k: '旅', bu: '方', kun: 'たび', on: 'リョ', fr: 'voyage', ex: [['旅行[りょこう]', 'voyage'], ['旅館[りょかん]', 'ryokan']] },
    { k: '京', bu: '亠', kun: '', on: 'キョウ・ケイ', fr: 'capitale', ex: [['東京[とうきょう]', 'Tokyo'], ['京都[きょうと]', 'Kyoto']] },
    { k: '空', bu: '穴', kun: 'そら・あ(く)', on: 'クウ', fr: 'ciel ; vide', ex: [['空港[くうこう]', 'aéroport'], ['青空[あおぞら]', 'ciel bleu']] },
    { k: '港', bu: '氵', kun: 'みなと', on: 'コウ', fr: 'port', ex: [['空港[くうこう]', 'aéroport']] },
    { k: '飛', bu: '飛', kun: 'と(ぶ)', on: 'ヒ', fr: 'voler (dans les airs)', ex: [['飛行機[ひこうき]', 'avion'], ['飛行場[ひこうじょう]', 'aérodrome']] },
    { k: '開', bu: '門', kun: 'あ(ける)・ひら(く)', on: 'カイ', fr: 'ouvrir', ant: '閉', ex: [['開店[かいてん]', 'ouverture d’un magasin']] },
    { k: '閉', bu: '門', kun: 'し(める)・と(じる)', on: 'ヘイ', fr: 'fermer', ant: '開', ex: [['閉店[へいてん]', 'fermeture d’un magasin']] },
    { k: '売', bu: '士', kun: 'う(る)', on: 'バイ', fr: 'vendre', ant: '買', ex: [['売店[ばいてん]', 'kiosque']] },
    { k: '買', bu: '貝', kun: 'か(う)', on: 'バイ', fr: 'acheter', ant: '売', ex: [['買[か]い物[もの]', 'courses']] },
    { k: '着', bu: '目', kun: 'き(る)・つ(く)', on: 'チャク', fr: 'porter ; arriver', ex: [['下着[したぎ]', 'sous-vêtement'], ['到着[とうちゃく]', 'arrivée']] },
    { k: '電', bu: '雨', kun: '', on: 'デン', fr: 'électricité', ex: [['電車[でんしゃ]', 'train'], ['電気[でんき]', 'électricité']] },
    { k: '店', bu: '广', kun: 'みせ', on: 'テン', fr: 'magasin', ex: [['売店[ばいてん]', 'kiosque'], ['閉店[へいてん]', 'fermeture']] },
    { k: '屋', bu: '尸', kun: 'や', on: 'オク', fr: 'boutique ; toit', ex: [['花屋[はなや]', 'fleuriste'], ['屋上[おくじょう]', 'toit-terrasse']] }
  ],
  kanjiVerbs: []
};
})();
