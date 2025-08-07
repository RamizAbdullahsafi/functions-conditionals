function showOnPage(message) {
  const appDiv = document.getElementById('app');
  appDiv.innerHTML += `<p>${message}</p>`;
}

/*
1)
Declare a function called theCoders that takes a driver and a navigator as arguments and prints out "The awesome coders for today is the driver Jennie and the navigator Alfons"
*/
const theCoders = (driver, navigator) => {
  showOnPage(
    `The awesome coders for today is the driver ${driver} and the navigator ${navigator}`
  );
};
theCoders("Jennie", "Alfons");

/*
2)
Pass in only ONE name when you call the function and see what happens.
*/
theCoders("Jennie"); // navigator will be undefined

/*
3)
Check which name is the longest
*/
function checkLongestName(driver, navigator) {
  if (driver.length > navigator.length) {
    showOnPage("The driver has the longest name.");
  } else if (navigator.length > driver.length) {
    showOnPage("The navigator has the longest name.");
  } else {
    showOnPage("The driver and the navigator has equally long names");
  }
  showOnPage(`Driver's name: ${driver}`);
  showOnPage(`Navigator's name: ${navigator}`);
  showOnPage(`Driver's name length: ${driver.length}`);
  showOnPage(`Navigator's name length: ${navigator.length}`);
}
checkLongestName("Jennie", "Alfons");

/*
4)
Prompt user for age and show result on page
*/
function askUserAge() {
  let userAge = prompt('How old are you?');
  userAge = Number(userAge);

  let message;
  if (userAge < 18) {
    message = "You're a teenager! Enjoy your youth.";
  } else if (userAge === 23) {
    message = "23! Younger than Zlatan.";
  } else if (userAge === 33) {
    message = "Wow you are 33! That's young!";
  } else if (userAge > 60) {
    message = "Age is just a number. Stay awesome!";
  } else {
    message = `You are ${userAge} years old!`;
  }
  showOnPage(message);
}
askUserAge();

/*
5)
Math question, show result on page
*/
function calculationTest() {
  const question = "What is 5 + 6?";
  const correctAnswer = 11;
  const userAnswer = Number(prompt(question));
  if (userAnswer === correctAnswer) {
    showOnPage("Yay! Correct");
  } else {
    showOnPage(`Noooo, the answer is ${correctAnswer}`);
  }
}
calculationTest();

/*
6) BONUS
Random calculation, show result on page
*/
function randomCalculationTest() {
  const num1 = Math.floor(Math.random() * 11); // 0-10
  const num2 = Math.floor(Math.random() * 11); // 0-10
  const operators = ["+", "-", "*", "/"];
  const operator = operators[Math.floor(Math.random() * operators.length)];

  let question = `What is ${num1} ${operator} ${num2}?`;
  let correctAnswer;

  switch (operator) {
    case "+":
      correctAnswer = num1 + num2;
      break;
    case "-":
      correctAnswer = num1 - num2;
      break;
    case "*":
      correctAnswer = num1 * num2;
      break;
    case "/":
      correctAnswer = num2 !== 0 ? Number((num1 / num2).toFixed(2)) : "undefined";
      break;
  }

  let userAnswer;
  if (operator === "/" && num2 === 0) {
    showOnPage(`${question} (Cannot divide by zero)`);
    return;
  } else {
    userAnswer = Number(prompt(question));
  }

  showOnPage(`Question: ${question}`);
  showOnPage(`Your answer: ${userAnswer}`);
  showOnPage(`Correct answer: ${correctAnswer}`);

  if (userAnswer === correctAnswer) {
    showOnPage("Yay! Correct");
  } else {
    showOnPage(`Noooo, the answer is ${correctAnswer}`);
  }
}
randomCalculationTest();