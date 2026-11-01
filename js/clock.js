const clock = document.querySelector("#clock");

function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    clock.textContent = hours + ":" + minutes;
}

updateClock();
setInterval(updateClock, 1000);

const taskbar = document.querySelector(".taskbar");

const maxY = window.innerHeight - taskbar.offsetHeight - draggedWindow.offsetHeight;