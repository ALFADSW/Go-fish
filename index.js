function sortingCards(property, direction) {
  return (a, b) => {
    let result;
    if (property == "book") {
      result = rankOrder[a.book] - rankOrder[b.book];
    } else {
      result = a[property].localeCompare(b[property]);
    }
    return direction == "desc" ? -result : result;
  };
}

let players = [];
let deck = [];
let books = [];
let playerNum = 0;
let deckDisplay;
let currentPlayerNumber;
const mainBoard = document.getElementById("mainBoard");
const sectionForPlayers = document.getElementById("sectionForPlayers");
let playersBlocks;
const rankOrder = {
  2: 2,
  3: 3,
  4: 4,
  5: 5,
  6: 6,
  7: 7,
  8: 8,
  9: 9,
  10: 10,
  J: 11,
  Q: 12,
  K: 13,
  A: 14,
};
let gameBegan = false;

function displayingStartMenu() {
  document.getElementById("mainMenu").style.display = "none";
  document.getElementById("choosePlayers").style.display = "block";
  console.log(document.getElementsByClassName("playerName").length);
}
//returning to the main menu
function backtoMenu(element) {
  element.parentNode.style.display = "none";
  document.getElementById("mainMenu").style.display = "flex";
}
//manipulating the player count
//adding player
function addPlayer() {
  const playerCountDiv = document.getElementById("playerCount");
  if (document.getElementsByClassName("playerName").length <= 9) {
    playerCountDiv.innerHTML += `<div class="inputRow">
    <input class="playerName" type="text" placeholder="Enter the name" />
    <button id="removePlayer" onclick="removePlayer()">Remove</button>
  </div>`;
  } else {
    document.getElementById("errorArea").innerHTML =
      "Maximum number of players reached (10).";
  }
}
//removing player
function removePlayer() {
  event.target.closest(".inputRow").remove();
}

//Function to receive data from the HTML
function startGame() {
  gameBegan = true;
  //Declaring variables
  players = [];
  deck = [];
  books = [];
  deckDisplay = null;
  currentPlayerNumber = null;
  playerNum = document.getElementsByClassName("playerName").length;
  prepatingGame(playerNum);
  document.getElementById("choosePlayers").style.display = "none";
  document.querySelectorAll(".playerName").forEach((input, index) => {
    console.log(input.value);
    players[index].name = input.value || `Player ${index + 1}`;
  });
  arrangePlayers();
  window.addEventListener("resize", arrangePlayers);
  currentPlayerNumber = Math.floor(players.length * Math.random());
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
function arrangePlayers() {
  if (gameBegan == true) {
    console.log(sectionForPlayers.clientWidth, sectionForPlayers.clientHeight);
    const radius =
      Math.min(sectionForPlayers.clientWidth, sectionForPlayers.clientHeight) /
      2;
    const angle = (Math.PI * 2) / players.length;
    console.log(`Radius: ${radius}, Angle: ${angle}`);
    playersBlocks.forEach((playerBlock, index) => {
      const x = radius + radius * Math.sin(angle * (players.length - index));
      const y = radius + radius * Math.cos(angle * (players.length - index));
      const halfWidth = playerBlock.offsetWidth / 2;
      const halfHeight = playerBlock.offsetHeight / 2;
      const deckArea = document.getElementById("deckArea");
      console.log(deckArea);
      const halfDeckWidth = deckArea.offsetWidth / 2;
      const halfDeckHeight = deckArea.offsetHeight / 2;

      // The circumference point is the block's center, not its top-left corner.
      console.log(`Player ${index + 1} position: (${x}, ${y})`);
      playerBlock.style.left = `${x - halfWidth}px`;
      playerBlock.style.top = `${y - halfHeight}px`;
      deckArea.style.left = `${radius - halfDeckWidth}px`;
      deckArea.style.top = `${radius - halfDeckHeight}px`;
    });
  }
}
//Starting the new game
function prepatingGame(numPlayers) {
  //Assigning all players
  players = [];
  for (let i = 0; i < numPlayers; i++) {
    players.push({
      name:
        document.querySelectorAll(".playerName")[i].value || `Player ${i + 1}`,
      stand: false,
      books: 0,
      cards: [],
      cardsOrder: "asc",
      property: "book",
    });
    document.getElementById("sectionForPlayers").innerHTML +=
      `<p class="player" id="player${i + 1}">${players[i].name}</p>`;
    document.getElementById("currentScore").innerHTML +=
      `<p>${players[i].name}:<div class="playerScore" id="playerScore${i + 1}">0</div></p>`;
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
    player.cards.sort(sortingCards("book", "asc"));
  });
  mainBoard.style.display = "flex";
  playersBlocks = document.querySelectorAll(".player");

  console.log(players);
}

