const questions = [
  { text: 'Which tag is a heading?', choices: ['h1', 'p', 'div'], answer: 0 },
  { text: 'Which language styles a page?', choices: ['CSS', 'SQL', 'C++'], answer: 0 },
  { text: 'How many days in a week?', choices: ['5', '7', '9'], answer: 1 }
];

let index = 0;
let score = 0;
let answered = false;

const questionElement = document.getElementById('question');
const answersElement = document.getElementById('answers');
const feedbackElement = document.getElementById('feedback');
const progressElement = document.getElementById('progress');
const nextButton = document.getElementById('next');
const scoreElement = document.getElementById('score');

function render() {
  const currentQuestion = questions[index];
  questionElement.textContent = currentQuestion.text;
  progressElement.textContent = `Question ${index + 1} of ${questions.length}`;
  feedbackElement.textContent = '';
  scoreElement.textContent = '';
  answersElement.replaceChildren();
  answered = false;
  nextButton.disabled = true;
  nextButton.hidden = false;

  currentQuestion.choices.forEach((choice, choiceIndex) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = choice;
    button.addEventListener('click', () => chooseAnswer(choiceIndex));
    answersElement.appendChild(button);
  });
}

function chooseAnswer(choiceIndex) {
  if (answered) return;

  answered = true;
  const currentQuestion = questions[index];
  const answerButtons = answersElement.querySelectorAll('button');
  answerButtons.forEach(button => { button.disabled = true; });

  if (choiceIndex === currentQuestion.answer) {
    score += 1;
    feedbackElement.textContent = 'Correct!';
  } else {
    feedbackElement.textContent = `Incorrect. Correct answer: ${currentQuestion.choices[currentQuestion.answer]}`;
  }

  if (index === questions.length - 1) {
    nextButton.hidden = true;
    scoreElement.textContent = `Quiz complete! Your score: ${score} out of ${questions.length}.`;
  } else {
    nextButton.disabled = false;
  }
}

nextButton.addEventListener('click', () => {
  if (!answered || index >= questions.length - 1) return;
  index += 1;
  render();
});

render();
