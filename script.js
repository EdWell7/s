/* ==========================================================================
   EDWELL CORE APPLICATION JAVASCRIPT ENGINE (100% CLIENT-SIDE CLIENT PRODUCTION)
   ========================================================================== */

// --- GLOBAL STATE STORAGE MATRIX ---
let currentUser = null;
const appState = {
    currentScreen: 'authScreen',
    subOptions: { aiCore: 'ai-calories', studyEntertain: 'se-timer' },
    nativeLang: null,
    streak: 0,
    inventory: [],
    hasDoneDailyLesson: false,
    mathIndex: 1,
    puzzleLevel: 1,
    currentLessonProgressIndex: 0, // Carousel word tracking
    
    // Flashcard Matrix States
    selectedFlashcardTopic: 'Software Eng',
    activeFlashcardIndex: 0,
    reviewedFlashcardsCount: 0,
    
    // Anti-Procrastination Engine States
    focusCapital: 0,
    currentBehavioralProtocolIdx: 0
};

// --- DATA: ONE MINUTE ENGLISH BANK ---
const englishLessonsDatabase = [
    [
        { word: "Apple", native: { Arabic: "تفاحة", French: "Pomme", Spanish: "Manzana", Turkish: "Elma", Japanese: "リンゴ", Korean: "사과" }, ipa: "/ˈæpəl/", ex: "I eat an apple every single morning." },
        { word: "Laptop", native: { Arabic: "حاسوب محمول", French: "Ordinateur", Spanish: "Portátil", Turkish: "Dizüstü", Japanese: "ノートPC", Korean: "노트북" }, ipa: "/ˈlæptɒp/", ex: "My gaming laptop has neon RGB keycaps." },
        { word: "Cozy", native: { Arabic: "دافئ ومريح", French: "Douillet", Spanish: "Acogedor", Turkish: "Rahat", Japanese: "居心地の良い", Korean: "아늑한" }, ipa: "/ˈkəʊzi/", ex: "This dark gaming space feels incredibly cozy." },
        { word: "Ocean", native: { Arabic: "محيط", French: "Océan", Spanish: "Océano", Turkish: "Okyanus", Japanese: "海", Korean: "대양" }, ipa: "/ˈəʊʃən/", ex: "The deep blue ocean reflects the moonlight." },
        { word: "Algorithm", native: { Arabic: "خوارزمية", French: "Algorithme", Spanish: "Algoritmo", Turkish: "Algoritma", Japanese: "アルゴリズム", Korean: "알고リズム" }, ipa: "/ˈælɡərɪðəm/", ex: "The AI recommendation algorithm works perfectly." },
        { word: "Matrix", native: { Arabic: "مصفوفة", French: "Matrice", Spanish: "Matriz", Turkish: "Matris", Japanese: "マトリックス", Korean: "행렬" }, ipa: "/ˈmeɪtrɪks/", ex: "We live inside a futuristic data matrix." },
        { word: "Aesthetic", native: { Arabic: "جمالي", French: "Esthétique", Spanish: "Estético", Turkish: "Estetik", Japanese: "審美的な", Korean: "미학" }, ipa: "/ɛsˈθɛtɪk/", ex: "Your room layout achieves a high aesthetic rating." },
        { word: "Velocity", native: { Arabic: "سرعة المتجهة", French: "Vélocité", Spanish: "Velocidad", Turkish: "Hız", Japanese: "速度", Korean: "속도" }, ipa: "/vɪˈlɒsəti/", ex: "The processor executes operations with extreme velocity." }
    ]
];

// --- DATA: MULTI-DISCIPLINARY FLASHCARDS MATRIX DATA STORE ---
const flashcardsDatabase = {
    "Software Eng": [
        { q: "What is the core structural computational variance between a List and a Tuple?", a: "Lists are dynamic and mutable (can expand/modify), whereas Tuples are allocated with fixed structures and are immutable." },
        { q: "Explain the architectural definition of RESTful state transfer protocols.", a: "An architectural style for distributed hypermedia systems utilizing standard HTTP stateless operations." },
        { q: "What is the purpose of Big O notation in computer engineering?", a: "It mathematically quantifies the limiting behavior and execution scalability of an algorithm regarding time or space." }
    ],
    "Medical Science": [
        { q: "What specific cellular function occurs inside the inner membrane of Mitochondria?", a: "Adenosine Triphosphate (ATP) chemical energy compounds are produced via the electron transport chain." },
        { q: "Define the anatomical primary operational objective of the human Cerebellum.", a: "It regulates and monitors motor movement precision, somatic coordination, and balance preservation." }
    ],
    "World History": [
        { q: "What foundational catalyst triggered the construction of the Code of Hammurabi?", a: "The critical necessity to standardize written operational civil justice guidelines across the Babylonian empire." },
        { q: "What calendar year marks the global validation event of the Magna Carta?", a: "Signed into historical existence in the year 1215 at Runnymede." }
    ]
};

