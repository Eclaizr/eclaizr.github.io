const windows = document.querySelectorAll(".window");
const icons = document.querySelectorAll(".icon");
const taskbar = document.querySelector(".taskbar");
const taskbarWindows = document.querySelector("#taskbar-windows");

let dragged = null;        // NEW: window or icon being dragged
let offsetX = 0;
let offsetY = 0;
let startX = 0;            // NEW: where the drag started
let startY = 0;
let hasMoved = false;      // NEW: true if it was a drag, not a click
let topZ = 1;
let cascade = 0;           // NEW: how many windows have been placed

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

/* Place a window in cascade, the first time it opens */
function placeWindow(win) {
    const step = cascade % 6;
    win.style.left = 160 + step * 32 + "px";
    win.style.top = 30 + step * 32 + "px";
    win.dataset.placed = "true";
    cascade = cascade + 1;
}

/* open a window by its id (used by icons and terminal) */
function openWindow(id) {
    const win = document.getElementById(id);
    if (!win) return;
    if (!win.dataset.placed) placeWindow(win);   // NEW
    win.hidden = false;
    bringToFront(win);
    updateTaskbar();
}

/* NEW: start dragging any element (window or icon) */
function startDrag(element, event) {
    dragged = element;
    offsetX = event.clientX - element.offsetLeft;
    offsetY = event.clientY - element.offsetTop;
    startX = event.clientX;
    startY = event.clientY;
    hasMoved = false;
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

    titlebar.addEventListener("pointerdown", (event) => {
        if (event.target === closeButton) return;
        startDrag(win, event);
    });
});

/* Initialize icons (column on the left, draggable) */
icons.forEach((icon, index) => {
    icon.style.left = "16px";
    icon.style.top = 16 + index * 96 + "px";

    icon.addEventListener("pointerdown", (event) => {
        startDrag(icon, event);
    });

    icon.addEventListener("click", () => {
        if (hasMoved) return;
        openWindow(icon.dataset.open);
    });
});

/* move the dragged element */
document.addEventListener("pointermove", (event) => {
    if (!dragged) return;

    /* NEW: only count it as a drag after 4 pixels */
    const distX = Math.abs(event.clientX - startX);
    const distY = Math.abs(event.clientY - startY);
    if (distX > 4 || distY > 4) hasMoved = true;
    if (!hasMoved) return;

    let x = event.clientX - offsetX;
    let y = event.clientY - offsetY;

    const maxX = window.innerWidth - dragged.offsetWidth;
    const maxY = window.innerHeight - taskbar.offsetHeight - dragged.offsetHeight;

    x = Math.min(Math.max(0, x), maxX);
    y = Math.min(Math.max(0, y), maxY);

    dragged.style.left = x + "px";
    dragged.style.top = y + "px";
});

/* stop dragging */
document.addEventListener("pointerup", () => {
    dragged = null;
});

/* On page load, place the windows that are already open */
windows.forEach((win) => {
    if (!win.hidden) placeWindow(win);
});

/* fill the taskbar on page load */
updateTaskbar();