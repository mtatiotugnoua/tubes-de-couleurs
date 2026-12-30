'use strict';

// ─────────────────────────────────────────────────────────────────
//  PALETTE — 9 couleurs vives
// ─────────────────────────────────────────────────────────────────
const ALL_COLORS = [
    { name: 'rouge',  hex: '#FF4757' },
    { name: 'bleu',   hex: '#3DBEFF' },
    { name: 'vert',   hex: '#2ED573' },
    { name: 'jaune',  hex: '#FFD32A' },
    { name: 'mauve',  hex: '#B47BFF' },
    { name: 'orange', hex: '#FF7F50' },
    { name: 'rose',   hex: '#FF6B9D' },
    { name: 'cyan',   hex: '#00D2D3' },
    { name: 'lime',   hex: '#A3CB38' },
];

// Formes pour les daltoniens (superposées aux couleurs)
const COLOR_SHAPES = ['●', '■', '▲', '★', '♦', '♥', '◆', '✦', '✿'];

// Thèmes narratifs (mode Aventure)
const LEVEL_THEMES = [
    'La Lagune des Bulles',    'Le Récif Coloré',       'La Grotte des Perles',
    'Le Banc de Corail',       'La Danse des Méduses',   'La Baie Enchantée',
    'Le Jardin Marin',         'Les Profondeurs Bleues', 'Le Temple des Poissons',
    'La Grande Barrière',      "L'Abîme Mystérieux",    'La Cité Engloutie',
    'Le Vortex des Couleurs',  'La Forêt de Coraux',    'Le Labyrinthe Marin',
    'Les Étoiles de Mer',      'Le Maelstrom',           'La Chambre des Secrets',
    "L'Île des Défis",         'Le Défi Légendaire',
];

// ─────────────────────────────────────────────────────────────────
//  20 NIVEAUX
// ─────────────────────────────────────────────────────────────────
const LEVELS = [
    /* 01 */ { label: 'Niveau 1  — Découverte 🌱',       numColors: 2, numEmpty: 2, capacity: 4 },
    /* 02 */ { label: 'Niveau 2  — Débutant ⭐',          numColors: 3, numEmpty: 2, capacity: 4 },
    /* 03 */ { label: 'Niveau 3  — Débutant ⭐',          numColors: 4, numEmpty: 2, capacity: 4 },
    /* 04 */ { label: 'Niveau 4  — Apprenti ⭐⭐',        numColors: 4, numEmpty: 2, capacity: 4 },
    /* 05 */ { label: 'Niveau 5  — Apprenti ⭐⭐',        numColors: 5, numEmpty: 2, capacity: 4 },
    /* 06 */ { label: 'Niveau 6  — Facile ⭐⭐',          numColors: 5, numEmpty: 2, capacity: 4 },
    /* 07 */ { label: 'Niveau 7  — Facile ⭐⭐',          numColors: 6, numEmpty: 2, capacity: 4 },
    /* 08 */ { label: 'Niveau 8  — Intermédiaire ⭐⭐⭐', numColors: 6, numEmpty: 2, capacity: 4 },
    /* 09 */ { label: 'Niveau 9  — Intermédiaire ⭐⭐⭐', numColors: 7, numEmpty: 2, capacity: 4 },
    /* 10 */ { label: 'Niveau 10 — Avancé ⭐⭐⭐ 🎯',     numColors: 7, numEmpty: 2, capacity: 4 },
    /* 11 */ { label: 'Niveau 11 — Profond ⭐⭐⭐⭐',     numColors: 4, numEmpty: 2, capacity: 5 },
    /* 12 */ { label: 'Niveau 12 — Profond ⭐⭐⭐⭐',     numColors: 5, numEmpty: 2, capacity: 5 },
    /* 13 */ { label: 'Niveau 13 — Difficile ⭐⭐⭐⭐',   numColors: 5, numEmpty: 2, capacity: 5 },
    /* 14 */ { label: 'Niveau 14 — Difficile ⭐⭐⭐⭐',   numColors: 6, numEmpty: 2, capacity: 5 },
    /* 15 */ { label: 'Niveau 15 — Difficile ⭐⭐⭐⭐',   numColors: 6, numEmpty: 2, capacity: 5 },
    /* 16 */ { label: 'Niveau 16 — Expert ⭐⭐⭐⭐⭐',    numColors: 7, numEmpty: 2, capacity: 5 },
    /* 17 */ { label: 'Niveau 17 — Expert ⭐⭐⭐⭐⭐',    numColors: 7, numEmpty: 2, capacity: 5 },
    /* 18 */ { label: 'Niveau 18 — Maître 🔥',             numColors: 8, numEmpty: 2, capacity: 5 },
    /* 19 */ { label: 'Niveau 19 — Maître 🔥',             numColors: 8, numEmpty: 2, capacity: 5 },
    /* 20 */ { label: 'Niveau 20 — LÉGENDAIRE 💎',         numColors: 9, numEmpty: 2, capacity: 5 },
];

// ─────────────────────────────────────────────────────────────────
//  LES 5 MONDES — chaque monde regroupe 4 niveaux
// ─────────────────────────────────────────────────────────────────
const WORLDS = [
    { id: 0, emoji: '🌱', name: 'Jardin des Couleurs',  start: 0,  end: 3,
      bg: 'linear-gradient(160deg,#0f5132,#1a7a3f,#0d6e4a,#145a3a)' },
    { id: 1, emoji: '🌊', name: 'Océan Magique',        start: 4,  end: 7,
      bg: 'linear-gradient(160deg,#0a2a6e,#123d8f,#0d3b6e,#0a2060)' },
    { id: 2, emoji: '🌳', name: 'Forêt Enchantée',      start: 8,  end: 11,
      bg: 'linear-gradient(160deg,#1a4a0a,#2e6e1a,#1a5e14,#0d4a00)' },
    { id: 3, emoji: '💎', name: 'Royaume des Cristaux',  start: 12, end: 15,
      bg: 'linear-gradient(160deg,#3a1070,#5a2090,#3a1060,#2a0a60)' },
    { id: 4, emoji: '🌌', name: 'Galaxie des Couleurs',  start: 16, end: 19,
      bg: 'linear-gradient(160deg,#0a0a2e,#1a0a4e,#2a0a40,#05051e)' },
];

function worldOfLevel(index) {
    return WORLDS.find(w => index >= w.start && index <= w.end) || WORLDS[0];
}

// ─────────────────────────────────────────────────────────────────
//  TRÉSORS — un objet à collectionner par niveau (4 par monde)
//  Débloqué dès que le niveau est terminé (dans n'importe quel mode).
//  Rien de nouveau n'est stocké : la collection se déduit des niveaux
//  terminés, donc aucun risque pour les sauvegardes existantes.
// ─────────────────────────────────────────────────────────────────
const TREASURES = [
    [ // 🌱 Jardin des Couleurs
        { emoji: '🌸', name: 'Fleur de cerisier' }, { emoji: '🍀', name: 'Trèfle porte-bonheur' },
        { emoji: '🌻', name: 'Tournesol doré' },    { emoji: '🦋', name: 'Papillon arc-en-ciel' },
    ],
    [ // 🌊 Océan Magique
        { emoji: '🐚', name: 'Coquillage nacré' },  { emoji: '🐠', name: 'Poisson tropical' },
        { emoji: '🦀', name: 'Crabe des récifs' },  { emoji: '🐙', name: 'Pieuvre malicieuse' },
    ],
    [ // 🌳 Forêt Enchantée
        { emoji: '🍄', name: 'Champignon magique' },{ emoji: '🌰', name: 'Gland doré' },
        { emoji: '🦉', name: 'Hibou sage' },        { emoji: '🦌', name: 'Cerf enchanté' },
    ],
    [ // 💎 Royaume des Cristaux
        { emoji: '💠', name: 'Cristal bleu' },      { emoji: '🔮', name: 'Boule de voyance' },
        { emoji: '💎', name: 'Diamant pur' },       { emoji: '👑', name: 'Couronne royale' },
    ],
    [ // 🌌 Galaxie des Couleurs
        { emoji: '⭐', name: 'Étoile filante' },    { emoji: '🪐', name: 'Planète aux anneaux' },
        { emoji: '☄️', name: 'Comète lumineuse' },  { emoji: '🌟', name: 'Astre légendaire' },
    ],
];

function treasureForLevel(index) {
    const world = worldOfLevel(index);
    return TREASURES[world.id][index - world.start];
}

// Un niveau est « collecté » s'il est terminé dans l'un des trois modes.
function isLevelCompletedAnyMode(index) {
    const modes = loadProgress().modes || {};
    return ['baby', 'adventure', 'champion']
        .some(m => modes[m] && modes[m].levels && modes[m].levels[index]);
}

function countTreasures() {
    let earned = 0;
    for (let i = 0; i < LEVELS.length; i++) {
        if (isLevelCompletedAnyMode(i)) earned++;
    }
    return earned;
}

// ─────────────────────────────────────────────────────────────────
//  PIÈCES & TROPHÉES (Phase 4 — gamification)
//  Les pièces sont DÉRIVÉES des étoiles déjà gagnées et des défis
//  réussis : rien de nouveau n'est stocké, donc aucun risque pour les
//  sauvegardes et aucun risque de double comptage à la rejouabilité.
// ─────────────────────────────────────────────────────────────────
const COINS_PER_STAR = 10;   // par étoile de niveau (et par mode)
const COINS_PER_CHALLENGE = 15;

const TROPHIES = [
    { name: 'Débutant', emoji: '🎖️', min: 0 },
    { name: 'Bronze',   emoji: '🥉', min: 150 },
    { name: 'Argent',   emoji: '🥈', min: 400 },
    { name: 'Or',       emoji: '🥇', min: 800 },
    { name: 'Platine',  emoji: '🏆', min: 1400 },
];

// Meilleur nombre d'étoiles obtenu pour un niveau, tous modes confondus.
function maxStarsForLevel(index) {
    const modes = loadProgress().modes || {};
    let best = 0;
    ['baby', 'adventure', 'champion'].forEach(m => {
        const r = modes[m] && modes[m].levels && modes[m].levels[index];
        if (r) best = Math.max(best, r.stars || 0);
    });
    return best;
}

// Total de pièces : étoiles de chaque niveau terminé (par mode) + défis.
function computeTotalCoins() {
    const progress = loadProgress();
    const modes = progress.modes || {};
    let coins = 0;
    ['baby', 'adventure', 'champion'].forEach(m => {
        const levels = (modes[m] && modes[m].levels) || {};
        Object.keys(levels).forEach(key => {
            if (!/^\d+$/.test(key) || !levels[key]) return;
            coins += (levels[key].stars || 0) * COINS_PER_STAR;
        });
    });
    const challengeWins = Object.values(progress.challenges || {})
        .reduce((sum, item) => sum + (item.wins || 0), 0);
    coins += challengeWins * COINS_PER_CHALLENGE;
    return coins;
}

// Palier de trophée courant et palier suivant (pour la barre de progression).
function getTrophy(coins) {
    let current = TROPHIES[0], next = null;
    for (let i = 0; i < TROPHIES.length; i++) {
        if (coins >= TROPHIES[i].min) { current = TROPHIES[i]; next = TROPHIES[i + 1] || null; }
    }
    return { current, next };
}

// Un monde est « parfait » si ses 4 niveaux sont à 3 étoiles (tous modes).
function hasPerfectWorld() {
    return WORLDS.some(w => {
        for (let i = w.start; i <= w.end; i++) {
            if (maxStarsForLevel(i) < 3) return false;
        }
        return true;
    });
}

