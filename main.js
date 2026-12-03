let appState = {
    user: null, // { name, type, lang, phone, alarmTime }
    goals: []   // [{ id, title, category, totalUnits, completedUnits, deadline, importance }]
};

let lastAlarmTriggeredMinute = '';

const i18n = {
    ar: {
        greeting: (name, stage) => `أهلاً ${name} 👋 | ${stage}`,
        stages: {
            'school-primary': 'طالب ابتدائي',
            'school-prep': 'طالب إعدادي',
            'school-high': 'طالب ثانوي',
            'university': 'طالب جامعي'
        },
        unitPlural: (isUni) => isUni ? 'محاضرات' : 'دروس',
        addGoalBtn: 'هدف جديد',
        profileBtn: 'ملفي',
        sidebarTitleAdd: 'إضافة هدف ذكي جديد',
        sidebarTitleEdit: 'تعديل الهدف الحالي ✏️',
        lblTitle: 'اسم الهدف أو المادة / المشروع',
        placeholderTitle: 'مثال: مادة الرياضيات / مشروع التخرج',
        lblCategory: 'نوع الاستحقاق',
        catOptions: {
            exam: 'امتحان نهائي (Final)',
            midterm: 'مذاكرة / نصفي (Midterm)',
            quiz: 'اختبار قصير (Quiz)',
            project: 'تسليم مشروع (Project)'
        },
        lblUnits: (isUni) => isUni ? 'عدد المحاضرات / الفصول' : 'عدد الدروس / الوحدات',
        lblDeadline: 'تاريخ التسليم / الامتحان',
        lblImportance: 'درجة الأهمية',
        impOptions: {
            3: 'عالية جداً (مصيري / أساسي)',
            2: 'متوسطة',
            1: 'عادية'
        },
        lpTitle: 'المؤشر التنبؤي الحي',
        saveGoalBtn: 'حفظ الهدف في لوحتي ✓',
        updateGoalBtn: 'حفظ التعديلات ✓',
        stressLow: 'ضغط مريح 🌿',
        stressMed: 'ضغط متوسط ⚖️',
        stressHigh: 'ضغط مكثف 🔥',
        focusBadge: '🔥 الأولوية القصوى الآن',
        intensiveTitle: '⚡ الخطة المكثفة',
        lightTitle: '🌿 الخطة المخففة المتوازنة',
        plusOneBtn: 'تسجيل إنجاز اليوم',
        editGoalText: 'تعديل الهدف',
        gcalText: 'تذكير تقويم Google',
        emptyText: 'لا توجد أهداف مضافة بعد. اضغط على "+ هدف جديد" للبدء!',
        statTotal: 'إجمالي الأهداف',
        statProgress: 'نسبة الإنجاز الكلية',
        statCompleted: 'أهداف مكتملة',
        goalsListTitle: 'أهدافي الدراسية ومشاريعي',
        impLabels: { 3: 'أهمية عالية', 2: 'أهمية متوسطة', 1: 'أهمية عادية' },
        profModalTitle: '⚙️ الملف الشخصي والتنبيهات',
        lblProfName: 'الاسم',
        lblProfType: 'المرحلة الدراسية',
        lblProfPhone: 'رقم الهاتف (اختياري للتذكير)',
        lblProfAlarm: '⏰ وقت المنبه الدراسي اليومي',
        saveProfBtn: 'حفظ التعديلات ✓',
        avatarHint: 'اختر صورة شخصية (اختياري)',
        removeAvatar: 'حذف الصورة ✕',
        alarmBanner: (time) => `⏰ المنبه اليومي مضبوط على الساعة ${time}`,
        testAlarmBtn: '🔔 تجربة الصوت'

    },
    en: {
        greeting: (name, stage) => `Welcome ${name} 👋 | ${stage}`,
        stages: {
            'school-primary': 'Primary School',
            'school-prep': 'Middle School',
            'school-high': 'High School',
            'university': 'University Student'
        },
        unitPlural: (isUni) => isUni ? 'Lectures' : 'Lessons',
        addGoalBtn: 'New Goal',
        profileBtn: 'Profile',
        sidebarTitleAdd: 'Add New Smart Goal',
        sidebarTitleEdit: 'Edit Current Goal ✏️',
        lblTitle: 'Goal / Subject / Project Name',
        placeholderTitle: 'e.g., Mathematics / Graduation Project',
        lblCategory: 'Milestone Type',
        catOptions: {
            exam: 'Final Exam',
            midterm: 'Midterm Exam',
            quiz: 'Short Quiz',
            project: 'Project Submission'
        },
        lblUnits: (isUni) => isUni ? 'Total Lectures / Chapters' : 'Total Lessons / Units',
        lblDeadline: 'Deadline / Exam Date',
        lblImportance: 'Importance Level',
        impOptions: {
            3: 'Very High (Critical / Core)',
            2: 'Medium',
            1: 'Normal'
        },
        lpTitle: 'Live Predictive Indicator',
        saveGoalBtn: 'Save Goal to Dashboard ✓',
        updateGoalBtn: 'Update Goal ✓',
        stressLow: 'Low Stress 🌿',
        stressMed: 'Moderate Stress ⚖️',
        stressHigh: 'High / Intensive 🔥',
        focusBadge: '🔥 Top Priority Right Now',
        intensiveTitle: '⚡ Intensive Plan',
        lightTitle: '🌿 Balanced Light Plan',
        plusOneBtn: 'Log Today’s Progress',
        editGoalText: 'Edit Goal',
        gcalText: 'Google Calendar Reminder',
        emptyText: 'No goals yet. Click "+ New Goal" to start!',
        statTotal: 'Total Goals',
        statProgress: 'Overall Progress',
        statCompleted: 'Completed Goals',
        goalsListTitle: 'My Study Goals & Projects',
        impLabels: { 3: 'High Priority', 2: 'Medium Priority', 1: 'Normal Priority' },
        profModalTitle: '⚙️ Profile & Smart Reminders',
        lblProfName: 'Name',
        lblProfType: 'Study Level',
        lblProfPhone: 'Phone Number (Optional)',
        lblProfAlarm: '⏰ Daily Study Alarm Time',
        saveProfBtn: 'Save Changes ✓',
        avatarHint: 'Choose Profile Photo (Optional)',
        removeAvatar: 'Remove Photo ✕',
        alarmBanner: (time) => `⏰ Daily study alarm set for ${time}`,
        testAlarmBtn: '🔔 Test Sound'
    }
};

