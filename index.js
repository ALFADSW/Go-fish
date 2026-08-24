function sortingCards(a, b) {
  if (a.book < b.book) {
    return -1;
  }
  return 0;
}
let players = [];
let deck = [];
let books = [];
let playerNum = 0;
let deckDisplay;
let currentPlayerNumber;

function displayingStartMenu() {
  document.getElementById("mainMenu").style.display = "none";
  document.getElementById("choosePlayers").style.display = "block";
}
function backtoMenu(element) {
  element.parentNode.style.display = "none";
  document.getElementById("rulesSection").style.display = "none";
  document.getElementById("mainMenu").style.display = "flex";
}
//Function to receive data from the HTML
function startGame() {
  document.getElementById("choosePlayers").style.display = "block";
  //Declaring variables
  players = [];
  deck = [];
  books = [];
  playerNum = 0;
  deckDisplay = null;
  currentPlayerNumber = null;
  playerNum = document.getElementById("playerCount").value;
  console.log(playerNum);
  document.getElementById("choosePlayers").style.display = "none";
  prepatingGame(playerNum);
  currentPlayerNumber = Math.floor(players.length * Math.random());
  console.log(currentPlayerNumber);
  console.log(players[currentPlayerNumber]);
  displayCurrentPlayersData(currentPlayerNumber);
}

function rulesDisplay() {
  document.getElementById("mainMenu").style.display = "none";
  document.getElementById("rulesSection").style.display = "block";
}
//Updating the deck display
function deckDisplayUpdate() {
  deckDisplay = document.getElementById("deck");
  deckDisplay.innerHTML = deck.length;
}
//Starting the new game
function prepatingGame(numPlayers) {
  //Assigning all players
  players = [];
  for (let i = 0; i < numPlayers; i++) {
    players.push({
      name: players.length + 1,
      stand: false,
      books: 0,
      cards: [],
    });
    document.getElementById("sectionForPlayers").innerHTML +=
      `<p class="player" id="player${i + 1}">Player ${i + 1}</p>`;
    document.getElementById("currentScore").innerHTML +=
      `<p>Player ${i + 1}:<div class="playerScore" id="playerScore${i + 1}">0</div></p>`;
  }
  // Updating the deck
  deck = [
    { book: "2", suit: "C" },
    { book: "2", suit: "S" },
    { book: "2", suit: "D" },
    { book: "2", suit: "H" },
    { book: "3", suit: "C" },
    { book: "3", suit: "S" },
    { book: "3", suit: "D" },
    { book: "3", suit: "H" },
    { book: "4", suit: "C" },
    { book: "4", suit: "S" },
    { book: "4", suit: "D" },
    { book: "4", suit: "H" },
    { book: "5", suit: "C" },
    { book: "5", suit: "S" },
    { book: "5", suit: "D" },
    { book: "5", suit: "H" },
    { book: "6", suit: "C" },
    { book: "6", suit: "S" },
    { book: "6", suit: "D" },
    { book: "6", suit: "H" },
    { book: "7", suit: "C" },
    { book: "7", suit: "S" },
    { book: "7", suit: "D" },
    { book: "7", suit: "H" },
    { book: "8", suit: "C" },
    { book: "8", suit: "S" },
    { book: "8", suit: "D" },
    { book: "8", suit: "H" },
    { book: "9", suit: "C" },
    { book: "9", suit: "S" },
    { book: "9", suit: "D" },
    { book: "9", suit: "H" },
    { book: "10", suit: "C" },
    { book: "10", suit: "S" },
    { book: "10", suit: "D" },
    { book: "10", suit: "H" },
    { book: "J", suit: "C" },
    { book: "J", suit: "S" },
    { book: "J", suit: "D" },
    { book: "J", suit: "H" },
    { book: "Q", suit: "C" },
    { book: "Q", suit: "S" },
    { book: "Q", suit: "D" },
    { book: "Q", suit: "H" },
    { book: "K", suit: "C" },
    { book: "K", suit: "S" },
    { book: "K", suit: "D" },
    { book: "K", suit: "H" },
    { book: "A", suit: "C" },
    { book: "A", suit: "S" },
    { book: "A", suit: "D" },
    { book: "A", suit: "H" },
  ];
  books = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];
  //Giving each players cards
  let numCards = numPlayers < 4 ? 7 : 5;
  players.forEach((player) => {
    let j;
    for (j = 1; j <= numCards; j++) {
      drawCard(player);
    }
    player.cards.sort(sortingCards);
  });
  document.getElementById("mainBoard").style.display = "flex";
  console.log(players);
}

// Drawing card
function drawCard(player) {
  if (deck.length != 0) {
    selectedCardIndex = Math.floor(deck.length * Math.random());
    player.cards.push(deck[selectedCardIndex]);
    checkForBooks(player);
    deck.splice(selectedCardIndex, 1);
    deckDisplayUpdate();
    return true;
  } else {
    return false;
  }
}
// go fish
function goFish(fisher, book) {
  console.log("Go Fish");
  if (drawCard(fisher)) {
    let currentPlayersCardBook = fisher.cards[fisher.cards.length - 1].book;
    console.log(currentPlayersCardBook, book);
    fisher.cards.sort(sortingCards);
    console.log(fisher.cards);
    if (currentPlayersCardBook == book) return true;
    else return false;
  }
}

