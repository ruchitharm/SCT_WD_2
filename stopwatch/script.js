let startTime;
let updatedTime;
let difference;
let tInterval;
let running = false;
let lapCounter = 0;
let historyRecords = [];

const hoursDisplay = document.getElementById('hours');
const minutesDisplay = document.getElementById('minutes');
const secondsDisplay = document.getElementById('seconds');
const millisecondsDisplay = document.getElementById('milliseconds');
const startBtn = document.getElementById('startBtn');
const lapBtn = document.getElementById('lapBtn');
const resetBtn = document.getElementById('resetBtn');
const lapList = document.getElementById('lapList');
const runHistoryDiv = document.getElementById('runHistory');
const clearHistoryBtn = document.getElementById('clearHistoryBtn');
const themeSelector = document.getElementById('theme');
const container = document.querySelector('.container');

function startStopwatch() {
    if (!running) {
        startTime = new Date().getTime() - (difference || 0);
        tInterval = setInterval(getShowTime, 1);
        startBtn.textContent = 'Stop';
        startBtn.classList.remove('green');
        startBtn.classList.add('red');
        lapBtn.disabled = false;
        running = true;
    } else {
        clearInterval(tInterval);
        startBtn.textContent = 'Start';
        startBtn.classList.remove('red');
        startBtn.classList.add('green');
        lapBtn.disabled = true;
        running = false;
        recordRunHistory();
    }
}

function getShowTime() {
    updatedTime = new Date().getTime();
    difference = updatedTime - startTime;

    let hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    let minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    let seconds = Math.floor((difference % (1000 * 60)) / 1000);
    let milliseconds = Math.floor((difference % 1000));

    hoursDisplay.textContent = (hours < 10) ? "0" + hours : hours;
    minutesDisplay.textContent = (minutes < 10) ? "0" + minutes : minutes;
    secondsDisplay.textContent = (seconds < 10) ? "0" + seconds : seconds;
    millisecondsDisplay.textContent = (milliseconds < 100) ? (milliseconds < 10 ? "00" + milliseconds : "0" + milliseconds) : milliseconds;
}

function recordLap() {
    if (running) {
        lapCounter++;
        const lapTime = formatTime(difference);
        const listItem = document.createElement('li');
        listItem.textContent = `Lap ${lapCounter}: ${lapTime}`;
        lapList.prepend(listItem); // Add to the top
    }
}

function resetStopwatch() {
    clearInterval(tInterval);
    difference = 0;
    running = false;
    startBtn.textContent = 'Start';
    startBtn.classList.remove('red');
    startBtn.classList.add('green');
    lapBtn.disabled = true;
    hoursDisplay.textContent = '00';
    minutesDisplay.textContent = '00';
    secondsDisplay.textContent = '00';
    millisecondsDisplay.textContent = '000';
    lapList.innerHTML = '';
    lapCounter = 0;
}

function formatTime(ms) {
    let hours = Math.floor((ms % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    let minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));
    let seconds = Math.floor((ms % (1000 * 60)) / 1000);
    let milliseconds = Math.floor((ms % 1000));

    return `${(hours < 10 ? "0" + hours : hours)}:${(minutes < 10 ? "0" + minutes : minutes)}:${(seconds < 10 ? "0" + seconds : seconds)}.${(milliseconds < 100 ? (milliseconds < 10 ? "00" + milliseconds : "0" + milliseconds) : milliseconds)}`;
}

function recordRunHistory() {
    if (difference > 0) {
        const runTime = formatTime(difference);
        const timestamp = new Date().toLocaleString();
        historyRecords.push(`${timestamp} - ${runTime}`);
        updateRunHistoryDisplay();
    }
}

function updateRunHistoryDisplay() {
    if (historyRecords.length === 0) {
        runHistoryDiv.textContent = 'No runs recorded yet.';
    } else {
        runHistoryDiv.textContent = historyRecords.join('\n');
    }
}

function clearRunHistory() {
    historyRecords = [];
    updateRunHistoryDisplay();
}

function toggleTheme() {
    if (themeSelector.value === 'dark') {
        container.classList.add('dark-theme');
    } else {
        container.classList.remove('dark-theme');
    }
}

startBtn.addEventListener('click', startStopwatch);
lapBtn.addEventListener('click', recordLap);
resetBtn.addEventListener('click', resetStopwatch);
clearHistoryBtn.addEventListener('click', clearRunHistory);
themeSelector.addEventListener('change', toggleTheme);

// Initialize
lapBtn.disabled = true;
updateRunHistoryDisplay();