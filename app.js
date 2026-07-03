// State Management
let appState = {
  theme: 'light',
  completedChapters: [], // Array of chapter IDs
  quizPoints: 0,
  reflections: [], // Array of reflection objects
  activeChapterId: 1,
  activeDetailTab: 'text-translate',
  
  // Global Quiz specific states
  globalQuiz: {
    active: false,
    questions: [],
    currentIndex: 0,
    score: 0,
    selectedOption: null
  },
  
  // Mini Quiz specific states
  miniQuiz: {
    currentIndex: 0,
    score: 0,
    selectedOption: null,
    answered: false
  }
};

let activeChapterId = 1; // Global accessible shortcut

// DOM Elements & Initialization
document.addEventListener('DOMContentLoaded', () => {
  loadStateFromLocalStorage();
  initTheme();
  setupEventListeners();
  renderDashboard();
  renderChaptersList();
  renderGlossary();
  renderReflections();
  populateReflectionDropdown();
  updateProgressUI();
});

// Load state from localStorage
function loadStateFromLocalStorage() {
  const savedTheme = localStorage.getItem('taisir_theme');
  if (savedTheme) appState.theme = savedTheme;
  
  const savedCompleted = localStorage.getItem('taisir_completed_chapters');
  if (savedCompleted) appState.completedChapters = JSON.parse(savedCompleted);
  
  const savedPoints = localStorage.getItem('taisir_quiz_points');
  if (savedPoints) appState.quizPoints = parseInt(savedPoints) || 0;
  
  const savedReflections = localStorage.getItem('taisir_reflections');
  if (savedReflections) appState.reflections = JSON.parse(savedReflections);
}

// Save state to localStorage
function saveStateToLocalStorage() {
  localStorage.setItem('taisir_completed_chapters', JSON.stringify(appState.completedChapters));
  localStorage.setItem('taisir_quiz_points', appState.quizPoints.toString());
  localStorage.setItem('taisir_reflections', JSON.stringify(appState.reflections));
}

// Theme handling
function initTheme() {
  document.documentElement.setAttribute('data-theme', appState.theme);
  updateThemeIcon();
}

function toggleTheme() {
  appState.theme = appState.theme === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', appState.theme);
  localStorage.setItem('taisir_theme', appState.theme);
  updateThemeIcon();
}

function updateThemeIcon() {
  const icon = document.getElementById('theme-icon');
  if (appState.theme === 'dark') {
    // Sun Icon
    icon.innerHTML = `<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>`;
  } else {
    // Moon Icon
    icon.innerHTML = `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>`;
  }
}

// Navigation Router
function navigateTo(targetView) {
  // Hide all sections
  const sections = document.querySelectorAll('.view-section');
  sections.forEach(sec => sec.classList.remove('active'));
  
  // Show target section
  const target = document.getElementById(`view-${targetView}`);
  if (target) {
    target.classList.add('active');
  }
  
  // Update sidebar menu highlight
  const menuItems = document.querySelectorAll('.sidebar-menu .menu-item');
  menuItems.forEach(item => {
    if (item.getAttribute('data-target') === targetView) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  // Clear global search on tab navigation
  if (targetView !== 'chapters' && targetView !== 'glossary') {
    document.getElementById('global-search').value = '';
    filterContent('');
  }

  // Auto scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Close mobile sidebar if open
  const sidebar = document.getElementById('sidebar');
  if (sidebar.classList.contains('mobile-open')) {
    sidebar.classList.remove('mobile-open');
  }
}

// Event Listeners
function setupEventListeners() {
  // Theme button
  document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
  
  // Sidebar Navigation Links
  const menuItems = document.querySelectorAll('.sidebar-menu .menu-item');
  menuItems.forEach(item => {
    item.addEventListener('click', () => {
      const target = item.getAttribute('data-target');
      navigateTo(target);
    });
  });

  // Mobile menu toggle button
  const mobileToggle = document.getElementById('mobile-toggle');
  const sidebar = document.getElementById('sidebar');
  mobileToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    sidebar.classList.toggle('mobile-open');
  });

  // Close sidebar clicking outside
  document.addEventListener('click', (e) => {
    if (sidebar.classList.contains('mobile-open') && !sidebar.contains(e.target) && e.target !== mobileToggle) {
      sidebar.classList.remove('mobile-open');
    }
  });

  // Search input event
  const searchInput = document.getElementById('global-search');
  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.trim();
    
    // Redirect to chapters list view if on dashboard or detail when typing search query
    const activeSection = document.querySelector('.view-section.active');
    if (activeSection.id === 'view-dashboard' || activeSection.id === 'view-chapter-detail') {
      navigateTo('chapters');
    }
    
    filterContent(query);
  });
}

