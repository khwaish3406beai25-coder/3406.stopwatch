const display = document.getElementById("display");
const start = document.getElementById("start");
const stop = document.getElementById("stop");
const reset = document.getElementById("reset");
const lap = document.getElementById("lap");
const laps = document.getElementById("laps");

let hour = 0;
let minute = 0;
let second = 0;
let millisecond = 0;
let timer = null;
start.addEventListener("click", () => {
    if (timer !== null) {
        return;
    }
    timer = setInterval(() => {
        millisecond++;
        if (millisecond == 100) {
            millisecond = 0;
            second++;
        }
        if (second == 60) {
            second = 0;
            minute++;
        }
        if (minute == 60) {
            minute = 0;
            hour++;
        }
        updateTimer();
    }, 10);

});


stop.addEventListener("click", () => {

    clearInterval(timer);
    timer = null;

});

reset.addEventListener("click", () => {
    clearInterval(timer);
    timer = null;
    hour = 0;
    minute = 0;
    second = 0;
    millisecond = 0;
    updateTimer();
    laps.innerHTML = "";

});


lap.addEventListener("click", () => {
    if (
        hour === 0 &&
        minute === 0 &&
        second === 0 &&
        millisecond === 0
    ) {
        return;
    }
    const li = document.createElement("li");
    li.innerText = display.innerText;
    laps.appendChild(li);
});


function updateTimer() {
    let h = hour < 10 ? "0" + hour : hour;
    let m = minute < 10 ? "0" + minute : minute;
    let s = second < 10 ? "0" + second : second;
    let ms = millisecond < 10 ? "0" + millisecond : millisecond;
    display.innerText = `${h}:${m}:${s}:${ms}`;
}

updateTimer();