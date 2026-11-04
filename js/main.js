const windows = document.querySelectorAll(".window");
const icons = document.querySelectorAll(".icon");
const taskbar = document.querySelector(".taskbar");
const taskbarWindows = document.querySelector("#taskbar-windows");
const terminalOutput = document.querySelector("#terminal-output");
const terminalForm = document.querySelector("#terminal-form");
const terminalInput = document.querySelector("#terminal-input");

let draggedWindow = null;
let offsetX = 0;
let offsetY = 0;
let topZ = 1;

function bringToFront(win) {
    topZ = topZ + 1;
    win.style.zIndex = topZ;
}

/* show open windows in the taskbar */
function updateTaskbar() {
    taskbarWindows.innerHTML = "";
    windows.forEach((win) => {
        if (win.hidden) return;
        const button = document.createElement("button");
        button.className = "task";
        button.textContent = win.querySelector("h2").textContent;
        button.addEventListener("click", () => bringToFront(win));
        taskbarWindows.appendChild(button);
    });
}

/* initialize windows */
windows.forEach((win) => {
    const titlebar = win.querySelector(".titlebar");
    const closeButton = win.querySelector(".close-button");

    closeButton.addEventListener("click", () => {
        win.hidden = true;
        updateTaskbar(); // NEW
    });

    win.addEventListener("pointerdown", () => {
        bringToFront(win);
    });

    /* start dragging window */
    titlebar.addEventListener("pointerdown", (event) => {
        if (event.target === closeButton) return;
        draggedWindow = win;
        offsetX = event.clientX - win.offsetLeft;
        offsetY = event.clientY - win.offsetTop;
    });
});

/* initialize icons */
icons.forEach((icon) => {
    icon.addEventListener("click", () => {
        const win = document.getElementById(icon.dataset.open);
        if (!win) return;
        win.hidden = false;
        bringToFront(win);
        updateTaskbar(); // NEW
    });
});

/* move the dragged window */
document.addEventListener("pointermove", (event) => {
    if (!draggedWindow) return;

    let x = event.clientX - offsetX;
    let y = event.clientY - offsetY;

    const maxX = window.innerWidth - draggedWindow.offsetWidth;
    const maxY = window.innerHeight - taskbar.offsetHeight - draggedWindow.offsetHeight;

    x = Math.min(Math.max(0, x), maxX);
    y = Math.min(Math.max(0, y), maxY);

    draggedWindow.style.left = x + "px";
    draggedWindow.style.top = y + "px";
});

/* stop dragging window */
document.addEventListener("pointerup", () => {
    draggedWindow = null;
});

/* fill the taskbar on page load */
updateTaskbar();

/* terminal functions */
function print(text) {
    const line = document.createElement("p");
    line.textContent = text;
    terminalOutput.appendChild(line);
}

function runCommand(command) {
    if (command === "help") {
        print("Available commands: help, whoami, clear");
    } else if (command === "whoami") {
        print("Claire, apprentice network engineer.");
    } else if (command === "clear") {
        terminalOutput.innerHTML = "";
    } else {
        print("Command not found: " + command);
    }
}

terminalForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const command = terminalInput.value.trim();
    print("claire@portfolio:~$ " + command);
    runCommand(command);
    terminalInput.value = "";
});

terminalForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const command = terminalInput.value.trim();
    print("claire@portfolio:~$ " + command);
    runCommand(command);
    terminalInput.value = "";
});