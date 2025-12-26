let randomNumber = parseInt(Math.random() * 100 + 1);

const submit     = document.querySelector('.guessSubmit');
const userInput  = document.querySelector('#guessField');
const guessSlot  = document.querySelector('.guesses');
const remaining  = document.querySelector('.lastResult');
const lowOrHi    = document.querySelector('.lowOrHi');
const startOver  = document.querySelector('.resultParas');

const p = document.createElement('p');

let prevGuess  = [];
let guessCount = 1;
let playGame   = true;

// Start listening
if (playGame) {
  submit.addEventListener('click', function (e) {
    e.preventDefault();
    const guess = parseInt(userInput.value);
    validateGuess(guess);
  });
}

function validateGuess(guess) {
  if (isNaN(guess) || guess < 1 || guess > 100) {
    alert('Please enter a valid number between 1 and 100');
    return;
  }

  prevGuess.push(guess);

  if (guessCount === 11) {
    displayGuess(guess);
    displayMessage(`Game Over! The number was ${randomNumber}`);
    endGame();
  } else {
    displayGuess(guess);
    checkGuess(guess);
  }
}

function checkGuess(guess) {
  if (guess === randomNumber) {
    displayMessage('🎉 Congratulations! You got it right!');
    endGame();
  } else if (guess < randomNumber) {
    displayMessage('📉 Your guess is too low!');
  } else {
    displayMessage('📈 Your guess is too high!');
  }
}

function displayGuess(guess) {
  userInput.value = '';
  guessSlot.innerHTML += ` ${guess},  `;
  guessCount++;
  remaining.textContent = `${11 - guessCount}`; // only number
}

function displayMessage(message) {
  lowOrHi.innerHTML = `<h2>${message}</h2>`;
}

function endGame() {
  userInput.value = '';
  userInput.setAttribute('disabled', '');
  p.innerHTML = `<button id="newGame">Start New Game</button>`;
  startOver.appendChild(p);
  playGame = false;
  newGame();
}

function newGame() {
  const newGameButton = document.querySelector('#newGame');
  newGameButton.addEventListener('click', function () {
    randomNumber = parseInt(Math.random() * 100 + 1);
    prevGuess = [];
    guessCount = 1;
    guessSlot.innerHTML = '';
    remaining.textContent = `${11 - guessCount}`;
    userInput.removeAttribute('disabled');
    startOver.removeChild(p);
    lowOrHi.innerHTML = '';
    playGame = true;
  });
}