// ─────────────────────────────────────────────────────────────────
//  INTELLIGENCE PÉDAGOGIQUE (Phase 5)
//  Analyse des performances et recommandations — entièrement dérivées
//  des données déjà stockées (étoiles, meilleurs coups). Aucun nouveau
//  stockage, donc aucun risque pour les sauvegardes.
// ─────────────────────────────────────────────────────────────────
function analyzePerformance(mode) {
    const modes = loadProgress().modes || {};
    const levels = (modes[mode] && modes[mode].levels) || {};
    const total = mode === 'baby' ? 10 : LEVELS.length;
    let completed = 0, stars = 0, perfect = 0, effSum = 0, effCount = 0;
    const worldStars = {}, worldCount = {};

    for (let i = 0; i < total; i++) {
        const r = levels[i];
        if (!r) continue;
        completed++;
        stars += r.stars || 0;
        if ((r.stars || 0) === 3) perfect++;
        if (r.best) {
            const opt = getOptimalMoves(LEVELS[i]);
            effSum += Math.min(1, opt / r.best);
            effCount++;
        }
        const w = worldOfLevel(i);
        worldStars[w.id] = (worldStars[w.id] || 0) + (r.stars || 0);
        worldCount[w.id] = (worldCount[w.id] || 0) + 1;
    }

    const avgStars = completed ? stars / completed : 0;
    const efficiency = effCount ? effSum / effCount : 0;
    let strongest = null, weakest = null;
    Object.keys(worldStars).forEach(id => {
        const avg = worldStars[id] / worldCount[id];
        if (!strongest || avg > strongest.avg) strongest = { id: +id, avg };
        if (!weakest || avg < weakest.avg) weakest = { id: +id, avg };
    });
    return { total, completed, avgStars, perfect, efficiency, strongest, weakest };
}

// Recommande la prochaine étape adaptée à la progression du mode.
function getRecommendation(mode) {
    const modes = loadProgress().modes || {};
    const store = modes[mode] || { levels: {}, maxUnlocked: 0 };
    const levels = store.levels || {};
    const total = mode === 'baby' ? 10 : LEVELS.length;
    const maxUnlocked = Math.min(store.maxUnlocked || 0, total - 1);

    // 1) Premier niveau débloqué non terminé.
    for (let i = 0; i <= maxUnlocked && i < total; i++) {
        if (!levels[i]) {
            return { levelIndex: i, reason: 'new', text: 'Nouveau défi : essaie le niveau ' + (i + 1) + ' !' };
        }
    }
    // 2) Premier niveau terminé à moins de 3 étoiles, à améliorer.
    for (let i = 0; i < total; i++) {
        if (levels[i] && (levels[i].stars || 0) < 3) {
            return { levelIndex: i, reason: 'improve', text: 'Rejoue le niveau ' + (i + 1) + ' pour viser 3 étoiles ⭐' };
        }
    }
    // 3) Tout est maîtrisé.
    return { levelIndex: null, reason: 'mastered', text: 'Bravo, tout est maîtrisé dans ce mode !' };
}

// L'enfant a-t-il besoin de plus d'aide (performances récentes faibles) ?
function needsMoreHelp(mode) {
    const perf = analyzePerformance(mode);
    return perf.completed >= 2 && perf.avgStars < 1.8;
}

// Coach adapté à l'historique, affiché au démarrage d'un niveau.
function adaptiveStartCoach() {
    if (currentMode === 'champion') return; // mode compétitif : pas d'aide externe
    const record = getModeStore().levels[currentLevel];
    if (record && (record.stars || 0) < 3) {
        showCoachMessage('Objectif 3 étoiles',
            'Tu as déjà réussi ce niveau. Cette fois, essaie de le finir en moins de coups pour décrocher 3 étoiles !',
            'Optimisation');
        return;
    }
    if (needsMoreHelp(currentMode)) {
        showCoachMessage('On avance ensemble',
            'Prends ton temps : observe bien les couleurs avant de déplacer. Le bouton 💡 Indice est là si tu en as besoin.',
            'Observation');
    }
}

// ─────────────────────────────────────────────────────────────────
//  ÉTAT DU JEU (core — inchangé)
// ─────────────────────────────────────────────────────────────────
let tubes           = [];
let selectedTube    = null;
let isAnimating     = false;
let moveCount       = 0;
let currentLevel    = 0;
let currentCapacity = 4;

// ── Undo ──────────────────────────────────────────────────────────
let history      = [];
let undoCount    = 0;
let maxUndos     = 3;  // ajusté par setMode() : bébé=∞, aventure=3, champion=1

// ── Mode ──────────────────────────────────────────────────────────
let currentMode = 'adventure'; // 'baby' | 'adventure' | 'champion'
let gameStarted = false;       // vrai dès qu'un mode a été choisi (init faite)

// ── Combo (aventure) ─────────────────────────────────────────────
let streak = 0;

// Défis spéciaux : règles temporaires, sans modifier la progression classique.
let activeChallenge = null;
const CHALLENGE_TYPES = {
    precision: { title: '🎯 Défi précision', description: 'Termine le niveau en moins de coups que la limite annoncée.', maxFactor: 2.2 },
    noHint: { title: '🧠 Défi mémoire', description: 'Résous le puzzle sans utiliser d’indice.', maxFactor: null },
    noUndo: { title: '💪 Défi courage', description: 'Résous le puzzle sans annuler de déplacement.', maxFactor: null }
};

// ── Sourdine ──────────────────────────────────────────────────────
let muted = false;

// ── Réglages (Phase 6) : sons, animations, contraste élevé ────────
const SETTINGS_KEY = 'tubeColorGame_settings';
let settings = { sound: true, animations: true, highContrast: false };

function loadSettings() {
    try {
        const stored = JSON.parse(localStorage.getItem(SETTINGS_KEY));
        if (stored && typeof stored === 'object' && !Array.isArray(stored)) {
            settings = Object.assign(settings, stored);
        } else {
            // Compat : ancienne sourdine stockée dans la progression
            try { if (loadProgress().muted === true) settings.sound = false; } catch (_) {}
        }
    } catch (_) { /* valeurs par défaut */ }
    applySettings();
}

function saveSettings() {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch (_) {}
}

function applySettings() {
    muted = !settings.sound;
    document.body.classList.toggle('anim-off', !settings.animations);
    document.body.classList.toggle('high-contrast', settings.highContrast);
    const mb = _el('muteBtn');
    if (mb) mb.textContent = muted ? '🔊 Son' : '🔇 Muet';
    const ss = _el('setSound');    if (ss) ss.checked = settings.sound;
    const sa = _el('setAnim');     if (sa) sa.checked = settings.animations;
    const sc = _el('setContrast'); if (sc) sc.checked = settings.highContrast;
}

function showSettings() {
    applySettings();
    const overlay = _el('settingsOverlay');
    if (!overlay) return;
    overlay.classList.add('visible');
    overlay.setAttribute('aria-hidden', 'false');
    const first = _el('setSound');
    if (first) first.focus();
}

function hideSettings() {
    const overlay = _el('settingsOverlay');
    if (!overlay) return;
    overlay.classList.remove('visible');
    overlay.setAttribute('aria-hidden', 'true');
    const trigger = _el('openSettings');
    if (trigger) trigger.focus();
}

// ── Cache localStorage (évite un JSON.parse par sauvegarde) ──────
let _progressCache = null;

// ── Timer (champion) ─────────────────────────────────────────────
let timerInterval = null;
let timerSeconds  = 0;
let timerRunning  = false;

// ── Mascotte idle ─────────────────────────────────────────────────
let mascotIdleTimer = null;

// ─────────────────────────────────────────────────────────────────
//  WEB AUDIO — effets sonores sans fichier externe
// ─────────────────────────────────────────────────────────────────
let _audioCtx = null;

function getAudioCtx() {
    if (!_audioCtx) _audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    // Les navigateurs suspendent l'AudioContext jusqu'au premier geste utilisateur
    if (_audioCtx.state === 'suspended') _audioCtx.resume();
    return _audioCtx;
}

// Crée un couple oscillateur+gain indépendant et le connecte à la sortie.
// Chaque note a son propre gain pour éviter les conflits de scheduling.
function _note(ctx, type, freq, startT, stopT, vol) {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.value = freq;
    o.connect(g);
    g.connect(ctx.destination);
    g.gain.setValueAtTime(vol, startT);
    g.gain.exponentialRampToValueAtTime(0.001, stopT);
    o.start(startT);
    o.stop(stopT + 0.02);
}

function playSound(type) {
    if (muted) return;
    try {
        const ctx = getAudioCtx();
        const t   = ctx.currentTime;

        if (type === 'pour') {
            // Deux notes descendantes décalées — chacune son propre gain
            _note(ctx, 'sine', 500, t,        t + 0.34, 0.16);
            _note(ctx, 'sine', 410, t + 0.13, t + 0.47, 0.13);
        } else if (type === 'invalid') {
            const o = ctx.createOscillator();
            const g = ctx.createGain();
            o.type = 'sawtooth'; o.connect(g); g.connect(ctx.destination);
            o.frequency.setValueAtTime(140, t);
            o.frequency.exponentialRampToValueAtTime(80, t + 0.15);
            g.gain.setValueAtTime(0.22, t);
            g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
            o.start(t); o.stop(t + 0.20);
        } else if (type === 'complete') {
            _note(ctx, 'triangle', 880,  t,       t + 0.40, 0.20);
            _note(ctx, 'triangle', 1100, t + 0.08, t + 0.40, 0.12);
        } else if (type === 'win') {
            // Fanfare : chaque note a son propre nœud gain
            [523, 659, 784, 1047].forEach((freq, i) => {
                _note(ctx, 'triangle', freq, t + i * 0.13, t + i * 0.13 + 0.25, 0.18);
            });
        } else if (type === 'combo') {
            const o = ctx.createOscillator();
            const g = ctx.createGain();
            o.type = 'square'; o.connect(g); g.connect(ctx.destination);
            o.frequency.setValueAtTime(440, t);
            o.frequency.exponentialRampToValueAtTime(880, t + 0.25);
            g.gain.setValueAtTime(0.18, t);
            g.gain.exponentialRampToValueAtTime(0.001, t + 0.30);
            o.start(t); o.stop(t + 0.32);
        } else if (type === 'baby') {
            _note(ctx, 'sine', 1300, t, t + 0.16, 0.14);
        }
    } catch (_) { /* AudioContext non dispo → silence */ }
}

// ─────────────────────────────────────────────────────────────────
//  OPTIMAL & ÉTOILES
// ─────────────────────────────────────────────────────────────────
function getOptimalMoves(lvl) {
    return Math.ceil(lvl.numColors * lvl.capacity * 0.6);
}

function calculateStars(moves, optimal) {
    // Bébé : toujours 3 étoiles — on encourage, on ne pénalise pas
    if (currentMode === 'baby') return 3;
    // Champion : seuils stricts (3⭐ = optimal, 2⭐ = optimal×1.3, sinon 1⭐)
    if (currentMode === 'champion') {
        if (moves <= optimal)                    return 3;
        if (moves <= Math.round(optimal * 1.3))  return 2;
        return 1;
    }
    // Aventure : seuils normaux
    if (moves <= optimal)                        return 3;
    if (moves <= Math.round(optimal * 1.85))     return 2;
    return 1;
}

function starsHTML(n) {
    return '⭐'.repeat(n) + '☆'.repeat(3 - n);
}

// ─────────────────────────────────────────────────────────────────
//  LOCALSTORAGE — PROGRESSION
// ─────────────────────────────────────────────────────────────────
const LS_KEY = 'tubeColorGame_v2';

/* ─────────────────────────────────────────────────────────────────
   PROFILS ENFANTS — stockage local par profil
   ───────────────────────────────────────────────────────────────── */
