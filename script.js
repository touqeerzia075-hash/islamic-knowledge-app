// =========================
// Islamic Knowledge Quiz App (Grade A polish)
// Features: categories, quiz engine, progress, feedback + explanations,
// timer, animations/transitions, localStorage highscores, edge-case handling.
// =========================

// === Question Bank (60 Questions Total - 20 per category) ===
const questionBank = {
    pillars: [
        {
            question: "How many pillars are there in Islam?",
            options: ["4", "5", "6", "7"],
            correct: 1,
            explanation: "The five pillars of Islam are the foundation of Muslim life: Shahada, Salah, Zakat, Sawm, and Hajj."
        },
        {
            question: "Which of these is NOT one of the five pillars of Islam?",
            options: ["Salah", "Hajj", "Zakat", "Reading Quran"],
            correct: 3,
            explanation: "Reading the Quran is highly rewarded and recommended, but it is not one of the five obligatory pillars."
        },
        {
            question: "What is the first pillar of Islam?",
            options: ["Salah (Prayer)", "Shahada (Declaration of Faith)", "Zakat (Charity)", "Sawm (Fasting)"],
            correct: 1,
            explanation: "Shahada is the declaration: 'There is no god but Allah, and Muhammad ﷺ is His messenger.'"
        },
        {
            question: "How many times a day do Muslims perform obligatory Salah?",
            options: ["3 times", "4 times", "5 times", "7 times"],
            correct: 2,
            explanation: "Muslims pray five times daily: Fajr, Dhuhr, Asr, Maghrib, and Isha."
        },
        {
            question: "In which month do Muslims observe obligatory fasting (Sawm)?",
            options: ["Muharram", "Rajab", "Ramadan", "Shawwal"],
            correct: 2,
            explanation: "Ramadan is the month of fasting, one of the five pillars (Quran 2:183-185)."
        },
        {
            question: "What is the name of the obligatory pilgrimage to Mecca?",
            options: ["Umrah", "Hajj", "Tawaf", "Sa'i"],
            correct: 1,
            explanation: "Hajj is the fifth pillar and is obligatory once in a lifetime for those who are able (Quran 3:97)."
        },
        {
            question: "What does 'Zakat' literally mean?",
            options: ["Prayer", "Purification", "Fasting", "Journey"],
            correct: 1,
            explanation: "Zakat means purification and growth — giving charity purifies one's wealth."
        },
        {
            question: "What is the minimum wealth threshold for Zakat (Nisab) on gold?",
            options: ["50 grams", "85 grams", "100 grams", "200 grams"],
            correct: 1,
            explanation: "The Nisab for gold is approximately 85 grams; Zakat is 2.5% if held for one lunar year."
        },
        {
            question: "Who is exempt from fasting in Ramadan?",
            options: ["Only children", "Travelers, sick, elderly, pregnant (with conditions)", "Everyone must fast", "Only the poor"],
            correct: 1,
            explanation: "Islam allows exemptions for health, travel, age, pregnancy, etc., with makeup or fidyah (Quran 2:184-185)."
        },
        {
            question: "What is the full Shahada?",
            options: ["SubhanAllah", "La ilaha illallah Muhammadur Rasulullah", "Allahu Akbar", "Alhamdulillah"],
            correct: 1,
            explanation: "The Shahada: 'There is no god but Allah, and Muhammad ﷺ is the Messenger of Allah.'"
        },
        {
            question: "On which day is the standing at Arafah during Hajj?",
            options: ["8th Dhul-Hijjah", "9th Dhul-Hijjah", "10th Dhul-Hijjah", "11th Dhul-Hijjah"],
            correct: 1,
            explanation: "The 9th of Dhul-Hijjah is the Day of Arafah — the most important day of Hajj."
        },
        {
            question: "What is the reward for an accepted Hajj (Hajj Mabrur)?",
            options: ["Wealth", "Forgiveness of sins", "Automatic Jannah", "Fame"],
            correct: 1,
            explanation: "The Prophet ﷺ said: 'There is no reward for an accepted Hajj except Paradise.' (Bukhari)"
        },
        {
            question: "How much Zakat is due on eligible wealth?",
            options: ["1%", "2.5%", "5%", "10%"],
            correct: 1,
            explanation: "Zakat is 2.5% of savings and assets held for one lunar year."
        },
        {
            question: "What is the name of the special prayer on Eid?",
            options: ["Tahajjud", "Salat al-Janazah", "Salat al-Eid", "Tarawih"],
            correct: 2,
            explanation: "Salat al-Eid is performed on Eid al-Fitr and Eid al-Adha in congregation."
        },
        {
            question: "What is the direction Muslims face during prayer?",
            options: ["Jerusalem", "The Kaaba in Mecca (Qibla)", "Medina", "Sunrise"],
            correct: 1,
            explanation: "Muslims face the Kaaba in Mecca during Salah (Quran 2:144)."
        },
        {
            question: "What breaks the fast in Ramadan?",
            options: ["Sleeping", "Intentional eating or drinking", "Laughing", "Walking"],
            correct: 1,
            explanation: "Intentional eating, drinking, or intimacy breaks the fast and requires makeup or kaffarah."
        },
        {
            question: "What is the night of power (Laylat al-Qadr) believed to be in Ramadan?",
            options: ["First night", "Middle night", "One of the odd nights in the last 10", "Last night only"],
            correct: 2,
            explanation: "Laylat al-Qadr is better than a thousand months and is in the odd nights of the last 10 days (Quran 97)."
        },
        {
            question: "What is the charity given at the end of Ramadan called?",
            options: ["Zakat al-Mal", "Sadaqah", "Zakat al-Fitr", "Waqf"],
            correct: 2,
            explanation: "Zakat al-Fitr is obligatory charity given before Eid prayer to purify the fast."
        },
        {
            question: "How many rak'ahs are in Fajr prayer?",
            options: ["2", "4", "3", "6"],
            correct: 0,
            explanation: "Fajr has 2 obligatory rak'ahs."
        },
        {
            question: "What is the call to prayer called?",
            options: ["Iqamah", "Adhan", "Takbir", "Salam"],
            correct: 1,
            explanation: "The Adhan is the call to prayer announced five times a day."
        }
    ],
    prophets: [
        {
            question: "Who is the last Prophet in Islam?",
            options: ["Isa (Jesus)", "Musa (Moses)", "Muhammad ﷺ", "Ibrahim (Abraham)"],
            correct: 2,
            explanation: "Prophet Muhammad ﷺ is the Seal of the Prophets (Quran 33:40)."
        },
        {
            question: "Which prophet is called 'Khalilullah' (Friend of Allah)?",
            options: ["Musa", "Isa", "Ibrahim", "Nuh"],
            correct: 2,
            explanation: "Prophet Ibrahim was named the Friend of Allah due to his devotion (Quran 4:125)."
        },
        {
            question: "Which prophet was swallowed by a whale?",
            options: ["Yunus (Jonah)", "Ayyub", "Zakariya", "Hud"],
            correct: 0,
            explanation: "Prophet Yunus was swallowed by a whale after leaving his people, then repented (Quran 37:139-148)."
        },
        {
            question: "To which prophet was the Torah revealed?",
            options: ["Dawud", "Musa (Moses)", "Isa", "Muhammad ﷺ"],
            correct: 1,
            explanation: "The Torah (Tawrat) was revealed to Prophet Musa on Mount Sinai."
        },
        {
            question: "Which prophet rebuilt the Kaaba with his son Ismail?",
            options: ["Adam", "Nuh", "Ibrahim", "Yaqub"],
            correct: 2,
            explanation: "Prophet Ibrahim and Ismail rebuilt the Kaaba as commanded by Allah (Quran 2:127)."
        },
        {
            question: "Which prophet spoke in the cradle?",
            options: ["Yahya", "Isa (Jesus)", "Musa", "Harun"],
            correct: 1,
            explanation: "Prophet Isa spoke as a baby to defend his mother Maryam (Quran 19:29-33)."
        },
        {
            question: "Which prophet endured long illness with patience?",
            options: ["Yunus", "Ayyub (Job)", "Sulaiman", "Yusuf"],
            correct: 1,
            explanation: "Prophet Ayyub remained patient through severe illness and was cured by Allah (Quran 21:83-84)."
        },
        {
            question: "Which prophet was thrown into fire but unharmed?",
            options: ["Musa", "Ibrahim", "Lut", "Hud"],
            correct: 1,
            explanation: "Allah made the fire cool and safe for Ibrahim (Quran 21:69)."
        },
        {
            question: "To which prophet was the Zabur (Psalms) revealed?",
            options: ["Musa", "Dawud (David)", "Isa", "Muhammad ﷺ"],
            correct: 1,
            explanation: "The Zabur was revealed to Prophet Dawud, known for his beautiful voice."
        },
        {
            question: "Which prophet controlled wind and jinn?",
            options: ["Isa", "Musa", "Sulaiman (Solomon)", "Yunus"],
            correct: 2,
            explanation: "Allah granted Prophet Sulaiman dominion over wind, jinn, and animals (Quran 27:16-17)."
        },
        {
            question: "Which prophet interpreted dreams and rose to power in Egypt?",
            options: ["Yusuf (Joseph)", "Yaqub", "Musa", "Harun"],
            correct: 0,
            explanation: "Prophet Yusuf interpreted dreams and became a minister in Egypt (Quran 12)."
        },
        {
            question: "Which prophet's people were destroyed by flood?",
            options: ["Hud", "Nuh (Noah)", "Salih", "Lut"],
            correct: 1,
            explanation: "Only believers boarded the ark before the flood (Quran 11:40)."
        },
        {
            question: "Which prophet was sent to Thamud with a she-camel?",
            options: ["Hud", "Salih", "Shu'ayb", "Lut"],
            correct: 1,
            explanation: "The she-camel was a sign, but they killed it and were destroyed (Quran 7:73-79)."
        },
        {
            question: "How many prophets are named in the Quran?",
            options: ["20", "25", "30", "124,000"],
            correct: 1,
            explanation: "25 prophets are mentioned by name, though many more were sent."
        },
        {
            question: "Which prophet's wife was turned into a pillar of salt?",
            options: ["Ibrahim", "Lut", "Musa", "Yunus"],
            correct: 1,
            explanation: "Prophet Lut's wife betrayed him and was punished (Quran 11:81)."
        },
        {
            question: "Which prophet prayed for a child in old age?",
            options: ["Ibrahim", "Zakariya", "Yaqub", "Yusuf"],
            correct: 1,
            explanation: "Prophet Zakariya prayed for a child and was granted Yahya (Quran 19:2-15)."
        },
        {
            question: "Which prophet was raised to heaven alive?",
            options: ["Muhammad ﷺ", "Isa (Jesus)", "Idris", "Ilyas"],
            correct: 1,
            explanation: "Prophet Isa was raised to Allah and will return (Quran 4:158)."
        },
        {
            question: "Which prophet split the sea?",
            options: ["Ibrahim", "Musa (Moses)", "Yunus", "Sulaiman"],
            correct: 1,
            explanation: "Allah parted the sea for Prophet Musa and Bani Israel (Quran 26:63)."
        },
        {
            question: "Which prophet was known as 'Israel'?",
            options: ["Musa", "Yaqub (Jacob)", "Yusuf", "Harun"],
            correct: 1,
            explanation: "Prophet Yaqub was given the name Israel, and his descendants are Bani Israel."
        },
        {
            question: "Which prophet received the Injil (Gospel)?",
            options: ["Musa", "Dawud", "Isa (Jesus)", "Muhammad ﷺ"],
            correct: 2,
            explanation: "The Injil was revealed to Prophet Isa (Quran 5:46)."
        }
    ],
    quran: [
        {
            question: "What is the holy book of Islam?",
            options: ["Injil", "Zabur", "Tawrat", "Quran"],
            correct: 3,
            explanation: "The Quran is the final revelation from Allah to Prophet Muhammad ﷺ."
        },
        {
            question: "Through which angel was the Quran revealed?",
            options: ["Mikail", "Israfil", "Jibril (Gabriel)", "Azrael"],
            correct: 2,
            explanation: "Angel Jibril delivered the revelation over 23 years."
        },
        {
            question: "How many Surahs are in the Quran?",
            options: ["100", "114", "120", "99"],
            correct: 1,
            explanation: "The Quran consists of 114 Surahs."
        },
        {
            question: "Where was the first revelation received?",
            options: ["Cave of Thawr", "Cave of Hira", "Masjid al-Haram", "Medina"],
            correct: 1,
            explanation: "The first verses were revealed in Cave of Hira in 610 CE."
        },
        {
            question: "What is Surah Al-Fatihah also known as?",
            options: ["The Cow", "The Opening", "The Victory", "The Light"],
            correct: 1,
            explanation: "Al-Fatihah is 'The Opening' and recited in every prayer."
        },
        {
            question: "Over how many years was the Quran revealed?",
            options: ["10", "15", "23", "30"],
            correct: 2,
            explanation: "Revelation spanned 23 years: 13 in Mecca, 10 in Medina."
        },
        {
            question: "Which is the longest Surah?",
            options: ["Al-Fatihah", "Al-Baqarah", "Al-Ikhlas", "An-Nas"],
            correct: 1,
            explanation: "Surah Al-Baqarah has 286 verses."
        },
        {
            question: "Which Surah is called the 'Heart of the Quran'?",
            options: ["Al-Fatihah", "Al-Ikhlas", "Yasin", "Ar-Rahman"],
            correct: 2,
            explanation: "Surah Yasin is often referred to as the heart of the Quran."
        },
        {
            question: "How many Juz (parts) is the Quran divided into?",
            options: ["20", "30", "40", "60"],
            correct: 1,
            explanation: "30 Juz for easy recitation, especially in Ramadan."
        },
        {
            question: "What is the last Surah of the Quran?",
            options: ["Al-Falaq", "An-Nas", "Al-Kawthar", "Al-Masad"],
            correct: 1,
            explanation: "Surah An-Nas (Mankind) is the 114th Surah."
        },
        {
            question: "Which Surah equals one-third of the Quran in reward?",
            options: ["Al-Fatihah", "Al-Ikhlas", "Al-Kafirun", "Al-Falaq"],
            correct: 1,
            explanation: "Surah Al-Ikhlas is equivalent to one-third due to its message of Tawhid."
        },
        {
            question: "In which city was most of the Quran revealed?",
            options: ["Medina", "Mecca", "Jerusalem", "Taif"],
            correct: 1,
            explanation: "Meccan Surahs focus on faith; Madinan on laws and community."
        },
        {
            question: "What was the first word revealed?",
            options: ["Allah", "Bismillah", "Iqra (Read)", "Alhamdulillah"],
            correct: 2,
            explanation: "The command 'Iqra' began the revelation (Quran 96:1)."
        },
        {
            question: "Which Surah is known as the 'Bride of the Quran'?",
            options: ["Ar-Rahman", "Al-Waqi'ah", "Al-Kahf", "Al-Mulk"],
            correct: 0,
            explanation: "Surah Ar-Rahman is called the Bride due to its rhythmic beauty."
        },
        {
            question: "Which Surah is recommended to recite on Friday?",
            options: ["Al-Kahf", "Al-Jumu'ah", "Yasin", "Al-Mulk"],
            correct: 0,
            explanation: "Reading Surah Al-Kahf on Friday brings light from one Friday to the next (Hadith)."
        },
        {
            question: "What does 'Quran' mean?",
            options: ["The Book", "The Recitation", "The Law", "The Light"],
            correct: 1,
            explanation: "Quran means 'that which is recited'."
        },
        {
            question: "Which Surah mentions the story of the People of the Cave?",
            options: ["Al-Baqarah", "Al-Kahf", "Maryam", "Ta-Ha"],
            correct: 1,
            explanation: "Surah Al-Kahf tells of the youths who slept in the cave for centuries."
        },
        {
            question: "How many times is 'Bismillah' mentioned in the Quran?",
            options: ["113", "114", "115", "116"],
            correct: 1,
            explanation: "Bismillah appears at the start of every Surah except Al-Tawbah, and once in An-Naml."
        },
        {
            question: "Which Surah is about the elephant army that attacked the Kaaba?",
            options: ["Al-Kafirun", "Al-Fil", "Quraysh", "Al-Ma'un"],
            correct: 1,
            explanation: "Surah Al-Fil refers to Abraha's army destroyed by birds (Year of the Elephant)."
        },
        {
            question: "Which Surah is recited for protection from evil?",
            options: ["Al-Fatihah", "Al-Ikhlas", "Al-Falaq and An-Nas (Mu'awwidhatayn)", "Al-Kursi"],
            correct: 2,
            explanation: "The last two Surahs are sought for refuge from harm."
        }
    ]
};

