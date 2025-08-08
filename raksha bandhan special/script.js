const canvas = document.getElementById('fireworks');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.onresize = resizeCanvas;

let particles = [];

function firework(x = window.innerWidth / 2, y = window.innerHeight / 2) {
  for (let i = 0; i < 50; i++) {
    particles.push({
      x: x,
      y: y,
      speed: Math.random() * 4 + 2,
      angle: Math.random() * 2 * Math.PI,
      radius: Math.random() * 3 + 1,
      alpha: 1
    });
  }
}

canvas.addEventListener('click', function(e) {
  firework(e.clientX, e.clientY);
});

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p, i) => {
    const vx = Math.cos(p.angle) * p.speed;
    const vy = Math.sin(p.angle) * p.speed;
    p.x += vx;
    p.y += vy;
    p.alpha -= 0.01;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, 2 * Math.PI);
    ctx.fillStyle = "rgba(255, 100, 150," + p.alpha + ")";
    ctx.fill();
    if (p.alpha <= 0) particles.splice(i, 1);
  });
  requestAnimationFrame(animate);
}

animate();
document.addEventListener("click", function(event) {
    const canvas = document.createElement("canvas");
    canvas.style.position = "fixed";
    canvas.style.top = 0;
    canvas.style.left = 0;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.style.pointerEvents = "none";
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");
    const particles = [];

    const colors = ["#ff4b5c", "#ffb400", "#9b5de5", "#00f5d4"];
    const x = event.clientX;
    const y = event.clientY;

    for (let i = 0; i < 30; i++) {
        particles.push({
            x: x,
            y: y,
            radius: Math.random() * 4 + 1,
            color: colors[Math.floor(Math.random() * colors.length)],
            velocityX: (Math.random() - 0.5) * 8,
            velocityY: (Math.random() - 0.5) * 8,
            alpha: 1
        });
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach((p, index) => {
            p.x += p.velocityX;
            p.y += p.velocityY;
            p.alpha -= 0.02;
            if (p.alpha <= 0) {
                particles.splice(index, 1);
            } else {
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.globalAlpha = p.alpha;
                ctx.fill();
                ctx.globalAlpha = 1;
            }
        });
        if (particles.length > 0) {
            requestAnimationFrame(animate);
        } else {
            document.body.removeChild(canvas);
        }
    }

    animate();
});