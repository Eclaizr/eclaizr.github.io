const windows = document.querySelectorAll(".window");
const icons = document.querySelectorAll(".icon");

let draggedWindow = null;
let offsetX = 0;
let offsetY = 0;
let topZ = 1;

function bringToFront(win) {
    topZ = topZ + 1;
    win.style.zIndex = topZ;
}

/* initialize windows */
windows.forEach((win) => {
    const titlebar = win.querySelector(".titlebar");
    const closeButton = win.querySelector(".close-button");

    closeButton.addEventListener("click", () => {
        win.hidden = true;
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
    });
});

/* move the dragged window */
document.addEventListener("pointermove", (event) => {
    if (!draggedWindow) return;

    let x = event.clientX - offsetX;
    let y = event.clientY - offsetY;

    const maxX = window.innerWidth - draggedWindow.offsetWidth;
    const maxY = window.innerHeight - draggedWindow.offsetHeight;

    x = Math.min(Math.max(0, x), maxX);
    y = Math.min(Math.max(0, y), maxY);

    draggedWindow.style.left = x + "px";
    draggedWindow.style.top = y + "px";
});

/* stop dragging window */
document.addEventListener("pointerup", () => {
    draggedWindow = null;
});