// === Settings ===
const STORAGE_KEY = "islamicQuizHighScores";
const TIME_PER_QUESTION_SECONDS = 30;
const SHUFFLE_QUESTIONS = true;

// === State ===
let currentQuestionIndex = 0;
let score = 0;
let selectedCategory = null;
let activeQuestions = [];
let timerInterval = null;
let timeLeft = TIME_PER_QUESTION_SECONDS;
let hasAnswered = false;

// === DOM Elements ===
const welcomeScreen = document.getElementById("welcome-screen");
const quizScreen = document.getElementById("quiz-screen");

const welcomeAlert = document.getElementById("welcome-alert");
const quizAlert = document.getElementById("quiz-alert");

const categoryButtons = document.querySelectorAll(".category-btn");
const startQuizBtn = document.getElementById("start-quiz-btn");
const clearScoresBtn = document.getElementById("clear-scores-btn");
const highScoresList = document.getElementById("high-scores-list");

const quitBtn = document.getElementById("quit-btn");

const selectedCategoryDisplay = document.getElementById("selected-category-display");
const questionEl = document.getElementById("question");
const questionNumberEl = document.getElementById("question-number");
const totalQuestionsEl = document.getElementById("total-questions");
const currentScoreEl = document.getElementById("current-score");
const progressBar = document.getElementById("progress-bar");

