# 🐟 Tubes de Couleurs

Jeu éducatif de tri de couleurs pour les enfants, inspiré du casse-tête « ball sort puzzle ».
Videz et remplissez les tubes jusqu'à ce que chaque tube ne contienne qu'une seule couleur !

Aucune dépendance, aucun build : du HTML, du CSS et du JavaScript purs. Le jeu est une
PWA installable qui fonctionne hors ligne.

## 🎮 Les 3 modes de jeu

| Mode | Âge | Règles |
|---|---|---|
| 🍼 **Bébé** | 3–5 ans | Guidé : annulation illimitée, tube vide supplémentaire, indice automatique après 25 s, confettis et auto-complétion des derniers coups. Limité aux 10 premiers niveaux. |
| 🐟 **Aventure** | 6–8 ans | Classique : 3 annulations, combos 🔥 après 3 bons coups de suite, thèmes narratifs, mascotte poisson. 20 niveaux. |
| 🏆 **Champion** | 9–10 ans | Compétitif : 1 seule annulation, pas d'indice, chrono ⏱ et meilleur score par niveau. |

## 🌍 Les 5 mondes

Les 20 niveaux sont regroupés en 5 univers thématiques (4 niveaux chacun),
débloqués progressivement. Le décor du jeu et la carte suivent le monde courant :

🌱 Jardin des Couleurs · 🌊 Océan Magique · 🌳 Forêt Enchantée · 💎 Royaume des Cristaux · 🌌 Galaxie des Couleurs

## ✨ Fonctionnalités

- 20 niveaux progressifs (2 à 9 couleurs, tubes de 4 à 5 cases), répartis en 5 mondes
- Écran d’accueil animé et carte des mondes avec progression et déblocage par univers
- Collection de 20 trésors (4 par monde), découverts en terminant les niveaux
- Pièces et trophées de progression (Bronze → Platine) + badges, dans l’espace parents
- Analyse des performances et conseils personnalisés, coach adaptatif et niveau conseillé
- **Niveaux garantis résolubles** : chaque grille est générée puis validée par un
  solveur interne avant d'être proposée (aucun niveau impossible)
- Carte de progression visuelle : niveaux débloqués, terminés et étoiles gagnées
- Espace parents avec profils locaux et statistiques par mode
- Collection de 8 badges qui récompensent les progrès et les niveaux terminés
- Défis spéciaux : défi précision avec limite de coups, défi mémoire sans indice et défi courage sans annulation
- Coach pédagogique : les indices expliquent l’intérêt du déplacement proposé
- Retours encourageants après un tube complété, un tube libéré ou un coup invalide
- Compétences mises en avant : observation, regroupement, anticipation et gestion de l’espace
- Nouveau badge annoncé dans l’écran de victoire lorsqu’un objectif est atteint
- Profils et progression conservés séparément sur l’appareil utilisé
- Export / import de la sauvegarde (JSON) pour transférer entre appareils
- Interface responsive recalculée au redimensionnement et à la rotation
- Accès aux niveaux verrouillés empêché jusqu’à la réussite du niveau précédent
- Étoiles ⭐ par niveau selon le nombre de coups
- Indice 💡 intelligent (suggère un coup utile : compléter un tube, libérer de la place…)
- Détection de blocage avec bannière d'aide
- Accessibilité : formes distinctes superposées aux couleurs (daltoniens), navigation clavier
  (Tab / Entrée / Espace) et libellés ARIA sur chaque tube
- Sons générés en Web Audio (aucun fichier son), bouton muet
- Sauvegarde de la progression **par mode** dans le navigateur (localStorage)
- PWA : installable sur mobile et bureau, jouable hors ligne

## 🚀 Jouer

En ligne : activer GitHub Pages sur la branche principale
(*Settings → Pages → Deploy from branch*), puis ouvrir
`https://mtatiotugnoua.github.io/tubes-de-couleurs/`.

En local : ouvrir simplement `index.html` dans un navigateur, ou servir le dossier :

```bash
python3 -m http.server 8000
# puis http://localhost:8000
```

## 📁 Structure

```
index.html         Page du jeu et interface
style.css          Styles et animations
progress-map.css   Carte de progression et styles associés
level-generator.js Générateur de niveaux garantis résolubles (+ solveur)
game.js            Logique du jeu (niveaux, règles, sons, sauvegarde)
sw.js              Service worker (cache hors ligne)
manifest.json      Manifeste PWA
icon-192.png / icon-512.png   Icônes de l'application
tests/             Tests automatisés (Node, sans dépendance)
```

## 🧪 Tests

Vérification automatisée de la solvabilité, sans navigateur ni dépendance :

```bash
node tests/solvable.test.js
```

Le harnais génère des centaines de grilles pour chacun des 20 niveaux et prouve,
avec le solveur, que toutes sont résolubles (et que couleurs/compteurs sont corrects).

## 🛠️ Technologies

HTML5 · CSS3 · JavaScript (ES2020, sans framework) · Service Worker API ·
Web Audio API · localStorage