function loadState() {
    const saved = localStorage.getItem('smartGoalApp_v1');
    if (saved) {
        appState = JSON.parse(saved);
    }
}

function saveState() {
    localStorage.setItem('smartGoalApp_v1', JSON.stringify(appState));
}

function getDaysRemaining(deadlineStr) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const target = new Date(deadlineStr);
    target.setHours(0, 0, 0, 0);
    const diffTime = target - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
}

// تشغيل نغمة تنبيه ذكية بدون الحاجة لملفات خارجية
function playAlarmSound() {
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
        osc.frequency.setValueAtTime(880, ctx.currentTime + 0.2); // A5
        gain.gain.setValueAtTime(0.3, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.7);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.7);
    } catch (e) {
        console.log('Audio context blocked until interaction');
    }
}

// فحص المنبه كل 15 ثانية
setInterval(() => {
    if (!appState.user || !appState.user.alarmTime) return;
    const now = new Date();
    const currentHHMM = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    if (currentHHMM === appState.user.alarmTime && lastAlarmTriggeredMinute !== currentHHMM) {
        lastAlarmTriggeredMinute = currentHHMM;
        playAlarmSound();
        const msg = appState.user.lang === 'ar'
            ? `⏰ حان وقت الدراسة يا ${appState.user.name}! لا تنسَ إنجاز هدفك اليوم.`
            : `⏰ Study time, ${appState.user.name}! Don't forget to complete today's goal.`;
        alert(msg);
    }
}, 15000);

document.addEventListener('DOMContentLoaded', () => {
    loadState();

    const nextWeek = new Date();
    nextWeek.setDate(nextWeek.getDate() + 7);
    document.getElementById('goal-deadline').valueAsDate = nextWeek;

    if (!appState.user) {
        document.getElementById('onboarding-overlay').classList.remove('hidden');
    } else {
        applyLanguageAndUserUI();
        renderAll();
    }

    setupEventListeners();
    updateLivePreview();
});

