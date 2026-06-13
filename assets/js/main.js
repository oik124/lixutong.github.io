// ==================== 数据管理（localStorage） ====================
const STORAGE_KEY = 'python_data_analytics_user';

function loadUserData() {
  const defaultData = {
    codeRunCount: 0,
    completedCourses: [],
    completedProjects: [],
    correctQuizzes: [],
    wrongQuizzes: [],
    studyTimeSeconds: 0,
    achievements: [],
    lastActiveTime: Date.now()
  };
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return { ...defaultData, ...JSON.parse(stored) };
    }
  } catch (e) {
    console.error('加载用户数据失败:', e);
  }
  return defaultData;
}

function saveUserData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error('保存用户数据失败:', e);
  }
}

let userData = loadUserData();

// ==================== 学习时间统计 ====================
let lastUpdateTime = Date.now();

function updateStudyTime() {
  const now = Date.now();
  const elapsed = Math.floor((now - lastUpdateTime) / 1000);
  
  if (elapsed > 0 && elapsed < 60) {
    userData.studyTimeSeconds += elapsed;
    saveUserData(userData);
    updateTimeDisplay();
    checkAchievements();
  }
  lastUpdateTime = now;
}

// 每 10 秒更新一次学习时间
setInterval(updateStudyTime, 10000);

// 页面可见性变化时重置计时
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    lastUpdateTime = Date.now();
  }
});

function formatStudyTime(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  if (h > 0) {
    return `${h} 小时 ${m} 分钟`;
  }
  return `${m} 分钟`;
}

function updateTimeDisplay() {
  const displays = document.querySelectorAll('.study-time-display');
  displays.forEach(el => {
    el.textContent = formatStudyTime(userData.studyTimeSeconds);
  });
  
  const timeNav = document.querySelector('.nav-time');
  if (timeNav) {
    timeNav.textContent = formatStudyTime(userData.studyTimeSeconds);
  }
}

// ==================== 成就系统 ====================
function checkAchievements() {
  let newAchievement = null;
  
  for (const achievement of ACHIEVEMENTS) {
    const isUnlocked = userData.achievements.includes(achievement.id);
    if (isUnlocked) continue;
    
    let progress = 0;
    
    switch (achievement.action) {
      case 'run_code':
        progress = userData.codeRunCount;
        break;
      case 'complete_course':
        progress = userData.completedCourses.length;
        break;
      case 'complete_project':
        progress = userData.completedProjects.length;
        break;
      case 'correct_quiz':
        progress = userData.correctQuizzes.length;
        break;
      case 'study_time':
        progress = Math.floor(userData.studyTimeSeconds / 60);
        break;
    }
    
    if (progress >= achievement.target) {
      userData.achievements.push(achievement.id);
      saveUserData(userData);
      newAchievement = achievement;
    }
  }
  
  if (newAchievement) {
    showToast(newAchievement);
    renderAchievements();
  }
}

function showToast(achievement) {
  const existingToast = document.querySelector('.achievement-toast');
  if (existingToast) existingToast.remove();
  
  const toast = document.createElement('div');
  toast.className = 'achievement-toast';
  toast.innerHTML = `
    <div class="achievement-toast-content">
      <div class="achievement-toast-icon">${achievement.icon}</div>
      <div class="achievement-toast-info">
        <div class="achievement-toast-title">🎉 解锁新成就</div>
        <div class="achievement-toast-name">${achievement.name}</div>
        <div class="achievement-toast-desc">${achievement.description}</div>
      </div>
    </div>
  `;
  
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.classList.add('show');
  }, 100);
  
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 500);
  }, 5000);
}

function getAchievementProgress(achievement) {
  let progress = 0;
  
  switch (achievement.action) {
    case 'run_code':
      progress = userData.codeRunCount;
      break;
    case 'complete_course':
      progress = userData.completedCourses.length;
      break;
    case 'complete_project':
      progress = userData.completedProjects.length;
      break;
    case 'correct_quiz':
      progress = userData.correctQuizzes.length;
      break;
    case 'study_time':
      progress = Math.floor(userData.studyTimeSeconds / 60);
      break;
  }
  
  return Math.min(progress, achievement.target);
}

