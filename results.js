let history = JSON.parse(localStorage.getItem("examHistory")) || [];
let bestMode = false;
let sortMode = false;
const tableBody = document.getElementById("results-body");
const attemptsBody = document.getElementById("attempts-body");
const filterSelect = document.getElementById("subject-filter");
const chartsSection = document.getElementById("charts-section");
let lineChart, radarChart;

function toggleBestMode() {
    bestMode = !bestMode;
    applyFilters();
}

function toggleSort() {
    sortMode = !sortMode;
    applyFilters();
}

function getBestPerLecture(data) {
    const map = {};

    data.forEach(item => {
        const key = item.lecture;
        const score = item.score;

        if (!map[key] || score > map[key].score) {
            map[key] = item;
        }
    });

    return Object.values(map);
}

// 🧠 المواد
function populateSubjects() {
    const subjects = [...new Set(history.map(i => i.subject))];

    subjects.forEach(sub => {
        const opt = document.createElement("option");
        opt.value = sub;
        opt.innerText = sub;
        filterSelect.appendChild(opt);
    });

    // اختيار أول مادة تلقائي
    if (subjects.length) {
        filterSelect.value = subjects[0];
    }
}

// 🎯 فلترة حسب المادة فقط
function applyFilters() {
    const selected = filterSelect.value;

    let filtered = history.filter(i => i.subject === selected);

    // 🏆 Clean Mode
    if (bestMode) {
        filtered = getBestPerLecture(filtered);
    }

    // 📉 ترتيب من الأسوأ للأفضل
    if (sortMode) {
        filtered.sort((a, b) => a.score - b.score);
    }

    renderTable(filtered);
    renderAttempts();
    renderCharts(filtered);
}

// 📋 جدول النتائج (بدون نسبة)
const percentage = (item.score / item.total) * 100;

let levelClass = "";

if (percentage < 50) levelClass = "weak";
else if (percentage < 75) levelClass = "medium";
else levelClass = "strong";

const row = document.createElement("tr");
row.classList.add(levelClass);

// 📊 جدول عدد المحاولات لكل مادة
function renderAttempts() {
    attemptsBody.innerHTML = "";

    const map = {};

    history.forEach(i => {
        const key = i.lecture;
        map[key] = (map[key] || 0) + 1;
    });

    Object.keys(map).forEach(lecture => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${lecture}</td>
            <td>${map[lecture]}</td>
        `;

        attemptsBody.appendChild(row);
    });
}

// 📈 الرسوم
function renderCharts(data) {
    const lineCtx = document.getElementById("lineChart");
    const radarCtx = document.getElementById("radarChart");

    if (lineChart) lineChart.destroy();
    if (radarChart) radarChart.destroy();

    // 📉 Line chart (حسب المحاضرات)
    lineChart = new Chart(lineCtx, {
        type: 'line',
        data: {
            labels: data.map(i => i.lecture),
            datasets: [{
                label: 'Score',
                data: data.map(i => i.score)
            }]
        }
    });

    // 🎯 Radar chart (حسب المواد)
    const subjectMap = {};

    history.forEach(i => {
        const percent = (i.score / i.total) * 100;

        if (!subjectMap[i.subject]) {
            subjectMap[i.subject] = [];
        }

        subjectMap[i.subject].push(percent);
    });

    const labels = Object.keys(subjectMap);
    const values = labels.map(sub => {
        const arr = subjectMap[sub];
        return (arr.reduce((a,b)=>a+b,0) / arr.length).toFixed(1);
    });

    radarChart = new Chart(radarCtx, {
        type: 'radar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Average Performance',
                data: values
            }]
        }
    });
}

// 👁️ إظهار / إخفاء التحليل
function toggleChart() {
    chartsSection.style.display =
        chartsSection.style.display === "none" ? "block" : "none";
}

// 🗑️ حذف
function clearResults() {
    if (confirm("هل أنت متأكد؟")) {
        localStorage.removeItem("examHistory");
        location.reload();
    }
}

function startWeakTraining() {
    if (!history.length) return alert("لا توجد بيانات");

    // ترتيب من الأسوأ للأفضل
    const sorted = [...history].sort((a, b) => {
        return (a.score / a.total) - (b.score / b.total);
    });

    const weakest = sorted[0];

    // 🔁 تحويل اسم المحاضرة إلى رابط
    const lectureMap = {
        "ICU Lecture 1": "icu1.html",
        "ICU Lecture 2": "icu2.html",
        "ICU Lecture 3": "icu3.html"
    };

    const target = lectureMap[weakest.lecture];

    if (target) {
        window.location.href = target;
    } else {
        alert("لم يتم ربط هذه المحاضرة بعد");
    }
}
// 🚀 تشغيل
populateSubjects();

// اختيار أول مادة تلقائيًا
if (filterSelect.options.length > 0) {
    filterSelect.selectedIndex = 0;
}
const subjectLinks = {
    "ICU": "icu1.html",
    "Cardio": "cardio1.html",
    "Neuro": "neuro1.html",
    "Pharma": "pharma1.html",
    "Lab": "lab1.html"
};
function onSubjectChange() {
    const selected = filterSelect.value;

    applyFilters();

    const container = document.getElementById("subject-actions");
    container.innerHTML = "";

    if (subjectLinks[selected]) {
        const btn = document.createElement("button");
        btn.className = "btn success";
        btn.innerText = "🔥 ابدأ التدريب";

        btn.onclick = () => {
            window.location.href = subjectLinks[selected];
        };

        container.appendChild(btn);
    }
}

function requestNotificationPermission() {
    if ("Notification" in window) {
        Notification.requestPermission();
    }
}
function sendDailyMission() {
    if (Notification.permission !== "granted") return;

    if (!history.length) return;

    // أضعف محاضرة
    const weakest = [...history].sort((a, b) =>
        (a.score / a.total) - (b.score / b.total)
    )[0];

    new Notification("🎯 مهمتك اليوم", {
        body: `راجع: ${weakest.lecture} (${weakest.subject})`,
        icon: "icon.png"
    });
}
requestNotificationPermission();

// إرسال مرة واحدة يوميًا
const last = localStorage.getItem("lastMissionDate");
const today = new Date().toDateString();

if (last !== today) {
    sendDailyMission();
    localStorage.setItem("lastMissionDate", today);
}

function applyAllFilters() {
    applyFilters();
}
applyFilters();