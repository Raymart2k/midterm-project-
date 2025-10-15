// Burger menu toggle
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
burger.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});

// Labs slideshow
let currentLab = 1;
const totalLabs = 5;

function showLab(n) {
  const slides = document.querySelectorAll('.lab-slide');
  slides.forEach(slide => slide.style.display = 'none');
  slides[n - 1].style.display = 'block';
}

function changeLab(step) {
  currentLab += step;
  if (currentLab > totalLabs) currentLab = 1;
  if (currentLab < 1) currentLab = totalLabs;
  showLab(currentLab);
}

showLab(currentLab);

// INTERVAL TEXT
const messages = [
  "Hi! Nice to meet you 👋",
  "Welcome to my portfolio 🚀",
  "Let's build something amazing together 💻"
];

let index = 0;
const typingText = document.querySelector(".typing-text");

function changeText() {
  typingText.style.opacity = 0;
  setTimeout(() => {
    typingText.textContent = messages[index];
    typingText.style.opacity = 1;
    index = (index + 1) % messages.length;
  }, 500);
}

setInterval(changeText, 4000);
changeText(); // Start immediately

// nav controls
document.querySelectorAll('nav a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    const offset = target.offsetTop - 70;
    window.scrollTo({ top: offset, behavior: 'smooth' });
  });
});

// Close burger menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.remove('show');
  });
});