// Render Dashboard UI
function renderDashboard() {
  const container = document.getElementById('dashboard-popular-chapters');
  container.innerHTML = '';
  
  // Show first 3 chapters as popular ones on dashboard
  const popular = TAISIR_DATA.chapters.slice(0, 3);
  
  popular.forEach(ch => {
    const isCompleted = appState.completedChapters.includes(ch.id);
    const card = document.createElement('div');
    card.className = `chapter-card ${isCompleted ? 'completed' : ''}`;
    card.onclick = () => viewChapterDetail(ch.id);
    
    card.innerHTML = `
      <div class="card-top">
        <span class="chapter-number">Bab ${ch.id}</span>
        <span class="chapter-arabic-badge">${ch.arabicTitle.split(' ')[0]}</span>
      </div>
      <h4>${ch.title}</h4>
      <p class="card-desc">${ch.description}</p>
      <div class="card-footer">
        <span class="card-action-btn"> Pelajari Bab → </span>
        ${isCompleted ? '<span class="badge-completed">✓ Selesai</span>' : ''}
      </div>
    `;
    container.appendChild(card);
  });
}

// Render Chapters List UI
function renderChaptersList() {
  const container = document.getElementById('chapters-list-container');
  container.innerHTML = '';
  
  TAISIR_DATA.chapters.forEach(ch => {
    const isCompleted = appState.completedChapters.includes(ch.id);
    const card = document.createElement('div');
    card.className = `chapter-card ${isCompleted ? 'completed' : ''}`;
    card.setAttribute('data-id', ch.id);
    card.onclick = () => viewChapterDetail(ch.id);
    
    card.innerHTML = `
      <div class="card-top">
        <span class="chapter-number">Bab ${ch.id}</span>
        <span class="chapter-arabic-badge">${ch.arabicTitle}</span>
      </div>
      <h4>${ch.title}</h4>
      <p class="card-desc">${ch.description}</p>
      <div class="card-footer">
        <span class="card-action-btn">Pelajari Bab →</span>
        ${isCompleted ? '<span class="badge-completed">✓ Selesai</span>' : ''}
      </div>
    `;
    container.appendChild(card);
  });
}