// Displaying the current players data
function displayCurrentPlayersData(currentPlayer) {
  document.getElementById(`player${currentPlayer + 1}`).innerHTML +=
    `<p>Select Player:<select id="selectPlayer" class="select-arrow">${players
      .map((player) => {
        if (player.name != players[currentPlayer].name) {
          if (player.stand == false)
            return ` <option value="${player.name}">${player.name}</option>`;
        }
      })
      .join(
        "",
      )}</select></p><p>Select Rank:<select id="selectBook" class="select-arrow">${books.map((book) => `<option value="${book}">${book}</option>`).join("")}</select></p>${players[currentPlayer].cards.map((card) => `<span style="margin: 0 1px">${card.book}${card.suit}</span>`).join("")}<input
        type="submit"
        value="Pick"
        onclick="turnMove()"
        id="pickButton"/>`;
}

// Function to handle the turn move
function turnMove() {
  let selectedPlayer = document.getElementById("selectPlayer").value;
  let selectedBook = document.getElementById("selectBook").value;
  selectedPlayerIndex = players.findIndex(
    (player) => player.name == selectedPlayer,
  );
  console.log(
    `Player ${currentPlayerNumber + 1} is fishing for ${selectedBook} from Player ${selectedPlayerIndex + 1}`,
  );
  document.getElementById(`player${currentPlayerNumber + 1}`).innerHTML =
    `Player ${currentPlayerNumber + 1}`;
  if (
    fishing(
      players[currentPlayerNumber],
      players[selectedPlayerIndex],
      selectedBook,
    )
  ) {
    console.log("Successful Fishing");
    currentPlayerNumber = selectNextPlayer(currentPlayerNumber);
  } else {
    document.getElementById(`player${selectedPlayerIndex + 1}`).innerHTML +=
      "Go Fish";
    setTimeout(() => {
      document.getElementById(`player${selectedPlayerIndex + 1}`).innerHTML =
        `Player ${selectedPlayerIndex + 1}`;
      if (goFish(players[currentPlayerNumber], selectedBook) == true) {
        displayCurrentPlayersData(currentPlayerNumber);
      } else {
        console.log("Next Player");
        currentPlayerNumber = selectNextPlayer(
          (currentPlayerNumber + 1) % players.length,
        );
      }
    }, 1500);
  }
}

function selectNextPlayer(playerIndex) {
  if (books.length != 0) {
    let foundNextPlayer = false;
    while (!foundNextPlayer) {
      if (
        checkPlayerCards(players[playerIndex]) ||
        players[playerIndex].stand == false
      ) {
        foundNextPlayer = true;
        console.log(`Next player is  ${players[playerIndex].name}`);
        displayCurrentPlayersData(playerIndex);
        return playerIndex;
      } else playerIndex = (playerIndex + 1) % players.length;
    }
  }
}

// Function to handle fishing
function fishing(fisher, selectedPlayer, Book) {
  let successfullFishing = false;
  let index = 0;
  while (index < selectedPlayer.cards.length) {
    let card = selectedPlayer.cards[index];
    console.log(card.book, Book);
    if (card.book === Book) {
      console.log(`Found ${Book} in player ${selectedPlayer.name}'s hand.`);
      // Remove the card from the player's hand
      selectedPlayer.cards.splice(index, 1);
      checkPlayerCards(selectedPlayer);
      fisher.cards.push(card);
      fisher.cards.sort(sortingCards);
      console.log(fisher, selectedPlayer);
      index = 0;
      successfullFishing = true;
      checkForBooks(fisher);
    } else {
      index++;
    }
  }
  return successfullFishing;
}

// Function to check if the player has cards and draw new ones if necessary
function checkPlayerCards(player) {
  if (player.cards.length == 0 && deck.length != 0) {
    console.log("Player has no cards, drawing 5 new cards.");
    for (let i = 0; i < 5; i++) {
      drawCard(player);
    }
    player.cards.sort(sortingCards);
  } else if (player.cards.length == 0 && deck.length == 0) {
    console.log("Player has no cards and the deck is empty, standing.");
    player.stand = true;
    return false;
  }
  return true;
}

// Function to check for books in the player's hand
function checkForBooks(player) {
  playersCollectionOfCarBooks = new Set(player.cards.map((card) => card.book));
  let currentBooks = Array.from(playersCollectionOfCarBooks);
  for (let i = 0; i < playersCollectionOfCarBooks.size; i++) {
    let currentBook = currentBooks[i];
    let count = player.cards.filter((card) => card.book === currentBook).length;
    if (count == 4) {
      player.books += 1;
      books = books.filter((book) => book != currentBook);
      player.cards = player.cards.filter((card) => card.book != currentBook);
      document.getElementById(`playerScore${player.name}`).innerHTML =
        player.books;
      checkPlayerCards(player);
    }
    if (books.length == 0) {
      let finalScoreBoard = document.getElementById("finalScore");
      document.getElementById("mainBoard").style.display = "none";
      players.sort((a, b) => b.books - a.books);
      if (players[0].books == players[1].books) {
        finalScoreBoard.innerHTML = `<h1>Game Over</h1><p>It's a tie!</p>`;
      } else {
        finalScoreBoard.innerHTML = `<h1>Game Over</h1><p>Player ${players[0].name} wins with ${players[0].books} books!</p>`;
      }
      finalScoreBoard.innerHTML += `<div id="otherScoreDetails">More details:</div>${players.map((player) => `<p>Player ${player.name}: ${player.books} books</p>`).join("")}`;
    }
  }
}
