let userChoice = prompt('Choose rock, paper, or scissors:');
if (userChoice === null) {
  alert('Game cancelled.');
} else {
  userChoice = userChoice.toLowerCase().trim();

  if (
    userChoice !== 'rock' &&
    userChoice !== 'paper' &&
    userChoice !== 'scissors'
  ) {
    alert('Invalid choice. Please refresh and type rock, paper, or scissors.');
  } else {
    let compNum = Math.floor(Math.random() * 3);

    let computerChoice = '';
    if (compNum === 0) {
      computerChoice = 'rock';
    } else if (compNum === 1) {
      computerChoice = 'paper';
    } else {
      computerChoice = 'scissors';
    }

    let message =
      'You chose: ' +
      userChoice +
      '\nComputer chose: ' +
      computerChoice +
      '\n\n';

    if (userChoice === computerChoice) {
      message += "It's a tie!";
    } else if (
      (userChoice === 'rock' && computerChoice === 'scissors') ||
      (userChoice === 'paper' && computerChoice === 'rock') ||
      (userChoice === 'scissors' && computerChoice === 'paper')
    ) {
      message += 'You win!';
    } else {
      message += 'Computer wins!';
    }

    alert(message);
  }
}