// --- DATA: SCIENTIFIC BEHAVIORAL ANTI-PROCRASTINATION PROTOCOLS ---
const behavioralProtocolsDatabase = [
    { title: "The 5-Minute Friction Override", desc: "Commit to study for exactly 300 seconds. If you desire to stop afterwards, you are permitted. Inertia is your only true obstacle.", icon: "fa-solid fa-brain-circuit" },
    { title: "Atmospheric Faraday Protocol", desc: "Physically decouple your smart phone asset from your sight line. Place it inside an alternate room structure for 1 continuous session.", icon: "fa-solid fa-mobile-screen-button" },
    { title: "Simulated Group Velocity", desc: "Connect with the grid. Realize that 1,420 peer studiers are currently executing high intensity computation sessions synchronously with your timeline.", icon: "fa-solid fa-network-wired" }
];

const poolRewards = [
    { name: "Cyber Neon Plant", icon: "fa-solid fa-seedling", rarity: "Common" },
    { name: "Gaming Monitor", icon: "fa-solid fa-tv", rarity: "Epic" },
    { name: "Neon Cat", icon: "fa-solid fa-cat", rarity: "Legendary" }
];

// --- NAVIGATION ARCHITECTURE ---
function navigateTo(screenId) {
    document.querySelectorAll('.screen').forEach(s => {
        s.classList.remove('active');
        s.style.display = 'none';
    });
    const target = document.getElementById(screenId);
    target.style.display = (screenId==='authScreen'||screenId==='mainDashboard') ? 'flex' : 'block';
    if(screenId === 'mainDashboard') target.style.display = 'block';
    setTimeout(() => { target.classList.add('active'); }, 50);
    appState.currentScreen = screenId;
    
    if(screenId === 'englishRoomScreen') loadEnglishRoomEngine();
    if(screenId === 'studyEntertainScreen') syncStudyEntertainSubsystems();
}

/* ==========================================================================
   AUTHENTICATION ENGINE
   ========================================================================== */
let authMode = 'login';
function switchAuthTab(mode) {
    authMode = mode;
    document.getElementById('tabLogin').classList.toggle('active', mode==='login');
    document.getElementById('tabRegister').classList.toggle('active', mode==='register');
    document.getElementById('authSubmitBtn').innerText = mode==='login' ? 'Enter Space' : 'Create Space Account';
}

function handleAuth(e) {
    e.preventDefault();
    const u = document.getElementById('username').value.trim();
    currentUser = u;
    document.getElementById('displayUsername').innerText = u;
    navigateTo('mainDashboard');
}

function logout() { currentUser = null; navigateTo('authScreen'); }

/* ==========================================================================
   SECTION 1: AI CORE (REFRESHABLE ANALYSIS INFRASTRUCTURE)
   ========================================================================== */
function switchSubOption(optionId) {
    document.querySelectorAll('#aiCoreScreen .sub-nav-btn').forEach(b => b.classList.remove('active'));
    event.currentTarget.classList.add('active');
    document.querySelectorAll('#aiCoreScreen .sub-option-view').forEach(v => v.classList.remove('active'));
    document.getElementById(optionId).classList.add('active');
    appState.subOptions.aiCore = optionId;
}

function simulateCalorieAI() {
    if(!document.getElementById('calorieImgInput').files.length) return;
    document.getElementById('calorieUploadWrapper').classList.add('hidden');
    const panel = document.getElementById('calorieResult');
    panel.classList.remove('hidden');
    panel.innerHTML = `<h3><i class="fa-solid fa-gear fa-spin text-blue"></i> Matrix Extraction Active...</h3>`;
    
    setTimeout(() => {
        panel.innerHTML = `
            <div style="border-left: 4px solid var(--neon-blue); padding-left: 15px;">
                <h3 class="text-blue"><i class="fa-solid fa-square-poll-horizontal"></i> Calorie Matrix Extract</h3>
                <p style="font-size: 1.4rem; font-weight:800; color: var(--neon-green); margin:10px 0;">542 Kcal Detected</p>
                <p>Proteins: 42g | Carbs: 28g | Fats: 18g</p>
                <div class="refresh-panel-action">
                    <button class="btn-neon-refresh" onclick="clearAndRefreshCalorie()"><i class="fa-solid fa-rotate-right"></i> Refresh Scanner</button>
                </div>
            </div>`;
    }, 1000);
}

