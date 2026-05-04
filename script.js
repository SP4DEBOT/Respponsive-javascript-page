const quizData = [
    {
        question: "Which CSS property is used to create a responsive layout using columns?",
        options: ["display: flex", "grid-template-columns", "float: left", "position: absolute"],
        correct: 1
    },
    {
        question: "What does the 'viewport' meta tag primarily handle?",
        options: ["SEO optimization", "Page loading speed", "Responsive scaling on devices", "Browser compatibility"],
        correct: 2
    },
    {
        question: "Which JavaScript method is used to fetch data from an API?",
        options: ["getData()", "axios.call()", "fetch()", "request()"],
        correct: 2
    },
    {
        question: "What is the purpose of Media Queries in CSS?",
        options: ["To query databases", "To apply styles based on device characteristics", "To create animations", "To manage user inputs"],
        correct: 1
    },
    {
        question: "Which of these is a premium design trend involving translucent backgrounds?",
        options: ["Neumorphism", "Skeuomorphism", "Glassmorphism", "Flat Design"],
        correct: 2
    }
];

let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 100;

const startScreen = document.getElementById('start-screen');
const questionScreen = document.getElementById('question-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const nextBtn = document.getElementById('next-btn');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const questionCounter = document.getElementById('question-counter');
const finalScore = document.getElementById('final-score');
const totalQuestions = document.getElementById('total-questions');
const timerProgress = document.getElementById('timer-progress');
const jokeBox = document.getElementById('joke-box');
const jokeSetup = document.getElementById('joke-setup');
const jokePunchline = document.getElementById('joke-punchline');
const revealJokeBtn = document.getElementById('reveal-joke');

startBtn.addEventListener('click', startQuiz);
restartBtn.addEventListener('click', startQuiz);
revealJokeBtn.addEventListener('click', () => {
    jokePunchline.classList.remove('hidden');
    revealJokeBtn.classList.add('hidden');
});
nextBtn.addEventListener('click', () => {
    currentQuestion++;
    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showResults();
    }
});

function startQuiz() {
    score = 0;
    currentQuestion = 0;
    startScreen.classList.add('hidden');
    resultScreen.classList.add('hidden');
    jokeBox.classList.add('hidden');
    questionScreen.classList.remove('hidden');
    loadQuestion();
}

function loadQuestion() {
    const data = quizData[currentQuestion];
    questionText.textContent = data.question;
    questionCounter.textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;
    
    optionsContainer.innerHTML = '';
    data.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.textContent = option;
        button.classList.add('option-btn');
        button.addEventListener('click', () => selectOption(index));
        optionsContainer.appendChild(button);
    });

    nextBtn.classList.add('hidden');
    resetTimer();
}

function selectOption(index) {
    const correct = quizData[currentQuestion].correct;
    const buttons = optionsContainer.querySelectorAll('.option-btn');
    
    buttons.forEach((btn, i) => {
        btn.disabled = true;
        if (i === correct) {
            btn.classList.add('correct');
        } else if (i === index) {
            btn.classList.add('wrong');
        }
    });

    if (index === correct) {
        score++;
    }

    clearInterval(timer);
    nextBtn.classList.remove('hidden');
}

function resetTimer() {
    clearInterval(timer);
    timeLeft = 100;
    timerProgress.style.width = '100%';
    
    timer = setInterval(() => {
        timeLeft -= 0.5;
        timerProgress.style.width = `${timeLeft}%`;
        
        if (timeLeft <= 0) {
            clearInterval(timer);
            selectOption(-1); 
        }
    }, 50);
}

function showResults() {
    questionScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    finalScore.textContent = score;
    totalQuestions.textContent = quizData.length;
    
    const message = document.getElementById('result-message');
    if (score === quizData.length) {
        message.textContent = "Perfect! You're a QuizMaster!";
    } else if (score >= quizData.length / 2) {
        message.textContent = "Great job! Keep learning!";
    } else {
        message.textContent = "Don't give up! Try again to improve.";
    }

    fetchJoke();
}

async function fetchJoke() {
    try {
        jokeBox.classList.add('hidden');
        const response = await fetch('https://official-joke-api.appspot.com/random_joke');
        const data = await response.json();
        
        jokeSetup.textContent = data.setup;
        jokePunchline.textContent = data.punchline;
        jokePunchline.classList.add('hidden');
        revealJokeBtn.classList.remove('hidden');
        jokeBox.classList.remove('hidden');
    } catch (error) {
        console.error('Failed to fetch joke:', error);
        jokeBox.classList.add('hidden');
    }
}
