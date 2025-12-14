// Game State
const state = {
    hero: {
        name: "Novice",
        level: 1,
        xp: 0,
        xpToNextLevel: 100
    },
    currentMonster: null,
    monsterIndex: 0,
    activeQuest: null,
    dailyQuests: [],
    lang: 'en' // 'en', 'ja', or 'dual'
};

// DOM Elements
const ui = {
    // Header
    langToggle: document.getElementById('lang-toggle'),
    labelHero: document.getElementById('label-hero'),
    labelLvl: document.getElementById('label-lvl'),
    labelXp: document.getElementById('label-xp'),

    // Views
    viewHub: document.getElementById('view-hub'),
    viewStudy: document.getElementById('view-study'),
    viewBattle: document.getElementById('view-battle'),

    // Hub
    textTodayQuests: document.getElementById('text-today-quests'),
    textChooseTopic: document.getElementById('text-choose-topic'),
    questGrid: document.getElementById('quest-grid'),

    // Study
    studyIcon: document.getElementById('study-icon'),
    studyCategory: document.getElementById('study-category'),
    studyTitle: document.getElementById('study-title'),
    studyFact: document.getElementById('study-fact'),
    startBattleBtn: document.getElementById('start-battle-btn'),

    // Battle
    heroName: document.getElementById('hero-name'),
    heroLevel: document.getElementById('hero-level'),
    xpBar: document.getElementById('xp-bar'),
    monsterHpBar: document.getElementById('monster-hp-bar'),
    monsterHpText: document.getElementById('monster-hp-text'),
    monsterName: document.getElementById('monster-name'),
    monsterSprite: document.getElementById('monster-sprite'),
    questionText: document.getElementById('question-text'),
    optionsGrid: document.getElementById('options-grid'),
    damageOverlay: document.getElementById('damage-overlay'),

    // Footer
    scribeBtn: document.getElementById('scribe-btn'),
    scribeModal: document.getElementById('scribe-modal'),
    closeModal: document.querySelector('.close-modal'),
    scribeForm: document.getElementById('scribe-form'),
    textScribeTitle: document.getElementById('text-scribe-title'),
    textScribeDesc: document.getElementById('text-scribe-desc'),
    btnScribeSubmit: document.getElementById('btn-scribe-submit'),
    inputQ: document.getElementById('input-q'),
    inputA: document.getElementById('input-a'),
    inputW1: document.getElementById('input-w1'),
    inputW2: document.getElementById('input-w2')
};

// Init
function init() {
    generateDailyQuests();
    updateLanguage(); // Set initial text
    renderQuestBoard();
    updateStatsUI();
    setupEventListeners();
    switchView('hub');
}

// Localization Helper
function t(key) {
    if (state.lang === 'dual') {
        return `<span class="text-primary">${UI_TEXT['en'][key]}</span><span class="text-secondary">${UI_TEXT['ja'][key]}</span>`;
    }
    return UI_TEXT[state.lang][key] || key;
}

function getProp(obj, prop) {
    if (state.lang === 'dual' && obj[prop + '_ja']) {
        return `<span class="text-primary">${obj[prop]}</span><span class="text-secondary">${obj[prop + '_ja']}</span>`;
    }
    if (state.lang === 'ja' && obj[prop + '_ja']) {
        return obj[prop + '_ja'];
    }
    return obj[prop];
}

