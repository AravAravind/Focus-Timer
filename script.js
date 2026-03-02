
let focusTime = 25 * 60;
let breakTime = 5 * 60;
let currentTime = focusTime;
let isFocus = true;
let timerInterval = null;

const timerDisplay = document.getElementById("timer");
const modeDisplay = document.getElementById("mode");
const alarm = document.getElementById("alarm");

function updateDisplay() {
  const minutes = Math.floor(currentTime / 60);
  const seconds = currentTime % 60;
  timerDisplay.textContent = 
    String(minutes).padStart(2, "0") + ":" + 
    String(seconds).padStart(2, "0");
}

function startTimer() {
  if (timerInterval) return;

  timerInterval = setInterval(() => {
    if (currentTime > 0) {
      currentTime--;
      updateDisplay();
    } else {
      alarm.play();
      switchMode();
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}

function resetTimer() {
  pauseTimer();
  currentTime = isFocus ? focusTime : breakTime;
  updateDisplay();
}

function switchMode() {
  isFocus = !isFocus;
  modeDisplay.textContent = isFocus ? "Focus" : "Break";
  currentTime = isFocus ? focusTime : breakTime;
  updateDisplay();
}

updateDisplay();
