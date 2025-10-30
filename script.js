const questions = [
  {
    question: "Aku suka mapel apa?",
    options: ["Matematika", "Inggris", "Kimia", "Mandarin"],
    answer: "Inggris"
  },
  {
    question: "Penyanyi fav?",
    options: ["Hindia", "BTS", "Sule", "Sahroni"],
    answer: "Hindia"
  },
  {
    question: "Yang aku suka?",
    options: ["Sahroni", "Bahlil", "Kamu", "Dedi Corbuzier"],
    answer: "Kamu"
  },
  {
    question: "Aku anak apa?",
    options: ["Anak tunggal", "Anak rajin", "Anak hebat", "Benar semua"],
    answer: "Benar semua"
  },
  {
    question: "Aku suka apa?",
    options: ["Boneka", "Kamu", "CODM", "Ghost", "Semua benar", "Hehehe"],
    answer: ["Kamu", "Hehehe"]
  }
];

let currentQuestion = 0;
let score = 0;

const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const nextBtn = document.getElementById("next-btn");
const resultDiv = document.getElementById("result");

function loadQuestion() {
  const q = questions[currentQuestion];
  questionText.textContent = `${currentQuestion + 1}. ${q.question}`;
  optionsContainer.innerHTML = "";

  q.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.classList.add("option-btn");
    btn.addEventListener("click", () => selectOption(btn, opt));
    optionsContainer.appendChild(btn);
  });

  nextBtn.disabled = true;
}

function selectOption(button, selectedOption) {
  const q = questions[currentQuestion];

  // Toggle selection for multiple-answer question (last one)
  if (Array.isArray(q.answer)) {
    button.classList.toggle("selected");
  } else {
    document.querySelectorAll(".option-btn").forEach(btn => btn.classList.remove("selected"));
    button.classList.add("selected");
  }

  nextBtn.disabled = false;
}

function checkAnswer() {
  const q = questions[currentQuestion];
  const selectedButtons = document.querySelectorAll(".option-btn.selected");
  const selectedOptions = Array.from(selectedButtons).map(btn => btn.textContent);

  if (Array.isArray(q.answer)) {
    const correct =
      q.answer.every(a => selectedOptions.includes(a)) &&
      q.answer.length === selectedOptions.length;
    if (correct) score++;
  } else if (selectedOptions.includes(q.answer)) {
    score++;
  }
}

nextBtn.addEventListener("click", () => {
  checkAnswer();
  currentQuestion++;

  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  document.getElementById("flashcard").classList.add("hidden");
  const percent = Math.round((score / questions.length) * 100);

  let message = "";
  if (percent === 100) {
    message = `Omaigat lov uuuuuu (${percent}%) 💘`;
  } else if (percent >= 80) {
    message = `Oke lah 😏 (${percent}%)`;
  } else if (percent >= 50) {
    message = `Fake anjir 😭 (${percent}%)`;
  } else {
    message = `SIAPA KAMU 😭 (${percent}%)`;
  }

  resultDiv.classList.remove("hidden");
  resultDiv.textContent = message;
}

loadQuestion();