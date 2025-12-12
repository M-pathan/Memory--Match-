console.log("conected..")
var firstCard = null;
var secondCard  = null;
var canFlip  = true;
var matches = 0;
var moves = 0;
var seconds  = 0;
var timerRunning = false;
var timerInterval;

//8 different images of cat  thrugh API
async function loadImages() {
    const uniqueImages   =[];

    for(let i=0; i<8; i++) {
        const response = await fetch('https://cataas.com/cat/orange,cute?json=true');
        const data =await response.json();

        const imageurl = 'https://cataas.com/cat/' + data.id;

        uniqueImages.push(imageurl);
    }
    return uniqueImages;
}

//Start the game function
 async function startGame() {
    var gameBoard = document.getElementById("gameBoard")
    gameBoard.innerHTML = ""

    //get 8 unique images from API
    const uniqueImages = await loadImages(); 
    
    // duplicate images
    var cardImages = uniqueImages.concat(uniqueImages);
    
    //shuffle the card
    cardImages.sort(function(){
        return Math.random() - 0.5;
    });

    //craeting each card
    for (var i=0; i < cardImages.length; i++) {
        var card =document.createElement('div');
        card.className = "card";
        card.innerHTML = `
                <div class="card-front"><i class="fas fa-cat"></i></div>
                <div class="card-back"><img src="${cardImages[i]}" alt=""></div>`;
        card.onclick = flipCard;
        card.dataset.image = cardImages[i]
        gameBoard.appendChild(card)
    }
    //Reset game state
    firstCard = null;
    secondCard = null;
    canFlip = true;
    matches = 0;
    moves = 0;
    seconds = 0;
    timerRunning = false;

    updateStats()
    clearInterval(timerInterval)
}

function flipCard() {
    if (!canFlip) return

    if(this.classList.contains("flipped")) return
    if(this.classList.contains("matched")) return

    if(!timerRunning) {
        startTimer()
    }
    this.classList.add("flipped")
    if(firstCard == null) {
        firstCard = this
    } else {
        secondCard = this;
        canFlip = false;
        moves++
        updateStats()
        checkMatch()

    }
}

function checkMatch() {
    var match = firstCard.dataset.image == secondCard.dataset.image;

    if(match) {
        setTimeout(() =>{
            firstCard.classList.add("matched")
            secondCard.classList.add("matched")
            matches++
            updateStats()
            resetcards()

            if(matches === 8) {
                endgame()
            }
        },500);
    }else {
        setTimeout(() => {
            firstCard.classList.remove("flipped")
            secondCard.classList.remove("flipped")
            resetcards()
        },1000);
    }
}

function resetcards() {
    firstCard = null
    secondCard = null
    canFlip = true
}

function startTimer(){
    timerRunning = true
    timerInterval = setInterval(() => {
        seconds++
        updateStats()
    }, 1000)
}
function updateStats(){
    document.getElementById('moves').textContent = moves
    document.getElementById('matches').textContent = matches + "/8"

    var mins = Math.floor(seconds / 60);
    var secs = seconds % 60;
    if(secs < 10) secs = "0"+ secs;
    document.getElementById('time').textContent = mins + ":" + secs ;
}

function endgame() {
    clearInterval(timerInterval)
    document.getElementById('finalMoves').textContent = moves
    document.getElementById('finalTime').textContent = 
         document.getElementById("time").textContent;
         document.getElementById('winModal').classList.add("show");
}

function newGame(){
    document.getElementById('winModal').classList.remove('show')
    clearInterval(timerInterval)
    startGame()
}


startGame();