const PROFILE_KEY = 'tubeColorGame_profiles_v1';
let activeProfileId = 'default';

function initializeProfiles() {
    let profiles = [];
    try { profiles = JSON.parse(localStorage.getItem(PROFILE_KEY)) || []; } catch (_) {}
    if (!Array.isArray(profiles) || profiles.length === 0) {
        profiles = [{ id: 'default', name: 'Joueur 1' }];
        try { localStorage.setItem(PROFILE_KEY, JSON.stringify(profiles)); } catch (_) {}
    }
    let active = 'default';
    try { active = localStorage.getItem(PROFILE_KEY + '_active') || 'default'; } catch (_) {}
    if (!profiles.some(profile => profile.id === active)) active = profiles[0].id;
    activeProfileId = active;
    try { localStorage.setItem(PROFILE_KEY + '_active', activeProfileId); } catch (_) {}
    return profiles;
}

function getProfiles() {
    try {
        const profiles = JSON.parse(localStorage.getItem(PROFILE_KEY));
        return Array.isArray(profiles) && profiles.length ? profiles : [{ id: 'default', name: 'Joueur 1' }];
    } catch (_) { return [{ id: 'default', name: 'Joueur 1' }]; }
}

function progressStorageKey() {
    return activeProfileId === 'default' ? LS_KEY : LS_KEY + '_' + activeProfileId;
}

function renderProfileSelector() {
    const select = _el('profileSelect');
    if (!select) return;
    select.innerHTML = '';
    getProfiles().forEach(profile => {
        const option = document.createElement('option');
        option.value = profile.id;
        option.textContent = profile.name;
        select.appendChild(option);
    });
    select.value = activeProfileId;
}

function switchProfile(profileId) {
    if (!getProfiles().some(profile => profile.id === profileId)) return;
    activeProfileId = profileId;
    try { localStorage.setItem(PROFILE_KEY + '_active', activeProfileId); } catch (_) {}
    _progressCache = null;
    const store = getModeStore();
    currentLevel = Math.min(store.maxUnlocked || 0, currentMode === 'baby' ? 9 : LEVELS.length - 1);
    initGame();
    renderProfileSelector();
    renderParentDashboard();
}

function addChildProfile() {
    const input = _el('newProfileName');
    const feedback = _el('profileFeedback');
    const name = input.value.trim().replace(/\\s+/g, ' ').slice(0, 20);
    const profiles = getProfiles();
    if (!name) { feedback.textContent = 'Saisis un prénom ou un pseudo.'; input.focus(); return; }
    if (profiles.length >= 6) { feedback.textContent = 'Maximum : 6 profils sur cet appareil.'; return; }
    const id = 'child_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
    profiles.push({ id, name });
    try { localStorage.setItem(PROFILE_KEY, JSON.stringify(profiles)); } catch (_) {}
    input.value = '';
    feedback.textContent = 'Profil créé. Tu peux maintenant le sélectionner.';
    switchProfile(id);
}

/* ─── Export / Import de sauvegarde ─────────────────────────────────
   Permet de transférer les profils et la progression entre appareils, et
   de se prémunir d'une perte de données. Tout reste local : aucun envoi. */
function exportData() {
    const feedback = _el('profileFeedback');
    try {
        const payload = {
            app: 'tubes-de-couleurs',
            version: 1,
            exportedAt: new Date().toISOString(),
            profiles: getProfiles(),
            active: activeProfileId,
            progress: {}
        };
        getProfiles().forEach(profile => {
            const key = profile.id === 'default' ? LS_KEY : LS_KEY + '_' + profile.id;
            const raw = localStorage.getItem(key);
            if (raw) payload.progress[profile.id] = raw;
        });
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'tubes-couleurs-sauvegarde.json';
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
        if (feedback) feedback.textContent = 'Sauvegarde exportée.';
    } catch (_) {
        if (feedback) feedback.textContent = "Échec de l'export.";
    }
}

function importData(file) {
    const feedback = _el('profileFeedback');
    const reader = new FileReader();
    reader.onload = () => {
        try {
            const data = JSON.parse(reader.result);
            if (!data || data.app !== 'tubes-de-couleurs' || !Array.isArray(data.profiles)) {
                throw new Error('format');
            }
            // Profils valides uniquement (id + nom), plafonnés à 6.
            const profiles = data.profiles
                .filter(p => p && typeof p.id === 'string' && typeof p.name === 'string')
                .slice(0, 6);
            if (!profiles.length) throw new Error('profiles');
            localStorage.setItem(PROFILE_KEY, JSON.stringify(profiles));

            // Progression par profil : on ne réécrit qu'un JSON objet valide.
            const progress = data.progress || {};
            Object.keys(progress).forEach(profileId => {
                try {
                    const obj = JSON.parse(progress[profileId]);
                    if (obj && typeof obj === 'object' && !Array.isArray(obj)) {
                        const key = profileId === 'default' ? LS_KEY : LS_KEY + '_' + profileId;
                        localStorage.setItem(key, JSON.stringify(obj));
                    }
                } catch (_) { /* profil ignoré si corrompu */ }
            });

            const active = profiles.some(p => p.id === data.active) ? data.active : profiles[0].id;
            localStorage.setItem(PROFILE_KEY + '_active', active);
            activeProfileId = active;
            _progressCache = null;

            initializeProfiles();
            renderProfileSelector();
            renderParentDashboard();
            const store = getModeStore();
            currentLevel = Math.min(store.maxUnlocked || 0, currentMode === 'baby' ? 9 : LEVELS.length - 1);
            initGame();
            if (feedback) feedback.textContent = 'Sauvegarde importée avec succès.';
        } catch (_) {
            if (feedback) feedback.textContent = 'Fichier de sauvegarde invalide.';
        }
    };
    reader.onerror = () => { if (feedback) feedback.textContent = 'Lecture du fichier impossible.'; };
    reader.readAsText(file);
}

function getProfileStatistics() {
    const progress = loadProgress();
    const modes = progress.modes || {};
    let completed = 0, stars = 0, bestMoves = 0, records = 0;
    const details = [];
    const labels = { baby: 'Bébé', adventure: 'Aventure', champion: 'Champion' };
    for (const mode of ['baby', 'adventure', 'champion']) {
        const store = modes[mode] || { levels: {} };
        const levels = store.levels || {};
        let modeCompleted = 0, modeStars = 0;
        Object.keys(levels).forEach(key => {
            if (!/^\d+$/.test(key)) return;
            const item = levels[key];
            if (!item) return;
            modeCompleted++;
            modeStars += item.stars || 0;
            if (item.best) { bestMoves += item.best; records++; }
        });
        completed += modeCompleted;
        stars += modeStars;
        details.push({ label: labels[mode], completed: modeCompleted, stars: modeStars, total: mode === 'baby' ? 10 : 20 });
    }
    return { completed, stars, bestMoves, records, details };
}


function getAchievementList() {
    const progress = loadProgress();
    const modes = progress.modes || {};
    let completed = 0, totalStars = 0, perfect = 0;
    const modeCompleted = {};
    for (const mode of ['baby', 'adventure', 'champion']) {
        const levels = (modes[mode] && modes[mode].levels) || {};
        let count = 0;
        Object.keys(levels).forEach(key => {
            if (!/^\d+$/.test(key) || !levels[key]) return;
            count++;
            completed++;
            totalStars += levels[key].stars || 0;
            if ((levels[key].stars || 0) === 3) perfect++;
        });
        modeCompleted[mode] = count;
    }
    return [
        { id: 'first', icon: '🐚', name: 'Premier trésor', description: 'Terminer ton premier niveau', earned: completed >= 1 },
        { id: 'five', icon: '🐠', name: 'Petit explorateur', description: 'Terminer 5 niveaux', earned: completed >= 5 },
        { id: 'ten', icon: '🧭', name: 'Grand explorateur', description: 'Terminer 10 niveaux', earned: completed >= 10 },
        { id: 'stars15', icon: '🌟', name: 'Collectionneur', description: 'Gagner 15 étoiles', earned: totalStars >= 15 },
        { id: 'perfect', icon: '💎', name: 'Perfection', description: 'Obtenir 3 étoiles sur un niveau', earned: perfect >= 1 },
        { id: 'baby10', icon: '🍼', name: 'Ami des couleurs', description: 'Terminer les 10 niveaux Bébé', earned: modeCompleted.baby >= 10 },
        { id: 'adventure20', icon: '🌊', name: 'Maître des océans', description: 'Terminer les 20 niveaux Aventure', earned: modeCompleted.adventure >= 20 },
        { id: 'champion20', icon: '🏆', name: 'Champion légendaire', description: 'Terminer les 20 niveaux Champion', earned: modeCompleted.champion >= 20 },
        { id: 'challenge3', icon: '🥇', name: 'Maître des défis', description: 'Réussir 3 défis spéciaux', earned: Object.values(progress.challenges || {}).reduce((sum, item) => sum + (item.wins || 0), 0) >= 3 },
        { id: 'treasuresAll', icon: '🧰', name: 'Chasseur de trésors', description: 'Découvrir les 20 trésors', earned: countTreasures() >= 20 },
        { id: 'coins500', icon: '💰', name: 'Petite fortune', description: 'Gagner 500 pièces', earned: computeTotalCoins() >= 500 },
        { id: 'worldPerfect', icon: '🌟', name: 'Monde parfait', description: 'Obtenir 3 étoiles sur tout un monde', earned: hasPerfectWorld() }
    ];
}

function renderAchievements() {
    const grid = _el('achievementGrid');
    if (!grid) return;
    grid.innerHTML = '';
    getAchievementList().forEach(item => {
        const card = document.createElement('div');
        card.className = 'achievement-card ' + (item.earned ? 'earned' : 'locked');
        card.setAttribute('aria-label', item.name + (item.earned ? ', obtenu' : ', à débloquer'));
        const icon = document.createElement('span');
        icon.className = 'achievement-icon';
        icon.textContent = item.earned ? item.icon : '🔒';
        const name = document.createElement('strong');
        name.textContent = item.name;
        const description = document.createElement('span');
        description.textContent = item.description;
        const status = document.createElement('small');
        status.textContent = item.earned ? 'Obtenu !' : 'À découvrir';
        card.append(icon, name, description, status);
        grid.appendChild(card);
    });
}

function renderRewards() {
    const panel = _el('rewardsPanel');
    if (!panel) return;
    const coins = computeTotalCoins();
    const { current, next } = getTrophy(coins);
    panel.innerHTML = '';

    const wallet = document.createElement('div');
    wallet.className = 'reward-wallet';
    const coinIcon = document.createElement('span');
    coinIcon.className = 'reward-coin-icon';
    coinIcon.textContent = '💰';
    const coinVal = document.createElement('strong');
    coinVal.textContent = coins + ' pièces';
    wallet.append(coinIcon, coinVal);

    const trophy = document.createElement('div');
    trophy.className = 'reward-trophy';
    const tIcon = document.createElement('span');
    tIcon.className = 'reward-trophy-icon';
    tIcon.textContent = current.emoji;
    const tName = document.createElement('span');
    tName.className = 'reward-trophy-name';
    tName.textContent = 'Trophée ' + current.name;
    trophy.append(tIcon, tName);

    const track = document.createElement('div');
    track.className = 'reward-track';
    const fill = document.createElement('div');
    fill.className = 'reward-fill';
    const hint = document.createElement('span');
    hint.className = 'reward-next';
    if (next) {
        const span = next.min - current.min;
        const done = coins - current.min;
        fill.style.width = Math.max(0, Math.min(100, done / span * 100)) + '%';
        hint.textContent = (next.min - coins) + ' pièces avant ' + next.emoji + ' ' + next.name;
    } else {
        fill.style.width = '100%';
        hint.textContent = 'Palier maximal atteint, bravo !';
    }
    track.appendChild(fill);

    panel.append(wallet, trophy, track, hint);
}

