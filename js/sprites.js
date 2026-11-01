const colors = {
  k: "#4b3327",
  w: "#fff7ec",
  l: "#c8a084",
};

const noteSprite = [
  "kkkkkk..",
  "kwwwwkk.",
  "kwwwwwkk",
  "kwllllwk",
  "kwwwwwwk",
  "kwllllwk",
  "kwwwwwwk",
  "kkkkkkkk",
];

function drawSprite(canvas, sprite) {
  const ctx = canvas.getContext("2d");
  sprite.forEach((row, y) => {
    [...row].forEach((char, x) => {
      if (colors[char]) {
        ctx.fillStyle = colors[char];
        ctx.fillRect(x, y, 1, 1);
      }
    });
  });
}