// Search Filtering logic
function filterContent(query) {
  const lowercaseQuery = query.toLowerCase();
  
  // 1. Filter chapters
  const chapterCards = document.querySelectorAll('#chapters-list-container .chapter-card');
  chapterCards.forEach(card => {
    const id = parseInt(card.getAttribute('data-id'));
    const chData = TAISIR_DATA.chapters.find(c => c.id === id);
    
    const matchesTitle = chData.title.toLowerCase().includes(lowercaseQuery);
    const matchesDesc = chData.description.toLowerCase().includes(lowercaseQuery);
    const matchesArabic = chData.arabicTitle.includes(query);
    const matchesTranslation = chData.translation.toLowerCase().includes(lowercaseQuery);
    
    if (matchesTitle || matchesDesc || matchesArabic || matchesTranslation) {
      card.style.display = 'flex';
    } else {
      card.style.display = 'none';
    }
  });

  // 2. Filter glossary
  const glossaryCards = document.querySelectorAll('#glossary-container .glossary-card');
  glossaryCards.forEach(card => {
    const term = card.querySelector('h4').textContent.toLowerCase();
    const definition = card.querySelector('p').textContent.toLowerCase();
    
    if (term.includes(lowercaseQuery) || definition.includes(lowercaseQuery)) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}

// Update overall Progress UI widgets
function updateProgressUI() {
  const total = TAISIR_DATA.chapters.length;
  const completed = appState.completedChapters.length;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
  
  // Update sidebar widgets
  document.getElementById('sidebar-progress-percent').textContent = `${percentage}%`;
  document.getElementById('sidebar-progress-fill').style.width = `${percentage}%`;
  
  // Update dashboard stats cards
  document.getElementById('stat-chapters-read').textContent = `${completed}/${total}`;
  document.getElementById('stat-quiz-score').textContent = `${appState.quizPoints} Pts`;
  document.getElementById('stat-reflections-count').textContent = appState.reflections.length.toString();
}

// View Specific Chapter detail
function viewChapterDetail(chapterId) {
  activeChapterId = chapterId;
  const ch = TAISIR_DATA.chapters.find(c => c.id === chapterId);
  if (!ch) return;
  
  // Set headers
  document.getElementById('det-title').textContent = ch.title;
  document.getElementById('det-subtitle').textContent = `Bab ${ch.id} dari Kitab Taisirul Kholaq`;
  document.getElementById('det-arabic-title').textContent = ch.arabicTitle;
  
  // Set Text & Translate tab contents
  document.getElementById('det-arabic-text').textContent = ch.arabicText;
  document.getElementById('det-transliteration').textContent = ch.transliteration;
  document.getElementById('det-translation').textContent = ch.translation;
  
  // Set Explanation points
  const expContainer = document.getElementById('det-explanation-list');
  expContainer.innerHTML = '';
  ch.explanation.forEach((exp, idx) => {
    const item = document.createElement('div');
    item.className = 'explanation-item';
    item.innerHTML = `
      <div class="explanation-num">${idx + 1}</div>
      <p>${exp}</p>
    `;
    expContainer.appendChild(item);
  });
  
  // Set Daily Application items
  const appContainer = document.getElementById('det-application-list');
  appContainer.innerHTML = '';
  ch.dailyApplication.forEach(app => {
    const li = document.createElement('li');
    li.textContent = app;
    appContainer.appendChild(li);
  });
  
  // Prepare & Render Mini Quiz
  appState.miniQuiz.currentIndex = 0;
  appState.miniQuiz.score = 0;
  renderMiniQuiz();
  
  // Reset tab view to 'Text & Translate'
  switchDetailTab('text-translate');
  
  // Switch to detail view screen
  navigateTo('chapter-detail');
}

// Tab Switcher inside Chapter detail view
function switchDetailTab(tabId) {
  appState.activeDetailTab = tabId;
  
  // Toggle tab buttons
  const tabs = document.querySelectorAll('.detail-tabs .tab-btn');
  tabs.forEach(tab => {
    const isClicked = tab.getAttribute('onclick').includes(tabId);
    if (isClicked) {
      tab.classList.add('active');
    } else {
      tab.classList.remove('active');
    }
  });
  
  // Show matching pane
  const panes = document.querySelectorAll('.tab-pane');
  panes.forEach(pane => {
    pane.classList.remove('active');
  });
  
  if (tabId === 'text-translate') {
    document.getElementById('pane-text-translate').classList.add('active');
  } else if (tabId === 'explanation') {
    document.getElementById('pane-explanation').classList.add('active');
  } else if (tabId === 'mini-quiz') {
    document.getElementById('pane-mini-quiz').classList.add('active');
  }
}

// Mark Chapter as completed reading
function markAsRead(chapterId) {
  if (!appState.completedChapters.includes(chapterId)) {
    appState.completedChapters.push(chapterId);
    // Award 5 points for completing a chapter reading
    appState.quizPoints += 5;
    saveStateToLocalStorage();
    updateProgressUI();
    renderChaptersList();
    renderDashboard();
    
    // Popup or simple trigger alert
    showToast(`Masyallah! Bab ${chapterId} selesai dipelajari. +5 Poin!`);
  } else {
    showToast(`Bab ini sudah selesai dipelajari sebelumnya.`);
  }
}

// Custom Toast notification
function showToast(message, isSuccess = true) {
  const toast = document.createElement('div');
  toast.style.position = 'fixed';
  toast.style.bottom = '2rem';
  toast.style.right = '2rem';
  toast.style.padding = '1rem 1.5rem';
  toast.style.borderRadius = 'var(--radius-md)';
  toast.style.backgroundColor = isSuccess ? 'var(--accent)' : 'var(--error)';
  toast.style.color = 'white';
  toast.style.fontWeight = '600';
  toast.style.fontSize = '0.9rem';
  toast.style.boxShadow = 'var(--shadow-lg)';
  toast.style.zIndex = '9999';
  toast.style.animation = 'fadeIn 0.3s ease';
  toast.textContent = message;
  
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.4s ease';
    setTimeout(() => toast.remove(), 400);
  }, 2500);
}

