
/* ===================================
   1. CẤU HÌNH WEBSITE
=================================== */

// Bạn thay mật mã tại đây
const SECRET_PASSWORD = "191222";

// Chỉnh sửa 3 câu hỏi và đáp án tại đây
const questions = [
    {
        question: "Lí do toi yêu em là gì?",
        answers: [
            "A. Vì tui mê em",
            "B. Vì tui mê thịt em",
            "C. Vì em thik tui nên tui thik lại",
            "D. Lí do mà cả hai đều bít"
        ],
        correct: 0
    },

    {
        question: "em có mê ... của tui khum ?",
        answers: [
            "A. hong thèm",
            "B. iuuuuu",
            "C. ... là giề ",
            "D. cấm 1 năm lun"
        ],
        correct: 0
    },

    {
        question: "Quà sinh nhật của tui, em có thik khum?",
        answers: [
            "A. thèm vào , xí ",
            "B. yêu quá i",
            "C. rụng tứng",
            "D. mai cho thịt lun hehehe"
        ],
        correct: 3
    }
];


/* ===================================
   2. CHUYỂN MÀN HÌNH
=================================== */

function showScreen(screenId) {
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(screenId).classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* ===================================
   3. KIỂM TRA MẬT MÃ
=================================== */

function checkPassword() {
    const input = document
        .getElementById("password-input")
        .value.trim();

    const error = document.getElementById("password-error");

    if (input === SECRET_PASSWORD) {
        error.textContent = "";
        currentQuestion = 0;

        showScreen("quiz-screen");
        displayQuestion();

    } else {
        error.textContent = "Ngày mà tui tìm đến em qua zalo heheheee";

        document.getElementById("password-input").value = "";
    }
}

// Nhấn Enter để kiểm tra mật mã
document.getElementById("password-input")
    .addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            checkPassword();
        }
    });


/* ===================================
   4. HIỂN THỊ CÂU HỎI
=================================== */

let currentQuestion = 0;
let answered = false;
let wrongAttempts = 0;

function displayQuestion() {

    answered = false;

    const question = questions[currentQuestion];

    document.getElementById("question-number").textContent =
        `Question ${currentQuestion + 1}/${questions.length}`;

    document.getElementById("question-text").textContent =
        question.question;

    document.getElementById("progress").style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    document.getElementById("quiz-feedback").textContent = "";

    document.getElementById("next-button").classList.add("hidden");
    wrongAttempts = 0;
    const answerArea = document.getElementById("answers");

    answerArea.innerHTML = "";

    question.answers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.className = "answer-button";
        button.textContent = answer;

        button.addEventListener("click", () => {
            checkAnswer(index, button);
        });

        answerArea.appendChild(button);
    });
}


/* ===================================
   5. KIỂM TRA ĐÁP ÁN
=================================== */


function checkAnswer(selectedIndex, selectedButton) {

    if (answered) return;

    const question = questions[currentQuestion];

    const feedback = document.getElementById("quiz-feedback");
    const allButtons = document.querySelectorAll(".answer-button");

    if (selectedIndex === question.correct) {

        answered = true;

        selectedButton.classList.add("correct");

        // Nếu đã từng trả lời sai
        if (wrongAttempts > 0) {
            feedback.textContent = "Dễ thế còn hong làm được 💗";
        } else {
            feedback.textContent = "Giỏi hế ♡";
        }

        feedback.style.color = "#55A875";

        allButtons.forEach(button => {
            button.disabled = true;
        });

        document.getElementById("next-button").classList.remove("hidden");

    } else {

        wrongAttempts++;

        selectedButton.classList.add("wrong");
        selectedButton.disabled = true;

        if (wrongAttempts === 1) {
            feedback.textContent = "Eo ơi yêu thế đấyyyyyy 🥺";
        } 
        else if (wrongAttempts === 2) {
            feedback.textContent = "Chán thế chứ lạiiii 💔";
        } 
        else if (wrongAttempts === 3) {
            feedback.textContent = "Hết yêu toi oifiii 😭";
        } 
        else {
            feedback.textContent = "Sai nữa rồiiii 🥹";
        }

        feedback.style.color = "#DB718B";
    }
}



/* ===================================
   6. CHUYỂN SANG CÂU TIẾP THEO
=================================== */

function nextQuestion() {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        displayQuestion();

    } else {

        showScreen("gift-screen");
    }
}


/* ===================================
   7. MỞ PHONG BÌ
=================================== */

function openLetter() {

    const envelope = document.getElementById("envelope");

    const button = document.getElementById("open-letter-button");

    button.disabled = true;
    button.textContent = "Opening your letter... ♡";

    envelope.classList.add("open");

    // Chờ hiệu ứng mở phong bì
    setTimeout(() => {
        showScreen("letter-screen");
    }, 1500);
}
