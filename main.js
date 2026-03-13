const elements = {
    pocniBtn: document.querySelector('#pocniBtn'),
    player1Name: document.querySelector('#player1Name'),
    player2Name: document.querySelector('#player2Name'),
    game: document.querySelector('#game'),
    player1Btn: document.querySelector('#player1Btn'),
    player2Btn: document.querySelector('#player2Btn'),
    player1Res: document.querySelector('#player1Res'),
    player2Res: document.querySelector('#player2Res'),
    cube1: document.querySelector('#kockica1'),
    cube2: document.querySelector('#kockica2'),
    nextPlay1: document.querySelector('.next-play1'),
    nextPlay2: document.querySelector('.next-play2'),
    round: document.querySelector('#round'),
    player1Box: document.querySelector('#player1'),
    player2Box: document.querySelector('#player2'),
    replayBtn: document.querySelector('#replay')
}

let firstPlayer;
let secondPlayed;
let pl1Res = 0;
let pl2Res = 0;
let rnd = 1;


elements.pocniBtn.addEventListener('click', createGame);
elements.player1Btn.addEventListener('click', throwCube1);
elements.player2Btn.addEventListener('click', throwCube2);
elements.replayBtn.addEventListener('click', resetGame);

function createGame() {
    firstPlayer = prompt('Unesite ime prvog igrača: ');
    secondPlayed = prompt('Unesite ime drugog igrača: ');

    elements.player1Name.innerHTML = firstPlayer;
    elements.player2Name.innerHTML = secondPlayed;

    elements.round.style.display = "block";
    elements.game.style.display = "block";
    elements.pocniBtn.style.display = "none";
    elements.round.innerHTML = rnd;
    elements.player2Btn.disabled = true;
    elements.nextPlay2.style.display = "none";
}

function throwCube1() {
    let c1 = Math.ceil(Math.random() * 6);
    elements.cube1.innerHTML = c1;
    pl1Res += c1;
    elements.player1Res.innerHTML = pl1Res;
    elements.player2Btn.disabled = false;
    elements.player1Btn.disabled = true;
    elements.nextPlay1.style.display = "none";
    elements.nextPlay2.style.display = "block";
}

function throwCube2() {
    let c2 = Math.ceil(Math.random() * 6);
    elements.cube2.innerHTML = c2;
    pl2Res += c2;
    elements.player2Res.innerHTML = pl2Res;
    elements.player1Btn.disabled = false;
    elements.player2Btn.disabled = true;
    elements.nextPlay1.style.display = "block";
    elements.nextPlay2.style.display = "none";
    rnd++;
    gameEnd();
}

function gameEnd() {
    if (rnd > 10) {
        elements.round.innerHTML = "10";
        if (pl1Res > pl2Res) {
            elements.player1Box.style.background = "#02bd34";
        } else if (pl2Res > pl1Res) {
            elements.player2Box.style.background = "#02bd34";
        } else {
            alert("Rezultat je nerešen!")
        }
        elements.player1Btn.style.background = "#f90";
        elements.player2Btn.style.background = "#f90";
        elements.player2Btn.disabled = true;
        elements.player1Btn.disabled = true;
        elements.nextPlay1.style.display = "none";
        elements.nextPlay2.style.display = "none";
        elements.replayBtn.style.display = "block";

        elements.round.innerHTML = "10";

        return;
    } else {
        elements.round.innerHTML = rnd;
    }
}

function resetGame() {
    pl1Res = 0;
    pl2Res = 0;
    rnd = 1;
    elements.player1Btn.disabled = false;
    elements.player2Btn.disabled = true;
    elements.player1Box.style.background = "transparent";
    elements.player2Box.style.background = "transparent";
    elements.nextPlay1.style.display = "block";
    elements.nextPlay2.style.display = "none";
    elements.replayBtn.style.display = "none";
    elements.player1Btn.style.background = "rgb(25, 135, 84)";
    elements.player2Btn.style.background = "rgb(25, 135, 84)";
    elements.round.innerHTML = rnd;
    elements.player1Res.innerHTML = pl1Res;
    elements.player2Res.innerHTML = pl2Res;
    elements.cube1.innerHTML = "0";
    elements.cube2.innerHTML = "0";
}