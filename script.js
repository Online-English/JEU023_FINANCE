// =========================================================================
// --- BASE DE DONNÉES FINANCIÈRE (140 Mots de la Finance sur 7 Niveaux) ---
// =========================================================================
const financeData = [
    // NIVEAU 1 : La Banque & Le Quotidien (20 mots)
    { en: "Bank", fr: "Banque", emoji: "🏦", level: 1 },
    { en: "Account", fr: "Compte bancaire", emoji: "💳", level: 1 },
    { en: "Cash", fr: "Liquide", emoji: "💵", level: 1 },
    { en: "Money", fr: "Argent", emoji: "💰", level: 1 },
    { en: "Card", fr: "Carte bancaire", emoji: "💳", level: 1 },
    { en: "Credit", fr: "Crédit", emoji: "📈", level: 1 },
    { en: "Debit", fr: "Débit", emoji: "📉", level: 1 },
    { en: "ATM", fr: "Distributeur", emoji: "🏧", level: 1 },
    { en: "Wallet", fr: "Portefeuille", emoji: "💼", level: 1 },
    { en: "Check", fr: "Chèque", emoji: "📄", level: 1 },
    { en: "Loan", fr: "Emprunt", emoji: "🤝", level: 1 },
    { en: "Interest", fr: "Intérêt", emoji: "📊", level: 1 },
    { en: "Deposit", fr: "Dépôt", emoji: "📥", level: 1 },
    { en: "Withdrawal", fr: "Retrait", emoji: "📤", level: 1 },
    { en: "Safe", fr: "Coffre-fort", emoji: "🔒", level: 1 },
    { en: "Fee", fr: "Frais", emoji: "💸", level: 1 },
    { en: "Savings", fr: "Épargne", emoji: "🐷", level: 1 },
    { en: "Balance", fr: "Solde de compte", emoji: "📊", level: 1 },
    { en: "PIN", fr: "Code secret", emoji: "🔢", level: 1 },
    { en: "Transfer", fr: "Virement", emoji: "🔄", level: 1 },

    // NIVEAU 2 : Introduction à l'Économie (20 mots)
    { en: "Market", fr: "Marché", emoji: "🏪", level: 2 },
    { en: "Price", fr: "Prix", emoji: "🏷️", level: 2 },
    { en: "Value", fr: "Valeur", emoji: "💎", level: 2 },
    { en: "Cost", fr: "Coût", emoji: "📊", level: 2 },
    { en: "Supply", fr: "Offre", emoji: "📦", level: 2 },
    { en: "Demand", fr: "Demande", emoji: "🛒", level: 2 },
    { en: "Profit", fr: "Bénéfice", emoji: "📈", level: 2 },
    { en: "Loss", fr: "Perte", emoji: "📉", level: 2 },
    { en: "Tax", fr: "Taxe", emoji: "📜", level: 2 },
    { en: "Currency", fr: "Devise", emoji: "💱", level: 2 },
    { en: "Wealth", fr: "Richesse", emoji: "💎", level: 2 },
    { en: "Poverty", fr: "Pauvreté", emoji: "📉", level: 2 },
    { en: "Business", fr: "Entreprise", emoji: "🏢", level: 2 },
    { en: "Trade", fr: "Commerce", emoji: "🔄", level: 2 },
    { en: "Consumer", fr: "Consommateur", emoji: "🧍", level: 2 },
    { en: "Producer", fr: "Producteur", emoji: "🏭", level: 2 },
    { en: "Budget", fr: "Budget", emoji: "📅", level: 2 },
    { en: "Income", fr: "Revenu", emoji: "💵", level: 2 },
    { en: "Expense", fr: "Dépense", emoji: "💸", level: 2 },
    { en: "Revenue", fr: "Chiffre d'affaires", emoji: "📊", level: 2 },

    // NIVEAU 3 : La Bourse & Les Actions (20 mots)
    { en: "Stock", fr: "Action (Bourse)", emoji: "📈", level: 3 },
    { en: "Share", fr: "Action", emoji: "📊", level: 3 },
    { en: "Broker", fr: "Courtier", emoji: "🧑‍💼", level: 3 },
    { en: "Exchange", fr: "Bourse (Lieu d'échange)", emoji: "🏛️", level: 3 },
    { en: "Wall Street", fr: "Wall Street", emoji: "🇺🇸", level: 3 },
    { en: "Index", fr: "Indice boursier", emoji: "📊", level: 3 },
    { en: "Dividend", fr: "Dividende", emoji: "💰", level: 3 },
    { en: "Investment", fr: "Investissement", emoji: "🚀", level: 3 },
    { en: "Portfolio", fr: "Portefeuille d'actifs", emoji: "💼", level: 3 },
    { en: "Bond", fr: "Obligation (Titre)", emoji: "📄", level: 3 },
    { en: "Trader", fr: "Opérateur de marché", emoji: "⚡", level: 3 },
    { en: "Bull market", fr: "Marché haussier", emoji: "🐂", level: 3 },
    { en: "Bear market", fr: "Marché baissier", emoji: "🐻", level: 3 },
    { en: "Shareholder", fr: "Actionnaire", emoji: "👥", level: 3 },
    { en: "Rally", fr: "Hausse soudaine", emoji: "🏎️", level: 3 },
    { en: "Crash", fr: "Krach boursier", emoji: "💥", level: 3 },
    { en: "Quote", fr: "Cotation", emoji: "🔢", level: 3 },
    { en: "Capital", fr: "Capital", emoji: "🏦", level: 3 },
    { en: "Asset", fr: "Actif", emoji: "💎", level: 3 },
    { en: "Equity", fr: "Capitaux propres", emoji: "🔲", level: 3 },

    // NIVEAU 4 : Mécanismes Économiques Globaux (20 mots)
    { en: "Inflation", fr: "Inflation", emoji: "🎈", level: 4 },
    { en: "Deflation", fr: "Déflation", emoji: "📉", level: 4 },
    { en: "Recession", fr: "Récession", emoji: "📉", level: 4 },
    { en: "Growth", fr: "Croissance", emoji: "📈", level: 4 },
    { en: "Debt", fr: "Dette", emoji: "🚨", level: 4 },
    { en: "Bankruptcy", fr: "Faillite", emoji: "💥", level: 4 },
    { en: "Central Bank", fr: "Banque Centrale", emoji: "🏛️", level: 4 },
    { en: "GDP", fr: "PIB (Produit Intérieur Brut)", emoji: "🌍", level: 4 },
    { en: "Employment", fr: "Emploi", emoji: "💼", level: 4 },
    { en: "Unemployment", fr: "Chômage", emoji: "🛑", level: 4 },
    { en: "Crisis", fr: "Crise économique", emoji: "💥", level: 4 },
    { en: "Subsidy", fr: "Subvention", emoji: "💵", level: 4 },
    { en: "Trade deficit", fr: "Déficit commercial", emoji: "📊", level: 4 },
    { en: "Interest rate", fr: "Taux d'intérêt", emoji: "📊", level: 4 },
    { en: "Regulation", fr: "Réglementation", emoji: "📜", level: 4 },
    { en: "Currency exchange", fr: "Bureau de change", emoji: "💱", level: 4 },
    { en: "Monopoly", fr: "Monopole", emoji: "👑", level: 4 },
    { en: "Competition", fr: "Concurrence", emoji: "⚔️", level: 4 },
    { en: "Globalization", fr: "Mondialisation", emoji: "🌍", level: 4 },
    { en: "Auditing", fr: "Audit comptable", emoji: "📋", level: 4 },

    // NIVEAU 5 : Vocabulaire du Trading Avancé (20 mots)
    { en: "Leverage", fr: "Effet de levier", emoji: "🕹️", level: 5 },
    { en: "Liquidation", fr: "Liquidation forcée", emoji: "💥", level: 5 },
    { en: "Volatility", fr: "Volatilité", emoji: "〰️", level: 5 },
    { en: "Margin", fr: "Marge", emoji: "📏", level: 5 },
    { en: "Option", fr: "Contrat d'option", emoji: "⚙️", level: 5 },
    { en: "Futures", fr: "Contrats à terme", emoji: "⏳", level: 5 },
    { en: "Short", fr: "Vente à découvert", emoji: "📉", level: 5 },
    { en: "Long", fr: "Position acheteuse", emoji: "📈", level: 5 },
    { en: "Spread", fr: "Écart de prix", emoji: "↔️", level: 5 },
    { en: "Yield", fr: "Rendement", emoji: "📊", level: 5 },
    { en: "Liquidity", fr: "Liquidité", emoji: "💧", level: 5 },
    { en: "Derivative", fr: "Produit dérivé", emoji: "📐", level: 5 },
    { en: "Hedging", fr: "Couverture des risques", emoji: "🛡️", level: 5 },
    { en: "Speculation", fr: "Spéculation", emoji: "🔮", level: 5 },
    { en: "Arbitrage", fr: "Arbitrage financier", emoji: "🔗", level: 5 },
    { en: "Trend", fr: "Tendance du marché", emoji: "📈", level: 5 },
    { en: "Chart", fr: "Graphique boursier", emoji: "📊", level: 5 },
    { en: "Order", fr: "Ordre de bourse", emoji: "📝", level: 5 },
    { en: "Bid", fr: "Offre d'achat", emoji: "📥", level: 5 },
    { en: "Ask", fr: "Prix de vente", emoji: "📤", level: 5 },

    // NIVEAU 6 : Révolution Crypto & Blockchain (20 mots)
    { en: "Bitcoin", fr: "Bitcoin", emoji: "🪙", level: 6 },
    { en: "Cryptocurrency", fr: "Cryptomonnaie", emoji: "🪙", level: 6 },
    { en: "Blockchain", fr: "Chaîne de blocs / Blockchain", emoji: "⛓️", level: 6 },
    { en: "Token", fr: "Jeton", emoji: "🎟️", level: 6 },
    { en: "Crypto wallet", fr: "Portefeuille crypto", emoji: "💾", level: 6 },
    { en: "Mining", fr: "Minage de crypto", emoji: "⛏️", level: 6 },
    { en: "Minting", fr: "Création de jeton", emoji: "🔨", level: 6 },
    { en: "Gas fees", fr: "Frais de réseau", emoji: "⛽", level: 6 },
    { en: "Smart contract", fr: "Contrat autonome", emoji: "📜", level: 6 },
    { en: "Decentralized", fr: "Décentralisé", emoji: "🌐", level: 6 },
    { en: "Halving", fr: "Division par deux", emoji: "🪓", level: 6 },
    { en: "Wallet address", fr: "Adresse de portefeuille", emoji: "🔢", level: 6 },
    { en: "Altcoin", fr: "Crypto alternative", emoji: "🪙", level: 6 },
    { en: "Stablecoin", fr: "Crypto indexée", emoji: "⚓", level: 6 },
    { en: "Ledger", fr: "Registre public", emoji: "📖", level: 6 },
    { en: "Private key", fr: "Clé privée", emoji: "🔑", level: 6 },
    { en: "Public key", fr: "Clé publique", emoji: "🔓", level: 6 },
    { en: "Staking", fr: "Immobilisation", emoji: "🥩", level: 6 },
    { en: "Burning", fr: "Destruction de jetons", emoji: "🔥", level: 6 },
    { en: "Whale", fr: "Baleine", emoji: "🐋", level: 6 },

    // NIVEAU 7 : Finance Moderne, Web3 & FinTech (20 mots)
    { en: "DeFi", fr: "Finance décentralisée", emoji: "🏦", level: 7 },
    { en: "NFT", fr: "Jeton non fongible", emoji: "🖼️", level: 7 },
    { en: "Rug pull", fr: "Arnaque de retrait de liquidité", emoji: "🧹", level: 7 },
    { en: "Bull run", fr: "Période de hausse intense", emoji: "🐂", level: 7 },
    { en: "HODL", fr: "Conserver ses actifs à tout prix", emoji: "✊", level: 7 },
    { en: "FOMO", fr: "Peur de rater une opportunité", emoji: "😟", level: 7 },
    { en: "FUD", fr: "Peur, incertitude et doute", emoji: "🌧️", level: 7 },
    { en: "Airdrop", fr: "Distribution gratuite de cryptos", emoji: "🪂", level: 7 },
    { en: "Liquidity pool", fr: "Réserve de liquidité", emoji: "🏊", level: 7 },
    { en: "Pumping", fr: "Faire grimper artificiellement le prix", emoji: "🚀", level: 7 },
    { en: "Dumping", fr: "Vente massive", emoji: "📉", level: 7 },
    { en: "Bear trap", fr: "Piège pour les baissiers", emoji: "🪤", level: 7 },
    { en: "Bull trap", fr: "Piège pour les haussiers", emoji: "🪤", level: 7 },
    { en: "Tokenomics", fr: "Économie des jetons", emoji: "📊", level: 7 },
    { en: "Whitepaper", fr: "Livre blanc", emoji: "📄", level: 7 },
    { en: "DAO", fr: "Organisation autonome décentralisée", emoji: "👥", level: 7 },
    { en: "Gas war", fr: "Guerre des frais de réseau", emoji: "⚔️", level: 7 },
    { en: "Scammer", fr: "Arnaqueur", emoji: "🕵️", level: 7 },
    { en: "Fiat", fr: "Monnaie traditionnelle", emoji: "💵", level: 7 },
    { en: "ATH", fr: "Plus haut historique", emoji: "👑", level: 7 }
];