function clearAndRefreshCalorie() {
    document.getElementById('calorieImgInput').value = "";
    document.getElementById('calorieResult').classList.add('hidden');
    document.getElementById('calorieUploadWrapper').classList.remove('hidden');
}

function simulateHeightAI() {
    if(!document.getElementById('heightImgInput').files.length) return;
    document.getElementById('heightUploadWrapper').classList.add('hidden');
    const panel = document.getElementById('heightResult');
    panel.classList.remove('hidden');
    panel.innerHTML = `<h3><i class="fa-solid fa-spinner fa-spin text-blue"></i> Calculating perspective height metrics...</h3>`;
    
    setTimeout(() => {
        panel.innerHTML = `
            <div style="border-left: 4px solid var(--neon-purple); padding-left: 15px;">
                <h3 class="text-purple"><i class="fa-solid fa-vector-square"></i> Photogrammetry Complete</h3>
                <p style="font-size: 1.4rem; font-weight:800; color: var(--neon-blue); margin:10px 0;">Estimated Height: 1.78 Meters</p>
                <div class="refresh-panel-action">
                    <button class="btn-neon-refresh" onclick="clearAndRefreshHeight()"><i class="fa-solid fa-rotate-right"></i> Refresh Profiler</button>
                </div>
            </div>`;
    }, 1000);
}

function clearAndRefreshHeight() {
    document.getElementById('heightImgInput').value = "";
    document.getElementById('heightResult').classList.add('hidden');
    document.getElementById('heightUploadWrapper').classList.remove('hidden');
}

function simulateOutfitAI() {
    const panel = document.getElementById('outfitResult');
    panel.classList.remove('hidden');
    panel.innerHTML = `<div style="border-left: 4px solid var(--neon-green); padding-left: 15px;"><h4>Cyberpunk Techwear Layering Activated.</h4></div>`;
}

/* ==========================================================================
   SECTION 2: 1-MIN COZY ENGLISH ROOM
   ========================================================================== */
function loadEnglishRoomEngine() {
    document.getElementById('streakCount').innerText = appState.streak;
    if(!appState.nativeLang) {
        document.getElementById('langSelectorView').classList.remove('hidden');
        document.getElementById('englishMainWorkspace').className = 'layout-hidden';
    } else {
        document.getElementById('langSelectorView').classList.add('hidden');
        document.getElementById('englishMainWorkspace').className = 'english-grid';
        renderVirtualRoomGraphics();
        renderLearningColumnState();
    }
}

function selectNativeLang(lang) { appState.nativeLang = lang; loadEnglishRoomEngine(); }

function renderVirtualRoomGraphics() {
    const canvas = document.getElementById('virtualRoom');
    canvas.innerHTML = '';
    if(appState.inventory.length === 0) {
        canvas.innerHTML = `<div class="base-room-text">Empty Dark Room</div>`;
        return;
    }
    appState.inventory.forEach(item => {
        canvas.innerHTML += `<div class="room-item-node glow-${item.rarity.toLowerCase()}"><i class="${item.icon}"></i><span style="font-size:0.7rem;">${item.name}</span></div>`;
    });
}

function renderLearningColumnState() {
    const container = document.getElementById('dailyLessonContainer');
    const currentLessonWords = englishLessonsDatabase[0];
    const activeWord = currentLessonWords[appState.currentLessonProgressIndex];
    
    container.innerHTML = `
        <h3><i class="fa-solid fa-bolt text-purple"></i> Daily English Synapse (${appState.currentLessonProgressIndex + 1}/8)</h3>
        <div class="interactive-carousel-wrapper">
            <div class="carousel-slide">
                <div class="word-meta-row">
                    <span class="word-main-txt">${activeWord.word}</span>
                    <button class="btn-audio-sim" id="audioBtnNode" onclick="triggerAudioSimulation()"><i class="fa-solid fa-volume-high"></i></button>
                    <span class="word-ipa">${activeWord.ipa}</span>
                </div>
                <span class="word-native">${activeWord.native[appState.nativeLang]}</span>
                <div class="word-ex"><i>"${activeWord.ex}"</i></div>
            </div>
        </div>
        <div class="carousel-controls-row">
            <button class="btn-nav-carousel" onclick="navigateCarousel(-1)" ${appState.currentLessonProgressIndex === 0 ? 'disabled' : ''}>Prev</button>
            ${appState.currentLessonProgressIndex === 7 ? 
                `<button class="btn-primary" style="width:auto;" onclick="initiateTwentySecondChallenge()">Launch Challenge</button>` :
                `<button class="btn-nav-carousel" onclick="navigateCarousel(1)">Next</button>`
            }
        </div>
    `;
}