// --- MINI QUIZ ENGINE ---
function renderMiniQuiz() {
  const ch = TAISIR_DATA.chapters.find(c => c.id === activeChapterId);
  const container = document.getElementById('mini-quiz-content');
  container.innerHTML = '';
  
  if (!ch.quiz || ch.quiz.length === 0) {
    container.innerHTML = '<p class="empty-state">Kuis tidak tersedia untuk bab ini.</p>';
    return;
  }
  
  const qIdx = appState.miniQuiz.currentIndex;
  
  // Show summary if we completed all questions in this chapter
  if (qIdx >= ch.quiz.length) {
    const percentage = Math.round((appState.miniQuiz.score / ch.quiz.length) * 100);
    const perfectScore = percentage === 100;
    
    // Auto mark chapter as read if student finishes with positive outcome
    if (perfectScore && !appState.completedChapters.includes(ch.id)) {
      appState.completedChapters.push(ch.id);
      appState.quizPoints += 10; // Extra reward for perfect quiz
      saveStateToLocalStorage();
      updateProgressUI();
      renderChaptersList();
      renderDashboard();
    }
    
    container.innerHTML = `
      <div class="quiz-summary-card">
        <div class="summary-score-badge">${appState.miniQuiz.score}/${ch.quiz.length}</div>
        <h4>Kuis Bab Selesai!</h4>
        <p>Anda menjawab ${appState.miniQuiz.score} dari ${ch.quiz.length} pertanyaan dengan benar (${percentage}%).</p>
        ${perfectScore ? '<p style="color: var(--success); font-weight:700;">Luar biasa! Bab ini telah dikuasai penuh. +10 Poin Bonus!</p>' : '<p>Cobalah ulangi kembali bab ini jika ingin mendapatkan nilai sempurna.</p>'}
        <div style="display:flex; gap:1rem; margin-top:1.5rem;">
          <button class="back-btn" onclick="resetMiniQuiz()">Ulangi Kuis</button>
          <button class="hero-btn" onclick="navigateTo('chapters')">Ke Daftar Bab</button>
        </div>
      </div>
    `;
    return;
  }
  
  const q = ch.quiz[qIdx];
  appState.miniQuiz.answered = false;
  appState.miniQuiz.selectedOption = null;
  
  const card = document.createElement('div');
  card.className = 'quiz-question-card';
  card.innerHTML = `
    <div class="quiz-question-header">Pertanyaan ${qIdx + 1} dari ${ch.quiz.length}</div>
    <div class="quiz-question-text">${q.question}</div>
    
    <div class="quiz-options-list">
      ${q.options.map((opt, oIdx) => `
        <button class="quiz-option-btn" onclick="selectMiniQuizOption(${oIdx})">
          <span>${opt}</span>
        </button>
      `).join('')}
    </div>
    
    <div class="quiz-feedback-box" id="mini-quiz-feedback">
      <!-- Feedback explanation populated dynamically -->
    </div>
    
    <div class="quiz-actions" style="display:none;" id="mini-quiz-actions">
      <button class="quiz-next-btn" onclick="nextMiniQuizQuestion()">Pertanyaan Selanjutnya →</button>
    </div>
  `;
  container.appendChild(card);
}

function selectMiniQuizOption(optionIdx) {
  if (appState.miniQuiz.answered) return;
  
  appState.miniQuiz.answered = true;
  appState.miniQuiz.selectedOption = optionIdx;
  
  const ch = TAISIR_DATA.chapters.find(c => c.id === activeChapterId);
  const q = ch.quiz[appState.miniQuiz.currentIndex];
  const isCorrect = optionIdx === q.correctAnswer;
  
  const buttons = document.querySelectorAll('.quiz-options-list .quiz-option-btn');
  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.correctAnswer) {
      btn.classList.add('correct');
    } else if (idx === optionIdx) {
      btn.classList.add('incorrect');
    }
  });
  
  const feedback = document.getElementById('mini-quiz-feedback');
  feedback.style.display = 'block';
  
  if (isCorrect) {
    appState.miniQuiz.score++;
    appState.quizPoints += 10; // +10 points for correct answer
    feedback.className = 'quiz-feedback-box correct-feedback';
    feedback.innerHTML = `<strong>Benar!</strong> (+10 Poin) <br> ${q.explanation}`;
  } else {
    feedback.className = 'quiz-feedback-box incorrect-feedback';
    feedback.innerHTML = `<strong>Salah!</strong> (Jawaban yang benar disorot warna hijau) <br> ${q.explanation}`;
  }
  
  // Save points to storage
  saveStateToLocalStorage();
  updateProgressUI();
  
  // Show next button
  document.getElementById('mini-quiz-actions').style.display = 'flex';
}

function nextMiniQuizQuestion() {
  appState.miniQuiz.currentIndex++;
  renderMiniQuiz();
}

