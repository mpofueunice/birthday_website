// Navigation menu
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

if (menuBtn && navMenu) {
  menuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("show");
  });
}

// Highlight current page in the navigation.
const currentPage = window.location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav a").forEach((link) => {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
  }
});

const surpriseBtn = document.getElementById("surpriseBtn");
const hiddenSurprise = document.getElementById("hiddenSurprise");

if (surpriseBtn && hiddenSurprise) {
  surpriseBtn.addEventListener("click", () => {
    hiddenSurprise.classList.add("show");
    surpriseBtn.textContent = "Surprise Unlocked ⚡";
    launchConfetti();
  });
}

// Floating icons in the background.
const heartIcons = ["⚡", "★", "🎮", "🏆", "🔥", "✨"];
function createFloatingHeart() {
  const heart = document.createElement("span");
  heart.className = "floating-heart";
  heart.textContent = heartIcons[Math.floor(Math.random() * heartIcons.length)];
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = 5 + Math.random() * 5 + "s";
  heart.style.fontSize = 16 + Math.random() * 22 + "px";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 10000);
}

setInterval(createFloatingHeart, 650);

// Confetti burst for the surprise page.
function launchConfetti() {
  const colors = ["#00d4ff", "#2563eb", "#facc15", "#ffffff", "#38bdf8"];

  for (let i = 0; i < 70; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDelay = Math.random() * 0.5 + "s";
    piece.style.animationDuration = 1.8 + Math.random() * 1.8 + "s";
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 4200);
  }
}

// Tilt cards gently with the mouse for a premium feel.
document.querySelectorAll(".hero-card, .gallery-card, .reason-card").forEach((card) => {
  card.addEventListener("mousemove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateX = (y / rect.height - 0.5) * -8;
    const rotateY = (x / rect.width - 0.5) * 8;
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

const cards = document.querySelectorAll('.card');
window.addEventListener('scroll', () => {
  cards.forEach(card => {
    const rect = card.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      card.classList.add('show');
    }
  });
});