function setupEventListeners() {
    let selectedLang = 'ar';
    const btnAr = document.getElementById('btn-lang-ar');
    const btnEn = document.getElementById('btn-lang-en');

    btnAr.addEventListener('click', () => {
        selectedLang = 'ar';
        btnAr.classList.add('active');
        btnEn.classList.remove('active');
        document.documentElement.dir = 'rtl';
        document.documentElement.lang = 'ar';
    });

    btnEn.addEventListener('click', () => {
        selectedLang = 'en';
        btnEn.classList.add('active');
        btnAr.classList.remove('active');
        document.documentElement.dir = 'ltr';
        document.documentElement.lang = 'en';
    });

    document.getElementById('onboarding-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('student-name').value.trim();
        const type = document.getElementById('student-type').value;
        appState.user = { name, type, lang: selectedLang, phone: '', alarmTime: '' };
        saveState();
        document.getElementById('onboarding-overlay').classList.add('hidden');
        applyLanguageAndUserUI();
        renderAll();
    });

    // تبديل اللغة
    document.getElementById('toggle-lang-main').addEventListener('click', () => {
        if (!appState.user) return;
        appState.user.lang = appState.user.lang === 'ar' ? 'en' : 'ar';
        saveState();
        applyLanguageAndUserUI();
        renderAll();
        updateLivePreview();
    });

    // فتح وإغلاق نافذة الملف الشخصي والمنبه
    const profileModal = document.getElementById('profile-modal');
    let tempAvatarBase64 = '';

    // الضغط على الصورة الدائرية في الشريط العلوي يفتح نافذة الملف الشخصي
    document.getElementById('header-avatar-box').addEventListener('click', () => {
        document.getElementById('open-profile-btn').click();
    });

    // عند فتح نافذة الملف الشخصي، اعرض الصورة المحفوظة إن وجدت
    document.getElementById('open-profile-btn').addEventListener('click', () => {
        tempAvatarBase64 = appState.user.avatar || '';
        updateModalAvatarPreview(tempAvatarBase64);
    });

    // قراءة الصورة عند اختيارها وتصغير حجمها تلقائياً للحفاظ على سرعة التخزين
    document.getElementById('prof-avatar-input').addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function (event) {
            const img = new Image();
            img.onload = function () {
                const canvas = document.createElement('canvas');
                const size = 150; // حجم مثالي للصورة الدائرية الصغيرة
                canvas.width = size;
                canvas.height = size;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, size, size);
                tempAvatarBase64 = canvas.toDataURL('image/jpeg', 0.8);
                updateModalAvatarPreview(tempAvatarBase64);
            };
            img.src = event.target.result;
        };
        reader.readAsDataURL(file);
    });

    // زر إزالة الصورة
    document.getElementById('remove-avatar-btn').addEventListener('click', () => {
        tempAvatarBase64 = '';
        document.getElementById('prof-avatar-input').value = '';
        updateModalAvatarPreview('');
    });
    document.getElementById('open-profile-btn').addEventListener('click', () => {
        if (!appState.user) return;
        document.getElementById('prof-name').value = appState.user.name;
        document.getElementById('prof-type').value = appState.user.type;
        document.getElementById('prof-phone').value = appState.user.phone || '';
        document.getElementById('prof-alarm').value = appState.user.alarmTime || '';
        profileModal.classList.remove('hidden');
    });

    document.getElementById('close-profile-btn').addEventListener('click', () => {
        profileModal.classList.add('hidden');
    });

    document.getElementById('profile-form').addEventListener('submit', (e) => {
        e.preventDefault();
        appState.user.name = document.getElementById('prof-name').value.trim();
        appState.user.type = document.getElementById('prof-type').value;
        appState.user.phone = document.getElementById('prof-phone').value.trim();
        appState.user.alarmTime = document.getElementById('prof-alarm').value;
        appState.user.avatar = tempAvatarBase64;
        saveState();
        profileModal.classList.add('hidden');
        applyLanguageAndUserUI();
        renderAll();
        updateLivePreview();
    });

    document.getElementById('test-alarm-btn').addEventListener('click', playAlarmSound);

    // الشريط الجانبي لإضافة أو تعديل هدف
    const sidebar = document.getElementById('goal-sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');

    document.getElementById('open-sidebar-btn').addEventListener('click', () => {
        const lang = appState.user.lang;
        const t = i18n[lang];
        document.getElementById('edit-goal-id').value = '';
        document.getElementById('goal-title').value = '';
        document.getElementById('goal-units').value = 10;
        document.getElementById('sidebar-title').textContent = t.sidebarTitleAdd;
        document.getElementById('save-goal-btn').textContent = t.saveGoalBtn;
        sidebar.classList.add('open');
        backdrop.classList.remove('hidden');
        updateLivePreview();
    });

    const closeSidebar = () => {
        sidebar.classList.remove('open');
        backdrop.classList.add('hidden');
    };

    document.getElementById('close-sidebar-btn').addEventListener('click', closeSidebar);
    backdrop.addEventListener('click', closeSidebar);

    ['goal-units', 'goal-deadline', 'goal-importance'].forEach(id => {
        document.getElementById(id).addEventListener('input', updateLivePreview);
    });

    // حفظ هدف جديد أو حفظ تعديل هدف موجود
    document.getElementById('goal-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const editId = document.getElementById('edit-goal-id').value;
        const title = document.getElementById('goal-title').value.trim();
        const category = document.getElementById('goal-category').value;
        const totalUnits = parseInt(document.getElementById('goal-units').value, 10);
        const deadline = document.getElementById('goal-deadline').value;
        const importance = parseInt(document.getElementById('goal-importance').value, 10);

        if (editId) {
            const existing = appState.goals.find(g => g.id === editId);
            if (existing) {
                existing.title = title;
                existing.category = category;
                existing.totalUnits = totalUnits;
                if (existing.completedUnits > totalUnits) {
                    existing.completedUnits = totalUnits;
                }
                existing.deadline = deadline;
                existing.importance = importance;
            }
        } else {
            appState.goals.push({
                id: Date.now().toString(),
                title,
                category,
                totalUnits,
                completedUnits: 0,
                deadline,
                importance
            });
        }

        saveState();
        closeSidebar();
        renderAll();
    });
}