//Sorting Hand
function sortingHand(player) {
  let property = document.getElementById("property").value;
  let order = document.getElementById("order").value;
  player.cards.sort(sortingCards(property, order));
  document.getElementById("Cards").innerHTML ==
    `${players[currentPlayer].cards.map((card) => `<span style="margin: 0 1px">${card.book}${card.suit}</span>`).join("")}`;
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
async function goFish(fisher, book) {
  console.log("Go Fish");
  if (drawCard(fisher)) {
    let currentPlayersCardBook = fisher.cards[fisher.cards.length - 1].book;
    let addedCard = fisher.cards.slice(-1)[0];
    console.log(addedCard);
    console.log(addedCard.book);
    console.log(`Added card: ${addedCard.book}${addedCard.suit}`);
    fisher.cards.sort(sortingCards(fisher.property, fisher.cardsOrder));
    console.log(fisher.cards);
    if (currentPlayersCardBook == book) {
      document.getElementById(
        `player${players.indexOf(fisher) + 1}`,
      ).innerHTML +=
        `Lucky fishing, added cards: ${addedCard.book}${addedCard.suit}`;
      await new Promise((resolve) => setTimeout(resolve, 3000));
      document.getElementById(
        `player${players.indexOf(fisher) + 1}`,
      ).innerHTML = `${fisher.name}`;
      console.log(
        document.getElementById(`player${players.indexOf(fisher) + 1}`)
          .innerHTML,
      );
      return true;
    } else return false;
  }
} //Order of cards
function orderOfCards(order, playerIndex) {
  document.getElementById(`player${currentPlayerNumber + 1}`).innerHTML =
    `$${players[playerIndex].name}`;
  let player = players[playerIndex];
  player.cards.sort(sortingCards(player.property, order));
  player.cardsOrder = player.cardsOrder === "asc" ? "desc" : "asc";
  displayCurrentPlayersData(playerIndex);
}

//Sorting the property of cards
function propertyOfCards(property, playerIndex) {
  document.getElementById(`player${currentPlayerNumber + 1}`).innerHTML =
    `$${players[playerIndex].name}`;
  let player = players[playerIndex];
  player.property = property;
  player.cards.sort(sortingCards(property, player.cardsOrder));
  player.property = player.property === "book" ? "suit" : "book";
  displayCurrentPlayersData(playerIndex);
}

// Displaying the current players data
function displayCurrentPlayersData(currentPlayer) {
  document.getElementById(`player${currentPlayer + 1}`).innerHTML += `${
    players[currentPlayer].cardsOrder === "desc"
      ? `<div id="order" onclick="orderOfCards('asc', ${currentPlayer})">↓</div>`
      : `<div id="order" value="desc" onclick="orderOfCards('desc', ${currentPlayer})">↑</div>`
  } ${players[currentPlayer].property === "book" ? `<div id="property" onclick="propertyOfCards('book', ${currentPlayer})">Book</div>` : `<div id="property" onclick="propertyOfCards('suit', ${currentPlayer})">Suit</div>`}<p>Select Player:<select id="selectPlayer" class="select-arrow">${players
    .map((player) => {
      if (player.name != players[currentPlayer].name) {
        if (player.stand == false)
          return ` <option value="${player.name}">${player.name}</option>`;
      }
    })
    .join(
      "",
    )}</select></p><p>Select Rank:<select id="selectBook" class="select-arrow">${books.map((book) => `<option value="${book}">${book}</option>`).join("")}</select></p><div id='cards'>${players[currentPlayer].cards.map((card) => `<span style="margin: 0 1px">${card.book}${card.suit}</span>`).join("")}</div>
      
      <input
        type="submit"
        value="Pick"
        onclick="turnMove()"
        id="pickButton"/>`;
}

// Function to handle the turn move
async function turnMove() {
  let selectedPlayer = document.getElementById("selectPlayer").value;
  let selectedBook = document.getElementById("selectBook").value;
  selectedPlayerIndex = players.findIndex(
    (player) => player.name == selectedPlayer,
  );

  document.getElementById(`player${currentPlayerNumber + 1}`).innerHTML =
    `${players[currentPlayerNumber].name}`;
  if (
    await fishing(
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
    setTimeout(async () => {
      document.getElementById(`player${selectedPlayerIndex + 1}`).innerHTML =
        `${players[selectedPlayerIndex].name}`;
      if ((await goFish(players[currentPlayerNumber], selectedBook)) == true) {
        displayCurrentPlayersData(currentPlayerNumber);
      } else {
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
async function fishing(fisher, selectedPlayer, Book) {
  let successfullFishing = false;
  fisherNum = players.indexOf(fisher) + 1;
  let index = 0;
  let count = 0;
  while (index < selectedPlayer.cards.length) {
    let card = selectedPlayer.cards[index];
    if (card.book === Book) {
      // Remove the card from the player's hand
      selectedPlayer.cards.splice(index, 1);
      adjustingStandAttribute(selectedPlayer);
      fisher.cards.push(card);
      count++;
      console.log(fisher, selectedPlayer);
      index = 0;
      successfullFishing = true;
      checkForBooks(fisher);
    } else {
      index++;
    }
  }
  if (successfullFishing) {
    document.getElementById(`player${fisherNum}`).innerHTML +=
      `Succesfull fishing. Added cards: ${fisher.cards.slice(-count).map((card) => `${card.book} ${card.suit}`)}`;
    await new Promise((resolve) => setTimeout(resolve, 3000));
    document.getElementById(`player${fisherNum}`).innerHTML =
      `${players[fisherNum - 1].name}`;
    fisher.cards.sort(sortingCards(fisher.property, fisher.cardsOrder));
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
    player.cards.sort(sortingCards(player.property, player.cardsOrder));
  } else if (player.cards.length == 0 && deck.length == 0) {
    adjustingStandAttribute(player);
    return false;
  }
  return true;
}

function adjustingStandAttribute(player) {
  if (player.cards.length == 0 && deck.length == 0) {
    console.log("Player has no cards and the deck is empty, standing.");
    player.stand = true;
  }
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
      document.getElementById(
        `playerScore${players.indexOf(player)}`,
      ).innerHTML = player.books;
      checkPlayerCards(player);
    }
    if (books.length == 0) {
      let finalScoreBoard = document.getElementById("finalScore");
      mainBoard.style.display = "none";
      finalScoreBoard.parentNode.style.display = "block";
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
console.log("Check");
