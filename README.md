# Yutaka Kokuban 豊か黒板

Le manuel **豊かな日本語 (Yutaka Nihongo)** au tableau interactif : application web pour les écrans de classe (format 16:9, stylet et tactile), destinée aux professeurs de l'école.

**Contenu actuel :** les 19 leçons des deux manuels débutant : leçons 0 à 7 (livre I) et 8 à 18 (livre II), avec les pages du manuel, les kanji des parties 読み・書き編 et des exercices nouveaux.

Les réponses lues sur des dessins sont marquées « à valider avec la classe » ; les réponses libres sont marquées comme telles.

Pour chaque leçon, l'application suit l'ordre du manuel : 構造の鍵 → 会話 → 語彙 → 練習 → 文法 → 読む・話す → 書く → 漢字, et ajoute des jeux (遊び).

## Fonctions

- Textes cliquables : dictionnaire, furigana, audio (synthèse vocale), jeu de rôle.
- Exercices du manuel affichés à côté de leurs illustrations, avec réponses révélées au toucher.
- Nouveaux exercices générés : conjugueur, horloge, あります／います, auxiliaires numéraux, scène des positions.
- Fiches de grammaire, accessibles depuis chaque exercice.
- Tracé des kanji au stylet, avec contrôle de l'ordre et du sens des traits.
- Pages originales du manuel, en simple ou double page, annotables au stylet.
- Outils de classe :
  - duel sur écran coupé en deux ;
  - karuta ;
  - tirage au sort d'un élève ;
  - minuteur ;
  - scores 紅組／白組 ;
  - annotation au stylet ;
  - diagnostic de l'écran.

## Structure

| Chemin | Rôle |
|---|---|
| `index.html` | application assemblée, servie telle quelle (ne pas modifier à la main) |
| `src/data.js` | dictionnaire, liste des leçons, leçon 7, fonction `dictAdd` |
| `src/l0.js` … `src/l18.js` | une leçon par fichier (assemblées dans l'ordre numérique par `tools/build.py`) |
| `src/app.js` | moteur d'affichage |
| `src/style.css` | charte (couleurs et organisation du manuel) |
| `src/img/` | illustrations extraites du manuel (intégrées à `index.html`) |
| `src/kvg.json` | tracés des kanji (KanjiVG) |
| `pages/` | pages du manuel, chargées par la visionneuse |
| `tools/build.py` | génère `index.html` à partir de `src/` |

Après toute modification dans `src/` :

```
python3 tools/build.py
```

## Déploiement (GitHub Pages)

Dans *Settings → Pages* : source « Deploy from a branch », branche `main`, dossier `/ (root)`. Le fichier `.nojekyll` désactive le traitement Jekyll.

## Ajouter une leçon

Créer `src/lN.js` sur le modèle de `src/l8.js`, avec :

- le vocabulaire (`DICT`) ;
- `COURSE[N]` : textes, fiches, exercices, kanji ;
- la couleur du chapitre et ses pages.

Ajouter ensuite le fichier à la liste de `tools/build.py`, puis les pages du manuel dans `pages/` sous la forme `p<livre>-<page>.jpg`.

## Droits

- Contenu, illustrations et pages du manuel : © YUTAKA France-Japon Management, éditeur du manuel. Reproduits avec l'accord de l'école.
- Tracés des kanji : [KanjiVG](http://kanjivg.tagaini.net), © Ulrich Apel, licence CC BY-SA 3.0. Le fichier `src/kvg.json` reste sous cette licence.
- Polices : Google Fonts (licence SIL Open Font), équivalents libres des polices du manuel.
