const PRESET_USER = "user";
const PRESET_PASS = "1234";

// 三道光害題目與四個選項
const questions = [
  {
    question: "1. 下列哪一項是造成城市夜晚「天空輝光（Skyglow）」最主要的原因？",
    options: [
      "A. 設計不良、朝向天空照射的戶外照明與廣告看板",
      "B. 月球表面反射太陽光造成的自然現象",
      "C. 夜晚森林中螢火蟲大量聚集發光",
      "D. 高空雲層吸收地面熱能所產生的紅外線"
    ],
    answer: 0
  },
  {
    question: "2. 過度的夜間人造光害對人體健康最常見的影響為何？",
    options: [
      "A. 造成視網膜永久性色盲",
      "B. 抑制褪黑激素分泌，導致睡眠品質下降與生理時鐘混亂",
      "C. 使人體皮膚在夜晚過度合成維生素 D",
      "D. 導致白天聽覺神經變得過度敏感"
    ],
    answer: 1
  },
  {
    question: "3. 為了減少光害並保護夜間生態，下列哪一種照明改善方式最有效？",
    options: [
      "A. 全面改用亮度最高的藍白光 LED 路燈",
      "B. 將所有路燈燈罩移除以擴大照射範圍",
      "C. 加裝向下遮光罩，並優先選用色溫較低的暖黃光照明",
      "D. 讓公園與街道照明在凌晨無人時維持 100% 全亮"
    ],
    answer: 2
  }
];

let currentIndex = 0;
let score = 0;

function handleLogin() {
  const user = document.getElementById("username").value.trim();
  const pass = document.getElementById("password").value.trim();
  const errorMsg = document.getElementById("login-error");

  if (user === PRESET_USER && pass === PRESET_PASS) {
    errorMsg.style.display = "none";
    document.getElementById("login-screen").classList.add("hidden");
    document.getElementById("quiz-screen").classList.remove("hidden");
    currentIndex = 0;
    score = 0;
    renderQuestion();
  } else {
    errorMsg.style.display = "block";
  }
}

function renderQuestion() {
  const q = questions[currentIndex];
  document.getElementById("progress-text").textContent = `第 ${currentIndex + 1} 題 / 共 ${questions.length} 題`;
  document.getElementById("question-text").textContent = q.question;

  const optionsContainer = document.getElementById("options-container");
  optionsContainer.innerHTML = "";

  const feedbackBox = document.getElementById("feedback-box");
  feedbackBox.className = "feedback";
  feedbackBox.textContent = "";

  const nextBtn = document.getElementById("next-btn");
  nextBtn.classList.add("hidden");

  q.options.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = optText;
    btn.onclick = () => checkAnswer(idx);
    optionsContainer.appendChild(btn);
  });
}

function checkAnswer(selectedIndex) {
  const q = questions[currentIndex];
  const buttons = document.querySelectorAll(".option-btn");
  const feedbackBox = document.getElementById("feedback-box");
  const nextBtn = document.getElementById("next-btn");

  buttons.forEach(btn => btn.disabled = true);

  if (selectedIndex === q.answer) {
    score++;
    feedbackBox.textContent = "🎉 恭喜答對了！";
    feedbackBox.className = "feedback correct";
  } else {
    feedbackBox.textContent = `❌ 答錯囉！正確答案是：${q.options[q.answer]}`;
    feedbackBox.className = "feedback wrong";
  }

  nextBtn.textContent = currentIndex < questions.length - 1 ? "下一題" : "查看結果";
  nextBtn.classList.remove("hidden");
}

function nextQuestion() {
  currentIndex++;
  if (currentIndex < questions.length) {
    renderQuestion();
  } else {
    document.getElementById("quiz-screen").classList.add("hidden");
    document.getElementById("end-screen").classList.remove("hidden");
    document.getElementById("final-score").textContent = `你總共答對了 ${score} / ${questions.length} 題，謝謝大家！`;
  }
}

function restartQuiz() {
  document.getElementById("end-screen").classList.add("hidden");
  document.getElementById("login-screen").classList.remove("hidden");
  document.getElementById("username").value = "";
  document.getElementById("password").value = "";
}
