{\rtf1\ansi\ansicpg1252\cocoartf2868
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 let playerName = "";\
let timer = 0;\
let interval;\
let hearts = 3;\
let currentQuestionIndex = 0;\
let quizCompleted = false;\
\
// SAMPLE QUESTIONS (You can expand to all 60)\
const questions = [\
\{\
question: "Which part of the CPU coordinates the activities of the entire unit?",\
answers: ["Register", "Control unit", "Main memory", "ALU"],\
correct: 1,\
rationale: "Control unit manages all CPU operations."\
\},\
\{\
question: "Which device is used to input data?",\
answers: ["Mouse", "Monitor", "USB", "Hard drive"],\
correct: 0,\
rationale: "Mouse is an input device."\
\},\
\{\
question: "Which executes HTML?",\
answers: ["Browser", "Server", "URL", "Hyperlink"],\
correct: 0,\
rationale: "Browser renders HTML."\
\}\
];\
\
// DOM\
const welcomeScreen = document.getElementById("welcomeScreen");\
const mainMenu = document.getElementById("mainMenu");\
const quizScreen = document.getElementById("quizScreen");\
const viewScreen = document.getElementById("viewScreen");\
const analyseScreen = document.getElementById("analyseScreen");\
const congratsScreen = document.getElementById("congratsScreen");\
\
const playerDisplay = document.getElementById("playerDisplay");\
const finalPlayer = document.getElementById("finalPlayer");\
const finalTime = document.getElementById("finalTime");\
const finalCode = document.getElementById("finalCode");\
\
const heartsDisplay = document.getElementById("hearts");\
const timerDisplay = document.getElementById("timer");\
const questionText = document.getElementById("questionText");\
const answerButtons = document.getElementById("answerButtons");\
\
// START\
document.getElementById("startBtn").onclick = () => \{\
  let name = document.getElementById("playerName").value.trim();\
  if(name === "") return alert("Enter your name");\
  playerName = name;\
  playerDisplay.textContent = name;\
  welcomeScreen.style.display = "none";\
  mainMenu.style.display = "block";\
\};\
\
// QUIZ START\
document.getElementById("quizBtn").onclick = startQuiz;\
\
function startQuiz()\{\
  hearts = 3;\
  currentQuestionIndex = 0;\
  heartsDisplay.textContent = "\uc0\u10084 \u65039 \u10084 \u65039 \u10084 \u65039 ";\
  timer = 0;\
\
  mainMenu.style.display = "none";\
  quizScreen.style.display = "block";\
\
  interval = setInterval(() => \{\
    timer++;\
    timerDisplay.textContent = `Time: $\{timer\}s`;\
  \}, 1000);\
\
  showQuestion();\
\}\
\
// SHOW QUESTION\
function showQuestion()\{\
  if(currentQuestionIndex >= questions.length)\{\
    endQuiz();\
    return;\
  \}\
\
  let q = questions[currentQuestionIndex];\
  questionText.textContent = q.question;\
  answerButtons.innerHTML = "";\
\
  q.answers.forEach((ans, index)=>\{\
    let btn = document.createElement("button");\
    btn.textContent = ans;\
\
    btn.onclick = () => \{\
      if(index === q.correct)\{\
        currentQuestionIndex++;\
        showQuestion();\
      \} else \{\
        hearts--;\
        heartsDisplay.textContent = "\uc0\u10084 \u65039 ".repeat(hearts);\
\
        if(hearts === 0)\{\
          clearInterval(interval);\
          alert("Game Over! Restarting...");\
          startQuiz();\
        \}\
      \}\
    \};\
\
    answerButtons.appendChild(btn);\
  \});\
\}\
\
// END QUIZ\
function endQuiz()\{\
  clearInterval(interval);\
\
  quizScreen.style.display = "none";\
  congratsScreen.style.display = "block";\
\
  finalPlayer.textContent = playerName;\
  finalTime.textContent = timer;\
  finalCode.textContent = Math.floor(100000 + Math.random()*900000);\
\
  quizCompleted = true;\
  document.getElementById("analyseBtn").disabled = false;\
\}\
\
// VIEW QUESTIONS\
document.getElementById("viewBtn").onclick = () => \{\
  mainMenu.style.display = "none";\
  viewScreen.style.display = "block";\
\
  let container = document.getElementById("allQuestions");\
  container.innerHTML = "";\
\
  questions.forEach((q,i)=>\{\
    let p = document.createElement("p");\
    p.textContent = `$\{i+1\}. $\{q.question\}`;\
    container.appendChild(p);\
  \});\
\};\
\
// ANALYSE\
document.getElementById("analyseBtn").onclick = () => \{\
  mainMenu.style.display = "none";\
  analyseScreen.style.display = "block";\
\
  let container = document.getElementById("analysisContent");\
  container.innerHTML = "";\
\
  questions.forEach((q,i)=>\{\
    let div = document.createElement("div");\
    div.innerHTML = `\
      <h4>Q$\{i+1\}: $\{q.question\}</h4>\
      <p><b>Correct Answer:</b> $\{q.answers[q.correct]\}</p>\
      <p><b>Explanation:</b> $\{q.rationale\}</p>\
      <hr>\
    `;\
    container.appendChild(div);\
  \});\
\};\
\
// BACK\
function backToMenu()\{\
  welcomeScreen.style.display = "none";\
  mainMenu.style.display = "block";\
  quizScreen.style.display = "none";\
  viewScreen.style.display = "none";\
  analyseScreen.style.display = "none";\
  congratsScreen.style.display = "none";\
\}}