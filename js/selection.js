const selectionBox = document.querySelector("#selection-box");
let selecting = false;
let selStartX = 0;
let selStartY = 0;

function drawSelection(x, y) {
    selectionBox.style.left = Math.min(x, selStartX) + "px";
    selectionBox.style.top = Math.min(y, selStartY) + "px";
    selectionBox.style.width = Math.abs(x - selStartX) + "px";
    selectionBox.style.height = Math.abs(y - selStartY) + "px";
}

document.addEventListener("pointerdown", (event) => {
    if (event.target !== document.body) return;
    selecting = true;
    selStartX = event.clientX;
    selStartY = event.clientY;
    drawSelection(event.clientX, event.clientY);
    selectionBox.hidden = false;
});

document.addEventListener("pointermove", (event) => {
    if (!selecting) return;
    drawSelection(event.clientX, event.clientY);
});

document.addEventListener("pointerup", () => {
    selecting = false;
    selectionBox.hidden = true;
});

document.addEventListener("selectstart", (event) => {
    if (selecting) event.preventDefault();
});