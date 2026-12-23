const arr = Array(9).fill(0);
const board = document.querySelector('.ticTacToe_board');
let step = 1;

arr.forEach((_item, index) => {
    const div = document.createElement('div');
    div.setAttribute('data-n', index);
    board.append(div);
});

function click(event) {
    if (event.target === board) return;

    const n = +event.target.getAttribute('data-n');
    if (arr[n] !== 0) return;

    arr[n] = step;
    render();
    isWin(step);
    step = step === 1 ? 2 : 1;
}

const boardBlock = document.querySelectorAll('.ticTacToe_board>div');

function render() {
    arr.forEach((item, index) => {
        switch (item) {
            case 1:
                boardBlock[index].textContent = 'X';
                break;
            case 2:
                boardBlock[index].textContent = '0';
                break;
        }
    });
}

function isWin(step) {
    const winArr = ['012', '345', '678', '036', '147', '258', '048', '246'];
    let indexStep = [];

    arr.forEach((item, index) => {
        if (item === step) indexStep.push(index);
    });

    for (let i = 0; i < winArr.length; i++) {
        const winPattern = winArr[i];
        let count = 0;
        winPattern.split('').forEach((item) => {
            if (indexStep.includes(+item)) count++;
        });
        if (count === 3) {
            showWin(winPattern);
            return;
        }
    }
    if (!arr.includes(0)) showDraw();
}

function showWin(pattern) {
    pattern.split('').forEach((item) => {
        boardBlock[+item].classList.add('winning');
    });
    board.removeEventListener('click', click);
}

function showDraw() {
    boardBlock.forEach((item) => {
        item.classList.add('winning');
    });
    board.removeEventListener('click', click);
}

board.addEventListener('click', click);
document.querySelector('.btn_new-game').onclick = function () {
    location.reload();
};
