
/* ===================================
   1. CẤU HÌNH WEBSITE
=================================== */

// Bạn thay mật mã tại đây
const SECRET_PASSWORD = "191223";

// Chỉnh sửa 3 câu hỏi và đáp án tại đây
const questions = [
    {
        question: "Câu hỏi số 1: Bạn muốn thay bằng câu hỏi gì?",
        answers: [
            "A. Đáp án thứ nhất",
            "B. Đáp án thứ hai",
            "C. Đáp án thứ ba",
            "D. Đáp án thứ tư"
        ],
        correct: 0
    },

    {
        question: "Câu hỏi số 2: Bạn muốn thay bằng câu hỏi gì?",
        answers: [
            "A. Đáp án thứ nhất",
            "B. Đáp án thứ hai",
            "C. Đáp án thứ ba",
            "D. Đáp án thứ tư"
        ],
        correct: 1
    },

    {
        question: "Câu hỏi số 3: Bạn muốn thay bằng câu hỏi gì?",
        answers: [
            "A. Đáp án thứ nhất",
            "B. Đáp án thứ hai",
            "C. Đáp án thứ ba",
            "D. Đáp án thứ tư"
        ],
        correct: 2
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

        feedback.textContent = "Chính xác rồi! Giỏi quá ♡";

        feedback.style.color = "#55A875";

        allButtons.forEach(button => {
            button.disabled = true;
        });

        document.getElementById("next-button").classList.remove("hidden");

    } else {

        selectedButton.classList.add("wrong");
        selectedButton.disabled = true;

        feedback.textContent = "Chưa đúng mất rồi! Thử đáp án khác nhé 💗";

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
