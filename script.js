let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let running = false;

const display = document.getElementById("display");
const laps = document.getElementById("laps");

function updateTime() {
  elapsedTime = Date.now() - startTime;

  let hours = Math.floor(elapsedTime / 3600000);
  let minutes = Math.floor((elapsedTime % 3600000) / 60000);
  let seconds = Math.floor((elapsedTime % 60000) / 1000);

  display.innerText =
    `${String(hours).padStart(2, "0")}:` +
    `${String(minutes).padStart(2, "0")}:` +
    `${String(seconds).padStart(2, "0")}`;
}

document.getElementById("startBtn").addEventListener("click", () => {
  if (!running) {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(updateTime, 1000);
    running = true;
  }
});

document.getElementById("pauseBtn").addEventListener("click", () => {
  clearInterval(timerInterval);
  running = false;
});

document.getElementById("resetBtn").addEventListener("click", () => {
  clearInterval(timerInterval);
  running = false;
  elapsedTime = 0;
  display.innerText = "00:00:00";
  laps.innerHTML = "";
});

document.getElementById("lapBtn").addEventListener("click", () => {
  if (running) {
    const lap = document.createElement("li");
    lap.innerText = `Lap ${laps.children.length + 1}: ${display.innerText}`;
    laps.prepend(lap);
  }
});