// دالة فتح الشريط الجانبي لتعديل هدف محدد
window.openEditGoal = function (id) {
    const goal = appState.goals.find(g => g.id === id);
    if (!goal) return;

    const lang = appState.user.lang;
    const t = i18n[lang];

    document.getElementById('edit-goal-id').value = goal.id;
    document.getElementById('goal-title').value = goal.title;
    document.getElementById('goal-category').value = goal.category;
    document.getElementById('goal-units').value = goal.totalUnits;
    document.getElementById('goal-deadline').value = goal.deadline;
    document.getElementById('goal-importance').value = goal.importance;

    document.getElementById('sidebar-title').textContent = t.sidebarTitleEdit;
    document.getElementById('save-goal-btn').textContent = t.updateGoalBtn;

    document.getElementById('goal-sidebar').classList.add('open');
    document.getElementById('sidebar-backdrop').classList.remove('hidden');
    updateLivePreview();
};

function applyLanguageAndUserUI() {
    const { name, type, lang, alarmTime } = appState.user;
    const t = i18n[lang];
    const isUni = type === 'university';

    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;

    document.getElementById('user-greeting').textContent = t.greeting(name, t.stages[type]);
    document.getElementById('add-goal-btn-text').textContent = t.addGoalBtn;
    document.getElementById('profile-btn-text').textContent = t.profileBtn;
    document.getElementById('lbl-goal-title').textContent = t.lblTitle;
    document.getElementById('goal-title').placeholder = t.placeholderTitle;
    document.getElementById('lbl-goal-category').textContent = t.lblCategory;

    document.getElementById('opt-cat-exam').textContent = t.catOptions.exam;
    document.getElementById('opt-cat-midterm').textContent = t.catOptions.midterm;
    document.getElementById('opt-cat-quiz').textContent = t.catOptions.quiz;
    document.getElementById('opt-cat-project').textContent = t.catOptions.project;

    document.getElementById('lbl-total-units').textContent = t.lblUnits(isUni);
    document.getElementById('lbl-deadline').textContent = t.lblDeadline;
    document.getElementById('lbl-importance').textContent = t.lblImportance;

    document.getElementById('opt-imp-3').textContent = t.impOptions[`3`];
    document.getElementById('opt-imp-2').textContent = t.impOptions[`2`];
    document.getElementById('opt-imp-1').textContent = t.impOptions[`1`];

    document.getElementById('lp-title').textContent = t.lpTitle;
    document.getElementById('stat-total-label').textContent = t.statTotal;
    document.getElementById('stat-progress-label').textContent = t.statProgress;
    document.getElementById('stat-completed-label').textContent = t.statCompleted;
    document.getElementById('goals-list-title').textContent = t.goalsListTitle;
    document.getElementById('empty-text').textContent = t.emptyText;

    // ترجمة نافذة الملف الشخصي
    document.getElementById('prof-modal-title').textContent = t.profModalTitle;
    document.getElementById('lbl-prof-name').textContent = t.lblProfName;
    document.getElementById('lbl-prof-type').textContent = t.lblProfType;
    document.getElementById('lbl-prof-phone').textContent = t.lblProfPhone;
    document.getElementById('lbl-prof-alarm').textContent = t.lblProfAlarm;
    document.getElementById('save-prof-btn').textContent = t.saveProfBtn;

    document.getElementById('opt-prof-primary').textContent = t.stages['school-primary'];
    document.getElementById('opt-prof-prep').textContent = t.stages['school-prep'];
    document.getElementById('opt-prof-high').textContent = t.stages['school-high'];
    document.getElementById('opt-prof-uni').textContent = t.stages['university'];

    // شريط المنبه
    const alarmBanner = document.getElementById('alarm-banner');
    if (alarmTime) {
        alarmBanner.classList.remove('hidden');
        document.getElementById('alarm-status-text').textContent = t.alarmBanner(alarmTime);
        document.getElementById('test-alarm-btn').textContent = t.testAlarmBtn;
    } else {
        alarmBanner.classList.add('hidden');
    }
    document.getElementById('avatar-hint-text').textContent = t.avatarHint;
    document.getElementById('remove-avatar-btn').textContent = t.removeAvatar;
    renderHeaderAvatar();
}

