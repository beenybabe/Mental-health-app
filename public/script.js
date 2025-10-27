const affirmations = [
  "I am enough as I am.",
  "Peace begins with a deep breath.",
  "I release what I cannot control.",
  "My body and mind deserve rest.",
  "I choose calm over chaos.",
  "I am proud of my progress, no matter how small.",
];

function showAffirmation() {
  const random = affirmations[Math.floor(Math.random() * affirmations.length)];
  document.getElementById("affirmation-text").textContent = random;
}