const timerEl = document.getElementById("timer");

const optionsEl = document.getElementById("options");
const explanationEl = document.getElementById("explanation");
const explanationText = document.getElementById("explanation-text");

const nextBtn = document.getElementById("next-btn");
const nextBtnLabel = document.getElementById("next-btn-label");

const questionContainer = document.getElementById("question-container");
const resultSection = document.getElementById("result");

const finalScoreEl = document.getElementById("final-score");
const percentageEl = document.getElementById("percentage");
const correctCountEl = document.getElementById("correct-count");
const incorrectCountEl = document.getElementById("incorrect-count");

const highScoreDisplay = document.getElementById("high-score-display");
const newRecordBadge = document.getElementById("new-record-badge");

const retryBtn = document.getElementById("retry-btn");
const newCategoryBtn = document.getElementById("new-category-btn");

// === Helpers ===
function setWelcomeAlert(message) {
    if (!message) {
        welcomeAlert.classList.add("d-none");
        welcomeAlert.textContent = "";
        return;
    }
    welcomeAlert.textContent = message;
    welcomeAlert.classList.remove("d-none");
}

function setQuizAlert(message) {
    if (!message) {
        quizAlert.classList.add("d-none");
        quizAlert.textContent = "";
        return;
    }
    quizAlert.textContent = message;
    quizAlert.classList.remove("d-none");
}

