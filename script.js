// Change these values first when you want to customize the project.
const matchData = {
  homeTeam: "ARS",
  awayTeam: "TOT",
  homeScore: 3,
  awayScore: 1,
  matchMinute: 77,
  kickoffHoursFromNow: 5,
};

const chants = [
  "North London is red",
  "Come on Arsenal",
  "The cannon is charged",
  "Lights down, volume up",
  "Red army rising",
  "One more goal",
];

const players = [
  {
    number: "07",
    name: "Saka",
    role: "Right wing ignition",
    stats: ["Acceleration 94", "Composure 91", "Crowd lift 99"],
  },
  {
    number: "08",
    name: "Odegaard",
    role: "Captain control tower",
    stats: ["Vision 96", "Tempo 93", "Press trigger 90"],
  },
  {
    number: "41",
    name: "Rice",
    role: "Midfield force field",
    stats: ["Duels 95", "Recovery 94", "Long range 88"],
  },
  {
    number: "06",
    name: "Saliba",
    role: "Back line lockdown",
    stats: ["Strength 92", "Timing 95", "Calm 97"],
  },
];

const canvas = document.getElementById("particleCanvas");
const context = canvas.getContext("2d");
const homeScore = document.getElementById("homeScore");
const awayScore = document.getElementById("awayScore");
const matchMinute = document.getElementById("matchMinute");
const matchStatus = document.getElementById("matchStatus");
const countdown = document.getElementById("countdown");
const chantTrack = document.getElementById("chantTrack");
const hypeButton = document.getElementById("hypeButton");
const scoreButton = document.getElementById("scoreButton");
const celebration = document.getElementById("celebration");
const playerNumber = document.getElementById("playerNumber");
const playerName = document.getElementById("playerName");
const playerRole = document.getElementById("playerRole");
const playerStatOne = document.getElementById("playerStatOne");
const playerStatTwo = document.getElementById("playerStatTwo");
const playerStatThree = document.getElementById("playerStatThree");
const signalLevel = document.getElementById("signalLevel");
const energyFill = document.getElementById("energyFill");
const tempoStat = document.getElementById("tempoStat");
const noiseStat = document.getElementById("noiseStat");

let particles = [];
let confetti = [];
let playerIndex = 0;
let energy = 88;
let kickoffTime = Date.now() + matchData.kickoffHoursFromNow * 60 * 60 * 1000;

function setupPage() {
  homeScore.textContent = matchData.homeScore;
  awayScore.textContent = matchData.awayScore;
  matchMinute.textContent = `${matchData.matchMinute}'`;
  buildTicker();
  showPlayer(0);
  resizeCanvas();
  createParticles();
  updateEnergy();
}

function buildTicker() {
  const repeatedChants = [...chants, ...chants, ...chants];
  chantTrack.innerHTML = repeatedChants
    .map((chant) => `<span>${chant}</span>`)
    .join("");
}

function showPlayer(index) {
  const player = players[index];
  playerNumber.textContent = player.number;
  playerName.textContent = player.name;
  playerRole.textContent = player.role;
  playerStatOne.textContent = player.stats[0];
  playerStatTwo.textContent = player.stats[1];
  playerStatThree.textContent = player.stats[2];
}

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function createParticles() {
  particles = [];

  for (let index = 0; index < 120; index++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2.5 + 0.8,
      speedX: Math.random() * 0.8 - 0.4,
      speedY: Math.random() * 0.7 + 0.2,
      color: Math.random() > 0.35 ? "#f7c948" : "#fff7ee",
    });
  }
}

function drawParticles() {
  context.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach((particle) => {
    particle.x += particle.speedX;
    particle.y += particle.speedY;

    if (particle.y > canvas.height + 10) {
      particle.y = -10;
      particle.x = Math.random() * canvas.width;
    }

    context.beginPath();
    context.fillStyle = particle.color;
    context.globalAlpha = 0.8;
    context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
    context.fill();
  });

  drawConfetti();
  context.globalAlpha = 1;
  requestAnimationFrame(drawParticles);
}

function drawConfetti() {
  confetti.forEach((piece) => {
    piece.x += piece.speedX;
    piece.y += piece.speedY;
    piece.rotation += piece.spin;
    piece.life -= 1;

    context.save();
    context.translate(piece.x, piece.y);
    context.rotate(piece.rotation);
    context.fillStyle = piece.color;
    context.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size * 0.55);
    context.restore();
  });

  confetti = confetti.filter((piece) => piece.life > 0 && piece.y < canvas.height + 30);
}

function launchConfetti(amount) {
  const colors = ["#d71920", "#f7c948", "#fff7ee"];

  for (let index = 0; index < amount; index++) {
    confetti.push({
      x: canvas.width / 2 + Math.random() * 140 - 70,
      y: canvas.height * 0.28,
      size: Math.random() * 10 + 5,
      speedX: Math.random() * 9 - 4.5,
      speedY: Math.random() * -8 - 2,
      rotation: Math.random() * Math.PI,
      spin: Math.random() * 0.24 - 0.12,
      life: 90 + Math.random() * 45,
      color: colors[Math.floor(Math.random() * colors.length)],
    });
  }
}

function updateCountdown() {
  const distance = Math.max(0, kickoffTime - Date.now());
  const hours = Math.floor(distance / (1000 * 60 * 60));
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  countdown.textContent = [hours, minutes, seconds]
    .map((unit) => String(unit).padStart(2, "0"))
    .join(":");
}

function rotatePlayer() {
  playerIndex = (playerIndex + 1) % players.length;
  showPlayer(playerIndex);
}

function updateEnergy() {
  signalLevel.textContent = `${Math.min(100, energy + 10)}%`;
  energyFill.style.width = `${energy}%`;

  if (energy > 93) {
    tempoStat.textContent = "Electric";
    noiseStat.textContent = "Maximum";
  } else {
    tempoStat.textContent = "Relentless";
    noiseStat.textContent = "Deafening";
  }
}

function fireHypeMode() {
  energy = Math.min(100, energy + 6);
  matchStatus.textContent = "CANNON HOT";
  launchConfetti(90);
  showCelebration("Arsenal");
  updateEnergy();

  window.setTimeout(() => {
    matchStatus.textContent = "HYPE MODE";
  }, 1600);
}

function simulateGoal() {
  matchData.homeScore += 1;
  matchData.matchMinute += 1;
  homeScore.textContent = matchData.homeScore;
  matchMinute.textContent = `${matchData.matchMinute}'`;
  energy = 100;
  launchConfetti(160);
  showCelebration("Goal");
  updateEnergy();
}

function showCelebration(text) {
  celebration.querySelector("span").textContent = text;
  celebration.classList.remove("is-active");

  window.setTimeout(() => {
    celebration.classList.add("is-active");
  }, 20);

  window.setTimeout(() => {
    celebration.classList.remove("is-active");
  }, 950);
}

window.addEventListener("resize", () => {
  resizeCanvas();
  createParticles();
});

hypeButton.addEventListener("click", fireHypeMode);
scoreButton.addEventListener("click", simulateGoal);

setupPage();
drawParticles();
updateCountdown();

window.setInterval(updateCountdown, 1000);
window.setInterval(rotatePlayer, 3200);
