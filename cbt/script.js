// shuffle function
function shuffle(array){
    return array.sort(() => 0.5 - Math.random());
}

// pick 20 questions from the bank
let examQuestions = shuffle(questions).slice(0, 20);
let current = 0;
let answers = [];
let timerInterval;

function loadQuestion() {
    let q = examQuestions[current];
    
    document.getElementById("question").innerText = "Q" + (current + 1) + ": " + q.question;
    
    let html = "";
    
    q.options.forEach((opt, i) => {
        const isChecked = (answers[current] === i) ? "checked" : "";
        
        html += `
           <label>
            <input type="radio" name="option" value="${i}" ${isChecked} onclick="saveAnswer(${i})">
            ${opt}
           </label><br>
        `;
    });
    
    document.getElementById("options").innerHTML = html;
}

function saveAnswer(i) {
    answers[current] = i;
}

function nextQuestion() {
    if (current < examQuestions.length - 1) {
        current++;
        loadQuestion();
    }
}

function prevQuestion() {
    if (current > 0) {
        current--;
        loadQuestion();
    }
}

function createPanel(){
    let panel = "";
    examQuestions.forEach((q, i) => {
        panel += `<button onclick="jump(${i})">${i + 1}</button>`;
    });

    document.getElementById("panel").innerHTML = panel;
}

function jump(i){
    current = i;
    loadQuestion();
}

/* Timer Function */
let timeLeft = 600; // 10 minutes
const timerDisplayEl = document.getElementById("timerDisplay");

function startTimer(durationSec) {
    // clear any previous interval
    if (timerInterval) clearInterval(timerInterval);
    
    timeLeft = durationSec;
    updateTimerDisplay(); // show immediately
    
    timerInterval = setInterval(() => {
        timeLeft--;
        
        if (timeLeft < 0) {
            clearInterval(timerInterval);
            timeLeft = 0;
            alert("Time's up!");
            submitExam();
            return;
        }
        
        updateTimerDisplay();
    }, 1000);
}

function updateTimerDisplay() {
    const minutes = String(Math.floor(timeLeft / 60)).padStart(2, "0");
    const seconds = String(timeLeft % 60).padStart(2, "0");
    
    // Update browser tab title
    document.title = `Time: ${minutes}:${seconds}`;
    
    // Update timer display on page
    if (timerDisplayEl) {
        timerDisplayEl.textContent = `${minutes}:${seconds}`;
    }
    
    // Change color based on time remaining
    const timerElement = document.getElementById("timer");
    if (timerElement) {
        if (timeLeft <= 60) {
            timerElement.style.backgroundColor = "#f44336"; // Red
        } else if (timeLeft <= 180) {
            timerElement.style.backgroundColor = "#ff9800"; // Orange
        }
    }
}

function submitExam() {
    clearInterval(timerInterval);
    
    let score = 0;
    let output = "";

    examQuestions.forEach((q, i) => {
        let userAnswer = answers[i];
        let correctAnswer = q.answer;
        
        if (userAnswer === correctAnswer) {
            score++;
        }
        
        const isCorrect = userAnswer === correctAnswer;
        const answerText = userAnswer !== undefined ? q.options[userAnswer] : "Not Answered";
        
        output += `
        <div style="margin-bottom:20px; padding:10px; border:1px solid ${isCorrect ? '#4CAF50' : '#f44336'}; border-radius:5px; background-color:${isCorrect ? '#e8f5e9' : '#ffebee'};">
            <p><strong>Q${i+1}:</strong> ${q.question}</p>
            <p><strong>Your answer:</strong> ${answerText}</p>
            <p><strong>Correct answer:</strong> ${q.options[correctAnswer]}</p>
            <p style="color:${isCorrect ? 'green' : 'red'}; font-weight:bold;">
                ${isCorrect ? "✅ Correct" : "❌ Wrong"}
            </p>
        </div>
        `;
    });
    
    const percentage = Math.round((score / examQuestions.length) * 100);
    
    document.body.innerHTML = `
        <div style="max-width:800px; margin:0 auto; padding:20px;">
            <h2 style="text-align:center; color:#333;">Exam Results</h2>
            <h3 style="text-align:center; color:#4CAF50;">Your Score: ${score} / ${examQuestions.length} (${percentage}%)</h3>
            ${output}
            <button onclick="location.reload()" style="display:block; margin:20px auto; padding:10px 20px; font-size:16px; cursor:pointer; background:#4CAF50; color:white; border:none; border-radius:5px;">Retake Exam</button>
        </div>
    `;
}

// Initialize quiz
loadQuestion();
createPanel();
startTimer(600); // Start 10-minute timer