function renderAnalysis() {
    const panel = _el('analysisPanel');
    if (!panel) return;
    panel.innerHTML = '';
    const perf = analyzePerformance(currentMode);
    const reco = getRecommendation(currentMode);
    const modeLabels = { baby: 'Bébé', adventure: 'Aventure', champion: 'Champion' };

    const title = document.createElement('h3');
    title.className = 'analysis-title';
    title.textContent = '🧭 Analyse & conseils — ' + (modeLabels[currentMode] || currentMode);
    panel.appendChild(title);

    if (perf.completed === 0) {
        const empty = document.createElement('p');
        empty.className = 'analysis-empty';
        empty.textContent = 'Joue quelques niveaux pour débloquer des conseils personnalisés.';
        panel.appendChild(empty);
        return;
    }

    const metrics = document.createElement('div');
    metrics.className = 'analysis-metrics';
    const effPct = Math.round(perf.efficiency * 100);
    [
        ['⭐', perf.avgStars.toFixed(1), 'Étoiles / niveau'],
        ['🎯', effPct + '%', 'Efficacité des coups'],
        ['💎', perf.perfect, 'Niveaux parfaits'],
    ].forEach(([icon, val, label]) => {
        const cell = document.createElement('div');
        cell.className = 'analysis-cell';
        const s = document.createElement('strong');
        s.textContent = icon + ' ' + val;
        const c = document.createElement('span');
        c.textContent = label;
        cell.append(s, c);
        metrics.appendChild(cell);
    });
    panel.appendChild(metrics);

    if (perf.strongest && perf.weakest && perf.strongest.id !== perf.weakest.id) {
        const sw = document.createElement('p');
        sw.className = 'analysis-sw';
        sw.textContent = 'Point fort : ' + WORLDS[perf.strongest.id].emoji + ' ' + WORLDS[perf.strongest.id].name +
            ' · À travailler : ' + WORLDS[perf.weakest.id].emoji + ' ' + WORLDS[perf.weakest.id].name;
        panel.appendChild(sw);
    }

    const tip = document.createElement('p');
    tip.className = 'analysis-tip';
    tip.textContent = '💡 ' + reco.text;
    panel.appendChild(tip);
}

function renderParentDashboard() {
    renderProfileSelector();
    const target = _el('parentStats');
    if (!target) return;
    const stats = getProfileStatistics();
    renderRewards();
    renderAnalysis();
    renderAchievements();
    target.innerHTML = '';
    const cards = [
        ['🏁', stats.completed, 'Niveaux terminés'],
        ['⭐', stats.stars, 'Étoiles gagnées'],
        ['🎯', stats.records, 'Records enregistrés']
    ];
    cards.forEach(([icon, value, label]) => {
        const card = document.createElement('div');
        card.className = 'parent-stat-card';
        const number = document.createElement('strong');
        number.textContent = icon + ' ' + value;
        const caption = document.createElement('span');
        caption.textContent = label;
        card.append(number, caption);
        target.appendChild(card);
    });
    stats.details.forEach(item => {
        const row = document.createElement('div');
        row.className = 'parent-mode-row';
        const title = document.createElement('strong');
        title.textContent = item.label;
        const detail = document.createElement('span');
        detail.textContent = item.completed + ' / ' + item.total + ' niveaux · ' + item.stars + ' ⭐';
        const track = document.createElement('div');
        track.className = 'parent-progress-track';
        const fill = document.createElement('div');
        fill.className = 'parent-progress-fill';
        fill.style.width = Math.min(100, item.completed / item.total * 100) + '%';
        track.appendChild(fill);
        row.append(title, detail, track);
        target.appendChild(row);
    });
}

function showParentDashboard() {
    renderParentDashboard();
    const overlay = _el('parentOverlay');
    overlay.classList.add('visible');
    overlay.setAttribute('aria-hidden', 'false');
    _el('profileSelect').focus();
}

function hideParentDashboard() {
    const overlay = _el('parentOverlay');
    overlay.classList.remove('visible');
    overlay.setAttribute('aria-hidden', 'true');
    _el('openParentDashboard').focus();
}


function loadProgress() {
    if (!_progressCache) {
        try {
            const stored = JSON.parse(localStorage.getItem(progressStorageKey()));
            _progressCache = stored && typeof stored === 'object' && !Array.isArray(stored)
                ? stored
                : {};
        }
        catch (_) { _progressCache = {}; }
        migrateLegacyProgress(_progressCache);
    }
    return _progressCache;
}

// Sauvegardes antérieures à la séparation par mode : étoiles et records
// directement à la racine de l'objet. On les transfère dans le mode
// qui était actif lors de la dernière partie.
function migrateLegacyProgress(data) {
    if (data.modes) {
        for (const mode of ['baby', 'adventure', 'champion']) {
            if (!data.modes[mode]) data.modes[mode] = { levels: {}, maxUnlocked: 0 };
            if (!data.modes[mode].levels) data.modes[mode].levels = {};
        }
        return;
    }
    const mode = ['baby', 'adventure', 'champion'].includes(data.mode)
        ? data.mode
        : 'adventure';
    const store = { levels: {}, maxUnlocked: data.maxUnlocked || 0 };
    for (const key of Object.keys(data)) {
        if (/^\d+$/.test(key)) store.levels[key] = data[key];
    }
    data.modes = { baby: { levels: {}, maxUnlocked: 0 }, adventure: { levels: {}, maxUnlocked: 0 }, champion: { levels: {}, maxUnlocked: 0 } };
    data.modes[mode] = store;
}

function getModeStore() {
    const data = loadProgress();
    if (!data.modes) data.modes = {};
    if (!data.modes[currentMode]) data.modes[currentMode] = { levels: {}, maxUnlocked: 0 };
    if (!data.modes[currentMode].levels) data.modes[currentMode].levels = {};
    return data.modes[currentMode];
}

function saveProgress(level, stars, moves) {
    const store = getModeStore();
    const prev  = store.levels[level] || {};
    store.levels[level] = {
        stars: Math.max(prev.stars || 0, stars),
        best:  prev.best ? Math.min(prev.best, moves) : moves,
    };
    store.maxUnlocked = Math.max(store.maxUnlocked || 0, level + 1);
    persistProgress();
}

function persistProgress() {
    try { localStorage.setItem(progressStorageKey(), JSON.stringify(_progressCache)); } catch (_) { /* quota dépassé */ }
}

function getBestScore(level) {
    const saved = getModeStore().levels[level];
    return saved ? saved.best : null;
}

// ─────────────────────────────────────────────────────────────────
//  GESTION DES MODES
// ─────────────────────────────────────────────────────────────────
// Calcule la taille des tubes selon le mode et la largeur de fenêtre.
// Extrait de setMode() pour pouvoir être rejoué au redimensionnement.
function applyTubeSizing() {
    const mode     = currentMode;
    const isMobile = window.innerWidth <= 480;
    const slotSize = (mode === 'baby' && !isMobile) ? 66 : (isMobile ? 44 : 54);
    const rimSize  = Math.round(slotSize * 0.89);
    const gapSize  = mode === 'baby' ? 22 : 18;
    const root     = document.documentElement;
    root.style.setProperty('--slot-size', `${slotSize}px`);
    root.style.setProperty('--tube-rim',  `${rimSize}px`);
    root.style.setProperty('--tube-gap',  `${gapSize}px`);
}

function setMode(mode) {
    currentMode = mode;
    document.body.dataset.mode = mode;

    // ── Taille des tubes (recalculée aussi au redimensionnement) ──
    applyTubeSizing();

    // ── Règles d'annulation par mode ──────────────────────────────
    //   Bébé     : illimité (on ne punit pas l'enfant)
    //   Aventure : 3 (standard)
    //   Champion : 1 (compétitif strict)
    if (mode === 'baby')      maxUndos = 999;
    else if (mode === 'champion') maxUndos = 1;
    else                      maxUndos = 3;

    // ── Visibilité des éléments ───────────────────────────────────
    _el('moveCounterEl').style.display = mode === 'baby'      ? 'none' : '';
    _el('championBar').style.display   = mode === 'champion'  ? 'flex' : 'none';
    _el('fishMascot').style.display    = mode === 'adventure' ? 'flex' : 'none';
    _el('levelTheme').style.display    = mode === 'adventure' ? 'block' : 'none';

    // Indice caché en mode champion (pas d'aide externe)
    const hintBtn = _el('hintBtn');
    if (hintBtn) hintBtn.style.display = mode === 'champion' ? 'none' : '';

    // Champion : chrono activé et affiché automatiquement
    if (mode === 'champion') {
        const tog = _el('chronoToggle');
        const disp = _el('chronoDisplay');
        if (tog)  tog.checked = true;
        if (disp) disp.style.display = 'inline';
    }
}

function showModeSelector() {
    endChallenge(false);
    _el('modeOverlay').classList.add('visible');
}

function hideModeSelector() {
    _el('modeOverlay').classList.remove('visible');
}

// ─────────────────────────────────────────────────────────────────
//  FOND DYNAMIQUE PAR TRANCHE
// ─────────────────────────────────────────────────────────────────
function applyLevelBackground() {
    // Le décor suit le monde courant (4 niveaux par monde) → identité forte.
    document.body.style.background = worldOfLevel(currentLevel).bg;
}

// ─────────────────────────────────────────────────────────────────
//  INITIALISATION (étendue)
// ─────────────────────────────────────────────────────────────────
function initGame() {
    // Mode bébé : limité aux 10 premiers niveaux (2–4 couleurs max)
    if (currentMode === 'baby') currentLevel = Math.min(currentLevel, 9);

    const lvl       = LEVELS[currentLevel];
    currentCapacity = lvl.capacity;

    document.documentElement.style.setProperty('--tube-capacity', currentCapacity);

    // Génération d'un niveau GARANTI résoluble (voir level-generator.js).
    // Conserve la forme classique : numColors tubes pleins + numEmpty vides.
    tubes = generateSolvableLevel(lvl.numColors, lvl.numEmpty, currentCapacity);

    // Mode bébé : tube vide supplémentaire pour faciliter les déplacements
    if (currentMode === 'baby') tubes.push([]);

    // Reset état
    selectedTube = null;
    isAnimating  = false;
    moveCount    = 0;
    history      = [];
    undoCount    = 0;
    streak       = 0;

    resetTimer();
    hideDeadlockBanner();
    updateChallengeUI();
    hideCoachMessage();
    applyLevelBackground();
    updateUI();
    updateUndoBtn();
    updateGlobalProgress();
    hideWin();
    renderTubes();

    // Mode bébé : flèche tutorielle au niveau 1
    if (currentMode === 'baby' && currentLevel === 0) {
        setTimeout(positionTutorialArrow, 350);
    } else {
        hideTutorialArrow();
    }

    // Mode aventure : mascotte
    if (currentMode === 'adventure') {
        updateMascot('idle');
        resetMascotIdleTimer();
    }

    // Mode champion : optimal + record
    if (currentMode === 'champion') {
        _el('optimalMoves').textContent = getOptimalMoves(lvl);
        const best = getBestScore(currentLevel);
        _el('bestScore').textContent = best !== null ? best : '--';
    }

    // Phase 5 : coach adapté à l'historique au démarrage du niveau
    adaptiveStartCoach();
}

