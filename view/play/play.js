const saved = localStorage.getItem("quizQuestions");
const playQuestions = saved ? JSON.parse(saved) : [];


// DOMS ELEMENTS  ---------------------------------------------------------
const dom_quiz = document.querySelector("#quiz");
const dom_question = document.querySelector("#question");
const dom_choiceA = document.querySelector("#A");
const dom_choiceB = document.querySelector("#B");
const dom_choiceC = document.querySelector("#C");
const dom_choiceD = document.querySelector("#D");
const dom_score = document.querySelector("#scoreContainer");
const dom_start = document.querySelector("#start");

dom_start.addEventListener("click", onStart);

// DATA  ---------------------------------------------------------
let questions = [...playQuestions
];
let runningQuestionIndex = 0;
let score = 0;

// FUNCTIONS ---------------------------------------------------------

// Hide a given element
function hide(element) {
  // TODO
  element.style.display = "none";
}

function show(element) {
  // TODO
  element.style.display = "block";
}

function onStart() {
  // Render the current question
  // Display the quiz view.
  
  renderQuestion(runningQuestionIndex);

  show(dom_quiz);
  hide(dom_start);
  hide(dom_score);


}

function renderQuestion(question_index) {
  // Render the current question on the quiz view
  dom_question.innerHTML = questions[question_index].title;
  dom_choiceA.innerHTML = questions[question_index].choiceA;
  dom_choiceB.innerHTML = questions[question_index].choiceB;
  dom_choiceC.innerHTML = questions[question_index].choiceC;
  dom_choiceD.innerHTML = questions[question_index].choiceD;

  dom_choiceA.onclick = function() { onPlayerSubmit("A"); };
  dom_choiceB.onclick = function() { onPlayerSubmit("B"); };
  dom_choiceC.onclick = function() { onPlayerSubmit("C"); };
  dom_choiceD.onclick = function() { onPlayerSubmit("D"); };

}

function onPlayerSubmit(answerID) {
  // Update the score, display the next question or the score view


  if(questions[runningQuestionIndex].correct === answerID){
    score++;
    runningQuestionIndex++;
  }else{
    runningQuestionIndex++;

  }

  if(runningQuestionIndex >= questions.length){
    show(dom_score);
    hide(dom_quiz);
    renderSScore();
  }else{
    renderQuestion(runningQuestionIndex);
  }

}

function renderSScore() {
  // calculate the amount of question percent answered by the user
  // choose the image based on the scorePerCent
  let average = (score * 100) / runningQuestionIndex;
  average= average.toFixed(2);

  //Hide choice and question
  hide(dom_question);
  hide(dom_choiceA);
  hide(dom_choiceB);
  hide(dom_choiceC);
  hide(dom_choiceD);

  // Check score and display image with text
  if(average > 80){
    dom_score.innerHTML = "<img src='../../img/more then 80.bmp'>";
  }else if(average > 60 && average <= 80){
    dom_score.innerHTML = "<img src='../../img/60-80.bmp'>";
  }else if(average > 40 && average <= 60){
    dom_score.innerHTML = "<img src='../../img/40-60.bmp'>";
  }else if(average > 20 && average <= 40){
    dom_score.innerHTML = "<img src='../../img/20-40.bmp'>";
  }else{
    dom_score.innerHTML = "<img src='../../img/less then 20.bmp'>";
  }

  dom_score.innerHTML += "<h4>Your Score: "+ average +"%</h4>";
}

// FUNCTIONS ---------------------------------------------------------
show(dom_start);
hide(dom_quiz);
hide(dom_score);
