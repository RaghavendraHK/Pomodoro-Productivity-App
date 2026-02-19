let workTime = 25 * 60;
let breakTime = 5 * 60;
let timeLeft = workTime;
let timer;
let isRunning = false;
let isWork = true;
let pomodoroCount = 0;

const timerDisplay = document.getElementById("timer");
const modeDisplay = document.getElementById("mode");
const countDisplay = document.getElementById("count");

function updateDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerDisplay.innerText =
        `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
}

function startTimer() {
    if (isRunning) return;
    isRunning = true;

    timer = setInterval(() => {
        timeLeft--;
        updateDisplay();

        if (timeLeft <= 0) {
            clearInterval(timer);
            isRunning = false;

            if (isWork) {
                pomodoroCount++;
                countDisplay.innerText = pomodoroCount;
                alert("Work session complete! Time for a break ☕");
                timeLeft = breakTime;
                modeDisplay.innerText = "Break Time";
            } else {
                alert("Break over! Back to work 💪");
                timeLeft = workTime;
                modeDisplay.innerText = "Work Session";
            }
            isWork = !isWork;
            updateDisplay();
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(timer);
    isRunning = false;
}

function resetTimer() {
    clearInterval(timer);
    isRunning = false;
    isWork = true;
    timeLeft = workTime;
    modeDisplay.innerText = "Work Session";
    updateDisplay();
}

updateDisplay();