function safeJSONParse(value, fallback) {
    try {
        return JSON.parse(value) ?? fallback;
    } catch {
        return fallback;
    }
}

function shuffleArray(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function categoryLabel(key) {
    const map = {
        pillars: "Pillars of Islam",
        prophets: "Prophets in Islam",
        quran: "The Holy Quran"
    };
    return map[key] || key;
}

// === localStorage Functions (robust) ===
function loadHighScores() {
    try {
        return safeJSONParse(localStorage.getItem(STORAGE_KEY), {});
    } catch {
        return {};
    }
}

function saveHighScore(category, achievedScore) {
    const scores = loadHighScores();
    const prev = scores[category] ?? 0;

    if (achievedScore > prev) {
        scores[category] = achievedScore;
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(scores));
        } catch {
            // storage blocked; we keep the app running anyway
        }
        return true;
    }
    return false;
}

function clearHighScores() {
    try {
        localStorage.removeItem(STORAGE_KEY);
    } catch {
        // ignore
    }
}

function renderHighScoresOnWelcome() {
    const scores = loadHighScores();
    const cats = ["pillars", "prophets", "quran"];

    highScoresList.innerHTML = cats.map((c) => {
        const val = scores[c] ?? 0;
        const total = (questionBank[c] || []).length || 0;

        return `
            <div class="row align-items-center">
                <div class="col-7 col-sm-8 fw-semibold">${categoryLabel(c)}</div>
                <div class="col-5 col-sm-4 text-end">
                    <span class="badge bg-primary">${val} / ${total}</span>
                </div>
            </div>
        `;
    }).join("");
}

