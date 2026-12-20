const minutesInput = document.getElementById('minutes');
const secondsInput = document.getElementById('seconds');
const totalTimer = document.getElementById('remaining-time');

function updateTotalTimer() {
    const minutes = minutesInput.valueAsNumber || 0;
    const seconds = secondsInput.valueAsNumber || 0;

    if (!minutesInput.validity.valid || !secondsInput.validity.valid ||
        !Number.isSafeInteger(minutes)) {
        return;
    }

    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(seconds).padStart(2, '0');

    totalTimer.textContent = `${formattedMinutes}:${formattedSeconds}`;
    totalTimer.dateTime = `PT${minutes}M${seconds}S`;
}

minutesInput.addEventListener('input', updateTotalTimer);
secondsInput.addEventListener('input', updateTotalTimer);
updateTotalTimer();