function updateLivePreview() {
    const lang = appState.user ? appState.user.lang : 'ar';
    const isUni = appState.user ? appState.user.type === 'university' : false;
    const t = i18n[lang];

    const units = parseInt(document.getElementById('goal-units').value, 10) || 1;
    const deadline = document.getElementById('goal-deadline').value;
    if (!deadline) return;
    const datePreview = document.getElementById('arabic-date-preview');
    if (datePreview && deadline) {
        const formattedDate = new Date(deadline).toLocaleDateString('ar-SY', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
        datePreview.textContent = `📅 الموعد: ${formattedDate}`;
    }


    const days = getDaysRemaining(deadline);
    const perDay = Math.ceil(units / days);
    const badge = document.getElementById('lp-stress-badge');
    const resultText = document.getElementById('lp-result-text');

    badge.className = 'stress-badge';
    if (perDay <= 2) {
        badge.classList.add('low');
        badge.textContent = t.stressLow;
    } else if (perDay <= 4) {
        badge.classList.add('medium');
        badge.textContent = t.stressMed;
    } else {
        badge.classList.add('high');
        badge.textContent = t.stressHigh;
    }

    const unitWord = t.unitPlural(isUni);
    if (lang === 'ar') {
        resultText.innerHTML = `لإنجاز هذا الهدف خلال <strong>${days} يوم</strong>، ستحتاج إلى إنجاز <strong>${perDay} ${unitWord}</strong> يومياً.`;
    } else {
        resultText.innerHTML = `To finish within <strong>${days} days</strong>, you need <strong>${perDay} ${unitWord}</strong> per day.`;
    }
}

function renderAll() {
    renderDashboard();
    renderSmartFocusBanner();
}

function renderDashboard() {
    const lang = appState.user.lang;
    const isUni = appState.user.type === 'university';
    const t = i18n[lang];

    const grid = document.getElementById('goals-grid');
    const emptyState = document.getElementById('empty-state');
    grid.innerHTML = '';

    if (appState.goals.length === 0) {
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');
    }

    let totalUnitsAll = 0;
    let completedUnitsAll = 0;
    let completedGoalsCount = 0;

    appState.goals.forEach(goal => {
        totalUnitsAll += goal.totalUnits;
        completedUnitsAll += goal.completedUnits;
        if (goal.completedUnits >= goal.totalUnits) completedGoalsCount++;

        const percent = Math.min(100, Math.round((goal.completedUnits / goal.totalUnits) * 100));
        const daysLeft = getDaysRemaining(goal.deadline);
        const remaining = Math.max(0, goal.totalUnits - goal.completedUnits);
        const dailyNeeded = remaining > 0 ? Math.ceil(remaining / daysLeft) : 0;

        const impClass = goal.importance === 3 ? 'tag-high' : goal.importance === 2 ? 'tag-med' : 'tag-low';

        const card = document.createElement('div');
        card.className = 'goal-card';
        card.innerHTML = `
      <div>
        <div class="goal-top">
          <h4>${goal.title}</h4>
          <span class="tag ${impClass}">${t.impLabels[goal.importance]}</span>
        </div>
        <div class="progress-bar-bg">
          <div class="progress-bar-fill" style="width: ${percent}%"></div>
        </div>
        <div class="goal-meta">
          <span>${goal.completedUnits} / ${goal.totalUnits} ${t.unitPlural(isUni)} (${percent}%)</span>
          <span>⏳ ${daysLeft} ${lang === 'ar' ? 'يوم' : 'days'}</span>
        </div>
        <p style="font-size:0.85rem; margin-top:8px; color:#4f46e5; font-weight:600;">
          ${remaining === 0
                ? (lang === 'ar' ? '🎉 مكتمل بالكامل!' : '🎉 Completed!')
                : (lang === 'ar' ? `المطلوب حالياً: ${dailyNeeded} ${t.unitPlural(isUni)} / يوم` : `Pace needed: ${dailyNeeded} ${t.unitPlural(isUni)} / day`)}
        </p>
      </div>
      <div class="goal-actions">
        <button class="btn-success" onclick="incrementGoal('${goal.id}')" ${remaining === 0 ? 'disabled' : ''}>
          +1 ${t.plusOneBtn}
        </button>
        <button class="btn-edit" onclick="openEditGoal('${goal.id}')" title="Edit">✏️</button>
        <button class="btn-delete" onclick="deleteGoal('${goal.id}')" title="Delete">🗑</button>
      </div>
    `;
        grid.appendChild(card);
    });

    document.getElementById('stat-total').textContent = appState.goals.length;
    document.getElementById('stat-completed').textContent = completedGoalsCount;
    const overallPercent = totalUnitsAll > 0 ? Math.round((completedUnitsAll / totalUnitsAll) * 100) : 0;
    document.getElementById('stat-progress').textContent = `${overallPercent}%`;
}

function renderSmartFocusBanner() {
    const banner = document.getElementById('smart-focus-banner');
    const activeGoals = appState.goals.filter(g => g.completedUnits < g.totalUnits);

    if (activeGoals.length === 0) {
        banner.classList.add('hidden');
        return;
    }

    banner.classList.remove('hidden');
    const lang = appState.user.lang;
    const isUni = appState.user.type === 'university';
    const t = i18n[lang];

    activeGoals.sort((a, b) => {
        const daysA = getDaysRemaining(a.deadline);
        const daysB = getDaysRemaining(b.deadline);
        const scoreA = (a.importance * 10) - daysA;
        const scoreB = (b.importance * 10) - daysB;
        return scoreB - scoreA;
    });

    const topGoal = activeGoals[0];
    const daysLeft = getDaysRemaining(topGoal.deadline);
    const remainingUnits = topGoal.totalUnits - topGoal.completedUnits;
    const unitWord = t.unitPlural(isUni);

    const lightDaily = Math.ceil(remainingUnits / daysLeft);
    const intensiveDays = Math.max(1, daysLeft - 1);
    const intensiveDaily = Math.ceil(remainingUnits / intensiveDays);

    document.getElementById('focus-badge').textContent = t.focusBadge;
    document.getElementById('focus-days-left').textContent = lang === 'ar' ? `متبقي ${daysLeft} يوم` : `${daysLeft} days left`;
    document.getElementById('focus-goal-title').textContent = topGoal.title;
    document.getElementById('focus-edit-text').textContent = t.editGoalText;

    if (lang === 'ar') {
        document.getElementById('focus-summary').textContent = `متبقي لك ${remainingUnits} ${unitWord} لإنجاز هذا الهدف بنجاح.`;
        document.getElementById('plan-intensive-title').textContent = t.intensiveTitle;
        document.getElementById('plan-intensive-desc').textContent = `إنجاز ${intensiveDaily} ${unitWord} يومياً (لتنتهي مبكراً وتتفرغ للمراجعة).`;
        document.getElementById('plan-light-title').textContent = t.lightTitle;
        document.getElementById('plan-light-desc').textContent = `إنجاز ${lightDaily} ${unitWord} يومياً بهدوء وانتظام حتى الموعد.`;
        document.getElementById('focus-unit-action').textContent = `${t.plusOneBtn} (${topGoal.title})`;
    } else {
        document.getElementById('focus-summary').textContent = `You have ${remainingUnits} ${unitWord} remaining to complete this goal.`;
        document.getElementById('plan-intensive-title').textContent = t.intensiveTitle;
        document.getElementById('plan-intensive-desc').textContent = `Complete ${intensiveDaily} ${unitWord}/day to finish early for revision.`;
        document.getElementById('plan-light-title').textContent = t.lightTitle;
        document.getElementById('plan-light-desc').textContent = `Complete ${lightDaily} ${unitWord}/day steadily until deadline.`;
        document.getElementById('focus-unit-action').textContent = `${t.plusOneBtn} (${topGoal.title})`;
    }
    document.getElementById('focus-plus-one-btn').onclick = () => incrementGoal(topGoal.id);
    document.getElementById('focus-edit-btn').onclick = () => openEditGoal(topGoal.id);
    document.getElementById('focus-schedule-btn').onclick = () => openSmartSchedule(topGoal, remainingUnits, daysLeft, unitWord);



}


window.incrementGoal = function (id) {
    const goal = appState.goals.find(g => g.id === id);
    if (goal && goal.completedUnits < goal.totalUnits) {
        goal.completedUnits += 1;
        saveState();
        renderAll();
    }
};

window.deleteGoal = function (id) {
    appState.goals = appState.goals.filter(g => g.id !== id);
    saveState();
    renderAll();
};
function updateModalAvatarPreview(base64) {
    const previewImg = document.getElementById('prof-avatar-preview');
    const icon = document.getElementById('prof-avatar-icon');
    const removeBtn = document.getElementById('remove-avatar-btn');
    if (base64) {
        previewImg.src = base64;
        previewImg.classList.remove('hidden');
        icon.classList.add('hidden');
        removeBtn.classList.remove('hidden');
    } else {
        previewImg.src = '';
        previewImg.classList.add('hidden');
        icon.classList.remove('hidden');
        removeBtn.classList.add('hidden');
    }
}

function renderHeaderAvatar() {
    const headerImg = document.getElementById('header-avatar-img');
    const placeholder = document.getElementById('header-avatar-placeholder');
    const avatarData = appState.user ? appState.user.avatar : '';
    if (avatarData) {
        headerImg.src = avatarData;
        headerImg.classList.remove('hidden');
        placeholder.classList.add('hidden');
    } else {
        headerImg.src = '';
        headerImg.classList.add('hidden');
        placeholder.classList.remove('hidden');
    }
}
// ==========================================
// ميزة المخطط اليومي الذكي (الخطة المريحة vs خطة الضغط)
// ==========================================
function openSmartSchedule(goal, remainingUnits, daysLeft, unitWord) {
    const modal = document.getElementById('schedule-modal');
    const container = document.getElementById('schedule-days-container');
    const subtitle = document.getElementById('sched-goal-subtitle');
    const btnRelaxed = document.getElementById('tab-plan-relaxed');
    const btnIntensive = document.getElementById('tab-plan-intensive');

    const arabicDays = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
    const effectiveDays = Math.max(1, daysLeft); // لضمان وجود يوم واحد على الأقل

    subtitle.textContent = `الهدف: ${goal.title} | المتبقي: ${remainingUnits} ${unitWord} خلال ${effectiveDays} أيام`;

    // دالة داخلية لرسم الخطة المختارة
    function renderPlan(mode) {
        container.innerHTML = '';
        let currentDate = new Date(); // يبدأ من اليوم

        if (mode === 'relaxed') {
            // --- الخطة المريحة: توزيع على كل الأيام + مراجعة مسائية في اليوم الأخير ---
            const basePerDay = Math.floor(remainingUnits / effectiveDays);
            const extra = remainingUnits % effectiveDays;
            let lessonCounter = goal.completedUnits + 1;

            for (let i = 0; i < effectiveDays; i++) {
                const dayName = arabicDays[currentDate.getDay()];
                // نضع الدروس الإضافية في الأيام الأخيرة (مثل: 2، 2، 3)
                const countToday = basePerDay + (i >= effectiveDays - extra ? 1 : 0);
                const isLastDay = (i === effectiveDays - 1);

                let taskText = countToday > 0
                    ? `دراسة ${countToday} ${unitWord} (من رقم ${lessonCounter} إلى ${lessonCounter + countToday - 1})`
                    : `مراجعة عامة وتثبيت المعلومات`;

                if (isLastDay) {
                    taskText += ` 🌙 + مراجعة مسائية شاملة`;
                }

                lessonCounter += countToday;
                container.innerHTML += createDayCard(dayName, taskText, '#eef6ff', '#2563eb');
                currentDate.setDate(currentDate.getDate() + 1);
            }

        } else {
            // --- خطة الضغط: ترك آخر يوم للمراجعة والأسئلة الخارجية ---
            if (effectiveDays === 1) {
                const dayName = arabicDays[currentDate.getDay()];
                container.innerHTML += createDayCard(dayName, `إنجاز ${remainingUnits} ${unitWord} + مراجعة سريعة وحل نماذج`, '#fff7ed', '#ea580c');
            } else {
                const studyDays = effectiveDays - 1;
                const exactPerDay = remainingUnits / studyDays;
                const fullLessons = Math.floor(exactPerDay);
                const hasHalf = (remainingUnits % studyDays) !== 0;

                for (let i = 0; i < studyDays; i++) {
                    const dayName = arabicDays[currentDate.getDay()];
                    let taskText = '';

                    if (!hasHalf) {
                        taskText = `إنجاز ${fullLessons} ${unitWord} كاملة`;
                    } else {
                        // استخراج صيغة المفرد المناسبة حسب اختيار الطالب
                        const singleUnit = unitWord.includes('دروس') ? 'الدرس' : (unitWord.includes('صفحات') ? 'الصفحة' : 'الوحدة');
                        const nextWord = unitWord.includes('صفحات') ? 'التالية' : 'التالي';
                        const prevWord = unitWord.includes('صفحات') ? 'السابقة' : 'السابق';

                        if (i % 2 === 0 && i !== studyDays - 1) {
                            taskText = `إنجاز ${fullLessons} ${unitWord} + بداية ${singleUnit} ${nextWord} 📖`;
                        } else if (i % 2 === 1) {
                            taskText = `تكملة ${singleUnit} ${prevWord} + إنجاز ${fullLessons} ${unitWord} 🔥`;
                        } else {
                            taskText = `إنجاز ${Math.ceil(exactPerDay)} ${unitWord}`;
                        }
                    }

                    container.innerHTML += createDayCard(dayName, taskText, '#fff7ed', '#ea580c');
                    currentDate.setDate(currentDate.getDate() + 1);
                }

                // اليوم الأخير مخصص للمراجعة والأسئلة الخارجية
                const lastDayName = arabicDays[currentDate.getDay()];
                container.innerHTML += createDayCard(
                    `${lastDayName} (يوم الحسم 🎯)`,
                    `مراجعة شاملة للمادة + حل أسئلة خارجية ونماذج امتحانية`,
                    '#ecfdf5',
                    '#059669'
                );
            }
        }
    }

    // دالة مساعدة لتصميم بطاقة كل يوم
    function createDayCard(dayTitle, description, bgColor, accentColor) {
        return `
            <div style="background: ${bgColor}; border-right: 4px solid ${accentColor}; padding: 12px; border-radius: 8px;">
                <strong style="color: ${accentColor}; display: block; margin-bottom: 4px;">📌 ${dayTitle}</strong>
                <span style="color: #1f2937; font-size: 0.92rem;">${description}</span>
            </div>
        `;
    }

    // تفعيل أزرار التبديل بين الخطتين
    btnRelaxed.onclick = () => {
        btnRelaxed.classList.add('active');
        btnIntensive.classList.remove('active');
        renderPlan('relaxed');
    };

    btnIntensive.onclick = () => {
        btnIntensive.classList.add('active');
        btnRelaxed.classList.remove('active');
        renderPlan('intensive');
    };

    // إغلاق النافذة
    document.getElementById('close-schedule-btn').onclick = () => modal.classList.add('hidden');

    // التشغيل الافتراضي على الخطة المريحة
    btnRelaxed.click();
    modal.classList.remove('hidden');
}
// ==========================================
// مؤقت جلسة الدراسة المركزة (25 دقيقة)
// ==========================================
let pomoSeconds = 25 * 60;
let pomoInterval = null;

const pomoDisplay = document.getElementById('pomo-timer-display');
const pomoStartBtn = document.getElementById('pomo-start-btn');
const pomoResetBtn = document.getElementById('pomo-reset-btn');

function updatePomoDisplay() {
    const mins = Math.floor(pomoSeconds / 60);
    const secs = pomoSeconds % 60;
    pomoDisplay.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

if (pomoStartBtn) {
    pomoStartBtn.onclick = () => {
        if (pomoInterval) {
            // إيقاف مؤقت (Pause)
            clearInterval(pomoInterval);
            pomoInterval = null;
            pomoStartBtn.textContent = '▶ متابعة';
        } else {
            // تشغيل العداد
            pomoResetBtn.classList.remove('hidden');
            pomoStartBtn.textContent = '⏸ إيقاف مؤقت';
            pomoInterval = setInterval(() => {
                pomoSeconds--;
                updatePomoDisplay();

                if (pomoSeconds <= 0) {
                    clearInterval(pomoInterval);
                    pomoInterval = null;
                    pomoSeconds = 25 * 60;
                    updatePomoDisplay();
                    pomoStartBtn.textContent = '⏱️ ابدأ 25 دقيقة';
                    pomoResetBtn.classList.add('hidden');

                    // تشغيل صوت المنبه الموجود في مشروعك
                    document.getElementById('test-alarm-btn')?.click();
                    alert('🎉 أحسنت! انتهت جلسة التركيز (25 دقيقة)، خذ استراحة 5 دقائق الآن.');
                }
            }, 1000);
        }
    };

    pomoResetBtn.onclick = () => {
        clearInterval(pomoInterval);
        pomoInterval = null;
        pomoSeconds = 25 * 60;
        updatePomoDisplay();
        pomoStartBtn.textContent = '⏱️ ابدأ 25 دقيقة';
        pomoResetBtn.classList.add('hidden');
    };
}
// ==========================================
// مؤقت جلسة الدراسة المركزة (25 دقيقة)
// ==========================================
let pomoSeconds = 25 * 60;
let pomoInterval = null;

const pomoDisplay = document.getElementById('pomo-timer-display');
const pomoStartBtn = document.getElementById('pomo-start-btn');
const pomoResetBtn = document.getElementById('pomo-reset-btn');

function updatePomoDisplay() {
    const mins = Math.floor(pomoSeconds / 60);
    const secs = pomoSeconds % 60;
    pomoDisplay.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

if (pomoStartBtn) {
    pomoStartBtn.onclick = () => {
        if (pomoInterval) {
            // إيقاف مؤقت (Pause)
            clearInterval(pomoInterval);
            pomoInterval = null;
            pomoStartBtn.textContent = '▶ متابعة';
        } else {
            // تشغيل العداد
            pomoResetBtn.classList.remove('hidden');
            pomoStartBtn.textContent = '⏸ إيقاف مؤقت';
            pomoInterval = setInterval(() => {
                pomoSeconds--;
                updatePomoDisplay();

                if (pomoSeconds <= 0) {
                    clearInterval(pomoInterval);
                    pomoInterval = null;
                    pomoSeconds = 25 * 60;
                    updatePomoDisplay();
                    pomoStartBtn.textContent = '⏱️ ابدأ 25 دقيقة';
                    pomoResetBtn.classList.add('hidden');
                    
                    // تشغيل صوت المنبه الموجود في مشروعك
                    document.getElementById('test-alarm-btn')?.click();
                    alert('🎉 أحسنت! انتهت جلسة التركيز (25 دقيقة)، خذ استراحة 5 دقائق الآن.');
                }
            }, 1000);
        }
    };

    pomoResetBtn.onclick = () => {
        clearInterval(pomoInterval);
        pomoInterval = null;
        pomoSeconds = 25 * 60;
        updatePomoDisplay();
        pomoStartBtn.textContent = '⏱️ ابدأ 25 دقيقة';
        pomoResetBtn.classList.add('hidden');
    };
}

