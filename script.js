// MUSIC
function playMusic() {
  document.getElementById("music").play();
}

// COUNTDOWN
let countDate = new Date("Dec 10, 2026 00:00:00").getTime();

setInterval(() => {
  let now = new Date().getTime();
  let gap = countDate - now;

  let days = Math.floor(gap / (1000 * 60 * 60 * 24));
  let hours = Math.floor((gap % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

  document.getElementById("countdown").innerText =
    "⏳ " + days + " Days " + hours + " Hours Left";
}, 1000);