// ─────────────────────────────────────────────────────────────────
//  RÈGLES (inchangées)
// ─────────────────────────────────────────────────────────────────
function canPour(from, to) {
    if (from === to) return false;
    const src = tubes[from], dst = tubes[to];
    if (src.length === 0)              return false;
    if (isComplete(src))               return false;
    if (dst.length >= currentCapacity) return false;
    if (dst.length === 0)              return true;
    return src[src.length - 1] === dst[dst.length - 1];
}

function pour(from, to) {
    const src = tubes[from], dst = tubes[to];
    const top = src[src.length - 1];
    let count = 0;
    for (let i = src.length - 1; i >= 0 && src[i] === top; i--) count++;
    const move = Math.min(count, currentCapacity - dst.length);
    for (let k = 0; k < move; k++) dst.push(src.pop());
}

function checkWin() {
    return tubes.every(t =>
        t.length === 0 ||
        (t.length === currentCapacity && t.every(c => c === t[0]))
    );
}

function isComplete(tube) {
    return tube.length === currentCapacity && tube.every(c => c === tube[0]);
}

// ─────────────────────────────────────────────────────────────────
//  SOURDINE
// ─────────────────────────────────────────────────────────────────
function toggleMute() {
    settings.sound = !settings.sound;
    saveSettings();
    applySettings();
}

// ─────────────────────────────────────────────────────────────────
//  DÉTECTION DE BLOCAGE
// ─────────────────────────────────────────────────────────────────
function isDeadlocked() {
    return !tubes.some((_, f) => tubes.some((_, t) => canPour(f, t)));
}

function showDeadlockBanner() {
    const b = _el('deadlockBanner');
    if (b) b.classList.add('visible');
}

function hideDeadlockBanner() {
    const b = _el('deadlockBanner');
    if (b) b.classList.remove('visible');
}

// ─────────────────────────────────────────────────────────────────
//  INDICE (💡) — choisit le coup le plus utile, pas le premier venu
// ─────────────────────────────────────────────────────────────────
function scoreMove(from, to) {
    const src   = tubes[from], dst = tubes[to];
    const top   = src[src.length - 1];
    let run     = 0;
    for (let i = src.length - 1; i >= 0 && src[i] === top; i--) run++;
    const move  = Math.min(run, currentCapacity - dst.length);
    let score   = 0;

    // Compléter un tube : le meilleur coup possible
    if (dst.length > 0 && dst.length + move === currentCapacity) score += 100;
    // Verser sur la même couleur : consolide au lieu de disperser
    if (dst.length > 0) score += 50;
    // Vider complètement un tube : libère de la place
    if (move === src.length) score += 30;
    // Verser dans un tube vide : souvent une simple attente
    if (dst.length === 0) score -= 25;
    // Couper une série en deux : gaspillage
    if (move < run) score -= 40;

    return score;
}

function findBestMove() {
    let best = null, bestScore = -Infinity;
    for (let f = 0; f < tubes.length; f++) {
        for (let t = 0; t < tubes.length; t++) {
            if (!canPour(f, t)) continue;
            const s = scoreMove(f, t);
            if (s > bestScore) { bestScore = s; best = { from: f, to: t }; }
        }
    }
    return best;
}

function explainMove(move) {
    const src = tubes[move.from], dst = tubes[move.to];
    const colorIndex = src[src.length - 1];
    const color = ALL_COLORS[colorIndex]?.name || 'cette couleur';
    let run = 0;
    for (let i = src.length - 1; i >= 0 && src[i] === colorIndex; i--) run++;
    const amount = Math.min(run, currentCapacity - dst.length);
    const emptiesSource = amount === src.length;
    const completesTarget = dst.length + amount === currentCapacity;
    const isBaby = currentMode === 'baby';
    const isChampion = currentMode === 'champion';

    if (completesTarget) {
        return {
            title: isBaby ? 'Bravo, tu termines un tube !' : 'Objectif : terminer un tube',
            body: `Tu peux verser ${color} ici pour compléter ce tube. Une couleur bien rangée, c’est une étape de plus !`,
            skill: 'Repérer une occasion de terminer'
        };
    }
    if (dst.length > 0) {
        return {
            title: 'Rassembler les mêmes couleurs',
            body: `Le tube d’arrivée contient déjà du ${color}. En les regroupant, tu libères de la place et tu simplifies la suite.`,
            skill: 'Regroupement'
        };
    }
    if (emptiesSource) {
        return {
            title: 'Libérer un tube',
            body: `En déplaçant ce groupe de ${color}, tu vides complètement le tube de départ. Un tube vide offre plus de possibilités pour la suite.`,
            skill: 'Gestion de l’espace'
        };
    }
    if (isChampion) {
        return {
            title: 'Anticipe le prochain coup',
            body: `Ce déplacement place ${color} dans un tube vide. Avant de le faire, vérifie qu’il te permettra ensuite de regrouper une autre couleur.`,
            skill: 'Anticipation'
        };
    }
    return {
        title: isBaby ? 'Découvrons ensemble' : 'Créer de nouvelles possibilités',
        body: `Tu peux déplacer ${color} vers un tube vide. Observe bien les couleurs qui seront accessibles après ce déplacement.`,
        skill: 'Observation'
    };
}

function showCoachMessage(title, body, skill) {
    const panel = _el('learningCoach');
    if (!panel) return;
    _el('coachTitle').textContent = title;
    _el('coachMessage').textContent = body;
    _el('coachSkill').textContent = '🧠 ' + skill;
    panel.classList.add('visible');
}

function hideCoachMessage() {
    const panel = _el('learningCoach');
    if (panel) panel.classList.remove('visible');
}

function showHint() {
    if (activeChallenge && activeChallenge.id === 'noHint') return;
    if (isAnimating) return;
    const best = findBestMove();
    if (!best) {
        showDeadlockBanner();
        showCoachMessage('Fais une pause et observe', 'Aucun déplacement utile n’est disponible. Tu peux annuler ton dernier coup ou recommencer le niveau.', 'Résoudre un blocage');
        return;
    }
    const advice = explainMove(best);
    showCoachMessage(advice.title, advice.body, advice.skill);
    const fromEl = document.querySelector(`.tube-wrapper[data-index="${best.from}"]`);
    const toEl   = document.querySelector(`.tube-wrapper[data-index="${best.to}"]`);
    if (fromEl) fromEl.classList.add('hint-from');
    if (toEl)   toEl.classList.add('hint-to');
    setTimeout(() => {
        if (fromEl) fromEl.classList.remove('hint-from');
        if (toEl)   toEl.classList.remove('hint-to');
    }, 2200);
}

// ─────────────────────────────────────────────────────────────────
//  PROGRESSION GLOBALE
// ─────────────────────────────────────────────────────────────────
function updateGlobalProgress() {
    const levels = getModeStore().levels;
    let completed = 0, totalStars = 0;
    for (let i = 0; i < LEVELS.length; i++) {
        if (levels[i]) { completed++; totalStars += levels[i].stars || 0; }
    }
    const el = _el('globalProgress');
    if (el) {
        el.textContent = completed > 0
            ? `${completed} / ${LEVELS.length} niveaux · ${totalStars} ⭐ / ${LEVELS.length * 3}`
            : '';
    }
}


/* ─────────────────────────────────────────────────────────────────
   CARTE DE PROGRESSION — niveaux débloqués et étoiles
   ───────────────────────────────────────────────────────────────── */
function getMaxUnlockedLevel() {
    const store = getModeStore();
    const modeLimit = currentMode === 'baby' ? 9 : LEVELS.length - 1;
    const unlocked = Number.isInteger(store.maxUnlocked) ? store.maxUnlocked : 0;
    return Math.min(Math.max(0, unlocked), modeLimit);
}

// Fabrique une tuile de niveau (réutilisée dans chaque monde).
function createLevelTile(i, store, maxUnlocked, recLevel) {
    const record = store.levels[i];
    const unlocked = i <= maxUnlocked;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'level-map-item';
    if (i === currentLevel) button.classList.add('is-current');
    if (record) button.classList.add('is-completed');
    if (!unlocked) button.classList.add('is-locked');
    if (unlocked && i === recLevel) button.classList.add('is-recommended');
    button.disabled = !unlocked;
    button.setAttribute('aria-label', unlocked
        ? ('Niveau ' + (i + 1) + (record ? ', ' + (record.stars || 0) + ' étoiles obtenues' : ', non terminé'))
        : ('Niveau ' + (i + 1) + ', verrouillé'));
    const number = document.createElement('span');
    number.className = 'level-map-number';
    number.textContent = unlocked ? String(i + 1) : '🔒';
    const stars = document.createElement('span');
    stars.className = 'level-map-stars';
    stars.textContent = record ? '⭐'.repeat(record.stars || 0) : (unlocked ? 'À jouer' : 'Verrouillé');
    button.append(number, stars);
    if (unlocked) {
        button.addEventListener('click', () => {
            currentLevel = i;
            hideLevelMap();
            initGame();
        });
    }
    return button;
}

function renderLevelMap() {
    const grid = _el('levelMapGrid');
    const progress = _el('levelMapProgress');
    if (!grid || !progress) return;
    const store = getModeStore();
    const maxUnlocked = getMaxUnlockedLevel();
    const total = currentMode === 'baby' ? 10 : LEVELS.length;
    let completed = 0, starsTotal = 0;
    for (let i = 0; i < total; i++) {
        const record = store.levels[i];
        if (record) { completed++; starsTotal += record.stars || 0; }
    }
    progress.textContent = completed + ' / ' + total + ' niveaux terminés · ' + starsTotal + ' ⭐';
    grid.innerHTML = '';

    const reco = getRecommendation(currentMode);
    const recLevel = reco.levelIndex;

    // Un bloc par monde, avec en-tête (icône, nom, progression) puis ses niveaux.
    WORLDS.forEach(world => {
        if (world.start >= total) return; // monde hors de portée de ce mode
        const worldUnlocked = world.start <= maxUnlocked;

        const section = document.createElement('section');
        section.className = 'world-section' + (worldUnlocked ? '' : ' is-locked');
        section.style.setProperty('--world-bg', world.bg);

        const head = document.createElement('div');
        head.className = 'world-head';
        const emoji = document.createElement('span');
        emoji.className = 'world-emoji';
        emoji.textContent = worldUnlocked ? world.emoji : '🔒';
        const name = document.createElement('span');
        name.className = 'world-name';
        name.textContent = world.name;

        let wc = 0, ws = 0, wt = 0;
        for (let i = world.start; i <= world.end && i < total; i++) {
            wt++;
            const r = store.levels[i];
            if (r) { wc++; ws += r.stars || 0; }
        }
        const prog = document.createElement('span');
        prog.className = 'world-progress';
        prog.textContent = wc + '/' + wt + ' · ' + ws + '⭐';
        head.append(emoji, name, prog);

        const levels = document.createElement('div');
        levels.className = 'world-levels';
        for (let i = world.start; i <= world.end && i < total; i++) {
            levels.appendChild(createLevelTile(i, store, maxUnlocked, recLevel));
        }

        section.append(head, levels);
        grid.appendChild(section);
    });
}

function showLevelMap() {
    renderLevelMap();
    const overlay = _el('levelMapOverlay');
    if (!overlay) return;
    overlay.classList.add('visible');
    overlay.setAttribute('aria-hidden', 'false');
    const firstAvailable = overlay.querySelector('.level-map-item:not(:disabled)');
    if (firstAvailable) firstAvailable.focus();
}

function hideLevelMap() {
    const overlay = _el('levelMapOverlay');
    if (!overlay) return;
    overlay.classList.remove('visible');
    overlay.setAttribute('aria-hidden', 'true');
    const trigger = _el('openLevelMap');
    if (trigger) trigger.focus();
}