function updateLanguage() {
    // Update Static UI
    ui.labelHero.innerHTML = t('heroLabel');
    ui.labelLvl.innerHTML = t('lvlLabel');
    ui.labelXp.innerHTML = t('xpLabel');
    ui.textTodayQuests.innerHTML = t('todayQuests');
    ui.textChooseTopic.innerHTML = t('chooseTopic');
    ui.startBattleBtn.innerHTML = t('readyBtn');
    ui.scribeBtn.innerHTML = t('scribeBtn');
    ui.textScribeTitle.innerHTML = t('scribeTitle');
    ui.textScribeDesc.innerHTML = t('scribeDesc');
    ui.btnScribeSubmit.innerHTML = t('scribeSubmit');

    // Placeholders can't be HTML, so we use EN for dual or specific lang
    const phLang = state.lang === 'dual' ? 'en' : state.lang;
    ui.inputQ.placeholder = UI_TEXT[phLang]['qPlaceholder'];
    ui.inputA.placeholder = UI_TEXT[phLang]['aPlaceholder'];
    ui.inputW1.placeholder = UI_TEXT[phLang]['w1Placeholder'];
    ui.inputW2.placeholder = UI_TEXT[phLang]['w2Placeholder'];

    let toggleText = 'EN / JP';
    if (state.lang === 'en') toggleText = 'EN / JP';
    if (state.lang === 'ja') toggleText = 'JP / DUAL';
    if (state.lang === 'dual') toggleText = 'DUAL / EN';
    ui.langToggle.textContent = toggleText;

    // Re-render current view content
    if (!ui.viewHub.classList.contains('hidden')) {
        renderQuestBoard();
    } else if (!ui.viewStudy.classList.contains('hidden') && state.activeQuest) {
        renderStudyView();
    } else if (!ui.viewBattle.classList.contains('hidden') && state.currentMonster) {
        updateMonsterUI();
        // For battle question, we force reload to apply dual text
        loadBattleQuestion();
    }
}

function toggleLanguage() {
    if (state.lang === 'en') state.lang = 'ja';
    else if (state.lang === 'ja') state.lang = 'dual';
    else state.lang = 'en';

    updateLanguage();
}

// Navigation
function switchView(viewName) {
    ui.viewHub.classList.add('hidden');
    ui.viewStudy.classList.add('hidden');
    ui.viewBattle.classList.add('hidden');

    if (viewName === 'hub') ui.viewHub.classList.remove('hidden');
    if (viewName === 'study') ui.viewStudy.classList.remove('hidden');
    if (viewName === 'battle') ui.viewBattle.classList.remove('hidden');
}

// Hub Logic
function generateDailyQuests() {
    const shuffled = [...QUEST_DATA].sort(() => Math.random() - 0.5);
    state.dailyQuests = shuffled.slice(0, 3);
}

function renderQuestBoard() {
    ui.questGrid.innerHTML = '';
    state.dailyQuests.forEach(quest => {
        const card = document.createElement('div');
        card.className = 'quest-card';
        card.innerHTML = `
            <div class="quest-icon">${quest.icon}</div>
            <div class="quest-info">
                <h3>${getProp(quest, 'category')}</h3>
                <p>${getProp(quest, 'title')}</p>
            </div>
        `;
        card.onclick = () => startStudy(quest);
        ui.questGrid.appendChild(card);
    });
}

// Study Logic
function startStudy(quest) {
    state.activeQuest = quest;
    renderStudyView();
    switchView('study');
}

function renderStudyView() {
    const q = state.activeQuest;
    ui.studyIcon.textContent = q.icon;
    ui.studyCategory.innerHTML = getProp(q, 'category');
    ui.studyTitle.innerHTML = getProp(q, 'title');
    ui.studyFact.innerHTML = getProp(q, 'fact');
}

// Battle Logic
function startBattle() {
    spawnMonster();
    loadBattleQuestion();
    switchView('battle');
}

function spawnMonster() {
    const template = MONSTERS[state.monsterIndex % MONSTERS.length];
    state.currentMonster = {
        ...template,
        currentHp: template.hp,
        maxHp: template.hp
    };
    updateMonsterUI();
}

function loadBattleQuestion() {
    const q = state.activeQuest;

    ui.questionText.innerHTML = getProp(q, 'question');
    ui.optionsGrid.innerHTML = '';

    const shuffledAnswers = [...q.answers].sort(() => Math.random() - 0.5);

    shuffledAnswers.forEach(ans => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerHTML = getProp(ans, 'text');
        btn.onclick = () => handleAnswer(ans, btn);
        ui.optionsGrid.appendChild(btn);
    });
}

