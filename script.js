// Page Fade In
document.addEventListener("DOMContentLoaded", () => {
    document.body.classList.add("show");
});

// Button click animation + page transition
const buttons = document.querySelectorAll(".btn");

buttons.forEach(btn => {
    btn.addEventListener("click", function (e) {
        e.preventDefault();
        const link = this.getAttribute("href");

        document.body.classList.remove("show");

        setTimeout(() => {
            window.location.href = link;
        }, 400);
    });
});

// Typing Effect
function typeText(element, text, speed = 50) {
    let index = 0;
    element.innerHTML = "";

    function typing() {
        if (index < text.length) {
            element.innerHTML += text.charAt(index);
            index++;
            setTimeout(typing, speed);
        }
    }
    typing();
}

// Auto typing if element exists
const typingEl = document.querySelector(".typing");
if (typingEl) {
    typeText(typingEl, typingEl.dataset.text);
}

const cuteBtn = document.getElementById("moreCute");
// const cuteText = document.getElementById("cuteText");

const cuteMessages = [
  "Seriously… itni cute kaise ho sakti ho 🥺💗",
  "Agar cuteness crime hoti toh tum jail mein hoti 😭🚔💕",
  "Tumhari smile = pure happiness 😍✨",
  "Warning ⚠ Too much cuteness detected 💖",
  "Bas bas… dil handle nahi ho raha 🥰❤️"
];

let index = 0;

cuteBtn.addEventListener("click", () => {
  cuteText.innerText = cuteMessages[index];
  index = (index + 1) % cuteMessages.length;
  createHeart();
});

// Floating hearts
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerText = "💖";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = 2 + Math.random() * 3 + "s";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 5000);
}