// ─────────────────────────────────────────────────────────────────
//  COLLECTION DE TRÉSORS
// ─────────────────────────────────────────────────────────────────
function renderTreasures() {
    const grid = _el('treasureGrid');
    const progress = _el('treasureProgress');
    if (!grid || !progress) return;
    const earned = countTreasures();
    progress.textContent = earned + ' / ' + LEVELS.length + ' trésors découverts';
    grid.innerHTML = '';

    WORLDS.forEach(world => {
        const section = document.createElement('section');
        section.className = 'treasure-world';
        section.style.setProperty('--world-bg', world.bg);

        const head = document.createElement('div');
        head.className = 'treasure-world-head';
        const emoji = document.createElement('span');
        emoji.className = 'treasure-world-emoji';
        emoji.textContent = world.emoji;
        const name = document.createElement('span');
        name.className = 'treasure-world-name';
        name.textContent = world.name;
        head.append(emoji, name);

        const items = document.createElement('div');
        items.className = 'treasure-items';
        for (let i = world.start; i <= world.end; i++) {
            const treasure = treasureForLevel(i);
            const got = isLevelCompletedAnyMode(i);
            const cell = document.createElement('div');
            cell.className = 'treasure-cell' + (got ? ' earned' : ' locked');
            cell.textContent = got ? treasure.emoji : '❓';
            cell.title = got ? treasure.name : 'Trésor à découvrir';
            cell.setAttribute('aria-label', got
                ? ('Trésor obtenu : ' + treasure.name)
                : ('Trésor du niveau ' + (i + 1) + ', à découvrir'));
            items.appendChild(cell);
        }

        section.append(head, items);
        grid.appendChild(section);
    });
}

function showTreasures() {
    renderTreasures();
    const overlay = _el('treasureOverlay');
    if (!overlay) return;
    overlay.classList.add('visible');
    overlay.setAttribute('aria-hidden', 'false');
    const closeBtn = _el('closeTreasures');
    if (closeBtn) closeBtn.focus();
}

function hideTreasures() {
    const overlay = _el('treasureOverlay');
    if (!overlay) return;
    overlay.classList.remove('visible');
    overlay.setAttribute('aria-hidden', 'true');
    const trigger = _el('openTreasures');
    if (trigger) trigger.focus();
}

function updateNavigationButtons() {
    const previous = _el('prevLevel');
    const next = _el('nextLevel');
    const maxUnlocked = getMaxUnlockedLevel();
    if (previous) previous.disabled = currentLevel <= 0;
    if (next) next.disabled = currentLevel >= maxUnlocked;
}

// ─────────────────────────────────────────────────────────────────
//  UNDO
// ─────────────────────────────────────────────────────────────────
function saveState() {
    if (undoCount >= maxUndos) return; // quota atteint
    history.push({ tubes: tubes.map(t => [...t]), moves: moveCount });
}

function undoMove() {
    if (history.length === 0 || isAnimating) return;
    const snap  = history.pop();
    tubes       = snap.tubes;
    moveCount   = snap.moves;
    undoCount++;
    selectedTube = null;
    streak       = 0;
    hideDeadlockBanner();
    updateUI();
    updateUndoBtn();
    renderTubes();
    playSound('invalid');
    if (currentMode === 'adventure') updateMascot('sad');
}

function updateUndoBtn() {
    const btn  = _el('undoBtn');
    if (currentMode === 'baby') {
        _el('undoLeft').textContent = '∞';
        btn.disabled = (history.length === 0);
    } else {
        const left = maxUndos - undoCount;
        _el('undoLeft').textContent = left;
        btn.disabled = (history.length === 0 || left === 0);
    }
}

// ─────────────────────────────────────────────────────────────────
//  TIMER (champion)
// ─────────────────────────────────────────────────────────────────
function startTimer() {
    if (timerRunning) return;
    timerRunning  = true;
    timerInterval = setInterval(() => { timerSeconds++; updateTimerDisplay(); }, 1000);
}

function stopTimer() {
    timerRunning = false;
    clearInterval(timerInterval);
    timerInterval = null;
}

function resetTimer() {
    stopTimer();
    timerSeconds = 0;
    updateTimerDisplay();
}

function updateTimerDisplay() {
    const el = _el('chronoDisplay');
    if (!el) return;
    const m = String(Math.floor(timerSeconds / 60)).padStart(2, '0');
    const s = String(timerSeconds % 60).padStart(2, '0');
    el.textContent = `${m}:${s}`;
}

function formatTime(sec) {
    const m = Math.floor(sec / 60), s = sec % 60;
    return m > 0 ? `${m}m ${s}s` : `${s}s`;
}

// ─────────────────────────────────────────────────────────────────
//  MASCOTTE POISSON (aventure)
// ─────────────────────────────────────────────────────────────────
const MASCOT = {
    idle:     { emoji: '🐟', msg: 'À toi de jouer !'  },
    happy:    { emoji: '😊', msg: 'Bien joué !'        },
    excited:  { emoji: '🤩', msg: 'SUPER !'            },
    sad:      { emoji: '😮', msg: 'Essaie encore !'    },
    sleeping: { emoji: '😴', msg: 'Zzz...'             },
    win:      { emoji: '🎉', msg: 'TU AS GAGNÉ !'      },
};

function updateMascot(state) {
    if (currentMode !== 'adventure') return;
    const d      = MASCOT[state] || MASCOT.idle;
    const bubble = _el('fishBubble');
    _el('fishEmoji').textContent  = d.emoji;
    _el('fishMessage').textContent = d.msg;
    bubble.classList.add('visible');
    clearTimeout(bubble._t);
    bubble._t = setTimeout(() => bubble.classList.remove('visible'), 2600);
    resetMascotIdleTimer();
}

function resetMascotIdleTimer() {
    clearTimeout(mascotIdleTimer);
    if (currentMode === 'baby') {
        // Bébé : indice automatique après un temps d'attente — plus court si
        // l'enfant a besoin de davantage d'aide (performances récentes faibles).
        const delay = needsMoreHelp('baby') ? 15000 : 25000;
        mascotIdleTimer = setTimeout(() => { showHint(); }, delay);
    } else {
        mascotIdleTimer = setTimeout(() => updateMascot('sleeping'), 10000);
    }
}

// ─────────────────────────────────────────────────────────────────
//  COMBO (aventure)
// ─────────────────────────────────────────────────────────────────
function triggerCombo(count) {
    _el('comboCount').textContent = count;
    const notif = _el('comboNotif');
    notif.classList.add('visible');
    setTimeout(() => notif.classList.remove('visible'), 1700);
    playSound('combo');
    updateMascot('excited');
}

// ─────────────────────────────────────────────────────────────────
//  FLÈCHE TUTORIELLE (bébé)
// ─────────────────────────────────────────────────────────────────
function positionTutorialArrow() {
    const arrow = _el('tutorialArrow');
    const first = document.querySelector('.tube-wrapper[data-index="0"]');
    if (!arrow || !first) return;
    const r = first.getBoundingClientRect();
    arrow.style.left    = `${r.left + r.width / 2 - 24}px`;
    arrow.style.top     = `${r.top - 72 + window.scrollY}px`;
    arrow.style.display = 'flex';
}

function hideTutorialArrow() {
    const a = _el('tutorialArrow');
    if (a) a.style.display = 'none';
}

// ─────────────────────────────────────────────────────────────────
//  AUTO-COMPLÉTION (bébé — 2 derniers coups)
// ─────────────────────────────────────────────────────────────────
function tryAutoComplete() {
    if (currentMode !== 'baby' || isAnimating) return;
    const remaining = tubes.filter(t => t.length > 0 && !isComplete(t)).length;
    if (remaining > 2) return;

    // On calcule une VRAIE solution depuis l'état courant, puis on la joue
    // coup par coup. Garantit la convergence vers la victoire et élimine le
    // risque d'oscillation de l'ancienne boucle « premier coup valide ».
    const solution = glgSolve(tubes, currentCapacity);
    if (!solution || solution.length === 0) {
        if (!checkWin()) showDeadlockBanner();
        return;
    }
    playSolutionStep(solution, 0);
}

function playSolutionStep(solution, index) {
    if (index >= solution.length) {
        if (checkWin()) setTimeout(showWin, 400);
        return;
    }
    // Si une animation est en cours, on attend un court instant.
    if (isAnimating) {
        setTimeout(() => playSolutionStep(solution, index), 120);
        return;
    }
    const { from, to } = solution[index];
    // Garde-fou : si le coup prévu n'est plus légal, on s'arrête proprement.
    if (!canPour(from, to)) {
        if (checkWin()) setTimeout(showWin, 400);
        else showDeadlockBanner();
        return;
    }
    setTimeout(() => {
        if (isAnimating) { playSolutionStep(solution, index); return; }
        animatePour(from, to, () => {
            pour(from, to);
            moveCount++;
            updateUI();
            renderTubes();
            playSound('baby');
            miniConfetti(to);
            if (checkWin()) setTimeout(showWin, 400);
            else playSolutionStep(solution, index + 1);
        });
    }, 1000);
}

// ─────────────────────────────────────────────────────────────────
//  MINI-CONFETTIS (bébé — après chaque bon coup)
// ─────────────────────────────────────────────────────────────────
function miniConfetti(tubeIndex) {
    if (!settings.animations) return; // mode calme
    const el = document.querySelector(`.tube-wrapper[data-index="${tubeIndex}"]`);
    if (!el) return;
    const r  = el.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top;
    const pal = ['#FF4757','#3DBEFF','#2ED573','#FFD32A','#B47BFF','#FF7F50'];

    for (let i = 0; i < 14; i++) {
        const p     = document.createElement('div');
        const angle = Math.random() * Math.PI * 2;
        const dist  = 28 + Math.random() * 52;
        const color = pal[Math.floor(Math.random() * pal.length)];
        const size  = 5 + Math.random() * 6;
        p.style.cssText = [
            'position:fixed', `width:${size}px`, `height:${size}px`,
            `background:${color}`, 'border-radius:50%',
            `left:${cx}px`, `top:${cy}px`,
            'z-index:300', 'pointer-events:none',
            'transform:translate(-50%,-50%)',
            `transition:all ${0.38 + Math.random() * 0.28}s ease-out`,
        ].join(';');
        document.body.appendChild(p);
        requestAnimationFrame(() => requestAnimationFrame(() => {
            p.style.left    = `${cx + Math.cos(angle) * dist}px`;
            p.style.top     = `${cy + Math.sin(angle) * dist}px`;
            p.style.opacity = '0';
        }));
        setTimeout(() => p.remove(), 750);
    }
}