function renderAchievements() {
  const container = document.getElementById('achievements-container');
  if (!container) return;
  
  container.innerHTML = ACHIEVEMENTS.map(achievement => {
    const progress = getAchievementProgress(achievement);
    const isUnlocked = userData.achievements.includes(achievement.id);
    const progressPercent = (progress / achievement.target) * 100;
    
    return `
      <div class="achievement-card ${isUnlocked ? 'unlocked' : ''}">
        <div class="achievement-icon">${achievement.icon}</div>
        <h3>${achievement.name}</h3>
        <p>${achievement.description}</p>
        <div class="achievement-progress-text">
          ${isUnlocked ? '✓ 已解锁' : `进度: ${progress} / ${achievement.target}`}
        </div>
        <div class="achievement-progress-bar">
          <div class="achievement-progress-fill" style="width: ${progressPercent}%"></div>
        </div>
      </div>
    `;
  }).join('');
}

// ==================== 代码编辑器功能 ====================
let pyodideReady = false;
let pyodideLoadPromise = null;

async function loadPyodide() {
  if (pyodideReady) return true;
  if (pyodideLoadPromise) return pyodideLoadPromise;
  
  try {
    pyodideLoadPromise = (async () => {
      if (typeof loadPyodide !== 'function') {
        return false;
      }
      
      const pyodide = await window.loadPyodide({
        indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.24.1/full/'
      });
      
      window.pyodideInstance = pyodide;
      pyodideReady = true;
      return true;
    })();
    
    return pyodideLoadPromise;
  } catch (e) {
    console.error('加载 Pyodide 失败:', e);
    return false;
  }
}

function runCode(editorId, outputId) {
  const editor = document.getElementById(editorId);
  const output = document.getElementById(outputId);
  
  if (!editor || !output) return;
  
  const code = editor.value;
  
  if (!code.trim()) {
    output.textContent = '请先输入代码';
    return;
  }
  
  // 记录代码运行
  userData.codeRunCount++;
  saveUserData(userData);
  checkAchievements();
  
  output.textContent = '⏳ 正在运行代码...';
  
  // 尝试使用 Pyodide
  loadPyodide().then(ready => {
    if (ready && window.pyodideInstance) {
      try {
        const result = window.pyodideInstance.runPython(`
import sys
import io
sys.stdout = io.StringIO()
sys.stderr = io.StringIO()

try:
    exec(${JSON.stringify(code)})
    output = sys.stdout.getvalue()
    error = sys.stderr.getvalue()
except Exception as e:
    output = sys.stdout.getvalue()
    error = sys.stderr.getvalue() + '\\\\n' + str(type(e).__name__) + ': ' + str(e)

if output:
    print(output, end='')
if error:
    print('ERROR:', error, end='')
        `);
        
        output.textContent = result || '代码运行完成（无输出）';
      } catch (err) {
        output.textContent = '❌ 运行错误: ' + err.message;
      }
    } else {
      // Pyodide 不可用，使用简单模拟
      simulateCodeExecution(code, output);
    }
  }).catch(err => {
    output.textContent = '⚠️ Python 环境加载失败，使用模拟模式\n\n' + simulateCodeExecution(code, output, true);
  });
}

