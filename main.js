 // Name: Okwudili Emerie
// Task: Week 5

let playerName = prompt("Enter your name:");
let score = 0;
const totalQuestions = 5;
let wantsToReplay = false;

const questions = [
  {
    prompt: "1. What keyword is used to declare a constant variable in JavaScript?",
    answer: "const"
  },
  {
    prompt: "2. Which data type holds true or false values?",
    answer: "boolean"
  },
  {
    prompt: "3. What symbol is used for single-line comments?",
    answer: "//"
  },
  {
    prompt: "4. What method converts a string to lowercase?",
    answer: "tolowercase()"
  },
  {
    prompt: "5. Which loop runs at least once even if the condition is false?",
    answer: "do while"
  }
];

do {
  score = 0;
  console.log(`\n=== Welcome ${playerName}! Let's start your JavaScript Quiz ===\n`);

  for (let i = 0; i < questions.length; i++) {
    let userAnswer = prompt(questions[i].prompt);

    if (userAnswer.toLowerCase() === questions[i].answer.toLowerCase()) {
      console.log(`✅ Correct!`);
      score++;
    } else {
      console.log(`❌ Incorrect. The correct answer is "${questions[i].answer}".`);
    }
  }

  console.log(`\nQuiz Completed, ${playerName}!`);
  console.log(`Your total score: ${score}/${totalQuestions}`);

  if (score >= 3) {
    console.log("🎉 Great job! You passed the quiz!");
  } else {
    console.log("😢 You didn't reach the pass mark. Try again!");
  }

  wantsToReplay = confirm("Do you want to retake the quiz?");
  
} while (wantsToReplay);

console.log("\nThank you for playing the JavaScript Quiz App! 🧠");