// --- ÉTATS GÉNÉRAUX & STATISTIQUES ---
let currentStreak = 0, maxStreak = 0, totalPoints = 0;
let highScores = { quiz: 0, speak: 0, timeattack: 0 };
let favoriteComponents = [];
let errorHistory = []; 
let unlockedBadges = []; 
let audioSpeed = 1.0;
let filterOnlyFavs = false;
let searchDirection = 'EN_FR';
let globalAudioCtx = null; 
let selectedVocabularyLevel = 1; 

// --- CONFIGURATION DES BADGES DE TRADING ---
const badgesDatabase = [
    { id: "first_perfect", title: "Rendement Pur ! 🎯", desc: "Un perfect de 10/10 en Examen de Courtage. Zéro perte.", icon: "📊", color: "bg-amber-500 shadow-[0_4px_10px_rgba(245,158,11,0.4)]" },
    { id: "streak_15", title: "Légende du Bull Run ! 🔥", desc: "Série mythique de 15 arbitrages consécutifs sans liquidation.", icon: "🔥", color: "bg-red-500 shadow-[0_4px_10px_rgba(239,68,68,0.4)]" },
    { id: "time_20", title: "Flash-Trader Overclocké 🕒", desc: "20 positions sauvées en mode Alerte Flash-Crash !", icon: "🚀", color: "bg-cyan-500 shadow-[0_4px_10px_rgba(6,182,212,0.4)]" },
    { id: "polyglotte", title: "Baleine du Web3 🦾", desc: "Tu as ouvert l'accès aux protocoles de finance décentralisée du niveau 7.", icon: "🔑", color: "bg-purple-500 shadow-[0_4px_10px_rgba(168,85,247,0.4)]" }
];

