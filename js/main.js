const windowMe = document.querySelector("#window-me");
const closeButton = windowMe.querySelector(".close-button");
const iconMe = document.querySelector("#icon-me");

closeButton.addEventListener("click", () => {
  windowMe.hidden = true;
});

iconMe.addEventListener("click", () => {
  windowMe.hidden = false;
});

/* moving windows */
const titlebar = windowMe.querySelector(".titlebar");
let isDragging = false;
let offsetX = 0;
let offsetY = 0;

/* dragging windows */
titlebar.addEventListener("pointerdown", (event) => {
  if (event.target === closeButton) return;
  isDragging = true;
  offsetX = event.clientX - windowMe.offsetLeft;
  offsetY = event.clientY - windowMe.offsetTop;
});

/* follows the mouse */
document.addEventListener("pointermove", (event) => {
  if (!isDragging) return;
  windowMe.style.left = event.clientX - offsetX + "px";
  windowMe.style.top = event.clientY - offsetY + "px";
});

/* window releasing */
document.addEventListener("pointerup", () => {
  isDragging = false;
});