function simulateCodeExecution(code, output, returnOnly) {
  // 简单的代码执行模拟
  let result = '';
  
  try {
    // 提取 print 语句
    const printMatches = code.match(/print\s*\(["'](.+?)["']\)/g) || [];
    if (printMatches.length > 0) {
      printMatches.forEach(m => {
        const inner = m.match(/print\s*\(["'](.+?)["']\)/);
        if (inner) result += inner[1] + '\n';
      });
    }
    
    // 处理一些简单的计算和列表操作
    const simplePrints = code.match(/print\s*\(([^"')][^)]*)\)/g) || [];
    simplePrints.forEach(m => {
      const expr = m.match(/print\s*\((.+)\)/);
      if (expr) {
        try {
          result += `[计算表达式]: ${expr[1]}\n`;
        } catch (e) {}
      }
    });
    
    if (!result.trim()) {
      result = '【模拟模式】代码已执行\n\n';
      result += '提示: 由于浏览器环境限制，使用在线代码编辑器时';
      result += '\n完整的 Python 执行需要 Pyodide 支持。\n\n';
      result += '建议在本地环境运行此代码以获得完整功能。';
    }
    
    if (returnOnly) return result;
    output.textContent = result;
  } catch (err) {
    const msg = '❌ 代码解析错误: ' + err.message;
    if (returnOnly) return msg;
    output.textContent = msg;
  }
}

function resetCode(editorId, defaultCode) {
  const editor = document.getElementById(editorId);
  if (editor && defaultCode) {
    editor.value = defaultCode;
  }
}

// ==================== 课程/项目功能 ====================
function markCourseCompleted(courseId) {
  if (!userData.completedCourses.includes(courseId)) {
    userData.completedCourses.push(courseId);
    saveUserData(userData);
    checkAchievements();
    
    const btn = document.querySelector(`[data-course="${courseId}"]`);
    if (btn) {
      btn.textContent = '✓ 已完成';
      btn.disabled = true;
    }
  }
}

function markProjectCompleted(projectId) {
  if (!userData.completedProjects.includes(projectId)) {
    userData.completedProjects.push(projectId);
    saveUserData(userData);
    checkAchievements();
    
    const btn = document.querySelector(`[data-project="${projectId}"]`);
    if (btn) {
      btn.textContent = '✓ 已完成';
      btn.disabled = true;
    }
  }
}

function getCardStats() {
  return {
    courses: COURSES.length,
    projects: PROJECTS.length,
    quizzes: QUIZZES.length,
    achievements: ACHIEVEMENTS.length,
    completedCourses: userData.completedCourses.length,
    completedProjects: userData.completedProjects.length,
    correctQuizzes: userData.correctQuizzes.length
  };
}

// ==================== 测验功能 ====================
let currentQuizIndex = 0;
let quizSelectedOption = null;
let quizAnswered = false;

function renderQuizNav() {
  const nav = document.getElementById('quiz-nav');
  if (!nav) return;
  
  nav.innerHTML = QUIZZES.map((quiz, idx) => {
    let className = 'quiz-nav-btn';
    if (idx === currentQuizIndex) className += ' current';
    if (userData.correctQuizzes.includes(quiz.id)) className += ' correct';
    else if (userData.wrongQuizzes.includes(quiz.id)) className += ' wrong';
    
    return `<button class="${className}" onclick="goToQuiz(${idx})">${idx + 1}</button>`;
  }).join('');
}

function goToQuiz(idx) {
  currentQuizIndex = idx;
  quizSelectedOption = null;
  quizAnswered = false;
  renderCurrentQuiz();
}

function renderCurrentQuiz() {
  const container = document.getElementById('quiz-question');
  if (!container) return;
  
  const quiz = QUIZZES[currentQuizIndex];
  const isAnswered = userData.correctQuizzes.includes(quiz.id) || userData.wrongQuizzes.includes(quiz.id);
  const wasCorrect = userData.correctQuizzes.includes(quiz.id);
  
  let feedbackHtml = '';
  if (isAnswered) {
    feedbackHtml = `<div class="quiz-feedback ${wasCorrect ? 'correct' : 'wrong'} show">
      ${wasCorrect ? '✓ 回答正确！' : '✗ 回答错误，正确答案是: ' + quiz.options[quiz.answer]}
    </div>`;
    quizAnswered = true;
  }
  
  container.innerHTML = `
    <div class="quiz-meta">第 ${currentQuizIndex + 1} 题 / 共 ${QUIZZES.length} 题 · 分类: ${quiz.category}</div>
    <h3 class="quiz-title">${quiz.question}</h3>
    <div class="quiz-options">
      ${quiz.options.map((opt, idx) => {
        let cls = 'quiz-option';
        if (isAnswered && idx === quiz.answer) cls += ' correct';
        if (isAnswered && !wasCorrect && idx === quiz.answer) cls += ' correct';
        return `<button class="${cls}" ${isAnswered ? 'disabled' : ''} onclick="selectQuizOption(${idx})">
          <span class="option-label">${String.fromCharCode(65 + idx)}</span>
          <span class="option-text">${opt}</span>
        </button>`;
      }).join('')}
    </div>
    ${feedbackHtml}
  `;
  
  // 更新进度信息
  const progressText = document.getElementById('quiz-progress');
  if (progressText) {
    const correctCount = userData.correctQuizzes.length;
    progressText.innerHTML = `已完成: ${correctCount} / ${QUIZZES.length}`;
  }
  
  const progressBar = document.querySelector('.quiz-progress-fill');
  if (progressBar) {
    progressBar.style.width = (correctCount / QUIZZES.length * 100) + '%';
  }
  
  renderQuizNav();
}

function selectQuizOption(idx) {
  if (quizAnswered) return;
  
  const quiz = QUIZZES[currentQuizIndex];
  quizSelectedOption = idx;
  
  // 标记按钮
  const buttons = document.querySelectorAll('.quiz-option');
  buttons.forEach((btn, i) => {
    btn.classList.remove('selected');
    if (i === idx) btn.classList.add('selected');
  });
  
  // 检查答案
  const isCorrect = idx === quiz.answer;
  
  if (isCorrect) {
    if (!userData.correctQuizzes.includes(quiz.id)) {
      userData.correctQuizzes.push(quiz.id);
    }
    buttons[idx].classList.add('correct');
  } else {
    if (!userData.wrongQuizzes.includes(quiz.id)) {
      userData.wrongQuizzes.push(quiz.id);
    }
    buttons[idx].classList.add('wrong');
    buttons[quiz.answer].classList.add('correct');
  }
  
  // 禁用所有按钮
  buttons.forEach(btn => btn.disabled = true);
  quizAnswered = true;
  saveUserData(userData);
  checkAchievements();
  
  // 显示反馈
  const container = document.getElementById('quiz-question');
  let feedback = container.querySelector('.quiz-feedback');
  if (!feedback) {
    feedback = document.createElement('div');
    feedback.className = `quiz-feedback ${isCorrect ? 'correct' : 'wrong'} show`;
    feedback.innerHTML = isCorrect 
      ? '✓ 回答正确！继续加油！'
      : `✗ 回答错误。正确答案是: ${String.fromCharCode(65 + quiz.answer)}. ${quiz.options[quiz.answer]}`;
    container.appendChild(feedback);
  }
  
  // 更新进度
  const correctCount = userData.correctQuizzes.length;
  const progressText = document.getElementById('quiz-progress');
  if (progressText) {
    progressText.innerHTML = `已完成: ${correctCount} / ${QUIZZES.length}`;
  }
  
  renderQuizNav();
}

function nextQuiz() {
  if (currentQuizIndex < QUIZZES.length - 1) {
    currentQuizIndex++;
    quizSelectedOption = null;
    quizAnswered = false;
    renderCurrentQuiz();
  }
}

function prevQuiz() {
  if (currentQuizIndex > 0) {
    currentQuizIndex--;
    quizSelectedOption = null;
    quizAnswered = false;
    renderCurrentQuiz();
  }
}

// ==================== 页面初始化 ====================
function initPage() {
  // 更新学习时间显示
  updateTimeDisplay();
  
  // 更新导航栏活跃状态
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });
  
  // 渲染成就（如果页面有成就容器）
  if (document.getElementById('achievements-container')) {
    renderAchievements();
  }
  
  // 渲染测验（如果页面有测验容器）
  if (document.getElementById('quiz-question')) {
    renderCurrentQuiz();
  }
  
  // 渲染统计
  renderStats();
}

function renderStats() {
  const statContainer = document.getElementById('user-stats');
  if (statContainer) {
    const stats = getCardStats();
    statContainer.innerHTML = `
      <div class="stat-item-compact">
        <span class="stat-icon">⏰</span>
        <span>学习时间: <strong>${formatStudyTime(userData.studyTimeSeconds)}</strong></span>
      </div>
      <div class="stat-item-compact">
        <span class="stat-icon">📚</span>
        <span>课程: <strong>${stats.completedCourses}/${stats.courses}</strong></span>
      </div>
      <div class="stat-item-compact">
        <span class="stat-icon">🎯</span>
        <span>项目: <strong>${stats.completedProjects}/${stats.projects}</strong></span>
      </div>
      <div class="stat-item-compact">
        <span class="stat-icon">✅</span>
        <span>答题: <strong>${stats.correctQuizzes}/${stats.quizzes}</strong></span>
      </div>
    `;
  }
}

// 页面加载完成后初始化
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initPage);
} else {
  initPage();
}
