var secretNumber = 0;
var attempts = 0;
var currentGameAttempts = [];

function startGame() {
    secretNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    currentGameAttempts = [];

    document.getElementById('startSection').classList.add('hidden');
    document.getElementById('gameSection').classList.remove('hidden');
    document.getElementById('restartButton').classList.add('hidden');
    document.getElementById('message').textContent = '';
    document.getElementById('guessInput').value = '';
    document.getElementById('guessInput').focus();

}

function makeGuess(event) {
    event.preventDefault();

    var input = document.getElementById('guessInput');
    var guess = parseInt(input.value);

    if (isNaN(guess) || guess < 1 || guess > 100) {
        document.getElementById('message').textContent = ' čísla mezi 1 a 100';
        return;
    }


    attempts = attempts + 1;
    currentGameAttempts.push(guess);

    var messageElement = document.getElementById('message');

    if (guess < secretNumber) {
        messageElement.textContent = 'Moc nízko!';
        messageElement.style.color = 'blue';
    } else if (guess > secretNumber) {
        messageElement.textContent = 'Moc vysoko!';
        messageElement.style.color = 'red';
    } else {
        messageElement.textContent = 'Gratuluji! Uhodl jsi číslo ' + secretNumber + ' na ' + attempts + ' pokusu!';
        messageElement.style.color = 'green';
        document.getElementById('restartButton').classList.remove('hidden');
        document.getElementById('guessForm').classList.add('hidden');

        saveGameToHistory();
    }

    input.value = '';
    input.focus();
}

function saveGameToHistory() {
    var history = localStorage.getItem('gameHistory');
    var historyArray = [];

    if (history) {
        historyArray = JSON.parse(history);
    }

    var gameRecord = {
        secretNumber: secretNumber,
        attempts: attempts,
        guesses: currentGameAttempts

    };

    historyArray.push(gameRecord);
    localStorage.setItem('gameHistory', JSON.stringify(historyArray));

    displayHistory();
}

function displayHistory() {
    var history = localStorage.getItem('gameHistory');
    var historyList = document.getElementById('historyList');



    var historyArray = JSON.parse(history);
    var html = '';

    for (var i = historyArray.length - 1; i >= 0; i = i - 1) {
        var game = historyArray[i];
        html = html + '<div class="history-item">';
        html = html + '<strong>Hra Č.' + (i + 1) + '</strong> <br>';
        html = html + 'Tajné číslo: ' + game.secretNumber + '<br>';
        html = html + 'Pokusy: ' + game.attempts + '<br>';
        html = html + '<div class="attempts">tipy: ' + game.guesses.join(', ') + '</div>';
        html = html + '</div>';
    }

    historyList.innerHTML = html;
}

function restartGame() {
    document.getElementById('gameSection').classList.add('hidden');
    document.getElementById('startSection').classList.remove('hidden');
    document.getElementById('guessForm').classList.remove('hidden');
}

displayHistory();