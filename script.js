// quiz state
let currentQuestion = 0;
let selected = false;
let score = 0;

// page elements
const homePage = document.getElementById("homePage");
const quizPage = document.getElementById("page2");
const qCount = document.getElementById("qCount");

// hard html questions (30)
   const questions = [
    { q: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyperlinks Text Mark Language", "None of these?"] },
    { q: "Which tag is used to define navigation?", options: ["<nav>", "<menu>", "<links>", "<navigate>"] },
    { q: "Which attribute gives a unique identity?", options: ["id", "class", "name", "key"] },
    { q: "Which tag is used to insert JavaScript?", options: ["<script>", "<js>", "<javascript>", "<code>"] },
    { q: "Which tag is semantic?", options: ["<article>", "<div>", "<span>", "<b>"] },
    { q: "Which tag has no closing tag?", options: ["<br>", "<p>", "<div>", "<span>"] },
    { q: "Which input type hides text?", options: ["password", "hidden", "secure", "text"] },
    { q: "Correct HTML5 doctype?", options: ["<!DOCTYPE html>", "<!HTML>", "<!DOCTYPE HTML5>", "<DOCTYPE>"] },
    { q: "Which tag is used for images?", options: ["<img>", "<image>", "<pic>", "<photo>"] },
    { q: "Which attribute is used for inline CSS?", options: ["style", "class", "css", "font"] },

    { q: "Which HTML tag is used for table rows?", options: ["<tr>", "<td>", "<th>", "<table>"] },
    { q: "Which tag is used for line break?", options: ["<br>", "<lb>", "<break>", "<hr>"] },
    { q: "Which element represents footer?", options: ["<footer>", "<bottom>", "<end>", "<section>"] },
    { q: "Which attribute opens link in new tab?", options: ["target", "href", "rel", "open"] },
    { q: "Which tag defines main content?", options: ["<main>", "<content>", "<body>", "<section>"] },
    { q: "Which tag is used for forms?", options: ["<form>", "<input>", "<fieldset>", "<label>"] },
    { q: "Which input type selects multiple options?", options: ["checkbox", "radio", "select", "option"] },
    { q: "Which tag defines list items?", options: ["<li>", "<ul>", "<ol>", "<list>"] },
    { q: "Which tag is used for headings?", options: ["<h1>", "<head>", "<header>", "<title>"] },
    { q: "Which tag is used for audio?", options: ["<audio>", "<sound>", "<music>", "<mp3>"] },

    { q: "Which HTML attribute specifies image source?", options: ["src", "href", "link", "path"] },
    { q: "Which tag is used for video?", options: ["<video>", "<media>", "<movie>", "<mp4>"] },
    { q: "Which tag defines emphasized text?", options: ["<em>", "<i>", "<strong>", "<b>"] },
    { q: "Which tag defines bold text?", options: ["<strong>", "<bold>", "<bld>", "<em>"] },
    { q: "Which attribute provides tooltip text?", options: ["title", "alt", "name", "tooltip"] },
    { q: "Which tag groups form elements?", options: ["<fieldset>", "<group>", "<form>", "<section>"] },
    { q: "Which tag defines ordered list?", options: ["<ol>", "<ul>", "<li>", "<list>"] },
    { q: "Which tag is used for checkbox label?", options: ["<label>", "<span>", "<text>", "<caption>"] },
    { q: "Which tag is used for page title?", options: ["<title>", "<head>", "<meta>", "<h1>"] },
    { q: "Which tag is used for images?",options: ["<img>", "<image>", "<pic>", "<photo>"]}
    // { q: "Which tag is used for images?",options: ["<img>", "<image>", "<pic>", "<photo>"]}
];

// shuffle helper
function shuffle(arr) {
    return arr.sort(() => Math.random() - 0.5);
}

// always home on refresh
window.addEventListener("load", () => {
    showHome();
});

// show home
function showHome() {
    homePage.style.display = "block";
    quizPage.style.display = "none";
}

// show quiz
function showQuiz() {
    homePage.style.display = "none";
    quizPage.style.display = "block";
    loadQuestion();
}

// start quiz
function startHtmlQuiz() {
    currentQuestion = 0;
    score = 0;
    shuffle(questions);
    showQuiz();
}

// load question
function loadQuestion() {
    selected = false;

    const q = questions[currentQuestion];
    document.querySelector(".question").innerText = q.q;
    qCount.innerText = currentQuestion + 1;

    const optionsDiv = document.querySelector(".options");
    optionsDiv.innerHTML = "";

    const shuffledOptions = shuffle([...q.options]);
    const correctAnswer = q.options[0];

    shuffledOptions.forEach(opt => {
        const btn = document.createElement("button");
        btn.innerText = opt;
        btn.onclick = () => selectAnswer(btn, opt === correctAnswer);
        optionsDiv.appendChild(btn);
    });
}

// select answer
function selectAnswer(btn, correct) {
    if (selected) return;
    selected = true;

    document.querySelectorAll(".options button").forEach(b => b.disabled = true);

    if (correct) {
        btn.style.background = "green";
        score++;
    } else {
        btn.style.background = "red";
    }
}

// next
function nextQuestion() {
    if (!selected) {
        alert("please select an answer first");
        return;
    }

    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        loadQuestion();
    } else {
        showResult();
    }
}

// previous
function prevQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
}

// result
function showResult() {
    const percentage = Math.round((score / questions.length) * 100);
    const pass = percentage >= 75;

    const percentEl = document.getElementById("htmlPercent");
    const statusEl = document.getElementById("htmlStatus");

    if (percentEl) {
        percentEl.innerText = percentage + "%";
        percentEl.style.marginRight = "15px";
        percentEl.style.color = pass ? "green" : "red";
    }

    if (statusEl) {
        statusEl.innerText = pass ? "PASS" : "FAIL";
        statusEl.style.color = pass ? "green" : "red";
    }

    showHome();
}
