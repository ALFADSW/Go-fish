//Declaring variables
let players = [];
let deck = [];
let books = [];
let playerNum = 0;
let deckDisplay;
//Function to receive data from the HTML
function receiveDataPlayerNum() {
  playerNum = document.getElementById("playerCount").value;
  console.log(playerNum);
  document.getElementById("choosePlayers").style.display = "none";
  game(playerNum);
}
function deckDisplayUpdate() {
  console.log(deck.length);
  // console.log(deckDisplay.innerHTML);
  deckDisplay = document.getElementById("deck");
  deckDisplay.innerHTML = deck.length;
}
//Starting the new game
function startGame(numPlayers) {
  //Assigning all players
  players = [];
  for (let i = 0; i < numPlayers; i++) {
    players.push({ name: players.length, stand: false, books: 0, cards: [] });
    document.getElementById("mainBoard").innerHTML +=
      `<div class="player" id="player${i + 1}">Player ${i + 1}</div>`;
  }
  // Updating the deck
  deck = [
    "2 C",
    "2 S",
    "2 D",
    "2 H",
    "3 C",
    "3 S",
    "3 D",
    "3 H",
    "4 C",
    "4 S",
    "4 D",
    "4 H",
    "5 C",
    "5 S",
    "5 D",
    "5 H",
    "6 C",
    "6 S",
    "6 D",
    "6 H",
    "7 C",
    "7 S",
    "7 D",
    "7 H",
    "8 C",
    "8 S",
    "8 D",
    "8 H",
    "9 C",
    "9 S",
    "9 D",
    "9 H",
    "10 C",
    "10 S",
    "10 D",
    "10 H",
    "J C",
    "J S",
    "J D",
    "J H",
    "Q C",
    "Q S",
    "Q D",
    "Q H",
    "K C",
    "K S",
    "K D",
    "K H",
    "A C",
    "A S",
    "A D",
    "A H",
  ];
  books = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];
  //Giving each players cards
  let numCards = numPlayers < 4 ? 7 : 5;
  players.forEach((player) => {
    let j;
    for (j = 1; j <= numCards; j++) {
      drawCard(player);
    }
    player.cards.sort();
  });
  document.getElementById("mainBoard").style.display = "block";
  console.log(players);
}

// Drawing card
function drawCard(player) {
  if (deck.length != 0) {
    selectedCardIndex = Math.floor(deck.length * Math.random());
    player.cards.push(deck[selectedCardIndex]);
    deck.splice(selectedCardIndex, 1);
  } else {
    return false;
  }
  deckDisplayUpdate();
}
// go fish
function goFish(player, book) {
  console.log("Go Fish");
  drawCard(player);
  let currentPlayersCardBook = player.cards[player.cards.length - 1].split(" ");
  if (currentPlayersCardBook[0] == book) return true;
  else return false;
}
function fishing(player, book) {
  let count = 0;
  let stop = false;
  for (let k = 0; k < player.cards.length; k++) {}
}

function game(playerNum) {
  startGame(playerNum);
  let currentPlayer = Math.floor((players.length - 1) * Math.random());
  console.log(currentPlayer);
  console.log(players[currentPlayer]);
  while (books != 0) {
    if (players[currentPlayer].cards && deck) {
      console.log("true");
      document.getElementById(`player${currentPlayer + 1}`).innerHTML +=
        `<select id="selectPLayer">Select Player${players
          .map((player) => {
            return `<option value="${player.name}">${player.name}</option>`;
          })
          .join(
            "",
          )}</select><select id="selectBook">Select Book${books.map((book) => `<option value="${book}">${book}</option>`).join("")}</select>${players[currentPlayer].cards}<input
        type="submit"
        value="Pick"
        id="pickButton"/>`;
      break;
      // await console.log(getDataAboutTheTurn());
      // fishing(players[currentPlayer], selectedPlayer, selectedBook);
    }
  }
}
async function getDataAboutTheTurn() {
  selectedPlayer = document.getElementById("selectPlayer").value;
  selectedBook = document.getElementById("selectBook").value;
}

async function fishing(player, selectedPlayer, selectedBook) {}
// console.log(goFish(players[0], "2"));
// if
