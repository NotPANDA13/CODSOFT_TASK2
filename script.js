// PhishGuard - Phishing Awareness Quiz

// Quiz Questions
const questions = [
    {
        question: "What is phishing?",
        options: [
            "A type of computer hardware",
            "A cyberattack to steal sensitive information",
            "A programming language",
            "A computer operating system"
        ],
        answer: 1
    },

    {
        question: "Which of these is a warning sign of phishing?",
        options: [
            "An unexpected urgent email asking for your password",
            "A regular message from a known friend",
            "A saved document on your computer",
            "An offline calculator"
        ],
        answer: 0
    },

    {
        question: "What should you do with a suspicious link?",
        options: [
            "Click it immediately",
            "Share it with friends",
            "Avoid clicking and verify the sender",
            "Enter your banking details"
        ],
        answer: 2
    },

    {
        question: "What is OTP?",
        options: [
            "Online Transfer Password",
            "One Time Password",
            "Open Text Protocol",
            "Official Transaction Process"
        ],
        answer: 1
    },

    {
        question: "What does Smishing mean?",
        options: [
            "Phishing through SMS messages",
            "Phishing through websites",
            "Phishing through voice calls",
            "Phishing through games"
        ],
        answer: 0
    },

    {
        question: "What is the purpose of two-factor authentication?",
        options: [
            "To make computers slower",
            "To remove passwords",
            "To add an extra layer of security",
            "To share account details"
        ],
        answer: 2
    },

    {
        question: "What is Spear Phishing?",
        options: [
            "A random computer error",
            "A targeted phishing attack",
            "A type of antivirus",
            "A secure email service"
        ],
        answer: 1
    },

    {
        question: "What should you do if you receive a suspicious email?",
        options: [
            "Reply with personal details",
            "Download all attachments",
            "Ignore verification",
            "Report the email and verify its source"
        ],
        answer: 3
    }
];

// Quiz Variables

let currentQuestion = 0;
let score = 0;
let answered = false;

// HTML Elements

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const resultElement = document.getElementById("result");
const nextButton = document.getElementById("nextBtn");

// Display Question

function showQuestion() {

    answered = false;

    const current = questions[currentQuestion];

    questionElement.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}: ${current.question}`;

    optionsElement.innerHTML = "";

    resultElement.textContent = "";

    nextButton.disabled = true;

    current.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.textContent = option;

        button.className = "option-btn";

        button.addEventListener("click", () => {
            checkAnswer(index);
        });

        optionsElement.appendChild(button);

    });

    nextButton.textContent =
        currentQuestion === questions.length - 1
        ? "View Final Score"
        : "Next Question";
}

// Check Answer

function checkAnswer(selectedIndex) {

    if (answered) return;

    answered = true;

    const correctAnswer = questions[currentQuestion].answer;

    const optionButtons =
        optionsElement.querySelectorAll("button");

    optionButtons.forEach((button, index) => {

        button.disabled = true;

        if (index === correctAnswer) {
            button.style.backgroundColor = "#166534";
        }

        if (index === selectedIndex && index !== correctAnswer) {
            button.style.backgroundColor = "#991b1b";
        }

    });

    if (selectedIndex === correctAnswer) {

        score++;

        resultElement.textContent = "Correct! Well done.";

        resultElement.style.color = "#4ade80";

    } else {

        resultElement.textContent =
            "Incorrect! The correct answer is: " +
            questions[currentQuestion].options[correctAnswer];

        resultElement.style.color = "#f87171";

    }

    nextButton.disabled = false;
}

// Next Question

nextButton.addEventListener("click", () => {

    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        showFinalScore();

    }

});

// Final Score

function showFinalScore() {

    questionElement.textContent = "Quiz Completed!";

    optionsElement.innerHTML = "";

    nextButton.style.display = "none";

    resultElement.style.color = "#38bdf8";

    resultElement.innerHTML =
        `Your Score: ${score} / ${questions.length}<br><br>` +
        (score >= 6
            ? "Excellent! You have good phishing awareness."
            : "Keep learning! Review the training material and try again.");

    const restartButton = document.createElement("button");

    restartButton.textContent = "Restart Quiz";

    restartButton.className = "btn";

    restartButton.addEventListener("click", restartQuiz);

    optionsElement.appendChild(restartButton);
}

// Restart Quiz

function restartQuiz() {

    currentQuestion = 0;

    score = 0;

    nextButton.style.display = "inline-block";

    showQuestion();

}

// Start Quiz

showQuestion();

// Phishing Detection Exercise

const checkEmailBtn = document.getElementById("checkEmailBtn");

checkEmailBtn.addEventListener("click", function () {

    const answers = document.querySelectorAll(".phishing-answer");

    const correctAnswers = ["urgency", "information", "sender"];

    let score = 0;

    answers.forEach(function (answer) {

        if (answer.checked && correctAnswers.includes(answer.value)) {
            score++;
        }

    });

    const result = document.getElementById("exerciseResult");

    if (score === 3 && answers[3].checked === false) {
        result.textContent = "Excellent! You identified all the phishing warning signs.";
        result.style.color = "#4ade80";
    } else {
        result.textContent = "You identified " + score +
            " out of 3 warning signs. Try again!";
        result.style.color = "#fbbf24";
    }

});