// ─────────────────────────────────────────────────────────────────
//  GESTION DES CLICS (étendue)
// ─────────────────────────────────────────────────────────────────
function handleTubeClick(index) {
    if (isAnimating || (activeChallenge && activeChallenge.failed)) return;

    hideTutorialArrow();
    resetMascotIdleTimer();

    if (selectedTube === null) {
        if (tubes[index].length > 0) {
            selectedTube = index;
            renderTubes();
        }
        return;
    }

    if (index === selectedTube) {
        selectedTube = null;
        streak = 0;
        renderTubes();
        return;
    }

    if (canPour(selectedTube, index)) {
        hideDeadlockBanner();    // un coup valide signifie qu'on n'est plus bloqué
        saveState();               // snapshot avant le coup
        const from = selectedTube;
        selectedTube = null;

        // Lancer le chrono au 1er coup (champion : auto ; autres : si toggle actif)
        if (currentMode === 'champion' && moveCount === 0) {
            startTimer(); // démarre toujours en champion
        }

        animatePour(from, index, () => {
            pour(from, index);
            moveCount++;
            streak++;
            updateUI();
            updateUndoBtn();
            renderTubes();
            playSound('pour');
            if (activeChallenge && activeChallenge.maxMoves && moveCount > activeChallenge.maxMoves) {
                failChallenge();
                return;
            }

            // Retour pédagogique : valoriser une stratégie observable.
            if (isComplete(tubes[index])) {
                playSound('complete');
                showCoachMessage('Excellent regroupement !', 'Tu as terminé un tube. Tu as repéré les bonnes couleurs et tu as organisé ton espace.', 'Organisation et persévérance');
                if (currentMode === 'adventure') updateMascot('happy');
            } else if (tubes[from].length === 0) {
                showCoachMessage('Bien joué, un tube est libre !', 'Tu viens de libérer un tube. Garde cette place en tête : elle pourra t’aider à déplacer d’autres couleurs.', 'Gestion de l’espace');
            } else if (currentMode === 'baby') {
                showCoachMessage('Bravo pour ton essai !', 'Regarde les couleurs : petit à petit, tu apprends à mettre ensemble celles qui se ressemblent.', 'Observation');
            }

            // Mode bébé : grelot + mini confettis + auto-complétion
            if (currentMode === 'baby') {
                playSound('baby');
                miniConfetti(index);
                tryAutoComplete();
            }

            // Mode aventure : combo
            if (currentMode === 'adventure') {
                streak >= 3 ? triggerCombo(streak) : updateMascot('happy');
            }

            if (checkWin()) setTimeout(showWin, 380);
            else if (isDeadlocked()) {
                showDeadlockBanner();
                if (currentMode === 'adventure') updateMascot('sad');
            }
        });
    } else {
        // Coup invalide
        const prev   = selectedTube;
        selectedTube = (tubes[index].length > 0 && !isComplete(tubes[index])) ? index : null;
        streak       = 0;
        renderTubes();
        flashInvalid(prev);
        playSound('invalid');
        showCoachMessage('Essaie une autre combinaison', 'Tu ne peux verser que dans un tube vide ou sur une couleur identique, et seulement s’il reste de la place.', 'Comprendre les règles');
        if (currentMode === 'adventure') updateMascot('sad');
    }
}

// ─────────────────────────────────────────────────────────────────
//  ANIMATIONS (inchangées)
// ─────────────────────────────────────────────────────────────────
function animatePour(from, to, callback) {
    isAnimating = true;
    const fromEl = document.querySelector(`.tube-wrapper[data-index="${from}"]`);
    const toEl   = document.querySelector(`.tube-wrapper[data-index="${to}"]`);
    if (fromEl) { fromEl.classList.add('pouring');  fromEl.classList.remove('selected'); }
    if (toEl)   { toEl.classList.add('receiving'); }
    setTimeout(() => {
        if (fromEl) fromEl.classList.remove('pouring');
        if (toEl)   toEl.classList.remove('receiving');
        isAnimating = false;
        callback();
    }, 430);
}

function flashInvalid(index) {
    const el = document.querySelector(`.tube-wrapper[data-index="${index}"]`);
    if (!el) return;
    el.classList.add('shake');
    setTimeout(() => el.classList.remove('shake'), 460);
}

// ─────────────────────────────────────────────────────────────────
//  RENDU (étendu : formes accessibilité)
// ─────────────────────────────────────────────────────────────────
function renderTubes() {
    const area = document.getElementById('tubesArea');
    if (!area) return;

    const focusedTubeIndex =
        document.activeElement &&
        document.activeElement.classList.contains('tube-wrapper')
            ? Number(document.activeElement.dataset.index)
            : null;

    const colors = ALL_COLORS.slice(0, LEVELS[currentLevel].numColors);
    area.innerHTML = '';

    tubes.forEach((tube, index) => {
        const complete = isComplete(tube);
        const wrapper = document.createElement('div');

        wrapper.className = 'tube-wrapper';
        if (selectedTube === index) wrapper.classList.add('selected');
        if (complete) wrapper.classList.add('complete');

        wrapper.dataset.index = index;
        wrapper.setAttribute('role', 'button');
        wrapper.setAttribute('tabindex', '0');
        wrapper.setAttribute('aria-pressed', String(selectedTube === index));

        const contents = tube.length
            ? tube.slice().reverse()
                .map(colorIndex => colors[colorIndex]?.name || 'couleur inconnue')
                .join(', ')
            : 'vide';

        wrapper.setAttribute(
            'aria-label',
            `Tube ${index + 1}, ${contents}, ${tube.length} sur ${currentCapacity} cases` +
                (complete ? ', terminé' : '')
        );

        wrapper.addEventListener('click', () => handleTubeClick(index));
        wrapper.addEventListener('keydown', event => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                handleTubeClick(index);
            }
        });

        const rim = document.createElement('div');
        rim.className = 'tube-top';

        const body = document.createElement('div');
        body.className = 'tube-body';

        for (let i = currentCapacity - 1; i >= 0; i--) {
            const layer = document.createElement('div');
            layer.className = 'color-layer';

            if (i < tube.length) {
                const colorIndex = tube[i];
                layer.classList.add('filled');
                layer.style.backgroundColor = colors[colorIndex].hex;

                const shape = document.createElement('span');
                shape.className = 'color-shape';
                shape.textContent = COLOR_SHAPES[colorIndex];
                shape.setAttribute('aria-hidden', 'true');
                layer.appendChild(shape);
            }

            body.appendChild(layer);
        }

        const shine = document.createElement('div');
        shine.className = 'glass-shine';
        shine.setAttribute('aria-hidden', 'true');

        const shadow = document.createElement('div');
        shadow.className = 'glass-shadow';
        shadow.setAttribute('aria-hidden', 'true');

        body.appendChild(shine);
        body.appendChild(shadow);
        wrapper.appendChild(rim);
        wrapper.appendChild(body);
        area.appendChild(wrapper);
    });

    if (focusedTubeIndex !== null) {
        const nextFocusedTube = area.querySelector(
            `.tube-wrapper[data-index="${focusedTubeIndex}"]`
        );
        if (nextFocusedTube) nextFocusedTube.focus();
    }
}

// ─────────────────────────────────────────────────────────────────
//  ÉTOILES PAR NIVEAU
// ─────────────────────────────────────────────────────────────────
function renderLevelStars(levelIndex) {
    const el = _el('levelStars');
    if (!el) return;
    const saved = getModeStore().levels[levelIndex];
    el.textContent = (saved && saved.stars) ? starsHTML(saved.stars) : '';
}

// ─────────────────────────────────────────────────────────────────
//  MISE À JOUR UI
// ─────────────────────────────────────────────────────────────────
function updateUI() {
    const lvl = LEVELS[currentLevel];
    updateChallengeUI();
    _el('levelLabel').textContent    = lvl.label;
    _el('levelProgress').textContent = `${currentLevel + 1} / ${LEVELS.length}`;
    _el('moveCount').textContent     = moveCount;

    // Badge du monde courant (identité visuelle)
    const worldBadge = _el('levelWorldBadge');
    if (worldBadge) {
        const w = worldOfLevel(currentLevel);
        worldBadge.textContent = w.emoji + ' ' + w.name;
    }

    // Étoiles du niveau actuel (depuis localStorage)
    renderLevelStars(currentLevel);

    // Thème narratif (aventure)
    const themeEl = _el('levelTheme');
    if (themeEl) themeEl.textContent = LEVEL_THEMES[currentLevel] || '';

    updateNavigationButtons();

    // Record en temps réel (champion)
    if (currentMode === 'champion') {
        const best = getBestScore(currentLevel);
        _el('bestScore').textContent = best !== null ? best : '--';
    }
}

// ─────────────────────────────────────────────────────────────────
//  VICTOIRE (étendue : étoiles + sauvegarde + chrono)
// ─────────────────────────────────────────────────────────────────
function showWin() {
    stopTimer();
    if (activeChallenge) recordChallengeWin();

    const isLastLevel = currentLevel === LEVELS.length - 1;
    const lvl         = LEVELS[currentLevel];
    const optimal     = getOptimalMoves(lvl);
    const stars       = calculateStars(moveCount, optimal);

    // Détecter nouveau record AVANT la sauvegarde
    const prevBest  = getBestScore(currentLevel);
    const isNewBest = prevBest !== null && moveCount < prevBest;
    const earnedBefore = new Set(getAchievementList().filter(item => item.earned).map(item => item.id));
    const hadTreasureBefore = isLevelCompletedAnyMode(currentLevel);

    if (!activeChallenge) saveProgress(currentLevel, stars, moveCount);
    const newBadge = getAchievementList().find(item => item.earned && !earnedBefore.has(item.id));
    if (_el('parentOverlay') && _el('parentOverlay').classList.contains('visible')) renderParentDashboard();
    updateNavigationButtons();
    updateGlobalProgress();
    renderLevelStars(currentLevel); // met à jour la barre de niveau en temps réel

    // Étoiles
    _el('winStars').textContent = starsHTML(stars);

    // Message contextuel
    let msg;
    if (isLastLevel)                           msg = '🏆 Défi LÉGENDAIRE vaincu !';
    else if (currentMode === 'baby')           msg = '🌈 Super ! Tu as tout trié !';
    else if (stars === 3)                      msg = '🌟 Solution parfaite !';
    else if (stars === 2)                      msg = '👏 Très bien joué !';
    else if (currentMode === 'champion' && !isNewBest && prevBest !== null)
                                               msg = '💪 Bats ton record la prochaine fois !';
    else                                       msg = 'Tu as trié toutes les couleurs !';
    if (activeChallenge) msg += ' 🏅 Défi réussi : ' + activeChallenge.title + ' !';
    if (newBadge) msg += ' 🏅 Nouveau badge : ' + newBadge.name + ' !';
    _el('winMessage').textContent = msg;

    // Trésor du niveau (hors défi : seuls les niveaux terminés en donnent un)
    const treasureEl = _el('winTreasure');
    if (treasureEl) {
        if (!activeChallenge) {
            const treasure = treasureForLevel(currentLevel);
            treasureEl.textContent = (hadTreasureBefore ? '🎁 Trésor : ' : '🎁 Nouveau trésor : ')
                + treasure.emoji + ' ' + treasure.name;
            treasureEl.style.display = 'block';
        } else {
            treasureEl.style.display = 'none';
        }
    }

    // Pièces gagnées sur ce niveau (Phase 4)
    const coinsEl = _el('winCoins');
    if (coinsEl) {
        const gained = activeChallenge ? COINS_PER_CHALLENGE : stars * COINS_PER_STAR;
        coinsEl.textContent = '💰 +' + gained + ' pièces';
    }

    // Coups + nouveau record
    _el('winMoves').textContent   = moveCount;
    _el('winOptimal').textContent = ` (optimal : ~${optimal})`;
    const recEl = _el('newRecord');
    if (recEl) recEl.style.display = isNewBest ? 'block' : 'none';

    // Chrono (champion)
    _el('winChrono').textContent = (currentMode === 'champion' && timerSeconds > 0)
        ? `⏱ Temps : ${formatTime(timerSeconds)}`
        : '';

    // Bouton niveau suivant
    const nextBtn = _el('winNextBtn');
    nextBtn.style.display = currentLevel < getMaxUnlockedLevel() ? 'inline-block' : 'none';
    nextBtn.textContent   = `Niveau ${currentLevel + 2} ▶`;

    _el('winOverlay').classList.add('visible');
    playSound('win');
    launchConfetti(isLastLevel ? 150 : 70);
    if (currentMode === 'adventure') updateMascot('win');
}

function hideWin() {
    _el('winOverlay').classList.remove('visible');
}

