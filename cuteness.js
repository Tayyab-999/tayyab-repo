const cuteBtn = document.getElementById("moreCute");
const cuteText = document.getElementById("cuteText");
const cuteImg = document.getElementById("cuteImg");

const cuteMessages = [
  "Seriously… itni cute kaise ho 🥺💗",
  "Tumhari smile pure happiness hai 😍✨",
  "Warning ⚠ Too much cuteness 💖",
  "Bas bas dil handle nahi ho raha 🥰"
];

const cuteImages = [
  "https://media.giphy.com/media/3oriO0OEd9QIDdllqo/giphy.gif",
  "https://media.giphy.com/media/l4FGuhL4U2WyjdkaY/giphy.gif",
  "https://media.giphy.com/media/MDJ9IbxxvDUQM/giphy.gif",
  "https://media.giphy.com/media/JIX9t2j0ZTN9S/giphy.gif"
];

let index = 0;

cuteBtn.onclick = () => {
  cuteText.innerText = cuteMessages[index];
  cuteImg.src = cuteImages[index];
  index = (index + 1) % cuteImages.length;
};