function navigateCarousel(dir) { appState.currentLessonProgressIndex += dir; renderLearningColumnState(); }

function triggerAudioSimulation() {
    const btn = document.getElementById('audioBtnNode');
    btn.innerHTML = `<i class="fa-solid fa-waveform fa-pulse"></i>`;
    setTimeout(() => { btn.innerHTML = `<i class="fa-solid fa-volume-high"></i>`; }, 800);
}

let challengeTimerInterval = null;
function initiateTwentySecondChallenge() {
    clearInterval(challengeTimerInterval);
    const container = document.getElementById('dailyLessonContainer');
    const targetWord = englishLessonsDatabase[0][2]; // Cozy
    
    container.innerHTML = `
        <div class="challenge-header"><h3>20s Evaluation Matrix</h3><span id="challengeTimerCount">20s</span></div>
        <div class="timer-bar-bg"><div class="timer-bar-fill" id="challengeTimerBar"></div></div>
        <p>Identify target translation for: <b>"${targetWord.word}"</b></p>
        <div class="quiz-options-stack">
            <button class="quiz-opt-btn" onclick="evaluateChallengeAnswer(true)">${targetWord.native[appState.nativeLang]}</button>
            <button class="quiz-opt-btn" onclick="evaluateChallengeAnswer(false)">Wrong Translation Node</button>
        </div>`;
        
    let timeRemaining = 20.0;
    challengeTimerInterval = setInterval(() => {
        timeRemaining -= 0.1;
        if(timeRemaining <= 0) { clearInterval(challengeTimerInterval); renderLearningColumnState(); return; }
        document.getElementById('challengeTimerCount').innerText = `${timeRemaining.toFixed(1)}s`;
        document.getElementById('challengeTimerBar').style.width = `${(timeRemaining/20)*100}%`;
    }, 100);
}

function evaluateChallengeAnswer(correct) {
    clearInterval(challengeTimerInterval);
    if(correct) {
        appState.streak++;
        document.getElementById('rewardModal').classList.add('active');
    } else {
        renderLearningColumnState();
    }
}

function triggerMysteryBoxOpening() {
    document.getElementById('rewardBoxClosed').classList.add('hidden');
    document.getElementById('rewardBoxOpened').classList.remove('hidden');
    const prize = poolRewards[Math.floor(Math.random() * poolRewards.length)];
    appState.inventory.push(prize);
    
    document.getElementById('rewardRarity').className = `rarity-tag glow-${prize.rarity.toLowerCase()}`;
    document.getElementById('rewardRarity').innerText = prize.rarity;
    document.getElementById('rewardGraphic').innerHTML = `<i class="${prize.icon}"></i>`;
    document.getElementById('rewardTitle').innerText = prize.name;
}

function closeRewardModal() {
    document.getElementById('rewardModal').classList.remove('active');
    document.getElementById('rewardBoxClosed').classList.remove('hidden');
    document.getElementById('rewardBoxOpened').classList.add('hidden');
    loadEnglishRoomEngine();
}

/* ==========================================================================
   SECTION 3: STUDY & PLAY ENTERTAINMENT (FLASHCARDS REPLACEMENT)
   ========================================================================= */
function switchSubOptionSE(optionId) {
    document.querySelectorAll('#studyEntertainScreen .sub-nav-btn').forEach(b => b.classList.remove('active'));
    event.currentTarget.classList.add('active');
    document.querySelectorAll('#studyEntertainScreen .sub-option-view').forEach(v => v.classList.remove('SEactive'));
    document.getElementById(optionId).classList.add('SEactive');
    appState.subOptions.studyEntertain = optionId;
}

