/* Leçon 13 — 比較 COMPARAISON (Manuel débutant II, p.76-92 ; kanji p.174-177) */
(function () {
const V = window.dictAdd([
  // 語彙 p.80-81
  { k: '頭[あたま]がいい', r: 'あたまがいい', fr: 'intelligent', c: 'expression', alt: ['頭がいい'] },
  { k: '当[あ]たる', r: 'あたる', fr: 'toucher, atteindre ; gagner (à la loterie)', c: 'verbe', grp: 1 },
  { k: '降[ふ]る', r: 'ふる', fr: 'tomber (pluie, neige)', c: 'verbe', grp: 1, alt: ['ふる'] },
  { k: 'お化[ば]け屋敷[やしき]', r: 'おばけやしき', fr: 'maison hantée (attraction)', c: 'lieu', alt: ['おばけやしき'] },
  { k: '観覧車[かんらんしゃ]', r: 'かんらんしゃ', fr: 'grande roue', c: 'nom', alt: ['かんらん車'] },
  { k: '季節[きせつ]', r: 'きせつ', fr: 'saison', c: 'nom' },
  { k: '宮殿[きゅうでん]', r: 'きゅうでん', fr: 'palais', c: 'lieu' },
  { k: 'クーラー', r: 'クーラー', fr: 'climatiseur', c: 'objet' },
  { k: '怖[こわ]い', r: 'こわい', fr: 'effrayant ; avoir peur', c: 'adjectif', at: 'i' },
  { k: 'サービス', r: 'サービス', fr: 'service', c: 'nom' },
  { k: '砂漠[さばく]', r: 'さばく', fr: 'désert', c: 'lieu' },
  { k: '丈夫[じょうぶ]', r: 'じょうぶ（な）', fr: 'solide, robuste', c: 'adjectif', at: 'na', alt: ['じょうぶ'] },
  { k: 'スイカ割[わ]り', r: 'スイカわり', fr: 'jeu de la pastèque à casser', c: 'nom', alt: ['スイカわり'] },
  { k: '世界[せかい]', r: 'せかい', fr: 'monde', c: 'nom' },
  { k: '選手[せんしゅ]', r: 'せんしゅ', fr: 'joueur, athlète', c: 'personne' },
  { k: '宝[たから]くじ', r: 'たからくじ', fr: 'loterie nationale', c: 'nom' },
  { k: '月[つき]', r: 'つき', fr: 'mois ; lune', c: 'nom' },
  { k: '出[で]かける', r: 'でかける', fr: 'sortir', c: 'verbe', grp: 2 },
  { k: '塔[とう]', r: 'とう', fr: 'tour', c: 'lieu' },
  { k: '扉[とびら]', r: 'とびら', fr: 'porte', c: 'objet', alt: ['とびら'] },
  { k: '泊[と]まる', r: 'とまる', fr: 'loger, passer la nuit', c: 'verbe', grp: 1 },
  { k: '眠[ねむ]い', r: 'ねむい', fr: 'avoir sommeil', c: 'adjectif', at: 'i', alt: ['ねむい'] },
  { k: '年[ねん]', r: 'ねん', fr: 'année', c: 'nom' },
  { k: '場所[ばしょ]', r: 'ばしょ', fr: 'lieu, endroit', c: 'nom' },
  { k: 'バチカン市国[しこく]', r: 'バチカンしこく', fr: 'Vatican', c: 'lieu' },
  { k: '話[はな]す', r: 'はなす', fr: 'parler', c: 'verbe', grp: 1 },
  { k: '祭[まつ]り', r: 'まつり', fr: 'fête, festival', c: 'nom', alt: ['まつり'] },
  { k: '満員[まんいん]', r: 'まんいん', fr: 'bondé, complet', c: 'nom' },
  { k: '名所[めいしょ]', r: 'めいしょ', fr: 'lieu célèbre', c: 'lieu' },
  { k: '物[もの]', r: 'もの', fr: 'chose, objet', c: 'nom' },
  { k: 'モンブラン', r: 'モンブラン', fr: 'mont Blanc', c: 'lieu' },
  { k: '遊園地[ゆうえんち]', r: 'ゆうえんち', fr: 'parc d’attractions', c: 'lieu' },
  { k: '夕方[ゆうがた]', r: 'ゆうがた', fr: 'fin d’après-midi, début de soirée', c: 'temps' },
  { k: 'ヨーロッパ', r: 'ヨーロッパ', fr: 'Europe', c: 'lieu' }
], 13);
window.dictAdd([
  { k: 'より', r: 'より', fr: 'que (comparaison)', c: 'particule', g: '13-1' },
  { k: 'ほう', r: 'ほう', fr: 'côté (～のほうが : plutôt…)', c: 'nom', g: '13-1' },
  { k: 'どちら', r: 'どちら', fr: 'lequel des deux ?', c: 'interrogatif', g: '13-1', alt: ['どっち'] },
  { k: '同[おな]じぐらい', r: 'おなじぐらい', fr: 'à peu près pareil', c: 'expression', g: '13-1' },
  { k: 'いちばん', r: 'いちばん', fr: 'le plus', c: 'adverbe', g: '13-2', alt: ['一番'] },
  { k: 'だけ', r: 'だけ', fr: 'seulement', c: 'particule', g: '13-7' },
  { k: 'そう', r: '～そう', fr: 'avoir l’air (suffixe)', c: 'suffixe', g: '13-5' },
  { k: '日比谷公園[ひびやこうえん]', r: 'ひびやこうえん', fr: 'parc de Hibiya', c: 'lieu' },
  { k: 'ビールまつり', r: 'ビールまつり', fr: 'fête de la bière', c: 'nom' },
  { k: '地下鉄[ちかてつ]', r: 'ちかてつ', fr: 'métro', c: 'nom' },
  { k: 'など', r: 'など', fr: 'etc., par exemple', c: 'particule' },
  { k: 'おととし', r: 'おととし', fr: 'il y a deux ans', c: 'temps' },
  { k: '毎年[まいとし]', r: 'まいとし', fr: 'chaque année', c: 'temps' },
  { k: '東京[とうきょう]タワー', r: 'とうきょうタワー', fr: 'tour de Tokyo', c: 'lieu' },
  { k: '北海道[ほっかいどう]', r: 'ほっかいどう', fr: 'Hokkaidō', c: 'lieu' },
  { k: 'ロンドン', r: 'ロンドン', fr: 'Londres', c: 'lieu' },
  { k: 'ベルサイユ宮殿[きゅうでん]', r: 'ベルサイユきゅうでん', fr: 'château de Versailles', c: 'lieu' },
  { k: 'セーヌ川[がわ]', r: 'セーヌがわ', fr: 'la Seine', c: 'lieu' },
  { k: 'ロワール川[がわ]', r: 'ロワールがわ', fr: 'la Loire', c: 'lieu' },
  { k: 'じてんしゃ', r: 'じてんしゃ', fr: 'vélo', c: 'nom', alt: ['自転車'] },
  { k: 'タクシー', r: 'タクシー', fr: 'taxi', c: 'nom' },
  { k: 'ひこうき', r: 'ひこうき', fr: 'avion', c: 'nom', alt: ['飛行機'] },
  { k: 'ナイル川[がわ]', r: 'ナイルがわ', fr: 'le Nil', c: 'lieu' },
  { k: 'インド', r: 'インド', fr: 'Inde', c: 'pays' },
  { k: 'サハラ砂漠[さばく]', r: 'サハラさばく', fr: 'Sahara', c: 'lieu' },
  { k: 'カスピ海[かい]', r: 'カスピかい', fr: 'mer Caspienne', c: 'lieu' },
  { k: '牛[うし]', r: 'うし', fr: 'vache, bœuf', c: 'animal' },
  { k: '電車[でんしゃ]', r: 'でんしゃ', fr: 'train', c: 'nom' },
  { k: '乗[の]る', r: 'のる', fr: 'monter (dans un véhicule)', c: 'verbe', grp: 1 },
  { k: 'うれしい', r: 'うれしい', fr: 'content, heureux', c: 'adjectif', at: 'i' },
  { k: 'いかがですか', r: 'いかがですか', fr: 'que diriez-vous de… ? (très poli)', c: 'expression' },
  { k: '人生[じんせい]', r: 'じんせい', fr: 'la vie', c: 'nom' },
  { k: '英語[えいご]', r: 'えいご', fr: 'anglais', c: 'langue' },
  { k: '三日[みっか]', r: 'みっか', fr: 'trois jours', c: 'temps' },
  { k: '先月[せんげつ]', r: 'せんげつ', fr: 'le mois dernier', c: 'temps' }
], 13);

window.COURSE[13] = {
  n: 13, color: '#009a44', bg: '#d5ead7', bookNo: 2, book: 'Manuel débutant II', photo: 'l13-photo', photoCap: '日光の地蔵群、栃木県［にっこうのじぞうぐん、とちぎけん］ · Statues de Jizō à Nikkō, Tochigi', pageRange: [76, 92], kanjiPages: [174, 177], vocabPage: 80,
  title: '冬[ふゆ]より 　 夏[なつ]のほうが 　 好[す]き です 。',
  theme: '比較[ひかく]', themeFr: 'Comparaison',
  objective: 'ある 物[もの]を 他[ほか]の 物[もの]と 比較[ひかく]する 。 自分[じぶん]の 好[この]みを 説明[せつめい]する 。',
  objectiveFr: 'Comparer une chose avec une autre. Expliquer ses préférences.',
  pages: 'Manuel débutant II, p.76-92',
  verbs: ['飲む', '行く', '買う', '話す', '乗る', '泊まる', '当たる', '帰る', '食べる', '見る', '出かける', '来る', 'する'],
  conjForms: ['dict', 'masu', 'tai', 'takunai'], conjFiche: '13-4',
  duel: ['conj', 'sprint', 'vocab'],
  kanjiTitle: '１３課 観光 · p.174-177',
  wordFiche: { 'より': '13-1', 'ほう': '13-1', 'どちら': '13-1', 'いちばん': '13-2', 'だけ': '13-7', 'で': '13-2' },
  vocab: V,

  structures: [
    { pat: 'NOM1 と NOM2 と どちらが ADJ ですか。', ex: 'エッフェルとう と 　 東京[とうきょう]タワー と 　 どちら が 高[たか]い です か 。', g: '13-1' },
    { pat: 'NOM1／NOM2 のほうが ADJ です。／ 同じぐらいです。', ex: '東京[とうきょう]タワー の ほう が 　 高[たか]い です 。 ／ 同[おな]じぐらい です 。', g: '13-1' },
    { pat: 'NOM で 何／いつ／どこ／だれ が いちばん ADJ ですか。', ex: '日本[にほん] で 　 どこ が 　 いちばん 寒[さむ]い です か 。 … 北海道[ほっかいどう] です 。', g: '13-2' },
    { pat: 'NOM1 で いちばん ADJ ＋ NOM2 は 何 ですか。', ex: '世界[せかい] で 　 いちばん 小[ちい]さい 国[くに] は 　 どこ です か 。 … バチカン市国[しこく] です 。', g: '13-3' },
    { pat: 'VERBE［ます］たいです／たくないです。', ex: '私[わたし] は 　 旅行[りょこう] に 　 行[い]きたいです 。', g: '13-4' },
    { pat: 'ADJ ＋ そうです ／ そうな ＋ NOM', ex: 'グレゴリー さん は 　 いつも 　 いそがしそうです 。', g: '13-5' },
    { pat: '～だけ', ex: '私[わたし] は 、 青[あお]い ペン だけ 　 使[つか]います 。', g: '13-7' }
  ],

  texts: [
    {
      id: 'kaiwa', label: '会話[かいわ]', fr: 'Conversation', page: 78,
      title: '１３課 　 冬[ふゆ]より 夏[なつ]のほうが 　 好[す]き です 。',
      roles: ['グレゴリー', 'ヤン'],
      lines: [
        ['グレゴリー', '昨日[きのう] は 、 あつかったです ね 。 私[わたし] は 、 夕方[ゆうがた] まで 　 うち に いました=いる 。', 'Il faisait chaud hier. Je suis resté à la maison jusqu’au soir.'],
        ['グレゴリー', 'ヤン さん 、 元気[げんき]そう 　 です ね 。', 'Vous avez l’air en forme, Yan.'],
        ['ヤン', 'ええ 、 とても 元気[げんき] です 。 昨日[きのう] は 、 日比谷公園[ひびやこうえん] の ビールまつり に 　 行[い]きました=行く 。', 'Oui, très. Hier, je suis allé à la fête de la bière du parc de Hibiya.'],
        ['ヤン', '夕方[ゆうがた] 、 雨[あめ] が 少[すこ]し ふりました=降る が 、 にぎやかで 楽[たの]しかったです よ 。', 'Il a un peu plu le soir, mais c’était animé et amusant.'],
        ['グレゴリー', 'そうですか 。 それ は よかったですね 。 私[わたし] は 、 うち で 本[ほん] を 読[よ]みました=読む 。 それから テレビ を 見[み]ました=見る 。', 'Tant mieux. Moi, j’ai lu à la maison. Puis j’ai regardé la télévision.'],
        ['ヤン', '日本[にほん] の 夏[なつ] は 　 むしあつい です が 、 私[わたし] は 、 季節[きせつ] で 　 夏[なつ] が いちばん 好[す]き です 。 グレゴリー さん は 。', 'L’été japonais est lourd, mais c’est ma saison préférée. Et vous, Grégory ?'],
        ['グレゴリー', '私[わたし] は 、 春[はる] も 　 夏[なつ] も 　 秋[あき] も 　 冬[ふゆ] も 　 好[す]き です が 、 日本[にほん] の 夏[なつ] だけ は 　 ちょっと … 。', 'Moi, j’aime le printemps, l’été, l’automne et l’hiver, mais l’été japonais… pas trop.'],
        ['グレゴリー', 'ヨーロッパ の 夏[なつ] の ほう が 　 好[す]き です 。', 'Je préfère l’été européen.'],
        ['ヤン', 'そうですね 。 日本[にほん] は 、 外[そと] は とても あつい です が 、 地下鉄[ちかてつ] や デパート など 、 建物[たてもの] の 中[なか] は 　 とても 寒[さむ]い です ね 。', 'C’est vrai. Au Japon, il fait très chaud dehors, mais dans les bâtiments, le métro, les grands magasins, il fait très froid.'],
        ['グレゴリー', 'ええ 、 地下鉄[ちかてつ] は 、 いつも 満員[まんいん] で 、 クーラー が とても 強[つよ]い です ね 。', 'Oui, le métro est toujours bondé et la climatisation est très forte.'],
        ['ヤン', '私[わたし] は 　 おととし 　 日本[にほん] に 来[き]ました=来る 。 それから 、 毎年[まいとし] 　 夏[なつ] に 　 海[うみ] で 　 スイカわり を 　 します=する 。', 'Je suis arrivé au Japon il y a deux ans. Depuis, chaque été, je joue à la pastèque à la mer.'],
        ['ヤン', 'グレゴリー さん 、 今度[こんど] いっしょに 　 スイカわり を しに 　 海[うみ] へ 　 行[い]きませんか=行く 。 とても 楽[たの]しい です よ 。', 'Grégory, on va à la mer jouer à la pastèque la prochaine fois ? C’est très amusant.'],
        ['グレゴリー', 'いいですねえ 。 行[い]きましょう=行く 。', 'Bonne idée. Allons-y.']
      ],
      questions: [
        { q: 'ヤン さん は 、 昨日[きのう] 、 どこ で 、 何[なに] を しました=する か 。', a: '日比谷公園[ひびやこうえん] の ビールまつり に 　 行[い]きました=行く 。' },
        { q: 'グレゴリー さん は 、 ヨーロッパ の 夏[なつ] と 日本[にほん] の 夏[なつ] と 　 どちら が 好[す]き です か 。', a: 'ヨーロッパ の 夏[なつ] の ほう が 　 好[す]き です 。' },
        { q: 'ヤン さん と グレゴリー さん は 、 何[なに] を いっしょに します=する か 。', a: '海[うみ] で 　 スイカわり を 　 します=する 。' }
      ]
    },
    {
      id: 'y1', label: '遊園地', fr: 'Le parc d’attractions', page: 89, trNote: true,
      title: '遊園地[ゆうえんち]', roles: [],
      lines: [
        ['', '先月[せんげつ] 、 セシル さん と 　 遊園地[ゆうえんち] へ 　 行[い]きました=行く 。', 'Le mois dernier, je suis allé au parc d’attractions avec Cécile.'],
        ['', '怖[こわ]そう でした が 、 おばけやしき に 　 入[はい]りました=入る 。 でも 、 あまり 　 怖[こわ]くなかったです 。', 'Ça avait l’air effrayant, mais nous sommes entrés dans la maison hantée. Finalement, ce n’était pas très effrayant.'],
        ['', 'それから 、 世界[せかい] で 　 いちばん 　 高[たか]い 　 かんらん車[しゃ] に 　 乗[の]りました=乗る 。', 'Ensuite, nous sommes montés dans la plus haute grande roue du monde.'],
        ['', '私[わたし] は 、 高[たか]い ところ が 　 きらい です 。 おばけやしき より 、 かんらん車[しゃ] の ほう が 　 怖[こわ]かったです 。', 'Je n’aime pas les hauteurs. La grande roue m’a fait plus peur que la maison hantée.'],
        ['', 'かんらん車[しゃ] の 中[なか] は 、 二人[ふたり] だけ 　 でした 。', 'Nous n’étions que deux dans la cabine.'],
        ['', '怖[こわ]かったです が 、 かんらん車[しゃ] から の 　 景色[けしき] は 、 とても きれい でした 。', 'J’ai eu peur, mais la vue depuis la grande roue était très belle.'],
        ['', '遊園地[ゆうえんち] は 、 とても 楽[たの]しかったです 。 また 　 行[い]きたいです 。', 'Le parc d’attractions, c’était très amusant. J’ai envie d’y retourner.']
      ],
      questions: [
        { q: 'あなた の 好[す]きな 場所[ばしょ] は どこ です か 。 どんな ところ です か 。', a: '（ réponse personnelle ）' }
      ]
    }
  ],

  fiches: [
    {
      id: '13-1', num: '❶', book: 85, title: 'NOM1 と NOM2 と どちらが ADJ ですか。 · ～のほうが',
      body: ['Pour faire comparer ou choisir entre deux éléments : <b>どちら</b> (familier : <b>どっち</b>), quel que soit le type (objet, lieu, personne, moment).', 'Réponse : (NOM <b>より</b>) NOM <b>のほうが</b> ADJ です.', 'Si c’est presque pareil : <b>同じぐらい</b>（好き）です.'],
      ex: [['みかん と 　 りんご と 　 どちら が 　 好[す]き です か 。', 'Laquelle préférez-vous, la mandarine ou la pomme ?'], ['（ みかん より ） りんご の ほう が 　 好[す]き です 。', 'Je préfère la pomme (à la mandarine).'], ['同[おな]じぐらい 好[す]き です 。', 'J’aime autant les deux.']]
    },
    {
      id: '13-2', num: '❷', book: 86, title: 'NOM で 何が いちばん ADJ ですか。 (superlatif)',
      body: ['<b>で</b> délimite la catégorie (au moins trois éléments). L’interrogatif dépend de ce qu’on cherche : 何, どこ, だれ, いつ.', 'Avec un démonstratif (この中で) : <b>どれ</b>.'],
      ex: [['日本料理[にほんりょうり] で 　 何[なに] が 　 いちばん 高[たか]い です か 。', 'Parmi les plats japonais, lequel est le plus cher ?'], ['クラス で 　 だれ が 　 いちばん 大[おお]きい です か 。', 'Qui est le plus grand de la classe ?'], ['一年[いちねん] で 　 いつ が 　 いちばん 忙[いそが]しい です か 。', 'Quand êtes-vous le plus occupé dans l’année ?']]
    },
    { id: '13-3', num: '❸', book: 86, title: 'N1 で いちばん ADJ ＋ N2 は 何／いつ／どこ／だれ ですか。', body: ['Même idée de classement, mais « le plus ADJ + N2 » devient le thème. N1 précise le cadre (pays, famille…), N2 la catégorie.'], ex: [['一年[いちねん] で 　 いちばん 忙[いそが]しい 月[つき] は 　 いつ です か 。', 'Quel est le mois le plus chargé de l’année ?'], ['日本[にほん] で 　 いちばん 高[たか]い 料理[りょうり] は 　 何[なん] です か 。', 'Quel est le plat le plus cher du Japon ?']] },
    {
      id: '13-4', num: '❹', book: 87, title: 'VERBE たいです。／ VERBE たくないです。',
      body: ['Désir de faire : radical en ます + <b>たいです</b> ; négatif <b>たくないです</b>.', 'を peut devenir が pour insister sur l’objet.', 'Pour proposer quelque chose à quelqu’un, on ne dit pas ～たいですか : on dit ～ませんか, ～はどうですか ou, plus poli, <b>～はいかがですか</b>.'],
      ex: [['新[あたら]しい ネクタイ を 　 買[か]いたいです 。', 'Je veux acheter une nouvelle cravate.'], ['魚[さかな] を 　 食[た]べたくないです 。', 'Je ne veux pas manger de poisson.'], ['コーヒー は 　 いかがですか 。', 'Un café ?']]
    },
    {
      id: '13-5', num: '❺', book: 87, title: 'ADJECTIF そう',
      body: ['Impression tirée de ce qu’on voit ou entend : « avoir l’air ».', 'い-adj : on enlève い (おいしい → おいしそう). Irrégulier : いい → <b>よさそう</b>.', 'な-adj : sans な (べんり → べんりそう).', 'Sert aussi pour les sentiments d’autrui : うれしそうです.'],
      ex: [['この ケーキ は 　 おいしそうです 。', 'Ce gâteau a l’air bon.'], ['この けいたい電話[でんわ] は 　 べんりそうです 。', 'Ce téléphone a l’air pratique.'], ['セシル さん は 　 うれしそうです 。', 'Cécile a l’air heureuse.']]
    },
    { id: '13-6', num: '❻', book: 88, title: 'ADJECTIF ＋ そうな ＋ NOM', body: ['Devant un nom, そう devient <b>そうな</b>.'], ex: [['これ は 　 おいしそうな ケーキ です 。', 'C’est un gâteau qui a l’air bon.'], ['これ は 　 べんりそうな けいたい電話[でんわ] です 。', 'C’est un téléphone qui a l’air pratique.']] },
    { id: '13-7', num: '❼', book: 88, title: '～だけ', body: ['<b>だけ</b> : « seulement », après un nom ou un nombre.'], ex: [['田中[たなか] さん は 　 日曜日[にちようび] だけ 　 朝[あさ]ご飯[はん] を 食[た]べます=食べる 。', 'M. Tanaka ne prend un petit déjeuner que le dimanche.'], ['今年[ことし] の 　 バカンス は 　 三日[みっか] だけ 　 です 。', 'Cette année, les vacances ne durent que trois jours.']] }
  ],

  vocabGroups: [['all', 'Vocabulaire (p.80-81)', e => V.includes(e.base)]],

  exercises: [
    { id: 'e13-syll', src: 'book', page: 81, type: 'match', title: 'Reliez les syllabes', lead: 'Touchez un début de mot, puis sa fin.', pairs: [['せか', 'い'], ['きせ', 'つ'], ['さば', 'く'], ['せん', 'しゅ'], ['とび', 'ら'], ['めい', 'しょ']] },
    { id: 'e13-ortho', src: 'book', page: 81, type: 'reveal', title: 'Corrigez l’orthographe', lead: 'Chaque mot contient une faute.', items: [['ユーロップ', 'ヨーロッパ'], ['かんれんしゃ', 'かんらんしゃ'], ['きょうでん', 'きゅうでん'], ['さはく', 'さばく'], ['クーラ', 'クーラー']].map(([q, a]) => ({ q, a })) },
    { id: 'e13-grille', src: 'book', page: 81, type: 'reveal', title: 'Retrouvez les mots dans la grille', lead: 'Ouvrez la page pour voir la grille.', plainQ: true, items: [['loto', 'たからくじ'], ['fête', 'まつり'], ['solide', 'じょうぶ'], ['lune', 'つき'], ['lieu', 'ばしょ'], ['soirée', 'ゆうがた'], ['monde', 'せかい'], ['avoir sommeil', 'ねむい'], ['saison', 'きせつ'], ['année', 'ねん'], ['tour', 'とう'], ['palais', 'きゅうでん'], ['porte', 'とびら']].map(([q, a]) => ({ q, a })) },
    {
      id: 'e13-dochira', src: 'book', page: 82, type: 'reveal', g: '13-1', title: 'どちらが ADJECTIF ですか', lead: 'Posez la question et répondez avec のほうが.',
      items: [
        { q: '夏[なつ] ・ 冬[ふゆ] ／ さむい', a: '夏[なつ] と 冬[ふゆ] と 　 どちら が 　 さむい です か 。 ── （ 夏[なつ] より ） 冬[ふゆ] の ほう が 　 さむい です 。', ex: true },
        { q: 'ロンドン ・ パリ ／ 広[ひろ]い', a: 'ロンドン と パリ と 　 どちら が 広[ひろ]い です か 。 ── ロンドン の ほう が 　 広[ひろ]い です 。' },
        { q: 'ジー さん ・ ビアンカ さん ／ 背[せ] が 高[たか]い', a: 'ジー さん と ビアンカ さん と 　 どちら が 背[せ] が 高[たか]い です か 。 ── … さん の ほう が 　 高[たか]い です 。', open: true },
        { q: '{５月|ごがつ} ・ {６月|ろくがつ} ／ あつい', a: '{５月|ごがつ} と {６月|ろくがつ} と 　 どちら が あつい です か 。 ── {６月|ろくがつ} の ほう が 　 あつい です 。' },
        { q: 'ルーブル美術館[びじゅつかん] ・ ベルサイユ宮殿[きゅうでん] ／ 古[ふる]い', a: '… ルーブル美術館[びじゅつかん] の ほう が 　 古[ふる]い です 。' },
        { q: 'セーヌ川[がわ] ・ ロワール川[がわ] ／ 長[なが]い', a: '… ロワール川[がわ] の ほう が 　 長[なが]い です 。' },
        { q: 'じてんしゃ ・ タクシー ／ はやい', a: '… タクシー の ほう が 　 はやい です 。' }
      ],
      note: 'Réponses factuelles : Londres 1 572 km² contre 105 km² pour Paris intra-muros ; la Loire 1 006 km contre 777 km pour la Seine ; le Louvre (forteresse du XIIe siècle) est plus ancien que Versailles (XVIIe).'
    },
    {
      id: 'e13-ichiban', src: 'book', page: 82, type: 'reveal', g: '13-2', title: '（の中）で 何／どこ／だれ が いちばん', lead: 'Réponses en partie personnelles.',
      items: [
        { q: '乗[の]り物[もの] ・ 何[なに] ・ 好[す]き', a: '乗[の]り物[もの] の 中[なか] で 、 何[なに] が いちばん 好[す]き です か 。 ── ひこうき が 　 いちばん 好[す]き です 。', ex: true },
        { q: 'ドイツ ・ スイス ・ イタリア ・ どこ ・ 近[ちか]い', a: 'ドイツ と スイス と イタリア で 　 どこ が 　 いちばん 近[ちか]い です か 。', open: true },
        { q: '日本料理[にほんりょうり] ・ 何[なに] ・ きらい', a: '日本料理[にほんりょうり] で 　 何[なに] が 　 いちばん きらい です か 。', open: true },
        { q: 'フランス の サッカー選手[せんしゅ] ・ だれ ・ 有名[ゆうめい]', a: 'フランス の サッカー選手[せんしゅ] で 　 だれ が 　 いちばん 有名[ゆうめい] です か 。', open: true },
        { q: 'スポーツ ・ 何[なに] ・ とくい', a: 'スポーツ で 　 何[なに] が 　 いちばん とくい です か 。', open: true },
        { q: 'そうじ ・ せんたく ・ 料理[りょうり] ・ 何[なに] ・ 好[す]き', a: 'そうじ と せんたく と 料理[りょうり] で 　 何[なに] が 　 いちばん 好[す]き です か 。', open: true },
        { q: '映画[えいが] ・ 何[なに] ・ おもしろい', a: '映画[えいが] で 　 何[なに] が 　 いちばん おもしろい です か 。', open: true }
      ]
    },
    {
      id: 'e13-ichiban2', src: 'book', page: 83, type: 'reveal', g: '13-3', title: 'N1 で いちばん ADJ ＋ N2 は', lead: 'Posez la question et répondez.',
      items: [
        { q: '世界[せかい] ・ 長[なが]い 川[かわ] ／ ナイル川[がわ]', a: '世界[せかい] で 　 いちばん 長[なが]い 川[かわ] は 、 どこ です か 。 ── ナイル川[がわ] です 。', ex: true },
        { q: 'ブラジル ・ あつい 月[つき] ／ {１月|いちがつ}', a: 'ブラジル で 　 いちばん あつい 月[つき] は 　 いつ です か 。 ── {１月|いちがつ} です 。' },
        { q: '日本[にほん] ・ 高[たか]い 山[やま] ／ 富士山[ふじさん]', a: '日本[にほん] で 　 いちばん 高[たか]い 山[やま] は 　 どこ です か 。 ── 富士山[ふじさん] です 。' },
        { q: 'クラス ・ 歌[うた] が 上手[じょうず]な 学生[がくせい] ／ ジー さん', a: 'クラス で 　 いちばん 歌[うた] が 上手[じょうず]な 学生[がくせい] は 　 だれ です か 。 ── ジー さん です 。' },
        { q: '世界[せかい] ・ 牛[うし] が 多[おお]い 国[くに] ／ インド', a: '世界[せかい] で 　 いちばん 牛[うし] が 多[おお]い 国[くに] は 　 どこ です か 。 ── インド です 。' },
        { q: '世界[せかい] ・ 大[おお]きい 砂漠[さばく] ／ サハラ砂漠[さばく]', a: '世界[せかい] で 　 いちばん 大[おお]きい 砂漠[さばく] は 　 どこ です か 。 ── サハラ砂漠[さばく] です 。' },
        { q: '世界[せかい] ・ 大[おお]きい 湖[みずうみ] ／ カスピ海[かい]', a: '世界[せかい] で 　 いちばん 大[おお]きい 湖[みずうみ] は 　 どこ です か 。 ── カスピ海[かい] です 。' }
      ]
    },
    {
      id: 'e13-tai', src: 'book', page: 83, type: 'reveal', g: '13-4', title: 'たいです／たくないです', lead: 'Transformez en désir.',
      items: [
        { q: '日曜日[にちようび] 、 映画[えいが] を 見[み]ます 。', a: '日曜日[にちようび] 、 映画[えいが] を 見[み]たいです 。', ex: true },
        { q: 'きらいな 物[もの] は 食[た]べません 。', a: 'きらいな 物[もの] は 食[た]べたくないです 。', ex: true },
        { q: 'すし を 　 食[た]べます 。', a: 'すし を 　 食[た]べたいです 。' },
        { q: '京都[きょうと] へ 　 行[い]きます 。', a: '京都[きょうと] へ 　 行[い]きたいです 。' },
        { q: '日本語[にほんご] を 　 話[はな]します 。', a: '日本語[にほんご] を 　 話[はな]したいです 。' },
        { q: '満員[まんいん] 電車[でんしゃ] に 　 乗[の]りません 。', a: '満員[まんいん] 電車[でんしゃ] に 　 乗[の]りたくないです 。' },
        { q: '寒[さむ]い 日[ひ] 、 出[で]かけません 。', a: '寒[さむ]い 日[ひ] 、 出[で]かけたくないです 。' },
        { q: 'サービス が 　 わるい ホテル に 　 泊[と]まりません 。', a: 'サービス が 　 わるい ホテル に 　 泊[と]まりたくないです 。' }
      ]
    },
    {
      id: 'e13-sou', src: 'book', page: 84, type: 'reveal', g: '13-5', title: 'ADJ ＋ そうです ／ そうな ＋ NOM', lead: 'Q : avec そう ; A : selon l’indication.',
      items: [
        { q: 'かばん ・ 重[おも]い ／ ええ 、 とても', a: 'その かばん 、 重[おも]そうですね 。 ／ 重[おも]そうな かばん ですね 。 ── ええ 、 とても 重[おも]い です よ 。', ex: true },
        { q: '時計[とけい] ・ 高[たか]い ／ いいえ', a: 'その 時計[とけい] 、 高[たか]そうですね 。 ── いいえ 、 高[たか]くない です よ 。', ex: true },
        { q: 'とびら ・ じょうぶ ／ ええ 、 とても', a: 'その とびら 、 じょうぶそうですね 。 ／ じょうぶそうな とびら ですね 。 ── ええ 、 とても じょうぶ です よ 。' },
        { q: '犬[いぬ] ・ 頭[あたま] が いい ／ いいえ 、 あまり', a: 'その 犬[いぬ] 、 頭[あたま] が よさそうですね 。 ── いいえ 、 あまり よくない です よ 。' },
        { q: 'ケーキ ・ おいしい ／ ええ', a: 'その ケーキ 、 おいしそうですね 。 ── ええ 、 おいしい です よ 。' },
        { q: '仕事[しごと] ・ 忙[いそが]しい ／ いいえ 、 あまり', a: 'その 仕事[しごと] 、 忙[いそが]しそうですね 。 ── いいえ 、 あまり 忙[いそが]しくない です よ 。' },
        { q: 'けいたい電話[でんわ] ・ べんり ／ ええ 、 とても', a: 'その けいたい電話[でんわ] 、 べんりそうですね 。 ── ええ 、 とても べんり です よ 。' },
        { q: '日本語[にほんご] の 授業[じゅぎょう] ・ むずかしい ／ いいえ 、 ぜんぜん', a: '日本語[にほんご] の 授業[じゅぎょう] 、 むずかしそうですね 。 ── いいえ 、 ぜんぜん むずかしくない です よ 。' }
      ]
    },
    {
      id: 'e13-kaku', sec: 'kaku', src: 'book', page: 91, type: 'reveal', g: '13-1', title: 'Écrivons : comparaisons', lead: 'Écrivez la question et la réponse.',
      items: [
        { q: 'スペイン ／ フランス ／ 広[ひろ]い', a: 'スペイン と フランス と 　 どちら が 広[ひろ]い です か 。 ── フランス の ほう が 　 広[ひろ]い です 。' },
        { q: '富士山[ふじさん] ／ モンブラン ／ 高[たか]い', a: '富士山[ふじさん] と モンブラン と 　 どちら が 高[たか]い です か 。 ── モンブラン の ほう が 　 高[たか]い です 。' },
        { q: '英語[えいご] ／ 日本語[にほんご] ／ とくい', a: '英語[えいご] と 日本語[にほんご] と 　 どちら が とくい です か 。 ── … の ほう が 　 とくい です 。', open: true },
        { q: 'テニス ／ サッカー ／ 好[す]き', a: 'テニス と サッカー と 　 どちら が 好[す]き です か 。 ── … の ほう が 　 好[す]き です 。', open: true },
        { q: '今[いま] 、 何[なに] が 　 食[た]べたいです か 。', a: 'すし が 　 食[た]べたいです 。', open: true },
        { q: '宝[たから]くじ に 　 当[あ]たりました 。 何[なに] を 　 したいです か 。', a: '世界[せかい] を 　 旅行[りょこう] したいです 。', open: true },
        { q: '納豆[なっとう] は 　 いかがですか 。', a: 'すみません 、 納豆[なっとう] は ちょっと … 。', open: true },
        { q: 'おばけやしき へ 　 行[い]きませんか 。', a: 'いいですね 。 行[い]きましょう=行く 。 ／ 怖[こわ]いです から 、 ちょっと … 。', open: true }
      ],
      note: 'France métropolitaine 543 940 km², Espagne 505 990 km² ; mont Blanc 4 806 m, mont Fuji 3 776 m.'
    },

    // ——— 漢字 ———
    { id: 'e13-k1', sec: 'kanji', src: 'book', page: 176, type: 'match', title: 'Adjectifs', lead: 'Reliez l’adjectif et sa traduction.', big: true, pairs: [['重い', 'lourd'], ['少ない', 'peu'], ['多い', 'nombreux'], ['高い', 'haut'], ['近い', 'près']] },
    {
      id: 'e13-k2', sec: 'kanji', src: 'book', page: 176, type: 'reveal', title: 'Écrivez la prononciation', lead: 'Masquez les furigana (ふりがな) avant de commencer.', plainQ: true,
      items: [
        { q: '暑[あつ]い 　 場所[ばしょ] が 　 好[す]き です 。', a: 'あつ ・ ばしょ ・ す' }, { q: 'この 近所[きんじょ] に 　 安[やす]い 　 レストラン が 　 多[おお]い です よ 。', a: 'きんじょ ・ やす ・ おお' },
        { q: 'この 国[くに] は 　 人[ひと] が 　 少[すく]ない です 。', a: 'くに ・ ひと ・ すく' }, { q: 'おばあさん が 、 重[おも]い 　 荷物[にもつ] を 　 はこんで います 。', a: 'おも' },
        { q: '父[ちち] の 　 会社[かいしゃ] を 　 見学[けんがく] します 。', a: 'かいしゃ ・ けんがく' }, { q: '世界[せかい] で 　 一番[いちばん] 　 高[たか]い 　 山[やま] は 、 どこ です か 。', a: 'せかい ・ たか ・ やま' },
        { q: '料理[りょうり] の 　 味[あじ] は 、 どう です か 。', a: 'りょうり ・ あじ' }
      ]
    },
    { id: 'e13-k3', sec: 'kanji', src: 'book', page: 177, type: 'reveal', title: 'Écrivez en kanji', lead: 'Un élève écrit au tableau.', plainQ: true, items: [['せかい', '世界'], ['がいこく', '外国'], ['たいじゅう', '体重'], ['あんしん', '安心'], ['ばしょ', '場所'], ['いみ', '意味']].map(([q, a]) => ({ q, a })) },

    // ——— nouveaux ———
    { id: 'n13-conj', src: 'new', type: 'conj', title: 'Former ～たいです／～たくないです', lead: 'Radical en ます + たい.' },
    {
      id: 'n13-sprint', src: 'new', type: 'quiz', title: 'Sprint : comparaison, superlatif, そう, だけ', lead: 'Une phrase, un mot manquant.', shuffle: true,
      items: [
        { q: '夏[なつ] と 冬[ふゆ] と 　 ＿ が 　 好[す]き です か 。', o: ['どちら', 'どれ', 'どこ', 'なに'], a: 'どちら', g: '13-1' },
        { q: '冬[ふゆ] ＿ 　 夏[なつ] の ほう が 　 好[す]き です 。', o: ['より', 'ほう', 'で', 'が'], a: 'より', g: '13-1' },
        { q: '冬[ふゆ] より 　 夏[なつ] の ＿ が 　 好[す]き です 。', o: ['ほう', 'より', 'だけ', 'いちばん'], a: 'ほう', g: '13-1' },
        { q: '季節[きせつ] ＿ 　 何[なに] が 　 いちばん 好[す]き です か 。', o: ['で', 'に', 'と', 'が'], a: 'で', g: '13-2' },
        { q: 'クラス で 　 ＿ が 　 いちばん ハンサム です か 。', o: ['だれ', 'なに', 'どこ', 'いつ'], a: 'だれ', g: '13-2' },
        { q: '一年[いちねん] で 　 ＿ が 　 いちばん 暑[あつ]い です か 。', o: ['いつ', 'どこ', 'だれ', 'どれ'], a: 'いつ', g: '13-2' },
        { q: 'この ケーキ は 　 ＿ 。', o: ['おいしそうです', 'おいしいそうです', 'おいしそうなです', 'おいしくそうです'], a: 'おいしそうです', g: '13-5' },
        { q: 'その 犬[いぬ] 、 頭[あたま] が 　 ＿ ですね 。', o: ['よさそう', 'いいそう', 'いそう', 'よそう'], a: 'よさそう', g: '13-5', why: 'いい → よさそう.' },
        { q: '＿ 　 ケーキ です ね 。', o: ['おいしそうな', 'おいしそう', 'おいしいそうな', 'おいしそうの'], a: 'おいしそうな', g: '13-6' },
        { q: '私[わたし] は 、 青[あお]い ペン ＿ 　 使[つか]います 。', o: ['だけ', 'より', 'ほう', 'も'], a: 'だけ', g: '13-7' },
        { q: '京都[きょうと] へ 　 ＿ 。', o: ['行[い]きたいです', '行[い]くたいです', '行[い]きたです', '行[い]ったいです'], a: '行[い]きたいです', g: '13-4' }
      ]
    },
    { id: 'n13-vocab', src: 'new', type: 'gen', gen: 'vocab', title: 'Que veut dire ce mot ?', lead: 'Mots de la leçon tirés au hasard.' }
  ],

  kanji: [
    { k: '近', bu: '辶', kun: 'ちか(い)', on: 'キン', fr: 'proche', ex: [['近所[きんじょ]', 'voisinage'], ['最近[さいきん]', 'récemment']] },
    { k: '国', bu: '囗', kun: 'くに', on: 'コク', fr: 'pays', ex: [['外国[がいこく]', 'pays étranger'], ['中国[ちゅうごく]', 'Chine']] },
    { k: '高', bu: '高', kun: 'たか(い)', on: 'コウ', fr: 'haut, cher', ex: [['高校[こうこう]', 'lycée']] },
    { k: '多', bu: '夕', kun: 'おお(い)', on: 'タ', fr: 'nombreux', ant: '少', ex: [['多分[たぶん]', 'probablement']] },
    { k: '少', bu: '小', kun: 'すく(ない)・すこ(し)', on: 'ショウ', fr: 'peu', ant: '多', ex: [['少年[しょうねん]', 'garçon']] },
    { k: '重', bu: '里', kun: 'おも(い)', on: 'ジュウ', fr: 'lourd', ex: [['体重[たいじゅう]', 'poids (du corps)']] },
    { k: '安', bu: '宀', kun: 'やす(い)', on: 'アン', fr: 'bon marché ; tranquille', ex: [['安心[あんしん]', 'tranquillité d’esprit']] },
    { k: '世', bu: '一', kun: 'よ', on: 'セ・セイ', fr: 'monde, génération', ex: [['世界[せかい]', 'monde']] },
    { k: '界', bu: '田', kun: '', on: 'カイ', fr: 'monde, limite', ex: [['世界[せかい]', 'monde']] },
    { k: '場', bu: '土', kun: 'ば', on: 'ジョウ', fr: 'lieu', ex: [['場所[ばしょ]', 'lieu'], ['会場[かいじょう]', 'salle']] },
    { k: '所', bu: '戸', kun: 'ところ', on: 'ショ', fr: 'endroit', ex: [['名所[めいしょ]', 'lieu célèbre'], ['近所[きんじょ]', 'voisinage']] },
    { k: '見', bu: '見', kun: 'み(る)', on: 'ケン', fr: 'voir', ex: [['見学[けんがく]', 'visite d’étude']] },
    { k: '味', bu: '口', kun: 'あじ', on: 'ミ', fr: 'goût', ex: [['意味[いみ]', 'sens'], ['趣味[しゅみ]', 'loisir']] }
  ],
  kanjiVerbs: []
};
})();