// ─────────────────────────────────────────────────────────────────
//  CONFETTIS
// ─────────────────────────────────────────────────────────────────
function launchConfetti(count = 70) {
    if (!settings.animations) return; // mode calme
    const pal = ['#FF4757','#3DBEFF','#2ED573','#FFD32A','#B47BFF','#FF7F50','#FF6B9D','#00D2D3','#A3CB38'];
    for (let i = 0; i < count; i++) {
        const p   = document.createElement('div');
        const sz  = 6 + Math.random() * 10;
        const del = Math.random() * 1.0;
        const dur = 1.5 + Math.random() * 2.5;
        p.style.cssText = [
            'position:fixed', `width:${sz}px`, `height:${sz}px`,
            `background:${pal[Math.floor(Math.random() * pal.length)]}`,
            `border-radius:${Math.random() > .45 ? '50%' : '2px'}`,
            `left:${Math.random() * 100}vw`, 'top:-12px', 'z-index:200',
            `animation:confettiFall ${dur}s ease-in ${del}s forwards`,
            'pointer-events:none',
        ].join(';');
        document.body.appendChild(p);
        setTimeout(() => p.remove(), (dur + del + .5) * 1000);
    }
}

// ─────────────────────────────────────────────────────────────────
//  UTILITAIRE
// ─────────────────────────────────────────────────────────────────
function _el(id) { return document.getElementById(id); }


// ─────────────────────────────────────────────────────────────────
//  DÉFIS SPÉCIAUX
// ─────────────────────────────────────────────────────────────────
function showChallengeSelector() {
    if (activeChallenge) endChallenge(false);
    _el('challengeOverlay').classList.add('visible');
    _el('challengeOverlay').setAttribute('aria-hidden', 'false');
}
function hideChallengeSelector() {
    _el('challengeOverlay').classList.remove('visible');
    _el('challengeOverlay').setAttribute('aria-hidden', 'true');
}
function startChallenge(id) {
    const definition = CHALLENGE_TYPES[id];
    if (!definition) return;
    const lvl = LEVELS[currentLevel];
    activeChallenge = {
        id,
        title: definition.title,
        description: definition.description,
        maxMoves: definition.maxFactor ? Math.ceil(getOptimalMoves(lvl) * definition.maxFactor) : null,
        failed: false
    };
    hideChallengeSelector();
    setMode(currentMode);
    if (id === 'noUndo') maxUndos = 0;
    initGame();
    updateChallengeUI();
    showCoachMessage('Nouveau défi !', definition.description + (activeChallenge.maxMoves ? ' Limite : ' + activeChallenge.maxMoves + ' coups.' : ''), 'Stratégie et concentration');
}
function updateChallengeUI() {
    const banner = _el('challengeBanner');
    const label = _el('challengeBannerText');
    const retry = _el('challengeRetry');
    const quit = _el('challengeQuit');
    const hint = _el('hintBtn');
    if (!banner) return;
    if (!activeChallenge) {
        banner.classList.remove('visible');
        if (hint) hint.style.display = currentMode === 'champion' ? 'none' : '';
        return;
    }
    banner.classList.add('visible');
    if (label) label.textContent = activeChallenge.failed
        ? 'Défi échoué. Tu peux réessayer ou revenir au jeu normal.'
        : activeChallenge.title + (activeChallenge.maxMoves ? ' · ' + moveCount + ' / ' + activeChallenge.maxMoves + ' coups' : '');
    if (retry) retry.style.display = activeChallenge.failed ? 'inline-flex' : 'none';
    if (quit) quit.style.display = 'inline-flex';
    if (hint) hint.style.display = (currentMode === 'champion' || activeChallenge.id === 'noHint') ? 'none' : '';
    updateUndoBtn();
}
function failChallenge() {
    if (!activeChallenge) return;
    activeChallenge.failed = true;
    updateChallengeUI();
    showCoachMessage('Défi terminé', 'Tu as dépassé la limite de coups. Chaque essai t’apprend une nouvelle stratégie : tu peux recommencer !', 'Persévérance');
}
function recordChallengeWin() {
    const progress = loadProgress();
    if (!progress.challenges) progress.challenges = {};
    const saved = progress.challenges[activeChallenge.id] || { wins: 0 };
    saved.wins = (saved.wins || 0) + 1;
    saved.lastLevel = currentLevel;
    progress.challenges[activeChallenge.id] = saved;
    persistProgress();
}
function restartChallenge() {
    if (!activeChallenge) return;
    activeChallenge.failed = false;
    initGame();
}
function endChallenge(restart) {
    if (!activeChallenge) return;
    activeChallenge = null;
    setMode(currentMode);
    updateChallengeUI();
    if (restart) initGame();
}

// ─────────────────────────────────────────────────────────────────
//  DÉMARRAGE
// ─────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {

    // Initialiser les profils avant de charger la progression du joueur actif
    initializeProfiles();
    // Charger les réglages (sons, animations, contraste élevé)
    loadSettings();

    // Afficher le sélecteur de mode
    showModeSelector();

    // Sélection du mode
    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            hideModeSelector();
            setMode(btn.dataset.mode);
            // Reprendre au dernier niveau débloqué de CE mode
            const unlocked = getModeStore().maxUnlocked || 0;
            currentLevel = Math.min(unlocked, LEVELS.length - 1);
            gameStarted = true;
            initGame(); // initGame() plafonnera à 9 si mode bébé
        });
    });

    // ── Responsive : recalcul des tailles au redimensionnement / rotation ──
    let _resizeTimer = null;
    window.addEventListener('resize', () => {
        clearTimeout(_resizeTimer);
        _resizeTimer = setTimeout(() => {
            applyTubeSizing();
            renderTubes();
            if (currentMode === 'baby' && currentLevel === 0) positionTutorialArrow();
        }, 150);
    });
    window.addEventListener('orientationchange', () => {
        setTimeout(() => { applyTubeSizing(); renderTubes(); }, 300);
    });

    // ── Échap ferme les overlays (cohérence d'accessibilité) ──
    document.addEventListener('keydown', event => {
        if (event.key !== 'Escape') return;
        if (_el('challengeOverlay').classList.contains('visible')) { hideChallengeSelector(); return; }
        // Le sélecteur de mode ne se ferme à Échap qu'une fois le jeu démarré.
        if (gameStarted && _el('modeOverlay').classList.contains('visible')) hideModeSelector();
    });

    // ── Export / Import de sauvegarde ──
    _el('exportDataBtn').addEventListener('click', exportData);
    _el('importDataBtn').addEventListener('click', () => _el('importFileInput').click());
    _el('importFileInput').addEventListener('change', event => {
        const file = event.target.files && event.target.files[0];
        if (file) importData(file);
        event.target.value = '';
    });

    // Défis spéciaux
    _el('openChallenges').addEventListener('click', showChallengeSelector);
    _el('closeChallenges').addEventListener('click', hideChallengeSelector);
    _el('challengeOverlay').addEventListener('click', event => {
        if (event.target === _el('challengeOverlay')) hideChallengeSelector();
    });
    document.querySelectorAll('[data-challenge]').forEach(btn => {
        btn.addEventListener('click', () => startChallenge(btn.dataset.challenge));
    });
    _el('challengeRetry').addEventListener('click', restartChallenge);
    _el('challengeQuit').addEventListener('click', () => endChallenge(true));

    // Espace parents et profils enfants
    _el('openParentDashboard').addEventListener('click', showParentDashboard);
    _el('closeParentDashboard').addEventListener('click', hideParentDashboard);
    _el('parentOverlay').addEventListener('click', event => {
        if (event.target === _el('parentOverlay')) hideParentDashboard();
    });
    _el('profileSelect').addEventListener('change', event => switchProfile(event.target.value));
    _el('addProfileBtn').addEventListener('click', addChildProfile);
    _el('newProfileName').addEventListener('keydown', event => {
        if (event.key === 'Enter') addChildProfile();
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && _el('parentOverlay').classList.contains('visible')) hideParentDashboard();
    });

    // Bouton changer de mode en cours de jeu
    _el('modeSwitchBtn').addEventListener('click', showModeSelector);

    // Undo
    _el('undoBtn').addEventListener('click', undoMove);

    // Recommencer
    _el('restartBtn').addEventListener('click', () => {
        streak = 0;
        initGame();
    });

    // Overlay victoire
    _el('winRestartBtn').addEventListener('click', () => { hideWin(); initGame(); });
    _el('winNextBtn').addEventListener('click', () => {
        endChallenge(false);
        hideWin();
        if (currentLevel < getMaxUnlockedLevel()) currentLevel++;
        initGame();
    });

    // Navigation niveaux
    _el('prevLevel').addEventListener('click', () => {
        if (currentLevel > 0) { currentLevel--; initGame(); }
    });
    _el('nextLevel').addEventListener('click', () => {
        if (currentLevel < getMaxUnlockedLevel()) { currentLevel++; initGame(); }
        else showLevelMap();
    });

    _el('openLevelMap').addEventListener('click', showLevelMap);
    _el('closeLevelMap').addEventListener('click', hideLevelMap);
    _el('levelMapOverlay').addEventListener('click', event => {
        if (event.target === _el('levelMapOverlay')) hideLevelMap();
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && _el('levelMapOverlay').classList.contains('visible')) hideLevelMap();
    });

    // Collection de trésors
    _el('openTreasures').addEventListener('click', showTreasures);
    _el('closeTreasures').addEventListener('click', hideTreasures);
    _el('treasureOverlay').addEventListener('click', event => {
        if (event.target === _el('treasureOverlay')) hideTreasures();
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && _el('treasureOverlay').classList.contains('visible')) hideTreasures();
    });

    // Chrono toggle (champion)
    _el('chronoToggle').addEventListener('change', function () {
        _el('chronoDisplay').style.display = this.checked ? 'inline' : 'none';
        if (!this.checked) stopTimer();
        else if (moveCount > 0) startTimer();
    });

    // Sourdine
    _el('muteBtn').addEventListener('click', toggleMute);

    // Indice
    _el('hintBtn').addEventListener('click', showHint);
    _el('closeCoach').addEventListener('click', hideCoachMessage);

    // ── Réglages (Phase 6) ──
    _el('openSettings').addEventListener('click', showSettings);
    _el('closeSettings').addEventListener('click', hideSettings);
    _el('settingsOverlay').addEventListener('click', event => {
        if (event.target === _el('settingsOverlay')) hideSettings();
    });
    _el('setSound').addEventListener('change', e => { settings.sound = e.target.checked; saveSettings(); applySettings(); });
    _el('setAnim').addEventListener('change', e => { settings.animations = e.target.checked; saveSettings(); applySettings(); });
    _el('setContrast').addEventListener('change', e => { settings.highContrast = e.target.checked; saveSettings(); applySettings(); });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && _el('settingsOverlay').classList.contains('visible')) hideSettings();
    });

    // ── Piège de focus : Tab reste dans l'overlay ouvert (accessibilité) ──
    document.addEventListener('keydown', event => {
        if (event.key !== 'Tab') return;
        const overlay = document.querySelector(
            '.mode-overlay.visible, .win-overlay.visible, .level-map-overlay.visible, ' +
            '.parent-overlay.visible, .challenge-overlay.visible, .treasure-overlay.visible, ' +
            '.settings-overlay.visible'
        );
        if (!overlay) return;
        const focusables = overlay.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const visible = Array.from(focusables).filter(el => !el.disabled && el.offsetParent !== null);
        if (visible.length === 0) return;
        const first = visible[0], last = visible[visible.length - 1];
        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault(); last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault(); first.focus();
        }
    });

    // Progression globale (init)
    updateGlobalProgress();
});
