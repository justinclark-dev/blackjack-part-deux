    // Variables
    let deck = [];
    let playerHand = [];
    let dealerHand = [];
    //Could've added the data in another sheet
    const suits = ['♠', '♥', '♦', '♣'];
    const values = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
    //--------------------------------------------
    const startBtn = document.getElementById('start');
    const hitBtn = document.getElementById('hit');
    const standBtn = document.getElementById('stand');
    const playerDiv = document.getElementById('player-hand');
    const playerCardsDiv = document.getElementById('player-cards');
    const playerScore = document.getElementById('player-score');
    const dealerDiv = document.getElementById('dealer-hand');
    const dealerCardsDiv = document.getElementById('dealer-cards');
    const dealerScore = document.getElementById('dealer-score');
    const statusDiv = document.getElementById('status');

    // Creates and shuffles deck
    function createDeck() {
      deck = [];
      for (let suit of suits) {
        for (let value of values) {
          deck.push({ suit, value });
        }
      }
      // Shuffles deck
      for (let index = deck.length - 1; index > 0; index--) {
        const index2 = Math.floor(Math.random() * (index + 1));
        [deck[index], deck[index2]] = [deck[index2], deck[index]];
      }
    }
    // Gets card value
    function getCardValue(card) {
      if (['K', 'Q', 'J'].includes(card.value)) return 10;
      if (card.value === 'A') return 11;
    //Found here -> https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/parseInt
    //In short just needed a tool to turn a string into a number  
      return parseInt(card.value);
    }
    // Calculates total in hand
    function calculateTotal(hand) {
      let total = 0;
      let aces = 0;
      for (let card of hand) {
        total += getCardValue(card);
        if (card.value === 'A') aces++;
      }
      while (total > 21 && aces > 0) {
        total -= 10;
        aces--;
      }
      return total;
    }
    // Creates a card
    function createCard(c, cardDiv) {
        let color = ''
        if (c.suit==='♥' || c.suit==='♦') color = 'red'
        if (c.suit==='♠' || c.suit==='♣') color = 'black'
        
        const div = document.createElement("div");
        div.className = color;
        div.classList.add('card')
        div.innerHTML = `
          <div class="top">${c.value}</div>
          <div class="middle">${c.suit}</div>
          <div class="bottom">${c.value}</div>
        `;
        cardDiv.appendChild(div);
    }
    // Starts off hiding first card of dealer
    function renderHands(hideDealerFirstCard = false) {
      playerDiv.innerHTML = ''
      playerScore.innerHTML = ''
      
      //Map function found here -> https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map  
      //Executes for each element in an array and returns its value in a new array
      playerHand.map(c => createCard(c, playerDiv))
      playerScore.innerHTML += `<p><strong>Score: </strong>${calculateTotal(playerHand)}</p>`
      
      if (hideDealerFirstCard) {
        dealerDiv.innerHTML = '<div class="card black card-back"><div class="card-back-inner middle"><img src="https://bicyclecards.com/build/_assets/corner-ornament-YXVNXSTU.svg">Casino<img src="https://bicyclecards.com/build/_assets/corner-ornament-YXVNXSTU.svg"></div></div>'
        dealerScore.innerHTML = ''
        dealerHand.slice(1).map(c => createCard(c, dealerDiv) );
      } else {
        dealerDiv.innerHTML = ''
        dealerScore.innerHTML = ''
        dealerHand.map(c => createCard(c, dealerDiv))
        dealerScore.innerHTML += `<p><strong>Score: </strong>${calculateTotal(dealerHand)}</p>`
      }
    }
    //Function to end the game of conditions are met
    function endGame(message) {
      statusDiv.textContent = message;
      hitBtn.disabled = true;
      standBtn.disabled = true;
      renderHands(false);
    }
    //Function to check if the player busted (if their value is >21)
    function checkPlayerBust() {
      if (calculateTotal(playerHand) > 21) {
        endGame('Busted! Dealer wins.');
        return true;
      }
      return false;
    }
    //Win or lose or tie conditions
    function dealerPlay() {
      while (calculateTotal(dealerHand) < 17) {
        dealerHand.push(deck.pop());
      }

      const playerTotal = calculateTotal(playerHand);
      const dealerTotal = calculateTotal(dealerHand);

      if (dealerTotal > 21) {
        endGame('Dealer busted! You win!');
      } else if (dealerTotal > playerTotal) {
        endGame('Dealer wins...');
      } else if (dealerTotal < playerTotal) {
        endGame('You win!!');
      } else {
        endGame('You tied.');
      }
    }

    // Adding event listeners
    startBtn.addEventListener('click', function () {
      createDeck();
      playerHand = [deck.pop(), deck.pop()];
      dealerHand = [deck.pop(), deck.pop()];
      //Found here https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/pop

      hitBtn.disabled = false;
      standBtn.disabled = false;
      statusDiv.textContent = '';

      renderHands(true);
    });

    hitBtn.addEventListener('click', function () {
      playerHand.push(deck.pop());
      renderHands(true);
      checkPlayerBust();
    });

    standBtn.addEventListener('click', function () {
      hitBtn.disabled = true;
      standBtn.disabled = true;
      dealerPlay();
    });