function getNextExerciseWord() {
    const currentLevelWords = financeData.filter(f => f.level === parseInt(selectedVocabularyLevel));
    const currentLevelErrors = errorHistory.filter(err => err.level === parseInt(selectedVocabularyLevel));
    if (currentLevelErrors.length > 0 && Math.random() < 0.35) {
        return currentLevelErrors[Math.floor(Math.random() * currentLevelErrors.length)];
    }
    return currentLevelWords[Math.floor(Math.random() * currentLevelWords.length)];
}

function checkAndUnlockBadge(badgeId) {
    if (!unlockedBadges.includes(badgeId)) {
        unlockedBadges.push(badgeId);
        localStorage.setItem('oe_unlocked_badges_fin', JSON.stringify(unlockedBadges));
        triggerConfetti();
        if(typeof renderBadgesUI === 'function') renderBadgesUI();
    }
}

// --- MODULE INJECTÉ : GESTION INTERACTIVE DU DARK MODE ---
function toggleDarkMode() {
    const html = document.documentElement;
    const icon = document.getElementById('theme-icon');
    if (html.classList.contains('dark')) {
        html.classList.remove('dark');
        if (icon) icon.className = "fa-solid fa-vault text-brandOrange";
    } else {
        html.classList.add('dark');
        if (icon) icon.className = "fa-solid fa-vault text-brandGreen";
    }
}

