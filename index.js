import { select } from "@inquirer/prompts";
import chalk from "chalk";

const questions = [
  {
    question: "What is the capital of France?",
    choices: ["Berlin", "Madrid", "Paris", "Rome"],
    answer: "Paris"
  },
  {
    question: "Which planet is known as the Red Planet?",
    choices: ["Earth", "Mars", "Jupiter", "Venus"],
    answer: "Mars"
  },
 {
    question: "What is the color of the sky during the day?",
    choices: ["Blue", "Green", "Purple", "Black"],
    answer: "Blue"
  },
  {
    question: "Which insect has eight legs?",
    choices: ["Octopus", "Spider", "Ladybug", "Cricket"],
    answer: "Spider"
  }
];

const gameState = {
    score: 0,
    total: questions.length,
    answers: []
};

function askWithTimeout(question, timeLimitMs) {
  return Promise.race([
    select({
      message: question.question,
      choices: question.choices.map((choice) => ({ name: choice, value: choice }))
    }),
    new Promise((resolve) => {
      setTimeout(() => resolve("TIME_UP"), timeLimitMs);
    })
  ]);
}

async function askQuestion(question, index) {
  console.log(chalk.blue(`\nQuestion ${index + 1}: ${question.question}`));

  const userAnswer = await askWithTimeout(question, 10000); // 10 seconds per question

  if (userAnswer === "TIME_UP") {
    console.log(chalk.red("Time's up! No answer recorded."));
    gameState.answers.push({ question: question.question, userAnswer: null, correct: false });
    return;
  }

  const isCorrect = userAnswer === question.answer;

  if (isCorrect) {
    console.log(chalk.green("Correct!"));
    gameState.score++;
  } else {
    console.log(chalk.red(`Incorrect. The correct answer was: ${question.answer}`));
  }

  gameState.answers.push({ question: question.question, userAnswer, correct: isCorrect });
}

async function startGame() {
  console.log(chalk.yellow("Welcome to the Trivia Game! You have 10 seconds per question.\n"));

  for (let i = 0; i < questions.length; i++) {
    await askQuestion(questions[i], i);
  }

  showResults();
}
function showResults() {
  console.log(chalk.yellow("\n--- Game Over ---"));
  console.log(chalk.blue(`Final Score: ${gameState.score} / ${gameState.total}`));

  const missedQuestions = gameState.answers.filter((entry) => !entry.correct);

  if (missedQuestions.length > 0) {
    console.log(chalk.red("\nQuestions you missed:"));
    missedQuestions.forEach((entry) => {
      console.log(chalk.red(`- ${entry.question}`));
    });
  } else {
    console.log(chalk.green("\nPerfect score! Great job!"));
  }
}
 startGame();