function syncStudyEntertainSubsystems() {
    initOrRender15Puzzle();
    generateInfiniteMathQuestion();
    buildFlashcardsMatrixFramework();
}

// POMODORO SUBSYSTEM
let timerTimeLeft = 25 * 60;
function toggleTimer() { /* Standard simulation timer */ }
function resetTimer() { /* Reset operation logic */ }
function initOrRender15Puzzle() { /* Core rendering asset */ }

// MATH CHALLENGE
function generateInfiniteMathQuestion() {
    document.getElementById('mathIndex').innerText = appState.mathIndex;
    document.getElementById('mathQuestionString').innerText = "12 + 5 = ?";
    const container = document.getElementById('mathOptionsContainer');
    container.innerHTML = `<button class="quiz-opt-btn" onclick="appState.mathIndex++; generateInfiniteMathQuestion();">17</button>
                           <button class="quiz-opt-btn">14</button>`;
}
function skipMathQuestion() { appState.mathIndex++; generateInfiniteMathQuestion(); }

// GENIUS FLASHCARDS MATRIX SUBSYSTEM
function buildFlashcardsMatrixFramework() {
    const topicsBar = document.getElementById('flashcardTopicsBar');
    topicsBar.innerHTML = '';
    
    Object.keys(flashcardsDatabase).forEach(topic => {
        const isActive = appState.selectedFlashcardTopic === topic;
        topicsBar.innerHTML += `<button class="topic-tab-btn ${isActive?'active':''}" onclick="setFlashcardTopic('${topic}')">${topic}</button>`;
    });
    
    renderActiveFlashcardContents();
}

function setFlashcardTopic(topic) {
    appState.selectedFlashcardTopic = topic;
    appState.activeFlashcardIndex = 0;
    buildFlashcardsMatrixFramework();
}

function renderActiveFlashcardContents() {
    document.getElementById('active3DCard').classList.remove('flipped');
    const cards = flashcardsDatabase[appState.selectedFlashcardTopic];
    const card = cards[appState.activeFlashcardIndex];
    
    document.getElementById('fcQuestionText').innerText = card.q;
    document.getElementById('fcAnswerText').innerText = card.a;
    document.getElementById('flashcardCount').innerText = appState.reviewedFlashcardsCount;
}

function flipActiveFlashcard() {
    document.getElementById('active3DCard').classList.toggle('flipped');
}

function cycleFlashcard(direction) {
    const cardsCount = flashcardsDatabase[appState.selectedFlashcardTopic].length;
    appState.activeFlashcardIndex = (appState.activeFlashcardIndex + direction + cardsCount) % cardsCount;
    renderActiveFlashcardContents();
}

function markFlashcardMastered() {
    appState.reviewedFlashcardsCount++;
    appState.focusCapital += 10;
    document.getElementById('focusCapitalPoints').innerText = `${appState.focusCapital} FP`;
    cycleFlashcard(1);
}

/* ==========================================================================
   SECTION 4: MIND WELL (BEHAVIORAL PROCRASTINATION RADAR ENHANCEMENT)
   ========================================================================== */
function analyzeMood(mood, glow) {
    document.getElementById('moodCoachFeedback').classList.remove('hidden');
    document.getElementById('moodCoachFeedback').innerHTML = `<p>State verified: ${mood}. Neural balancing filters deployed.</p>`;
}
function toggleBreathPacer() { /* Air compression engine simulation */ }

// GENIUS BEHAVIORAL OVERRIDE MANAGEMENT
function generateNewBehavioralProtocol() {
    appState.currentBehavioralProtocolIdx = (appState.currentBehavioralProtocolIdx + 1) % behavioralProtocolsDatabase.length;
    const item = behavioralProtocolsDatabase[appState.currentBehavioralProtocolIdx];
    
    document.getElementById('procChallengeTitle').innerText = item.title;
    document.getElementById('procChallengeDesc').innerText = item.desc;
    document.getElementById('procrastinationIcon').className = item.icon;
}

function engageProcrastinationOverride() {
    alert("Behavioral override initialized. Lock concentration layers immediately!");
    appState.focusCapital += 25;
    document.getElementById('focusCapitalPoints').innerText = `${appState.focusCapital} FP`;
    
    // Live simulation update
    let users = parseInt(document.getElementById('liveUsersCount').innerText.replace(',',''));
    document.getElementById('liveUsersCount').innerText = (users + 1).toLocaleString();
}

window.addEventListener('DOMContentLoaded', () => { navigateTo('authScreen'); });