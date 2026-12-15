const modeBtn = document.getElementById("modeBtn");
modeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
  const isLight = document.body.classList.contains("light");
  modeBtn.innerHTML = isLight ? "🌙 <span>DARK MODE</span>" : "☀️ <span>LIGHT MODE</span>";
});

const phrases = [
  "Wi-Fi detective by night.",
  "Bug negotiator on weekdays.",
  "Badminton smash enthusiast.",
  "Professional tab collector."
];
let phraseIndex = 0;
const rotatingText = document.getElementById("rotatingText");
setInterval(() => {
  phraseIndex = (phraseIndex + 1) % phrases.length;
  rotatingText.style.opacity = 0;
  setTimeout(() => {
    rotatingText.textContent = phrases[phraseIndex];
    rotatingText.style.opacity = 1;
  }, 220);
}, 2600);

document.getElementById("year").textContent = new Date().getFullYear();