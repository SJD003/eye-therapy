// تحديد العناصر الأساسية من الواجهة للتحكم بها
const instructionsModal = document.getElementById('instructions-modal');
const acceptBtn = document.getElementById('accept-btn');
const mainMenu = document.getElementById('main-menu');
const exerciseCards = document.querySelectorAll('.exercise-card');
const exerciseView = document.getElementById('exercise-view');
const backBtn = document.getElementById('back-btn');
const exerciseTitle = document.getElementById('exercise-title');
const exerciseCanvas = document.getElementById('exercise-canvas');

// متغير لتخزين المؤقت الزمني الخاص بتمرين القفز البصري
let saccadeInterval = null;

// 1. إخفاء نافذة التعليمات وإظهار القائمة الرئيسية عند الضغط على زر البدء
acceptBtn.addEventListener('click', () => {
    instructionsModal.classList.add('hidden');
    mainMenu.classList.remove('hidden');
});

// 2. تفعيل بطاقات التمارين للانتقال إلى التمرين المختار
exerciseCards.forEach(card => {
    card.addEventListener('click', () => {
        const exerciseType = card.getAttribute('data-exercise');
        const title = card.querySelector('h3').innerText;
        startExercise(exerciseType, title);
    });
});

// 3. تفعيل زر الرجوع لإيقاف التمرين والعودة للقائمة
backBtn.addEventListener('click', () => {
    stopCurrentExercise();
    exerciseView.classList.add('hidden');
    mainMenu.classList.remove('hidden');
});

// دالة تهيئة وبدء التمرين المختار
function startExercise(type, title) {
    // التبديل بين الواجهات وتحديث العنوان
    mainMenu.classList.add('hidden');
    exerciseView.classList.remove('hidden');
    exerciseTitle.innerText = title;

    // تنظيف مساحة العمل من أي تمارين سابقة
    exerciseCanvas.innerHTML = '';

    // تشغيل الدالة الخاصة بكل تمرين
    if (type === 'convergence') {
        runConvergence();
    } else if (type === 'saccades') {
        runSaccades();
    } else if (type === 'amblyopia') {
        runAmblyopia();
    }
}

// دالة إيقاف التمرين الجاري وتنظيف الذاكرة
function stopCurrentExercise() {
    if (saccadeInterval) {
        clearInterval(saccadeInterval);
        saccadeInterval = null;
    }
    exerciseCanvas.innerHTML = '';
}

/* =========================================
   الدوال الخاصة بكل تمرين
   ========================================= */

// تمرين التقارب والتتبع
function runConvergence() {
    const ball = document.createElement('div');
    ball.classList.add('convergence-ball');
    exerciseCanvas.appendChild(ball);
}

// تمرين القفز البصري
function runSaccades() {
    const dot = document.createElement('div');
    dot.classList.add('saccade-dot');
    exerciseCanvas.appendChild(dot);

    // تحديد موقع أولي للنقطة
    moveSaccadeDot(dot);

    // تغيير موقع النقطة عشوائياً كل 1.2 ثانية
    saccadeInterval = setInterval(() => {
        moveSaccadeDot(dot);
    }, 1200);
}

// دالة مساعدة لتغيير موقع نقطة القفز البصري
function moveSaccadeDot(dot) {
    // اختيار نسبة مئوية عشوائية بين 10% و 90% لإبقاء النقطة داخل إطار الشاشة
    const randomX = Math.floor(Math.random() * 80) + 10; 
    const randomY = Math.floor(Math.random() * 80) + 10;

    dot.style.left = randomX + '%';
    dot.style.top = randomY + '%';
}

// تمرين العين الكسولة
function runAmblyopia() {
    const container = document.createElement('div');
    container.classList.add('amblyopia-container');

    const target = document.createElement('div');
    target.classList.add('amblyopia-target');

    container.appendChild(target);
    exerciseCanvas.appendChild(container);
}

