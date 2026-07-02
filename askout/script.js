const question = document.querySelector(".question");
const gif = document.querySelector(".gif");
const yesBtn = document.querySelector(".yes-btn");
const noBtn = document.querySelector(".no-btn");

const audio = document.getElementById("music");
const playPauseButton = document.getElementById("playPauseButton");

// cute messages
const texts = [
  "Are you sure? 🥺",
  "Think again 💕",
  "Please? 😭",
  "I’ll give you chocolate 🍫",
  "Don’t break my heart 💔",
  "One chance? 🥹",
];

// YES button
yesBtn.addEventListener("click", () => {
  question.innerHTML = "YAY!! See you soon 💖";

  gif.src = "image/dance.gif";

  noBtn.style.display = "none";

  createHearts();

  setTimeout(() => {
    question.innerHTML = "Thank you ❤️🥰";
  }, 2000);
});

// NO button runs away 😭
noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * (window.innerWidth - 100);
  const y = Math.random() * (window.innerHeight - 100);

  noBtn.style.position = "fixed";
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";

  question.innerHTML = texts[Math.floor(Math.random() * texts.length)];
});

// music toggle
function togglePlay() {
  if (audio.paused) {
    audio.play();
    playPauseButton.src = "image/pause.png";
  } else {
    audio.pause();
    playPauseButton.src = "image/play.png";
  }
}

// floating hearts
function createHearts() {
  for (let i = 0; i < 25; i++) {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "💖";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 10 + "px";
    heart.style.animationDuration = Math.random() * 2 + 2 + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 4000);
  }
}