function resetMiniQuiz() {
  appState.miniQuiz.currentIndex = 0;
  appState.miniQuiz.score = 0;
  renderMiniQuiz();
}


// --- GLOBAL QUIZ ENGINE ---
function startGlobalQuiz() {
  // Aggregate all questions from data
  let allQuestions = [];
  TAISIR_DATA.chapters.forEach(ch => {
    if (ch.quiz && ch.quiz.length > 0) {
      ch.quiz.forEach(q => {
        allQuestions.push({
          ...q,
          chapterTitle: ch.title,
          chapterId: ch.id
        });
      });
    }
  });
  
  if (allQuestions.length === 0) {
    showToast("Belum ada pertanyaan kuis yang tersedia.", false);
    return;
  }
  
  // Shuffle questions randomly
  allQuestions.sort(() => Math.random() - 0.5);
  
  // Take maximum of 10 questions for global quiz run
  appState.globalQuiz.questions = allQuestions.slice(0, 10);
  appState.globalQuiz.currentIndex = 0;
  appState.globalQuiz.score = 0;
  appState.globalQuiz.active = true;
  
  document.getElementById('global-quiz-welcome-screen').style.display = 'none';
  document.getElementById('global-quiz-play-screen').style.display = 'block';
  
  renderGlobalQuizQuestion();
}

function renderGlobalQuizQuestion() {
  const qIdx = appState.globalQuiz.currentIndex;
  const qList = appState.globalQuiz.questions;
  
  if (qIdx >= qList.length) {
    // Show final global score summary
    const container = document.getElementById('global-quiz-question-box');
    const percentage = Math.round((appState.globalQuiz.score / qList.length) * 100);
    
    // Reward bonus points on final global test score
    let bonus = 0;
    if (percentage === 100) bonus = 50;
    else if (percentage >= 80) bonus = 20;
    
    if (bonus > 0) {
      appState.quizPoints += bonus;
      saveStateToLocalStorage();
      updateProgressUI();
    }
    
    container.innerHTML = `
      <div class="quiz-summary-card" style="background: none; border: none; padding: 0;">
        <div class="summary-score-badge">${appState.globalQuiz.score}/${qList.length}</div>
        <h4>Kuis Utama Selesai!</h4>
        <p>Anda menjawab ${appState.globalQuiz.score} dari ${qList.length} pertanyaan global dengan benar (${percentage}%).</p>
        ${bonus > 0 ? `<p style="color: var(--success); font-weight:700;">Hebat! Bonus +${bonus} Poin telah ditambahkan ke profil Anda!</p>` : ''}
        <button class="start-global-quiz-btn" style="margin-top:1.5rem;" onclick="resetGlobalQuizScreen()">Mulai Kuis Baru</button>
      </div>
    `;
    document.getElementById('global-quiz-progress-text').textContent = "Hasil Kuis Akhir";
    return;
  }
  
  const q = qList[qIdx];
  appState.globalQuiz.answered = false;
  appState.globalQuiz.selectedOption = null;
  
  document.getElementById('global-quiz-progress-text').textContent = `Pertanyaan ${qIdx + 1} dari ${qList.length}`;
  document.getElementById('global-quiz-timer').textContent = `Skor: ${appState.globalQuiz.score * 10}`;
  
  const container = document.getElementById('global-quiz-question-box');
  container.innerHTML = `
    <div class="quiz-question-card" style="background:none; border:none; padding:0;">
      <div class="quiz-question-header" style="color: var(--accent); font-weight:700;">Materi: ${q.chapterTitle} (Bab ${q.chapterId})</div>
      <div class="quiz-question-text" style="font-size: 1.2rem;">${q.question}</div>
      
      <div class="quiz-options-list">
        ${q.options.map((opt, oIdx) => `
          <button class="quiz-option-btn" onclick="selectGlobalQuizOption(${oIdx})">
            <span>${opt}</span>
          </button>
        `).join('')}
      </div>
      
      <div class="quiz-feedback-box" id="global-quiz-feedback"></div>
      
      <div class="quiz-actions" style="display:none;" id="global-quiz-actions">
        <button class="quiz-next-btn" onclick="nextGlobalQuizQuestion()">Berikutnya →</button>
      </div>
    </div>
  `;
}

