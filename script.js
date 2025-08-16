
let hours = 0;
let minutes = 0;
let second = 0;

let show = document.querySelector('.timerDisplay');
let running = false;
let timer = null;

document.getElementById('startStopTimer').addEventListener('click', () => {
    if (!running) {
        timer = setInterval(countTime, 1000);
        running = true;
        document.getElementById('startStopTimer').innerText = "Stop";
    } else {
        clearInterval(timer);
        running = false;
        document.getElementById('startStopTimer').innerText = "Start";
    }
});

document.getElementById('resetTimer').addEventListener('click', () => {
    clearInterval(timer);
    hpurs = 0;
    minutes = 0;
    second = 0;
    running = false;
    show.innerHTML = "00 : 00 : 00";
    document.getElementById('startStopTimer').innerText = "Start";
});

function countTime() {
    second = second + 1;

    if (second === 60) {
        second = 0;
        minutes = minutes + 1;

        if (minutes === 60) {
            minutes = 0;
            hours = hours + 1;
        }
    }
    let hh = hours < 10 ? "0" + hours : hours;
    let mm = minutes < 10 ? "0" + minutes : minutes;
    let ss = second < 10 ? "0" + second : second;
    show.innerHTML = hh + " : " + mm + " : " + ss;
}
