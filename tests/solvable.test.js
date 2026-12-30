'use strict';

/* Tests automatisés (Node, sans navigateur) du générateur de niveaux.
   Lancer :  node tests/solvable.test.js
   Objectif : prouver que CHAQUE niveau généré est réellement résoluble,
   et que la forme de départ (tubes pleins + tubes vides) est préservée. */

const {
    generateSolvableLevel,
    glgIsSolvable,
    glgSolve,
    glgApplyPour,
    glgIsWinState,
} = require('../level-generator.js');

// Miroir des 20 niveaux définis dans game.js (numColors, numEmpty, capacity).
const LEVELS = [
    { numColors: 2, numEmpty: 2, capacity: 4 },
    { numColors: 3, numEmpty: 2, capacity: 4 },
    { numColors: 4, numEmpty: 2, capacity: 4 },
    { numColors: 4, numEmpty: 2, capacity: 4 },
    { numColors: 5, numEmpty: 2, capacity: 4 },
    { numColors: 5, numEmpty: 2, capacity: 4 },
    { numColors: 6, numEmpty: 2, capacity: 4 },
    { numColors: 6, numEmpty: 2, capacity: 4 },
    { numColors: 7, numEmpty: 2, capacity: 4 },
    { numColors: 7, numEmpty: 2, capacity: 4 },
    { numColors: 4, numEmpty: 2, capacity: 5 },
    { numColors: 5, numEmpty: 2, capacity: 5 },
    { numColors: 5, numEmpty: 2, capacity: 5 },
    { numColors: 6, numEmpty: 2, capacity: 5 },
    { numColors: 6, numEmpty: 2, capacity: 5 },
    { numColors: 7, numEmpty: 2, capacity: 5 },
    { numColors: 7, numEmpty: 2, capacity: 5 },
    { numColors: 8, numEmpty: 2, capacity: 5 },
    { numColors: 8, numEmpty: 2, capacity: 5 },
    { numColors: 9, numEmpty: 2, capacity: 5 },
];

const SAMPLES = 150; // niveaux générés par configuration

let failures = 0;
function assert(cond, msg) {
    if (!cond) { failures++; console.error('  ✗ ' + msg); }
}

// ── 1. Contrôles unitaires du solveur sur des cas connus ───────────
(function solverSanity() {
    console.log('1) Solveur — cas connus');
    // Déjà résolu → résoluble.
    assert(glgIsSolvable([[0, 0], [1, 1], []], 2), 'état résolu reconnu résoluble');
    // Un simple échange réalisable → résoluble.
    assert(glgIsSolvable([[0, 1], [1, 0], []], 2), 'cas simple résoluble');
    // Blocage réel : 2 couleurs, capacité 2, AUCUN tube vide, inversé → insoluble.
    assert(glgIsSolvable([[0, 1], [1, 0]], 2) === false, 'cas sans tube vide reconnu insoluble');
    console.log(failures === 0 ? '   ✓ solveur cohérent' : '   ✗ solveur incohérent');
})();

// ── 2. Solvabilité + forme sur les 20 niveaux ──────────────────────
(function solvabilityAllLevels() {
    console.log('\n2) Solvabilité des 20 niveaux (' + SAMPLES + ' tirages chacun)');
    const t0 = Date.now();
    let totalGenerated = 0;
    let worstMs = 0;

    LEVELS.forEach((lvl, idx) => {
        let levelFail = 0;
        for (let s = 0; s < SAMPLES; s++) {
            const g0 = Date.now();
            const tubes = generateSolvableLevel(lvl.numColors, lvl.numEmpty, lvl.capacity);
            const g1 = Date.now();
            worstMs = Math.max(worstMs, g1 - g0);
            totalGenerated++;

            // a) réellement résoluble
            if (!glgIsSolvable(tubes, lvl.capacity)) { levelFail++; continue; }
            // b) pas un départ déjà gagné
            if (glgIsWinState(tubes, lvl.capacity)) { levelFail++; continue; }
            // c) compteurs : chaque couleur présente exactement `capacity` fois
            const counts = {};
            tubes.forEach(t => t.forEach(c => { counts[c] = (counts[c] || 0) + 1; }));
            const okCounts = Object.keys(counts).length === lvl.numColors &&
                Object.values(counts).every(n => n === lvl.capacity);
            if (!okCounts) { levelFail++; continue; }
            // d) aucun tube ne dépasse la capacité
            if (tubes.some(t => t.length > lvl.capacity)) { levelFail++; continue; }
        }
        if (levelFail > 0) {
            failures++;
            console.error(`   ✗ Niveau ${idx + 1} : ${levelFail}/${SAMPLES} tirages invalides`);
        } else {
            console.log(`   ✓ Niveau ${String(idx + 1).padStart(2)} (${lvl.numColors} couleurs, cap ${lvl.capacity}) : ${SAMPLES}/${SAMPLES} résolubles`);
        }
    });

    const dt = Date.now() - t0;
    console.log(`\n   ${totalGenerated} niveaux générés+vérifiés en ${dt} ms ` +
        `(≈ ${(dt / totalGenerated).toFixed(2)} ms/niveau, pire cas ${worstMs} ms)`);
})();

// ── 3. La solution renvoyée mène réellement à la victoire ──────────
(function solutionLeadsToWin() {
    console.log('\n3) Solveur avec chemin — la solution gagne vraiment');
    const PER_LEVEL = 40;
    let checked = 0, maxLen = 0;
    LEVELS.forEach((lvl, idx) => {
        let levelFail = 0;
        for (let s = 0; s < PER_LEVEL; s++) {
            const tubes = generateSolvableLevel(lvl.numColors, lvl.numEmpty, lvl.capacity);
            const solution = glgSolve(tubes, lvl.capacity);
            if (!solution) { levelFail++; continue; }
            maxLen = Math.max(maxLen, solution.length);
            // Rejoue la solution sur une copie et vérifie la victoire finale.
            const state = tubes.map(t => t.slice());
            for (const { from, to } of solution) glgApplyPour(state, from, to, lvl.capacity);
            if (!glgIsWinState(state, lvl.capacity)) levelFail++;
            checked++;
        }
        if (levelFail > 0) {
            failures++;
            console.error(`   ✗ Niveau ${idx + 1} : ${levelFail}/${PER_LEVEL} solutions n'aboutissent pas`);
        }
    });
    console.log(`   ✓ ${checked} solutions rejouées → victoire (coups max : ${maxLen})`);
})();

// ── Bilan ──────────────────────────────────────────────────────────
console.log('\n' + (failures === 0
    ? '✅ TOUS LES TESTS PASSENT'
    : `❌ ${failures} échec(s)`));
process.exit(failures === 0 ? 0 : 1);