function selectGlobalQuizOption(optionIdx) {
  if (appState.globalQuiz.answered) return;
  
  appState.globalQuiz.answered = true;
  appState.globalQuiz.selectedOption = optionIdx;
  
  const q = appState.globalQuiz.questions[appState.globalQuiz.currentIndex];
  const isCorrect = optionIdx === q.correctAnswer;
  
  const buttons = document.querySelectorAll('#global-quiz-question-box .quiz-option-btn');
  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.correctAnswer) {
      btn.classList.add('correct');
    } else if (idx === optionIdx) {
      btn.classList.add('incorrect');
    }
  });
  
  const feedback = document.getElementById('global-quiz-feedback');
  feedback.style.display = 'block';
  
  if (isCorrect) {
    appState.globalQuiz.score++;
    appState.quizPoints += 10;
    feedback.className = 'quiz-feedback-box correct-feedback';
    feedback.innerHTML = `<strong>Benar!</strong> (+10 Poin) <br> ${q.explanation}`;
  } else {
    feedback.className = 'quiz-feedback-box incorrect-feedback';
    feedback.innerHTML = `<strong>Salah!</strong> <br> ${q.explanation}`;
  }
  
  saveStateToLocalStorage();
  updateProgressUI();
  
  document.getElementById('global-quiz-actions').style.display = 'flex';
}

function nextGlobalQuizQuestion() {
  appState.globalQuiz.currentIndex++;
  renderGlobalQuizQuestion();
}

function resetGlobalQuizScreen() {
  document.getElementById('global-quiz-welcome-screen').style.display = 'block';
  document.getElementById('global-quiz-play-screen').style.display = 'none';
}


// --- GLOSSARY COMPONENT ---
function renderGlossary() {
  const container = document.getElementById('glossary-container');
  container.innerHTML = '';
  
  TAISIR_DATA.glossary.forEach(g => {
    const card = document.createElement('div');
    card.className = 'glossary-card';
    card.innerHTML = `
      <h4>${g.term}</h4>
      <p>${g.definition}</p>
    `;
    container.appendChild(card);
  });
}


// --- REFLECTION JOURNAL COMPONENT ---
function populateReflectionDropdown() {
  const select = document.getElementById('reflection-topic');
  select.innerHTML = '<option value="" disabled selected>Pilih salah satu bab...</option>';
  
  TAISIR_DATA.chapters.forEach(ch => {
    const opt = document.createElement('option');
    opt.value = ch.title;
    opt.textContent = `Bab ${ch.id}: ${ch.title}`;
    select.appendChild(opt);
  });
}

function renderReflections() {
  const container = document.getElementById('reflections-list-container');
  container.innerHTML = '';
  
  if (appState.reflections.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <svg viewBox="0 0 24 24"><path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
        <p>Belum ada catatan refleksi yang ditulis. Ayo tulis refleksi pertamamu untuk melatih akhlak keseharian!</p>
      </div>
    `;
    return;
  }
  
  // Sort reflections by date descending (newest first)
  const sorted = [...appState.reflections].reverse();
  
  sorted.forEach((ref) => {
    const card = document.createElement('div');
    card.className = 'reflection-item-card';
    card.innerHTML = `
      <div class="reflection-item-header">
        <span class="reflection-item-tag">${ref.topic}</span>
        <span class="reflection-item-date">${ref.date}</span>
      </div>
      <div class="reflection-item-content">${escapeHTML(ref.text)}</div>
      <button class="delete-reflection-btn" onclick="deleteReflection('${ref.id}')">
        <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" fill="none" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
        Hapus Catatan
      </button>
    `;
    container.appendChild(card);
  });
}

function saveReflection(event) {
  event.preventDefault();
  
  const topicSelect = document.getElementById('reflection-topic');
  const textInput = document.getElementById('reflection-text');
  
  const newRef = {
    id: Date.now().toString(),
    topic: topicSelect.value,
    text: textInput.value,
    date: new Date().toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  };
  
  appState.reflections.push(newRef);
  
  // Award 15 points for writing a self-reflection
  appState.quizPoints += 15;
  
  saveStateToLocalStorage();
  updateProgressUI();
  renderReflections();
  
  // Reset form
  topicSelect.selectedIndex = 0;
  textInput.value = '';
  
  showToast("Masyallah! Catatan refleksi berhasil disimpan. +15 Poin!");
}

function deleteReflection(id) {
  appState.reflections = appState.reflections.filter(ref => ref.id !== id);
  saveStateToLocalStorage();
  updateProgressUI();
  renderReflections();
  showToast("Catatan refleksi dihapus.", false);
}

// Utility to escape HTML strings to avoid XSS
function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, 
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}
