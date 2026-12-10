let gameActive = true;
let movesCount = 0;
let dotInterval;
let maxRounds = 3;
let currentRound = 1;
let xScore = 0, oScore = 0, drawScore = 0;
let title = document.querySelector('.title');
let turn = 'x';
let squares = [];
let isComputerThinking = false;
function updateScoreboard(){
    document.getElementById('roundDisplay').innerHTML = `${currentRound} / ${maxRounds}`;
    document.getElementById('xScore').innerHTML = xScore;
    document.getElementById('oScore').innerHTML = oScore;
    document.getElementById('drawScore').innerHTML = drawScore;
}
function startNewMatch(){
    maxRounds = parseInt(document.getElementById('roundsInput').value);
    currentRound = 1;
    xScore = 0;
    oScore = 0;
    drawScore = 0;

    updateScoreboard();
    clearBoardUI();
}
function end(num1, num2, num3){
    gameActive = false;
    title.innerHTML = `${squares[num1]} winner`;
    document.getElementById('item' +num1).style.background = '#334046'; 
    document.getElementById('item' +num2).style.background = '#334046'; 
    document.getElementById('item' +num3).style.background = '#334046';

    if(squares[num1] === 'X'){
        xScore++;
    }
    else{
        oScore++;
    }
    updateScoreboard();
    
    dotInterval = setInterval(function(){title.innerHTML += '.'}, 1000);
    setTimeout(resetBoard,4000);
}
function clearBoardUI() {
    clearInterval(dotInterval);
    for (let i = 1; i < 10; i++) {
        let item = document.getElementById('item' + i);
        item.innerHTML = '';
        item.style.background = 'rgb(69, 144, 150)';
    }
    movesCount = 0;
    gameActive = true;
    turn = 'x';
    title.innerHTML = '<span>X O</span> GAME';
}

function resetBoard() {
    clearInterval(dotInterval); 
    if (currentRound < maxRounds) {
        currentRound++;     
        updateScoreboard(); 
        clearBoardUI();       
    } else {
        gameActive = false;  
        if (xScore > oScore) {
            title.innerHTML = 'X Wins the Match!';
        } else if (oScore > xScore) {
            title.innerHTML = 'O Wins the Match!';
        } else {
            title.innerHTML = 'Match Draw!';
        }
    }
}

function winner(){
    for(let i = 1; i<10; i++)
        {
            squares[i] = document.getElementById('item' + i).innerHTML;
        }
        if(squares[1] == squares[2] && squares[2] == squares[3] && squares[1] != '')
        {
            end(1,2,3);
        }
        else if(squares[4] == squares[5] && squares[5] == squares[6] && squares[5] != '')
        {
            end(4,5,6);
        }
         else if(squares[7] == squares[8] && squares[8] == squares[9] && squares[7] != '')
        {
            end(7,8,9);
        }
         
        else if(squares[1] == squares[4] && squares[4] == squares[7] && squares[4] != '')
        {
           end(1,4,7); 
        }
         else if(squares[2] == squares[5] && squares[5] == squares[8] && squares[5] != '')
        {
            end(2,5,8);
        }
         else if(squares[3] == squares[6] && squares[6] == squares[9] && squares[9] != '')
        {
            end(3,6,9);
        }

         else if(squares[1] == squares[5] && squares[5] == squares[9] && squares[5] != '')
        {
            end(1,5,9);
        }
         else if(squares[3] == squares[5] && squares[5] == squares[7] && squares[5] != '')
        {
            end(3,5,7);
        }
        else if(movesCount === 9 && gameActive)
        {
            gameActive = false;
            title.innerHTML = 'Draw';
             drawScore++;
             updateScoreboard();
            setTimeout(resetBoard, 3000);
        }
}

function computerMove(){
    if(gameActive === false || turn !== 'o'){
        return;
    }
    let emptysquares= [];
    for(let i = 1; i < 10; i++){
        if(document.getElementById('item' + i).innerHTML === ''){
            emptysquares.push('item' + i);
        }
    }

   if(emptysquares.length > 0){
    let randomIndex = Math.floor(Math.random() * emptysquares.length);
    let chosenSquareId = emptysquares[randomIndex];
    game(chosenSquareId);
   } 
}
function game(id)
{
    if (gameActive === false || isComputerThinking === true){
        return;
    }
    if(gameActive === false){
        return;
    }
    let element = document.getElementById(id);
    if(turn === 'x' && element.innerHTML == '')
    {
        element.innerHTML = 'X';
        turn = 'o';
        title.innerHTML = 'O';
        movesCount++;
    }
    else if(turn === 'o' && element.innerHTML == ''){
        element.innerHTML = 'O';
        turn = 'x';
        title.innerHTML = 'X';
        movesCount++

    }


    winner();
    let mode = document.getElementById('modeSelect').value;
    if(mode === 'ai' && gameActive === true && turn === 'o'){
        setTimeout(computerMove, 500);
    }

    
}