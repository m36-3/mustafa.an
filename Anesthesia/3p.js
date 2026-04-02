// 1. البيانات (الـ 25 سؤال)
const examData = [
    { id: 0, text: "Pediatric patients are described as:", options: ["Identical to adults", "Small adults only", "Homogeneous group", "Not simply small adults", "Fully mature physiologically"], correct: 3 },
    { id: 1, text: "A newborn is defined as:", options: ["Birth to 1 month", "Birth to 24 hours", "1–12 months", "2–12 years", "Premature infants only"], correct: 1 },
    { id: 2, text: "Neonates are defined as:", options: ["Birth to 24 hours", "1–12 months", "1–1 month", "2–12 years", "6–12 years"], correct: 2 },
    { id: 3, text: "Infants fall within which age group?", options: ["Birth to 24 hours", "1–1 month", "1–12 months", "2–12 years", "6–12 years"], correct: 2 },
    { id: 4, text: "Young children are classified as:", options: ["1–12 months", "2–12 years", "Birth–1 month", "6–12 years", "1–5 years"], correct: 1 },
    { id: 5, text: "Which anatomical feature is prominent in pediatric patients?", options: ["Small head", "Long neck", "Prominent occiput", "Long trachea", "Small tongue"], correct: 2 },
    { id: 6, text: "The larynx in children is located at:", options: ["C5–C6", "C6–C7", "C3–C4", "C2–C3", "C4–C5"], correct: 2 },
    { id: 7, text: "The narrowest part of the pediatric airway is:", options: ["Vocal cords", "Trachea", "Epiglottis", "Cricoid cartilage", "Bronchi"], correct: 3 },
    { id: 8, text: "Children have rapid heat loss mainly due to:", options: ["High fat content", "Small surface area", "Greater surface area relative to weight", "Increased muscle mass", "Low metabolism"], correct: 2 },
    { id: 9, text: "Thermoregulation in children is impaired due to:", options: ["Increased sweating", "Enhanced shivering", "Impaired shivering", "High fat stores", "Strong vasoconstriction"], correct: 2 },
    { id: 10, text: "The increased respiratory rate in pediatrics is due to:", options: ["Low metabolism", "High metabolic rate", "Decreased oxygen demand", "Increased lung compliance", "High fat content"], correct: 1 },
    { id: 11, text: "Tidal volume in children is:", options: ["Variable", "10–12 ml/kg", "1–2 ml/kg", "Fixed (5–7 ml/kg)", "15 ml/kg"], correct: 3 },
    { id: 12, text: "Cardiac output in children mainly depends on:", options: ["Stroke volume", "Blood pressure", "Heart rate", "Venous return", "Contractility"], correct: 2 },
    { id: 13, text: "The most common cause of bradycardia in children is:", options: ["Hypotension", "Hypoxia", "Hyperthermia", "Dehydration", "Acidosis"], correct: 1 },
    { id: 14, text: "The ideal head position in pediatric airway management is:", options: ["Flexed", "Hyperextended", "Neutral or slightly extended", "Fully rotated", "Dependent position"], correct: 2 },
    { id: 15, text: "Which laryngoscope blade is preferred in children?", options: ["Macintosh", "Miller (straight)", "McCoy", "Bullard", "Fiberoptic"], correct: 1 },
    { id: 16, text: "The preference for Miller blade is due to:", options: ["Larger oral cavity", "Straight airway", "U-shaped epiglottis", "Lower larynx", "Short tongue"], correct: 2 },
    { id: 17, text: "Uncuffed tubes are commonly used for:", options: ["Short procedures", "Emergency only", "Long-term ventilation in children", "Adults only", "Neonates only"], correct: 2 },
    { id: 18, text: "Weight estimation for children aged 1–5 years:", options: ["(3 × age) + 7", "(2 × age) + 8", "(0.5 × months) + 4", "Age / 4 + 4", "Age / 2 + 12"], correct: 1 },
    { id: 19, text: "Uncuffed ETT size in children over 1 year:", options: ["Age / 2 + 12", "(Age × 2) + 8", "Age / 4 + 4", "Weight / 20 + 1", "Age + 4"], correct: 2 },
    { id: 20, text: "Cuffed ETT size is:", options: ["Same as uncuffed", "Uncuffed + 1", "Uncuffed – 1", "Uncuffed – 0.5", "Uncuffed × 2"], correct: 3 },
    { id: 21, text: "ETT depth in children over 1 year:", options: ["Age + 10", "Age / 2 + 12", "Age × 2", "Weight + 6", "Age / 4 + 4"], correct: 1 },
    { id: 22, text: "LMA size formula is:", options: ["Age / 4 + 4", "Weight / 20 + 1", "Weight × 2", "Age + 12", "Weight + 6"], correct: 1 },
    { id: 23, text: "MAC values in pediatrics:", options: ["Increased in neonates", "Decreased in infants", "Decreased in neonates", "Same in all ages", "Zero in neonates"], correct: 2 },
    { id: 24, text: "The agent of choice for inhalation induction is:", options: ["Halothane", "Isoflurane", "Sevoflurane", "Desflurane", "Nitrous oxide"], correct: 2 }
];

