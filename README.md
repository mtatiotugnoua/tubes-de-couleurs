# 🐟 Tubes de Couleurs

Jeu éducatif de tri de couleurs pour les enfants, inspiré du casse-tête « ball sort puzzle ».
Videz et remplissez les tubes jusqu'à ce que chaque tube ne contienne qu'une seule couleur !

Aucune dépendance, aucun build : du HTML, du CSS et du JavaScript purs. Le jeu est une
**PWA** installable qui fonctionne hors ligne.

🔗 En ligne : <https://mtatiotugnoua.github.io/tubes-de-couleurs/>

## 🎮 Les 3 modes de jeu

| Mode | Âge | Règles |
|---|---|---|
| 🍼 **Bébé** | 3–5 ans | Guidé : annulation illimitée, tube vide supplémentaire, indice automatique, confettis et auto-complétion des derniers coups. Limité aux 10 premiers niveaux. |
| 🐟 **Aventure** | 6–8 ans | Classique : 3 annulations, combos 🔥, thèmes narratifs, mascotte poisson. 20 niveaux. |
| 🏆 **Champion** | 9–10 ans | Compétitif : 1 seule annulation, pas d'indice, chrono ⏱ et meilleur score par niveau. |

## 🌍 Les 5 mondes

Les 20 niveaux sont regroupés en 5 univers thématiques (4 niveaux chacun), débloqués
progressivement. Le décor du jeu et la carte des mondes suivent le monde en cours :

🌱 Jardin des Couleurs · 🌊 Océan Magique · 🌳 Forêt Enchantée · 💎 Royaume des Cristaux · 🌌 Galaxie des Couleurs

## ✨ Fonctionnalités

**Jeu & progression**
- 20 niveaux progressifs (2 à 9 couleurs, tubes de 4 à 5 cases), **garantis résolubles**
- Carte des mondes : progression, étoiles et déblocage par univers, **niveau conseillé** mis en avant
- Étoiles ⭐ par niveau selon le nombre de coups ; détection de blocage avec bannière d'aide
- Indice 💡 intelligent, annulation, auto-complétion fiable en mode Bébé

**Récompenses**
- Collection de **20 trésors** (4 par monde), découverts en terminant les niveaux
- **Pièces** et **trophées** de progression (Débutant → Platine) + collection de **12 badges**

**Accompagnement**
- Coach pédagogique adaptatif (observation, regroupement, anticipation, gestion de l'espace)
- **Analyse des performances** et conseils personnalisés dans l'espace parents
- Espace parents : profils locaux, statistiques par mode, **export / import** de la sauvegarde (JSON)

**Confort & accessibilité**
- Réglages ⚙️ : sons, animations (mode calme) et contraste élevé, mémorisés
- Formes distinctes superposées aux couleurs (daltoniens), navigation clavier et piège de focus dans les fenêtres
- Interface responsive (recalculée au redimensionnement et à la rotation), zone sûre pour écrans à encoche
- Respect de `prefers-reduced-motion`
- Sons générés en Web Audio (aucun fichier son)
- Sauvegarde **par profil et par mode** dans le navigateur (localStorage)
- PWA installable, jouable hors ligne

## 🚀 Jouer

En ligne : activer GitHub Pages sur la branche principale (*Settings → Pages → Deploy from branch*),
puis ouvrir l'URL ci-dessus.

En local : ouvrir `index.html`, ou servir le dossier :

```bash
python3 -m http.server 8000
# puis http://localhost:8000
```

## 📁 Structure

```
index.html           Page du jeu et interface (overlays : mode, carte, défis, parents, trésors, réglages, victoire)
style.css            Styles de base, tubes, animations, mode calme, contraste
progress-map.css     Carte des mondes
parent-dashboard.css Espace parents, récompenses, analyse
achievements.css     Badges
learning-coach.css   Coach pédagogique
challenges.css       Défis spéciaux
treasures.css        Collection de trésors
settings.css         Réglages
level-generator.js   Générateur de niveaux garantis résolubles (+ solveur)
game.js              Logique du jeu (modes, mondes, règles, sons, sauvegarde, gamification, analyse)
sw.js                Service worker (cache hors ligne)
manifest.json        Manifeste PWA
icon-192.png / icon-512.png   Icônes de l'application
tests/               Tests automatisés (Node, sans dépendance)
```

## 🧪 Tests

Vérification automatisée de la solvabilité, sans navigateur ni dépendance :

```bash
node tests/solvable.test.js
```

Le harnais génère des centaines de grilles pour chacun des 20 niveaux et prouve, avec le
solveur, que toutes sont résolubles (couleurs et compteurs corrects), puis vérifie que les
solutions renvoyées mènent bien à la victoire.

Contrôle syntaxique : `node --check game.js level-generator.js sw.js`.

## ♿ Accessibilité

- Chaque couleur porte une **forme distincte** (daltonisme), en plus de la couleur.
- Navigation complète au **clavier** (Tab / Entrée / Espace), libellés ARIA sur les tubes et les fenêtres.
- **Piège de focus** : la tabulation reste dans la fenêtre ouverte ; `Échap` ferme les fenêtres.
- Réglages **contraste élevé** et **mode calme** (animations désactivées), en plus du respect de `prefers-reduced-motion`.

## 🛠️ Technologies

HTML5 · CSS3 · JavaScript (ES2020, sans framework) · Service Worker API · Web Audio API · localStorage

## 📜 Journal des versions

- **Phase 1 — Fiabilisation** : générateur de niveaux garantis résolubles, auto-complétion Bébé fiabilisée, responsive dynamique, accessibilité des fenêtres, export/import de sauvegarde.
- **Phase 2 — Expérience visuelle** : 5 mondes, carte des mondes, décor et badge par monde, écran d'accueil animé.
- **Phase 3 — Trésors** : collection de 20 trésors thématiques, révélés à la victoire.
- **Phase 4 — Gamification** : pièces, trophées de progression, badges supplémentaires.
- **Phase 5 — Intelligence pédagogique** : analyse des performances, recommandations, coach adaptatif.
- **Phase 6 — Expérience premium** : réglages (sons, animations, contraste), accessibilité renforcée, mobile, documentation.
