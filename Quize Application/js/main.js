// ================== SELECT ELEMENTS ==================
let questionsCount = document.querySelector(".count span");
let spans = document.querySelector(".bullets .spans");
let bullets = document.querySelector(".bullets");
let quizeArea = document.querySelector(".quize-area");
let btnSubmit = document.querySelector(".submit-button");
let answerArea = document.querySelector(".answers-area");
let result = document.querySelector(".result");
let contDownElement = document.querySelector(".countdown");
// set option
let rightAnswer = 0;
let currentQuestions = 0;
let countDownInterval;
// ================== FUNCTIONS ========================
async function getQuestions() {
  try {
    const response = await fetch("html_questions.json");
    if (!response.ok) throw new Error("No Data");

    const data = await response.json();
    shuffleAnswers(data);
    const qCount = data.length;

    // Credate Bullets
    createBullets(qCount);
    // make loop to all spans and make click event to move according the quesitons without press next only
    // Add Questions To UI
    addQuestionsToUI(data[currentQuestions], qCount);

    downCount(5, qCount);
    // Check Answer
    btnSubmit.onclick = () => {
      const right = data[currentQuestions].right_answer;
      checkAnswer(right);

      currentQuestions++;

      answerArea.innerHTML = "";
      quizeArea.innerHTML = "";

      addQuestionsToUI(data[currentQuestions], qCount);
      handleBullets();

      clearInterval(countDownInterval);
      downCount(5, qCount);

      showResult(qCount);
    };
  } catch (error) {
    console.log(error);
    return null;
  }
}

function createBullets(num) {
  questionsCount.innerHTML = num;
  for (let i = 0; i < num; i++) {
    let span = document.createElement("span");

    if (i === 0) span.className = "on";
    spans.appendChild(span);
  }
}

function addQuestionsToUI(data, qCount) {
  if (currentQuestions < qCount) {
    let h2 = document.createElement("h2");

    h2.innerHTML = "";
    h2.appendChild(document.createTextNode(data.title));

    quizeArea.appendChild(h2);

    let answers = [data.answer_1, data.answer_2, data.answer_3, data.answer_4];
    shuffleAnswers(answers);

    answers.forEach((answer, index) => {
      let mainDiv = document.createElement("div");

      mainDiv.className = "answer";

      let radInput = document.createElement("input");
      radInput.type = "radio";
      radInput.name = "question";
      radInput.id = `answer_${index + 1}`;
      radInput.dataset.answer = answer;

      let label = document.createElement("label");
      label.setAttribute("for", `answer_${index + 1}`);
      label.appendChild(document.createTextNode(answer));

      mainDiv.appendChild(radInput);
      mainDiv.appendChild(label);
      answerArea.appendChild(mainDiv);
    });
  }
}

function checkAnswer(rAnswer, count) {
  let answers = document.getElementsByName("question");
  let theChoosenAnswer;

  answers.forEach((answer) => {
    if (answer.checked) {
      theChoosenAnswer = answer.dataset.answer;
    }
  });

  if (rAnswer === theChoosenAnswer) {
    rightAnswer++;
    console.log("good");
  }
}

function handleBullets() {
  let bullets = document.querySelectorAll(".bullets .spans span");
  bullets.forEach((span, index) => {
    if (currentQuestions === index) {
      span.classList.add("on");
    } else {
      span.classList.remove("on");
    }
  });
}

function shuffleAnswers(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function showResult(count) {
  let resultText;
  if (currentQuestions === count) {
    quizeArea.remove();
    answerArea.remove();
    btnSubmit.remove();
    bullets.remove();

    if (rightAnswer < count && rightAnswer > count / 2) {
      resultText = `<span class="good">Good</span> You Got ${rightAnswer} from ${count}`;
    } else if (rightAnswer === count) {
      resultText = `<span class="perfect">Perfect</span> You Got All Questions Right`;
    } else {
      resultText = `<span class="bad">Bad</span> You Fail in the Exam`;
    }

    result.innerHTML = resultText;
    result.style.padding = "10px";
    result.style.marginTop = "10px";
    result.style.backgroundColor = "#fff";
  }
}

function downCount(duration, count) {
  if (currentQuestions < count) {
    let minutes, seconds;
    countDownInterval = setInterval(function () {
      minutes = parseInt(duration / 60);
      seconds = parseInt(duration % 60);

      minutes = minutes < 10 ? `0${minutes}` : minutes;
      seconds = seconds < 10 ? `0${seconds}` : seconds;

      contDownElement.innerHTML = `${minutes} : ${seconds}`;

      if (--duration < 0) {
        clearInterval(countDownInterval);
        btnSubmit.click();

        console.log("Finished");
      }
    }, 1000);
  }
}
// ================== Call FUNCTIONS ===================
getQuestions();