// === Screen Control ===
function showWelcome() {
    stopTimer();
    setQuizAlert("");
    quizScreen.classList.add("d-none");
    welcomeScreen.classList.remove("d-none");
}

function showQuiz() {
    setWelcomeAlert("");
    welcomeScreen.classList.add("d-none");
    quizScreen.classList.remove("d-none");
}

// === Timer ===
function stopTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

function startTimer() {
    stopTimer();
    timeLeft = TIME_PER_QUESTION_SECONDS;
    timerEl.textContent = String(timeLeft);

    timerInterval = setInterval(() => {
        timeLeft -= 1;
        timerEl.textContent = String(Math.max(0, timeLeft));

        if (timeLeft <= 0) {
            stopTimer();
            selectAnswer(-1, true);
        }
    }, 1000);
}

// === Category Selection ===
categoryButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        categoryButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        selectedCategory = btn.getAttribute("data-category");
        startQuizBtn.disabled = false;
        setWelcomeAlert("");
    });
});

// === Start Quiz ===
startQuizBtn.addEventListener("click", startQuiz);

function startQuiz() {
    if (!selectedCategory) {
        setWelcomeAlert("Please select a category first.");
        return;
    }

    const bank = questionBank[selectedCategory];
    if (!Array.isArray(bank) || bank.length === 0) {
        setWelcomeAlert("This category has no questions. Add questions to questionBank first.");
        return;
    }

    activeQuestions = SHUFFLE_QUESTIONS ? shuffleArray(bank) : [...bank];

    currentQuestionIndex = 0;
    score = 0;
    hasAnswered = false;

    selectedCategoryDisplay.textContent = categoryLabel(selectedCategory);
    totalQuestionsEl.textContent = String(activeQuestions.length);

    // Reset UI blocks
    questionContainer.style.display = "block";
    resultSection.classList.add("d-none");
    explanationEl.classList.add("d-none");
    nextBtn.classList.add("d-none");

    updateScoreAndProgress();
    showQuiz();
    loadQuestion();
}