// --- MODULE AUDIO SYNC ---
let preferredVoice = null;
function initVoices() {
    if (!('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (voices.length === 0) return;
    let bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en') && (voice.name.includes('Google') || voice.name.includes('Natural') || voice.name.includes('Neural') || voice.name.includes('Premium')));
    if (!bestVoice) bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en') && !voice.name.includes('Desktop'));
    if (!bestVoice) bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en'));
    if (bestVoice) preferredVoice = bestVoice;
}
if ('speechSynthesis' in window) {
    if (window.speechSynthesis.onvoiceschanged !== undefined) window.speechSynthesis.onvoiceschanged = initVoices;
    initVoices();
}

function setAudioSpeed(speed) {
    audioSpeed = speed;
    const btnNormal = document.getElementById('speed-normal');
    const btnSlow = document.getElementById('speed-slow');
    if (btnNormal && btnSlow) {
        if (speed === 1.0) {
            btnNormal.className = "px-3 py-1.5 bg-brandBlue text-white rounded-lg font-black shadow-sm border border-brandGreen";
            btnSlow.className = "px-3 py-1.5 bg-gray-900 text-gray-300 rounded-lg flex items-center gap-1 hover:bg-gray-800 font-bold border border-white/10";
        } else {
            btnNormal.className = "px-3 py-1.5 bg-gray-900 text-gray-300 rounded-lg font-bold hover:bg-gray-800 border border-white/10";
            btnSlow.className = "px-3 py-1.5 bg-brandBlue text-white rounded-lg flex items-center gap-1 font-black shadow-sm border border-brandGreen";
        }
    }
}

function playAudio(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = audioSpeed;
        if (!preferredVoice) initVoices();
        if (preferredVoice) utterance.voice = preferredVoice;
        window.speechSynthesis.speak(utterance);
    } else {
        const encodedText = encodeURIComponent(text.toLowerCase());
        const audioUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=en&client=tw-ob&q=${encodedText}`;
        const audio = new Audio(audioUrl);
        audio.playbackRate = audioSpeed;
        audio.play().catch(e => console.log("Audio failure:", e));
    }
}

function playSoundEffect(type) {
    if (!window.AudioContext && !window.webkitAudioContext) return;
    if (!globalAudioCtx) globalAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (globalAudioCtx.state === 'suspended') globalAudioCtx.resume();
    const osc = globalAudioCtx.createOscillator();
    const gain = globalAudioCtx.createGain();
    osc.connect(gain); gain.connect(globalAudioCtx.destination);
    if (type === 'success') {
        osc.frequency.setValueAtTime(587.33, globalAudioCtx.currentTime); 
        osc.frequency.setValueAtTime(880.00, globalAudioCtx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.08, globalAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, globalAudioCtx.currentTime + 0.3);
        osc.start(); osc.stop(globalAudioCtx.currentTime + 0.3);
    } else if (type === 'fail') {
        osc.frequency.setValueAtTime(220.00, globalAudioCtx.currentTime);
        osc.frequency.setValueAtTime(130.81, globalAudioCtx.currentTime + 0.12);
        gain.gain.setValueAtTime(0.12, globalAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, globalAudioCtx.currentTime + 0.4);
        osc.start(); osc.stop(globalAudioCtx.currentTime + 0.4);
    }
}

function triggerConfetti() {
    for (let i = 0; i < 40; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = ['#FF0055', '#00FF66', '#6C5CE7', '#FFD166'][Math.floor(Math.random() * 4)];
        confetti.style.transform = `scale(${Math.random() * 0.8 + 0.5})`;
        confetti.style.animationDelay = Math.random() * 1.2 + 's';
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 4000);
    }
}

// --- HISTORIQUE DES LOGS EN ROUGE ---
function registerError(compObj) {
    if (!errorHistory.some(f => f.en === compObj.en)) {
        errorHistory.push(compObj);
        localStorage.setItem('oe_error_history_fin', JSON.stringify(errorHistory));
    }
}
function removeError(englishName) {
    errorHistory = errorHistory.filter(f => f.en !== englishName);
    localStorage.setItem('oe_error_history_fin', JSON.stringify(errorHistory));
}

function getUserPlayerLevel() {
    return Math.floor(totalPoints / 150) + 1;
}

// --- SYSTEME DE TITRES FINANCIERS ---
function updateLevelAndTitle() {
    const pLevel = getUserPlayerLevel();
    const levelEl = document.getElementById('user-level');
    const titleEl = document.getElementById('user-title');
    if (levelEl) levelEl.innerText = pLevel;

    let title = "Trader Liquidé 📉";
    if (pLevel >= 3) title = "Scalper Ambulant 📊";
    if (pLevel >= 6) title = "Analyste de Fonds Alternatifs 🏛️";
    if (pLevel >= 5) checkAndUnlockBadge("polyglotte"); 
    if (pLevel >= 9) title = "Gestionnaire de Portefeuille Senior 🚀";
    if (pLevel >= 12) title = "Gouverneur de la Banque Centrale 🏛️";
    if (pLevel >= 15) title = "Loup de Wall Street G.O.A.T 🌍";

    if (titleEl) titleEl.innerText = title;
    if (typeof updateLevelLockUI === 'function') updateLevelLockUI();
}

function resetStats() {
    if (confirm("Confirmer la liquidation totale de ton portefeuille et la réinitialisation de ton historique de trading ?")) {
        const keysToRemove = ['oe_total_points_fin', 'oe_high_quiz_fin', 'oe_high_speak_fin', 'oe_high_timeattack_fin', 'oe_max_streak_fin', 'oe_fav_fin', 'oe_error_history_fin', 'oe_unlocked_badges_fin'];
        keysToRemove.forEach(key => localStorage.removeItem(key));
        totalPoints = 0; highScores = { quiz: 0, speak: 0, timeattack: 0 }; maxStreak = 0; currentStreak = 0; errorHistory = []; unlockedBadges = []; favoriteComponents = [];
        document.getElementById('total-points').innerText = totalPoints;
        document.getElementById('streak-count').innerText = currentStreak;
        document.getElementById('stat-high-quiz').innerText = 0;
        document.getElementById('stat-high-speak').innerText = 0;
        document.getElementById('stat-high-timeattack').innerText = 0;
        document.getElementById('stat-max-streak').innerText = 0;
        updateLevelAndTitle();
        if (typeof renderDict === 'function') renderDict();
        if (typeof updateFlashcard === 'function') updateFlashcard();
        if (typeof renderBadgesUI === 'function') renderBadgesUI();
        if (typeof renderErrorHistory === 'function') renderErrorHistory();
        alert("Registre vidé. Prêt pour une nouvelle pré-saison de trading !");
    }
}

function saveStats() {
    localStorage.setItem('oe_total_points_fin', totalPoints);
    localStorage.setItem('oe_high_quiz_fin', highScores.quiz);
    localStorage.setItem('oe_high_speak_fin', highScores.speak); 
    localStorage.setItem('oe_high_timeattack_fin', highScores.timeattack);
    localStorage.setItem('oe_max_streak_fin', maxStreak);
}

function loadStats() {
    totalPoints = parseInt(localStorage.getItem('oe_total_points_fin')) || 0;
    highScores.quiz = parseInt(localStorage.getItem('oe_high_quiz_fin')) || 0;
    highScores.speak = parseInt(localStorage.getItem('oe_high_speak_fin')) || 0; 
    highScores.timeattack = parseInt(localStorage.getItem('oe_high_timeattack_fin')) || 0;
    maxStreak = parseInt(localStorage.getItem('oe_max_streak_fin')) || 0;
    favoriteComponents = JSON.parse(localStorage.getItem('oe_fav_fin')) || [];
    errorHistory = JSON.parse(localStorage.getItem('oe_error_history_fin')) || [];
    unlockedBadges = JSON.parse(localStorage.getItem('oe_unlocked_badges_fin')) || [];
    
    document.documentElement.classList.add('dark');
    
    const totalPointsEl = document.getElementById('total-points');
    if (totalPointsEl) totalPointsEl.innerText = totalPoints;
    updateLevelAndTitle();
}