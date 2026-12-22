const elements = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

elements.forEach((element) => observer.observe(element));

const prints = document.querySelectorAll('.hero-print, .banner-pattern');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function movePrints() {
  if (reduceMotion.matches) return;
  prints.forEach((print) => {
    const section = print.parentElement;
    const distance = section.getBoundingClientRect().top;
    print.style.setProperty('--move', `${-distance * 0.2}px`);
  });
}

window.addEventListener('scroll', movePrints, { passive: true });
movePrints();

let lastHeartTime = 0;

function createHeart(x, y) {
  const heart = document.createElement('span');
  heart.classList.add('cursor-heart');

  heart.textContent = '♥';
  heart.style.left = `${x}px`;
  heart.style.top = `${y}px`;

  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 800);
}

document.addEventListener('mousemove', (event) => {
  if (reduceMotion.matches) return;
  const now = Date.now();

  if (now - lastHeartTime < 60) return;
  lastHeartTime = now;
  createHeart(event.clientX, event.clientY);
});

const progress = document.querySelector('.scroll-progress');
function updateProgress() {
  const pageHeight = document.documentElement.scrollHeight - window.innerHeight;

  const percent = pageHeight > 0 ? window.scrollY / pageHeight * 100 : 0;
  progress.style.width = `${percent}%`;
}

window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('resize', updateProgress);
updateProgress();


//Drift

const zoomImage = document.querySelector('#zoom-image');
const zoomPane = document.querySelector('#zoom-pane');


if (window.Drift && zoomImage && zoomPane) {
  new Drift(zoomImage, {
    paneContainer: zoomPane,  
    inlinePane: false,        
    zoomFactor: 3.5,          
    hoverBoundingBox: true,   
    touchBoundingBox: true,   
    touchDelay: 200           
  });
}

//  Vanilla-tilt.js
if (window.VanillaTilt && !reduceMotion.matches) {
  VanillaTilt.init(document.querySelectorAll('.style-card'), {
    max: 12,           
    speed: 400,         
    scale: 1.03,        
    glare: true,        
    'max-glare': 0.35,  
    gyroscope: false    
  });
}

// Typed.js
const typedText = document.querySelector('#typed-text');

if (window.Typed && typedText && !reduceMotion.matches) {
  typedText.textContent = '';  
  new Typed(typedText, {
    strings: ['CONFIDENCE ♥', 'BIG LASHES ✦', 'CUTE NAILS ✿', 'BEING YOURSELF ★'],
    typeSpeed: 70,    
    backSpeed: 40,    
    backDelay: 1500,  
    loop: true        
  });
}

// canvas-confetti
const confettiButton = document.querySelector('#confetti-button');

if (window.confetti && confettiButton) {
  const heartShape = confetti.shapeFromText({ text: '♥', color: '#f52c96', scalar: 2, fontFamily: 'Arial, sans-serif' });

  confettiButton.addEventListener('click', () => {
    const rect = confettiButton.getBoundingClientRect();
    const origin = {
      x: (rect.left + rect.width / 2) / window.innerWidth,
      y: rect.top / window.innerHeight
    };
    const colors = ['#f52c96', '#ffadd4', '#fff1a9', '#9c245c'];

    confetti({ particleCount: 80, spread: 80, origin, colors, disableForReducedMotion: true });
    confetti({ particleCount: 30, spread: 110, origin, shapes: [heartShape], scalar: 2, disableForReducedMotion: true });
  });
}
