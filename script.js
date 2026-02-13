const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const messageContainer = document.getElementById('messageContainer');
const card = document.querySelector('.card');
const canvas = document.getElementById('starryCanvas');
const ctx = canvas.getContext('2d');

let yesSize = 1;
const messages = [
    "¿Estás segura?",
    "¡Por favor Luciana!",
    "No me hagas esto 🥺",
    "¡Piénsalo bien!",
    "Sé que quieres decir que SÍ ❤️",
    "¡Anda, di que sí!",
    "¡No me rompas el corazón! 💔",
    "¡Solo di que sí!",
    "¡Vamos, dale al botón amarillo!",
    "¡Te prometo que te gustará!",
    "¡Por favor, por favor, por favor!",
    "¡Di que sí ya! 😍"
];

let messageIndex = 0;
let scene = 'stars'; // 'stars' or 'bouquet'

// Canvas Sizing
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// ==========================================
// SCENE 1: ADVANCED STARRY NIGHT (Van Gogh)
// ==========================================
const particleCount = 1000;
const particles = [];

// Flow field settings
let curve = 0.005;
let speed = 0.6; // Slightly slower for elegance

class StarParticle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = 0;
        this.speedY = 0;
        this.color = ['#1a1a40', '#375291', '#88c0d0', '#f2c744', '#f2f2f2'][Math.floor(Math.random() * 5)];
        this.angle = 0;
    }

    update() {
        this.angle = (Math.cos(this.x * curve) + Math.sin(this.y * curve)) * 5;
        this.speedX = Math.cos(this.angle) * speed;
        this.speedY = Math.sin(this.angle) * speed;
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0) this.x = canvas.width;
        if (this.x > canvas.width) this.x = 0;
        if (this.y < 0) this.y = canvas.height;
        if (this.y > canvas.height) this.y = 0;
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.ellipse(this.x, this.y, this.size * 2, this.size, this.angle, 0, Math.PI * 2);
        ctx.fill();
    }
}

for (let i = 0; i < particleCount; i++) {
    particles.push(new StarParticle());
}

// ==========================================
// SCENE 2: PROCEDURAL BOUQUET
// ==========================================
const flowers = [];

class Flower {
    constructor(x, y, type) {
        this.x = x;
        this.y = y;
        this.type = type;
        this.scale = 0;
        this.maxScale = Math.random() * 0.6 + 0.6; // Slightly larger
        this.growthRate = 0.015;
        this.angle = Math.random() * Math.PI * 2;
    }

    grow() {
        if (this.scale < this.maxScale) this.scale += this.growthRate;
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.scale(this.scale, this.scale);
        ctx.rotate(this.angle); // Rotate the whole flower slightly? Or just petals.
        // Actually, let's reset rotation for the flower uprightness, but allow some random jitter.
        // For now, keep it simple.

        if (this.type === 'sunflower') this.drawSunflower();
        else this.drawRose();

        ctx.restore();
    }

    drawSunflower() {
        const petalCount = 20;
        ctx.fillStyle = '#ffb703';
        for (let i = 0; i < petalCount; i++) {
            ctx.rotate((Math.PI * 2) / petalCount);
            ctx.beginPath();
            ctx.ellipse(0, 60, 15, 60, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.fillStyle = '#fb8500';
            ctx.ellipse(0, 50, 5, 40, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ffb703';
        }
        ctx.beginPath();
        ctx.arc(0, 0, 40, 0, Math.PI * 2);
        ctx.fillStyle = '#3e1f08';
        ctx.fill();
    }

    drawRose() {
        ctx.fillStyle = '#d90429';
        for (let i = 0; i < 6; i++) {
            ctx.rotate(1);
            ctx.beginPath();
            ctx.arc(20, 0, 30, 0, Math.PI * 2);
            ctx.fillStyle = `hsl(348, 83%, ${30 + i * 5}%)`;
            ctx.fill();
        }
        for (let i = 0; i < 15; i++) {
            ctx.rotate(0.5);
            ctx.beginPath();
            ctx.ellipse(10, 0, 20 - i, 10, 0, 0, Math.PI * 2);
            ctx.fillStyle = `hsl(348, 83%, ${40 + i * 3}%)`;
            ctx.fill();
        }
    }
}

function initBouquet() {
    for (let i = 0; i < 40; i++) {
        // Spread horizontally
        const x = canvas.width / 2 + (Math.random() - 0.5) * 600;
        // Position vertically at the BOTTOM to leave space at top
        const y = canvas.height - 150 + (Math.random() - 0.5) * 200;
        const type = Math.random() > 0.4 ? 'rose' : 'sunflower';
        flowers.push(new Flower(x, y, type));
    }
    flowers.sort((a, b) => a.y - b.y);
}

// ==========================================
// ANIMATION LOOP
// ==========================================
function animate() {
    if (scene === 'stars') {
        ctx.fillStyle = 'rgba(11, 16, 38, 0.2)'; // More trails
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => { p.update(); p.draw(); });
    } else if (scene === 'bouquet') {
        // Redraw background
        const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        gradient.addColorStop(0, '#ff9a44');
        gradient.addColorStop(0.5, '#fc6767');
        gradient.addColorStop(1, '#6b2d2d');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Flowers
        flowers.forEach(f => { f.grow(); f.draw(); });
    }
    requestAnimationFrame(animate);
}
animate();

// ==========================================
// INTERACTIONS
// ==========================================
noBtn.addEventListener('click', () => {
    yesSize += 0.3;
    yesBtn.style.transform = `scale(${yesSize})`;

    // Cycle messages
    messageContainer.style.opacity = '0';
    setTimeout(() => {
        messageContainer.innerText = messages[messageIndex];
        messageContainer.style.opacity = '1';
        messageIndex = (messageIndex + 1) % messages.length;
    }, 200);
});

// Using onclick to ensure singular binding
yesBtn.onclick = () => {
    // 1. Fade out card
    card.style.transition = 'opacity 1s ease';
    card.style.opacity = '0';

    setTimeout(() => {
        card.style.display = 'none';

        // 2. Start Bouquet Scene
        scene = 'bouquet';
        initBouquet();

        // 3. Create Text Overlay
        const overlay = document.createElement('div');
        overlay.style.position = 'absolute';
        overlay.style.top = '15%';
        overlay.style.left = '50%';
        overlay.style.transform = 'translate(-50%, 0)';
        overlay.style.textAlign = 'center';
        overlay.style.width = '100%';
        overlay.style.zIndex = '100';
        overlay.style.opacity = '0';
        overlay.style.transition = 'opacity 2s ease 1s';

        // Styles for Great Vibes font
        const titleStyle = `
            font-family: 'Great Vibes', cursive;
            font-size: 5rem;
            color: #fff;
            text-shadow: 0 0 10px #ffcc00, 0 0 20px #ffcc00, 0 0 40px #ff4d6d;
            margin-bottom: 20px;
            line-height: 1.2;
        `;

        const subStyle = `
            font-family: 'Outfit', sans-serif;
            font-size: 2rem;
            color: #ffe5ec;
            text-shadow: 0 0 15px rgba(255, 77, 109, 1);
            margin-top: 15px;
            font-weight: 700;
        `;

        overlay.innerHTML = `
            <h1 style="${titleStyle}">¡Sabía que dirías que sí! ❤️</h1>
            <p style="${subStyle}">Eres mi sol y mis estrellas, Luciana.</p>
            <p style="${subStyle}">Te amo mucho mi potona 🥰</p>
        `;

        document.body.appendChild(overlay);

        requestAnimationFrame(() => {
            overlay.style.opacity = '1';
        });

    }, 800);
};
