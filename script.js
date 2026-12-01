// ====================================
// CHRISTMAS 2027 JAVASCRIPT
// ====================================

// 1. FALLING SNOW

const snowContainer = document.getElementById("snow-container");

function createSnow() {
  const snow = document.createElement("div");

  snow.className = "snowflake";
  snow.textContent = "❄";

  snow.style.left = Math.random() * 100 + "vw";

  snow.style.fontSize = 10 + Math.random() * 16 + "px";

  const duration = 5 + Math.random() * 5;

  snow.style.animationDuration = duration + "s";

  snowContainer.appendChild(snow);

  setTimeout(() => {
    snow.remove();
  }, duration * 1000);
}

setInterval(createSnow, 300);

// 2. COUNTDOWN

const newYearDate = new Date("2027-01-01T00:00:00+03:00").getTime();

function updateCountdown() {
  const difference = newYearDate - Date.now();

  if (difference <= 0) {
    ["days", "hours", "minutes", "seconds"].forEach((id) => {
      document.getElementById(id).textContent = "00";
    });

    document.querySelector(".countdown-section h3").textContent =
      "HAPPY NEW YEAR 2027! 🎉";

    return;
  }

  const days = Math.floor(difference / 86400000);

  const hours = Math.floor((difference / 3600000) % 24);

  const minutes = Math.floor((difference / 60000) % 60);

  const seconds = Math.floor((difference / 1000) % 60);

  document.getElementById("days").textContent = String(days).padStart(2, "0");

  document.getElementById("hours").textContent = String(hours).padStart(2, "0");

  document.getElementById("minutes").textContent = String(minutes).padStart(
    2,
    "0",
  );

  document.getElementById("seconds").textContent = String(seconds).padStart(
    2,
    "0",
  );
}

updateCountdown();

setInterval(updateCountdown, 1000);

// 3. FIREWORKS

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let particles = [];

const colors = [
  "#FFD700",
  "#FF3366",
  "#00FFFF",
  "#FF69B4",
  "#00FF66",
  "#FFFFFF",
  "#A855F7",
];

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = window.innerWidth * dpr;

  canvas.height = window.innerHeight * dpr;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

function createFirework() {
  if (particles.length > 450) return;

  const x = Math.random() * window.innerWidth;

  const y = 50 + Math.random() * window.innerHeight * 0.48;

  const color = colors[Math.floor(Math.random() * colors.length)];

  for (let i = 0; i < 45; i++) {
    const angle = Math.random() * Math.PI * 2;

    const speed = 1.5 + Math.random() * 3;

    particles.push({
      x: x,
      y: y,

      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,

      life: 75,
      color: color,

      size: 1.5 + Math.random() * 2,
    });
  }
}

function animateFireworks() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];

    p.x += p.vx;
    p.y += p.vy;

    p.vy += 0.025;

    p.vx *= 0.985;
    p.vy *= 0.985;

    p.life--;

    ctx.globalAlpha = Math.max(0, p.life / 75);

    ctx.fillStyle = p.color;

    ctx.beginPath();

    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

    ctx.fill();

    if (p.life <= 0) {
      particles.splice(i, 1);
    }
  }

  ctx.globalAlpha = 1;

  requestAnimationFrame(animateFireworks);
}

animateFireworks();

// 4. AUTOMATIC FIREWORKS

function automaticFireworks() {
  createFirework();

  setTimeout(createFirework, 700);
}

setInterval(automaticFireworks, 3500);

// 5. CELEBRATE BUTTON

function celebrate() {
  const message = document.getElementById("message");

  message.textContent = "🎆 Merry Christmas & Happy New Year 2027! 🎉";

  for (let i = 0; i < 5; i++) {
    setTimeout(() => {
      createFirework();
    }, i * 350);
  }
}

// 6. MUSIC PLAYER

const music = document.getElementById("christmasMusic");

music.volume = 0.5;

music.addEventListener("error", () => {
  console.log("Music file not found. Check christmas-music.mp3");
});

console.log("CHRISTMAS WEBSITE READY!");