// === Load Question ===
function loadQuestion() {
    stopTimer();
    setQuizAlert("");
    hasAnswered = false;

    if (!activeQuestions || currentQuestionIndex >= activeQuestions.length) {
        showResult();
        return;
    }

    questionContainer.classList.add("fade-out");

    setTimeout(() => {
        const q = activeQuestions[currentQuestionIndex];

        // Defensive checks
        if (!q || !q.question || !Array.isArray(q.options) || typeof q.correct !== "number") {
            setQuizAlert("A question is missing required fields. Check your questionBank objects.");
            showResult();
            return;
        }

        questionEl.textContent = q.question;
        questionNumberEl.textContent = String(currentQuestionIndex + 1);

        optionsEl.innerHTML = "";
        explanationEl.classList.add("d-none");
        explanationEl.classList.remove("show");
        nextBtn.classList.add("d-none");

        q.options.forEach((option, index) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.textContent = option;
            btn.className = "btn btn-outline-success btn-lg option";
            btn.addEventListener("click", () => selectAnswer(index, false));
            optionsEl.appendChild(btn);
        });

        updateScoreAndProgress();
        questionContainer.classList.remove("fade-out");
        startTimer();
    }, 350);
}

// === Answer Selection ===
function selectAnswer(selectedIndex, isTimeout) {
    if (hasAnswered) return; // edge case: double click / timeout + click
    hasAnswered = true;

    stopTimer();

    const q = activeQuestions[currentQuestionIndex];
    const buttons = optionsEl.querySelectorAll(".option");

    const isCorrect = selectedIndex === q.correct;

    buttons.forEach((btn, i) => {
        btn.disabled = true;

        // highlight correct option
        if (i === q.correct) {
            btn.classList.remove("btn-outline-success");
            btn.classList.add("btn-success", "correct");
        }

        // highlight wrong selected option if user clicked (not timeout)
        if (!isCorrect && !isTimeout && i === selectedIndex) {
            btn.classList.remove("btn-outline-success");
            btn.classList.add("btn-danger", "wrong");
        }
    });

    const prefix = isTimeout ? "Time's up! " : "";
    explanationText.textContent = prefix + (q.explanation || "No explanation provided.");
    explanationEl.className = "alert fade-alert mt-4 " + (isCorrect ? "alert-success" : "alert-danger");
    explanationEl.classList.remove("d-none");
    setTimeout(() => explanationEl.classList.add("show"), 50);

    if (isCorrect) score += 1;
    updateScoreAndProgress();

    // Show next button always after answering (better UX than random auto-jumps)
    const isLast = currentQuestionIndex >= activeQuestions.length - 1;
    nextBtnLabel.textContent = isLast ? "View Results" : "Next Question";
    nextBtn.classList.remove("d-none");
}

