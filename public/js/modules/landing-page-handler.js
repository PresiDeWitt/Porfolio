
// Network background animation con nodos bien formados
const canvas = document.getElementById('networkCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const nodes = [];
const nodeCount = 80;
const maxDistance = 150;
let mouseX = 0;
let mouseY = 0;
let isHovering = false;

class Node {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.radius = Math.random() * 3 + 1;
        this.originalRadius = this.radius;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);

        if (isHovering) {
            ctx.shadowColor = '#4dabf7';
            ctx.shadowBlur = 5;
            ctx.fillStyle = '#4dabf7';
        } else {
            ctx.shadowBlur = 0;
            ctx.fillStyle = '#4dabf7';
        }

        ctx.fill();
        ctx.shadowBlur = 0;
    }
}

// Create nodes
for (let i = 0; i < nodeCount; i++) {
    nodes.push(new Node());
}

function drawConnections() {
    for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
            const dx = nodes[i].x - nodes[j].x;
            const dy = nodes[i].y - nodes[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < maxDistance) {
                const opacity = (1 - distance / maxDistance) * (isHovering ? 0.6 : 0.4);
                ctx.beginPath();
                ctx.moveTo(nodes[i].x, nodes[i].y);
                ctx.lineTo(nodes[j].x, nodes[j].y);
                ctx.strokeStyle = `rgba(77, 171, 247, ${opacity})`;
                ctx.lineWidth = 0.5;
                ctx.stroke();
            }
        }
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    nodes.forEach(node => {
        node.update();
        node.draw();
    });

    drawConnections();
    requestAnimationFrame(animate);
}

animate();

// Create floating particles con efectos mejorados
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    for (let i = 0; i < 25; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 6 + 's';
        particle.style.animationDuration = (Math.random() * 4 + 4) + 's';
        particlesContainer.appendChild(particle);
    }
}

createParticles();

// Sistema de cursor personalizado
const customCursor = document.getElementById('customCursor');
const heroContainer = document.querySelector('.hero-container');

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    customCursor.style.left = e.clientX - 10 + 'px';
    customCursor.style.top = e.clientY - 10 + 'px';
});

heroContainer.addEventListener('mouseenter', () => {
    isHovering = true;
    customCursor.classList.add('hover');
});

heroContainer.addEventListener('mouseleave', () => {
    isHovering = false;
    customCursor.classList.remove('hover');
});

// Resize handler mejorado
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Reposicionar nodos si es necesario
    nodes.forEach(node => {
        if (node.x > canvas.width) node.x = canvas.width - 10;
        if (node.y > canvas.height) node.y = canvas.height - 10;
    });
});

// Smooth scroll for CTA button
document.querySelector('.cta-button').addEventListener('click', (e) => {
    e.preventDefault();
    // Aquí puedes agregar la lógica de scroll suave a tu portafolio
    console.log('Navegando al portafolio...');
});
