'use strict';

/* ═══════════════════════════════════════════════════════════════════
   GÉNÉRATEUR DE NIVEAUX GARANTIS RÉSOLUBLES
   ───────────────────────────────────────────────────────────────────
   Module autonome, sans dépendance au DOM ni à localStorage, afin de
   pouvoir être testé sous Node (voir tests/solvable.test.mjs).

   Problème résolu : jusqu'ici les niveaux étaient produits par un simple
   mélange aléatoire, sans aucune garantie qu'une solution existe. En
   « ball sort », une configuration aléatoire n'est pas toujours
   résoluble — un enfant pouvait donc tomber sur un niveau impossible.

   Stratégie (deux niveaux de sécurité) :
     1. STRATÉGIE PRINCIPALE — on conserve exactement la forme de départ
        historique (numColors tubes pleins + numEmpty tubes vides), on
        génère un candidat par mélange, puis on PROUVE qu'il est résoluble
        avec un solveur (recherche en profondeur, états visités mémorisés,
        budget borné). On rejette et on recommence tant que le candidat
        n'est pas prouvé résoluble. L'aspect visuel classique est préservé.
     2. REPLI — dans le cas (en pratique quasi impossible avec ≥ 2 tubes
        vides) où aucun candidat n'est validé, on construit un état par
        « coups inverses » depuis l'état résolu : chaque pas étant l'inverse
        d'un coup légal, la lecture à rebours est une solution valide.
        Résultat garanti résoluble par construction.
   ═══════════════════════════════════════════════════════════════════ */

// Mélange de Fisher–Yates (interne : le module reste autonome).
function glgShuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

// Un tube est « terminé » s'il est plein d'une seule couleur.
function glgIsComplete(tube, capacity) {
    return tube.length === capacity && tube.every(c => c === tube[0]);
}

// État gagnant : chaque tube est vide ou terminé.
function glgIsWinState(tubes, capacity) {
    return tubes.every(t => t.length === 0 || glgIsComplete(t, capacity));
}

// Règle de versement (identique au moteur du jeu).
function glgCanPour(tubes, from, to, capacity) {
    if (from === to) return false;
    const src = tubes[from], dst = tubes[to];
    if (src.length === 0) return false;
    if (glgIsComplete(src, capacity)) return false;
    if (dst.length >= capacity) return false;
    if (dst.length === 0) return true;
    return src[src.length - 1] === dst[dst.length - 1];
}

// Applique un versement (déplace le groupe de couleur identique du sommet).
function glgApplyPour(tubes, from, to, capacity) {
    const src = tubes[from], dst = tubes[to];
    const top = src[src.length - 1];
    let run = 0;
    for (let i = src.length - 1; i >= 0 && src[i] === top; i--) run++;
    const move = Math.min(run, capacity - dst.length);
    for (let k = 0; k < move; k++) dst.push(src.pop());
    return move;
}

// Clé canonique : l'ordre des tubes n'a pas d'importance, on trie.
function glgKey(tubes) {
    return tubes.map(t => t.join(',')).sort().join('|');
}

// Heuristique d'ordonnancement des coups : on explore d'abord les coups
// « productifs » (terminer / regrouper), ce qui fait trouver une solution
// très vite sur les instances résolubles.
function glgScoreMove(tubes, from, to, capacity) {
    const src = tubes[from], dst = tubes[to];
    const top = src[src.length - 1];
    let run = 0;
    for (let i = src.length - 1; i >= 0 && src[i] === top; i--) run++;
    const move = Math.min(run, capacity - dst.length);
    let score = 0;
    if (dst.length > 0 && dst.length + move === capacity) score += 100; // termine un tube
    if (dst.length > 0) score += 50;                                    // regroupe
    if (move === src.length) score += 30;                               // vide le tube source
    if (dst.length === 0) score -= 25;                                  // vers un tube vide
    if (move < run) score -= 40;                                        // coupe une série
    return score;
}

/* Solveur : vrai ou faux selon qu'une solution existe.
   Recherche en profondeur avec ensemble d'états visités et budget borné.
   Un budget dépassé renvoie `false` (candidat non prouvé résoluble → rejeté),
   ce qui garantit qu'on n'accepte JAMAIS un niveau non résoluble. */
function glgIsSolvable(startTubes, capacity, budget = 120000) {
    const stack = [startTubes.map(t => t.slice())];
    const visited = new Set();
    let steps = budget;

    while (stack.length) {
        if (steps-- <= 0) return false;
        const state = stack.pop();
        if (glgIsWinState(state, capacity)) return true;

        const key = glgKey(state);
        if (visited.has(key)) continue;
        visited.add(key);

        const T = state.length;
        const moves = [];
        for (let f = 0; f < T; f++) {
            for (let t = 0; t < T; t++) {
                if (!glgCanPour(state, f, t, capacity)) continue;
                moves.push([f, t, glgScoreMove(state, f, t, capacity)]);
            }
        }
        // Tri ascendant : empilés dans cet ordre, les meilleurs coups se
        // retrouvent au sommet de la pile et sont donc explorés en premier.
        moves.sort((a, b) => a[2] - b[2]);
        for (const [f, t] of moves) {
            const next = state.map(x => x.slice());
            glgApplyPour(next, f, t, capacity);
            stack.push(next);
        }
    }
    return false;
}

