/* =========================
   Elements
   ========================= */
const windows = document.querySelectorAll(".window");
const icons = document.querySelectorAll(".icon");
const taskbar = document.querySelector(".taskbar");
const taskbarWindows = document.querySelector("#taskbar-windows");

/* desktop grid for icons */
const GRID_X = 104;      // width of one cell
const GRID_Y = 96;       // height of one cell
const GRID_MARGIN = 16;  // space from the screen edge

/* =========================
   State
   ========================= */
let dragged = null;     // window or icon being dragged (null = nothing)
let offsetX = 0;        // distance between the mouse and the element's corner
let offsetY = 0;
let startX = 0;         // where the drag started
let startY = 0;
let hasMoved = false;   // true if it was a drag, false if it was a click
let topZ = 1;           // highest z-index used so far
let cascade = 0;        // how many windows have been placed
let ghost = null;       // transparent copy of the icon being dragged

/* =========================
   Functions
   ========================= */

/* put a window above the others */
function bringToFront(win) {
    topZ = topZ + 1;
    win.style.zIndex = topZ;
}

/* switch icons between open and closed images */
function updateIcons() {
    icons.forEach((icon) => {
        const img = icon.querySelector("img");
        if (!img.dataset.iconOpen) return;   // this icon has no "open" version

        const win = document.getElementById(icon.dataset.open);
        img.src = win.hidden ? img.dataset.iconClosed : img.dataset.iconOpen;
    });
}

/* show open windows in the taskbar, then update the icons */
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
    updateIcons();
}

/* place a window in cascade, the first time it opens */
function placeWindow(win) {
    const step = cascade % 6;   // restart the cascade after 6 windows
    win.style.left = 160 + step * 32 + "px";
    win.style.top = 30 + step * 32 + "px";
    win.dataset.placed = "true";
    cascade = cascade + 1;
}

/* open a window by its id (used by icons and terminal) */
function openWindow(id) {
    const win = document.getElementById(id);
    if (!win) return;
    if (!win.dataset.placed) placeWindow(win);
    win.hidden = false;
    bringToFront(win);
    updateTaskbar();
}

/* start dragging any element (window or icon) */
function startDrag(element, event) {
    dragged = element;
    offsetX = event.clientX - element.offsetLeft;
    offsetY = event.clientY - element.offsetTop;
    startX = event.clientX;
    startY = event.clientY;
    hasMoved = false;
}

/* snap a position to the nearest grid cell */
function snap(value, size) {
    return GRID_MARGIN + Math.round((value - GRID_MARGIN) / size) * size;
}

/* =========================
   Windows
   ========================= */
windows.forEach((win) => {
    const titlebar = win.querySelector(".titlebar");
    const closeButton = win.querySelector(".close-button");

    /* close the window */
    closeButton.addEventListener("click", () => {
        win.hidden = true;
        updateTaskbar();
    });

    /* clicking anywhere on a window brings it to the front */
    win.addEventListener("pointerdown", () => {
        bringToFront(win);
    });

    /* drag the window by its title bar */
    titlebar.addEventListener("pointerdown", (event) => {
        if (event.target === closeButton) return;
        startDrag(win, event);
    });
});

/* =========================
   Desktop icons
   ========================= */
icons.forEach((icon, index) => {
    /* place the icons in a column on the left */
    icon.style.left = "16px";
    icon.style.top = 16 + index * 96 + "px";

    /* drag the icon */
    icon.addEventListener("pointerdown", (event) => {
        startDrag(icon, event);
    });

    /* open its window, unless the icon was just dragged */
    icon.addEventListener("click", () => {
        if (hasMoved) return;
        openWindow(icon.dataset.open);
    });
});

/* stop dragging: the icon lands where its ghost was */
document.addEventListener("pointerup", () => {
    if (ghost) {
        dragged.style.left = ghost.style.left;
        dragged.style.top = ghost.style.top;
        ghost.remove();
        ghost = null;
    }
    dragged = null;
});
/* =========================
   Dragging
   ========================= */

/* move the dragged element */
document.addEventListener("pointermove", (event) => {
    if (!dragged) return;

    /* only count it as a drag after 4 pixels */
    const distX = Math.abs(event.clientX - startX);
    const distY = Math.abs(event.clientY - startY);
    if (distX > 4 || distY > 4) hasMoved = true;
    if (!hasMoved) return;

    let x = event.clientX - offsetX;
    let y = event.clientY - offsetY;

    /* keep the element inside the screen, above the taskbar */
    const maxX = window.innerWidth - dragged.offsetWidth;
    const maxY = window.innerHeight - taskbar.offsetHeight - dragged.offsetHeight;

    x = Math.min(Math.max(0, x), maxX);
    y = Math.min(Math.max(0, y), maxY);

    /* icons: a transparent ghost jumps from cell to cell */
    if (dragged.classList.contains("icon")) {
        x = snap(x, GRID_X);
        y = snap(y, GRID_Y);
        if (x > maxX) x = x - GRID_X;
        if (y > maxY) y = y - GRID_Y;

        if (!ghost) {
            ghost = dragged.cloneNode(true);
            ghost.classList.add("ghost");
            dragged.parentElement.appendChild(ghost);
        }
        ghost.style.left = x + "px";
        ghost.style.top = y + "px";
        return;
    }

    /* windows: move directly */
    dragged.style.left = x + "px";
    dragged.style.top = y + "px";
});

/* =========================
   On page load
   ========================= */

/* place the windows that are already open */
windows.forEach((win) => {
    if (!win.hidden) placeWindow(win);
});

/* fill the taskbar and set the icons */
updateTaskbar();