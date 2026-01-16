let currentStage = 1;
const ANNIVERSARY_DATE = "180624"; // TU FECHA
let heartsFound = 0;
const totalHearts = 5;

// Recompensas al tocar corazones
const heartRewards = [
    { img: 'img/4.jpeg', msg: '¡Encontraste el primero! ❤️' },
    { img: 'img/2.jpeg', msg: 'Eres lo más bonito de mi vida.' },
    { img: 'img/1.jpeg', msg: 'Amo cada momento contigo.' },
    { img: 'img/4.jpeg', msg: 'Gracias por ser como eres.' },
    { img: 'img/5.jpeg', msg: '¡Misión cumplida! Te amo.' }
];

// Lógica de Contraseña
const passcodeIn = document.getElementById('passcode-input');
const dots = document.querySelectorAll('.dot');

passcodeIn.addEventListener('input', (e) => {
    const val = e.target.value;
    dots.forEach((dot, i) => dot.classList.toggle('filled', i < val.length));

    if (val.length === 6) {
        if (val === ANNIVERSARY_DATE) {
            const music = document.getElementById('bg-music');
            music.play().catch(error => console.log("El navegador bloqueó el audio inicial"));
            nextStage(2);
        } else {
            document.getElementById('error-msg').classList.remove('hidden');
            setTimeout(() => {
                e.target.value = '';
                dots.forEach(d => d.classList.remove('filled'));
                document.getElementById('error-msg').classList.add('hidden');
            }, 1000);
        }
    }
});

function nextStage(num) {
    document.querySelector('.stage.active').classList.replace('active', 'hidden');
    setTimeout(() => {
        const next = document.getElementById(`stage-${num}`);
        next.classList.remove('hidden');
        next.classList.add('active');
        currentStage = num;
        if (num === 2) initGame();
        if (num === 4) startConfetti();
    }, 600);
}

function initGame() {
    const area = document.getElementById('game-area');
    for (let i = 0; i < totalHearts; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart-target';
        heart.innerHTML = '<i class="fa-solid fa-heart"></i>';
        heart.style.top = (Math.random() * 60 + 20) + '%';
        heart.style.left = (Math.random() * 80 + 10) + '%';
        
        heart.onclick = () => {
            showReward(i);
            heart.remove();
            heartsFound++;
            document.getElementById('heart-count').innerText = heartsFound;
            if (heartsFound === totalHearts) {
                setTimeout(() => document.getElementById('stage-2-success').classList.remove('hidden'), 2000);
            }
        };
        area.appendChild(heart);
    }
}

function showReward(idx) {
    const overlay = document.createElement('div');
    overlay.className = 'heart-popup-overlay';
    overlay.innerHTML = `<div class="heart-popup-content"><img src="${heartRewards[idx].img}" class="popup-img"><p>${heartRewards[idx].msg}</p></div>`;
    document.body.appendChild(overlay);
    setTimeout(() => {
        overlay.style.opacity = '0';
        setTimeout(() => overlay.remove(), 400);
    }, 2200);
}

function startConfetti() {
    const canvas = document.getElementById("confetti-canvas");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    let parts = Array.from({length: 80}, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        s: Math.random() * 6 + 4,
        c: ["#ff3366", "#ffffff", "#ffcc00"][Math.floor(Math.random() * 3)],
        v: Math.random() * 2 + 1
    }));
    function draw() {
        ctx.clearRect(0,0,canvas.width, canvas.height);
        parts.forEach(p => {
            p.y += p.v;
            if(p.y > canvas.height) p.y = -10;
            ctx.fillStyle = p.c;
            ctx.fillRect(p.x, p.y, p.s, p.s);
        });
        requestAnimationFrame(draw);
    }
    draw();
}

function toggleMusic() {
    const music = document.getElementById('bg-music');
    const icon = document.getElementById('music-icon');
    if (music.paused) {
        music.play();
        icon.classList.replace('fa-volume-mute', 'fa-music');
    } else {
        music.pause();
        icon.classList.replace('fa-music', 'fa-volume-mute');
    }
}