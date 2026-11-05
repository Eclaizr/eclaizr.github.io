const windows = document.querySelectorAll(".window");
const icons = document.querySelectorAll(".icon");
const taskbar = document.querySelector(".taskbar");
const taskbarWindows = document.querySelector("#taskbar-windows");

let draggedWindow = null;
let offsetX = 0;
let offsetY = 0;
let topZ = 1;

/* put a window above the others */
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

/* open a window by its id (used by icons and terminal) */
function openWindow(id) {
    const win = document.getElementById(id);
    if (!win) return;
    win.hidden = false;
    bringToFront(win);
    updateTaskbar();
}

/* initialize windows */
windows.forEach((win) => {
    const titlebar = win.querySelector(".titlebar");
    const closeButton = win.querySelector(".close-button");

    closeButton.addEventListener("click", () => {
        win.hidden = true;
        updateTaskbar();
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
        openWindow(icon.dataset.open);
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