let currentIdx = 0;
let userAnswers = {};
let isReviewMode = false;

window.onload = () => {
    renderApp();
    if (localStorage.getItem('theme') === 'dark') document.documentElement.classList.add('dark');
};

function renderApp() {
    const q = examData[currentIdx];
    document.getElementById('q-number').innerText = `السؤال ${currentIdx + 1}`;
    document.getElementById('q-text').innerText = q.text;
    
    const list = document.getElementById('options-list');
    list.innerHTML = '';
    
    q.options.forEach((opt, i) => {
        const card = document.createElement('div');
        card.className = `option-card en p-5 rounded-2xl font-bold flex items-center gap-4 cursor-pointer border-2 transition-all dark:bg-slate-700/50 `;
        
        if (isReviewMode) {
            if (i === q.correct) card.classList.add('bg-green-100', 'border-green-500', 'text-green-800');
            else if (userAnswers[currentIdx] === i) card.classList.add('bg-red-100', 'border-red-500', 'text-red-800');
        } else {
            if (userAnswers[currentIdx] === i) card.classList.add('border-blue-900', 'bg-blue-50', 'dark:border-yellow-500');
            card.onclick = () => { userAnswers[currentIdx] = i; renderApp(); updateProgress(); };
        }
        
        card.innerHTML = `<span class="w-8 h-8 rounded-full border-2 flex items-center justify-center">${String.fromCharCode(65+i)}</span> ${opt}`;
        list.appendChild(card);
    });

    const nextBtn = document.getElementById('next-btn');
    if (currentIdx === 24 && !isReviewMode) {
        nextBtn.innerText = "إنهاء الاختبار";
    } else {
        nextBtn.innerText = "التالي";
    }
    renderGrid();
}

function handleNext() {
    if (currentIdx === 24 && !isReviewMode) {
        showResult();
    } else if (currentIdx < 24) {
        currentIdx++;
        renderApp();
    }
}

function prevQuestion() {
    if (currentIdx > 0) {
        currentIdx--;
        renderApp();
    }
}

function showResult() {
    let score = 0;
    examData.forEach((q, i) => { if(userAnswers[i] === q.correct) score++; });
    
    document.getElementById('final-result-text').innerText = `${score} / 25`;
    document.getElementById('result-modal').classList.remove('hidden');
    document.getElementById('result-modal').classList.add('flex');

    if (score >= 12) {
        playCelebration();
    }
}

// دالة الاحتفال المطورة
function playCelebration() {
    // تشغيل الصوت
    const sound = document.getElementById('success-sound');
    if (sound) {
        sound.currentTime = 0;
        sound.play().catch(e => console.log("الصوت بانتظار تفاعل المستخدم"));
    }

    // إطلاق القصاصات بتأثير مكثف
    const end = Date.now() + (3 * 1000);
    const colors = ['#1e3a8a', '#facc15', '#22c55e'];

    (function frame() {
        confetti({
            particleCount: 3,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: colors
        });
        confetti({
            particleCount: 3,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: colors
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
}

function renderGrid() {
    const grid = document.getElementById('question-grid');
    grid.innerHTML = '';
    examData.forEach((_, i) => {
        const item = document.createElement('div');
        item.className = `h-10 w-10 flex items-center justify-center rounded-xl text-xs font-bold cursor-pointer border-b-4 ${i === currentIdx ? 'ring-4 ring-blue-400' : ''}`;
        
        if (isReviewMode) {
            item.className += userAnswers[i] === examData[i].correct ? ' bg-green-500 text-white' : ' bg-red-500 text-white';
        } else {
            item.className += userAnswers[i] !== undefined ? ' bg-blue-900 text-white dark:bg-yellow-500 dark:text-blue-900' : ' bg-slate-100 dark:bg-slate-700 text-slate-400';
        }
        
        item.innerText = i + 1;
        item.onclick = () => { currentIdx = i; renderApp(); };
        grid.appendChild(item);
    });
}

function updateProgress() {
    const count = Object.keys(userAnswers).length;
    document.getElementById('progress-bar').style.width = `${(count / 25) * 100}%`;
}

function startReview() {
    isReviewMode = true;
    currentIdx = 0;
    document.getElementById('result-modal').classList.add('hidden');
    document.getElementById('exit-review-btn').classList.remove('hidden');
    document.getElementById('mode-badge').innerText = "وضع المراجعة";
    renderApp();
}

function toggleDarkMode() {
    document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
}

function exitReview() {
    location.reload();
}
function saveResultLocally(subjectName, lectureTitle, score, total) {
    let history = JSON.parse(localStorage.getItem("examHistory")) || [];

    history.push({
        subject: subjectName,
        lecture: lectureTitle,
        score: score,
        total: total,
        date: new Date().toLocaleDateString()
    });

    localStorage.setItem("examHistory", JSON.stringify(history));
}