function handleAnswer(answer, btnElement) {
    const buttons = ui.optionsGrid.querySelectorAll('button');
    buttons.forEach(b => b.disabled = true);

    if (answer.correct) {
        btnElement.classList.add('correct');
        dealDamage(50);
    } else {
        btnElement.classList.add('wrong');
        buttons.forEach(b => {
            // Check against raw text for matching (simplified)
            // In dual mode, innerHTML has spans, so we check if it contains the correct text
            // This is a bit hacky for MVP but works if we check the data source
            const correctText = answer.correct ? getProp(answer, 'text') : getProp(state.activeQuest.answers.find(a => a.correct), 'text');

            // Compare raw text content to avoid HTML mismatch issues
            if (b.innerText.includes(state.activeQuest.answers.find(a => a.correct).text)) {
                b.classList.add('correct');
            }
        });
        ui.monsterSprite.classList.add('hit');
        setTimeout(() => ui.monsterSprite.classList.remove('hit'), 500);
        dealDamage(10);
    }
}

function dealDamage(amount) {
    state.currentMonster.currentHp = Math.max(0, state.currentMonster.currentHp - amount);

    showDamageNumber(amount);
    ui.monsterSprite.classList.add('hit');
    setTimeout(() => ui.monsterSprite.classList.remove('hit'), 500);

    updateMonsterUI();

    if (state.currentMonster.currentHp <= 0) {
        victory();
    } else {
        setTimeout(() => {
            loadBattleQuestion();
        }, 1500);
    }
}

function victory() {
    ui.questionText.innerHTML = `${t('victory')} ${getProp(state.activeQuest, 'category')}!`;
    ui.optionsGrid.innerHTML = '';

    gainXp(state.currentMonster.xp);

    setTimeout(() => {
        generateDailyQuests();
        renderQuestBoard();
        switchView('hub');
    }, 2500);
}

function gainXp(amount) {
    state.hero.xp += amount;
    if (state.hero.xp >= state.hero.xpToNextLevel) {
        levelUp();
    }
    updateStatsUI();
}

function levelUp() {
    state.hero.level++;
    state.hero.xp -= state.hero.xpToNextLevel;
    state.hero.xpToNextLevel = Math.floor(state.hero.xpToNextLevel * 1.5);
    alert(`Level Up!`);
}

function showDamageNumber(num) {
    ui.damageOverlay.textContent = `-${num}`;
    ui.damageOverlay.classList.remove('show');
    void ui.damageOverlay.offsetWidth;
    ui.damageOverlay.classList.add('show');
}

// UI Updates
function updateStatsUI() {
    ui.heroLevel.textContent = state.hero.level;
    const xpPct = (state.hero.xp / state.hero.xpToNextLevel) * 100;
    ui.xpBar.style.width = `${xpPct}%`;
}

function updateMonsterUI() {
    const m = state.currentMonster;
    ui.monsterName.innerHTML = getProp(m, 'name');
    ui.monsterSprite.textContent = m.sprite;

    const hpPct = (m.currentHp / m.maxHp) * 100;
    ui.monsterHpBar.style.width = `${hpPct}%`;
    ui.monsterHpText.textContent = `${m.currentHp}/${m.maxHp}`;
}

// Event Listeners
function setupEventListeners() {
    ui.langToggle.onclick = toggleLanguage;
    ui.startBattleBtn.onclick = startBattle;

    ui.scribeBtn.onclick = () => ui.scribeModal.classList.remove('hidden');
    ui.closeModal.onclick = () => ui.scribeModal.classList.add('hidden');

    window.onclick = (e) => {
        if (e.target === ui.scribeModal) {
            ui.scribeModal.classList.add('hidden');
        }
    };

    ui.scribeForm.onsubmit = (e) => {
        e.preventDefault();
        alert(state.lang === 'en' ? "Scroll Scribed!" : "巻物が記されました！");
        ui.scribeModal.classList.add('hidden');
    };
}

// Start
init();