// === Update Score & Progress ===
function updateScoreAndProgress() {
    currentScoreEl.textContent = String(score);

    const total = activeQuestions.length || 1;
    const progress = ((currentQuestionIndex) / total) * 100; // progress before answering next question
    progressBar.style.width = Math.min(100, Math.max(0, progress)) + "%";
}

// === Next / Finish ===
nextBtn.addEventListener("click", () => {
    // If last question, show result; otherwise next question
    if (currentQuestionIndex >= activeQuestions.length - 1) {
        showResult();
        return;
    }

    currentQuestionIndex += 1;
    loadQuestion();
});

// === Quit Quiz ===
quitBtn.addEventListener("click", () => {
    // no confirmation modal; you asked for features, not feelings
    showWelcome();
});

// === Show Result ===
function showResult() {
    stopTimer();

    // finish progress bar
    progressBar.style.width = "100%";

    const total = activeQuestions.length || 0;
    const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
    const incorrect = total - score;

    finalScoreEl.textContent = `${score} / ${total}`;
    percentageEl.textContent = `${percentage}%`;
    correctCountEl.textContent = String(score);
    incorrectCountEl.textContent = String(Math.max(0, incorrect));

    const wasNewRecord = saveHighScore(selectedCategory, score);
    const updatedScores = loadHighScores();
    const best = updatedScores[selectedCategory] ?? score;

    highScoreDisplay.textContent = `${best} / ${total}`;
    newRecordBadge.classList.toggle("d-none", !wasNewRecord);

    // show result section
    questionContainer.style.display = "none";
    resultSection.classList.remove("d-none");

    // Update welcome scores too
    renderHighScoresOnWelcome();
}

// === Retry Quiz ===
retryBtn.addEventListener("click", () => {
    if (!selectedCategory) {
        showWelcome();
        return;
    }
    // restart the same category
    startQuiz();
});

// === New Category ===
newCategoryBtn.addEventListener("click", () => {
    stopTimer();
    selectedCategory = null;
    activeQuestions = [];
    currentQuestionIndex = 0;
    score = 0;

    // reset UI
    startQuizBtn.disabled = true;
    categoryButtons.forEach((b) => b.classList.remove("active"));
    questionContainer.style.display = "block";
    questionContainer.classList.remove("fade-out");
    resultSection.classList.add("d-none");
    nextBtn.classList.add("d-none");
    setWelcomeAlert("");

    showWelcome();
});

// === Clear High Scores ===
clearScoresBtn.addEventListener("click", () => {
    clearHighScores();
    renderHighScoresOnWelcome();
    setWelcomeAlert("High scores cleared.");
});

// === Initial Load ===
renderHighScoresOnWelcome();
showWelcome();