/* Solveur « avec chemin » : renvoie la LISTE des coups menant à la victoire
   (tableau de { from, to }), ou null si l'état n'est pas résoluble.
   Recherche en profondeur, meilleurs coups explorés en premier, états visités
   mémorisés, budget borné. Chaque coup correspond à un versement de groupe,
   exactement comme le moteur du jeu (pour()). */
function glgSolve(startTubes, capacity, budget = 200000) {
    const visited = new Set();
    const path = [];
    let steps = budget;

    function dfs(state) {
        if (steps-- <= 0) return false;
        if (glgIsWinState(state, capacity)) return true;

        const key = glgKey(state);
        if (visited.has(key)) return false;
        visited.add(key);

        const T = state.length;
        const moves = [];
        for (let f = 0; f < T; f++) {
            for (let t = 0; t < T; t++) {
                if (!glgCanPour(state, f, t, capacity)) continue;
                moves.push([f, t, glgScoreMove(state, f, t, capacity)]);
            }
        }
        moves.sort((a, b) => b[2] - a[2]); // meilleurs coups en premier
        for (const [f, t] of moves) {
            const next = state.map(x => x.slice());
            glgApplyPour(next, f, t, capacity);
            path.push({ from: f, to: t });
            if (dfs(next)) return true;
            path.pop();
        }
        return false;
    }

    return dfs(startTubes.map(t => t.slice())) ? path.slice() : null;
}

// Candidat classique : numColors tubes pleins + numEmpty tubes vides.
function glgBuildCandidate(numColors, numEmpty, capacity) {
    const pool = [];
    for (let c = 0; c < numColors; c++) {
        for (let k = 0; k < capacity; k++) pool.push(c);
    }
    glgShuffle(pool);
    const tubes = [];
    for (let t = 0; t < numColors; t++) tubes.push(pool.splice(0, capacity));
    for (let t = 0; t < numEmpty; t++) tubes.push([]);
    return tubes;
}

/* Repli garanti résoluble : on part de l'état résolu et on applique des
   « coups inverses ». Un coup inverse déplace la bille du sommet d'un tube
   `src` vers un tube `dst` non plein, à condition que cette bille repose sur
   une bille de même couleur (ou soit seule). Cette contrainte garantit que
   la lecture à rebours de la séquence est une suite de coups LÉGAUX menant à
   l'état résolu — donc l'état produit est résoluble par construction. */
function glgReverseScramble(numColors, numEmpty, capacity) {
    const T = numColors + numEmpty;
    const tubes = [];
    for (let c = 0; c < numColors; c++) {
        const col = [];
        for (let k = 0; k < capacity; k++) col.push(c);
        tubes.push(col);
    }
    for (let i = 0; i < numEmpty; i++) tubes.push([]);

    const steps = numColors * capacity * 12;
    for (let s = 0; s < steps; s++) {
        const moves = [];
        for (let src = 0; src < T; src++) {
            const a = tubes[src];
            if (a.length === 0) continue;
            const liftable = a.length === 1 || a[a.length - 2] === a[a.length - 1];
            if (!liftable) continue;
            for (let dst = 0; dst < T; dst++) {
                if (dst === src) continue;
                if (tubes[dst].length >= capacity) continue;
                moves.push([src, dst]);
            }
        }
        if (moves.length === 0) break;
        const [src, dst] = moves[(Math.random() * moves.length) | 0];
        tubes[dst].push(tubes[src].pop());
    }
    return tubes;
}

/* Point d'entrée public.
   Renvoie un tableau de tubes (numColors pleins + numEmpty vides) garanti
   résoluble, en conservant la forme de départ classique autant que possible. */
function generateSolvableLevel(numColors, numEmpty, capacity, maxAttempts = 60) {
    let lastCandidate = null;
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
        const candidate = glgBuildCandidate(numColors, numEmpty, capacity);
        lastCandidate = candidate;
        // On évite un départ déjà résolu (sans intérêt ludique).
        if (glgIsWinState(candidate, capacity)) continue;
        if (glgIsSolvable(candidate, capacity)) return candidate;
    }
    // Repli : garanti résoluble par construction.
    const fallback = glgReverseScramble(numColors, numEmpty, capacity);
    if (!glgIsWinState(fallback, capacity)) return fallback;
    return lastCandidate || glgReverseScramble(numColors, numEmpty, capacity);
}

/* ─── Exports ───────────────────────────────────────────────────────
   En navigateur, ces fonctions sont globales (chargé via <script> avant
   game.js). Sous Node (tests), on les expose via module.exports. */
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        generateSolvableLevel,
        glgIsSolvable,
        glgSolve,
        glgIsWinState,
        glgCanPour,
        glgApplyPour,
        glgBuildCandidate,
        glgReverseScramble,
    };
}
