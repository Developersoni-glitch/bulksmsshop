import { motion } from "framer-motion";
import { useEffect, useRef, useCallback, useState } from "react";

// Particle class (unchanged)
const Particle = class {
  constructor(canvas) {
    this.canvas = canvas;
    this.reset();
  }

  reset() {
    this.x = Math.random() * this.canvas.width;
    this.y = Math.random() * this.canvas.height;
    this.size = Math.random() * 5 + 3;
    this.baseSize = this.size;
    this.speedX = (Math.random() - 0.5) * 1.5;
    this.speedY = (Math.random() - 0.5) * 1.2;
    this.opacity = Math.random() * 0.4 + 0.2;
    this.rotation = Math.random() * Math.PI * 2;
    this.rotationSpeed = Math.random() * 0.02 + 0.005;
    this.life = 1.0;
    this.maxLife = 2 + Math.random() * 3;
    this.hue = 260 + Math.random() * 60;
  }

  update(mouseX, mouseY, time) {
    this.x += this.speedX;
    this.y += this.speedY;
    this.rotation += this.rotationSpeed;
    this.life -= 1 / this.maxLife;
    this.opacity = this.life * (Math.random() * 0.3 + 0.2);
    this.size = this.baseSize * (1 + Math.sin(time * 0.005) * 0.3);

    if (this.x + this.size < 0 || this.x - this.size > this.canvas.width) this.speedX *= -1;
    if (this.y + this.size < 0 || this.y - this.size > this.canvas.height) this.speedY *= -1;

    const dx = this.x - mouseX;
    const dy = this.y - mouseY;
    const dist = Math.hypot(dx, dy);
    if (dist < 100 && dist > 0) {
      const force = (100 - dist) / 100 * 0.05;
      this.x += (dx / dist) * force;
      this.y += (dy / dist) * force;
    }

    if (this.life <= 0) this.reset();
  }

  draw(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation);
    ctx.shadowBlur = 20;
    ctx.shadowColor = `hsla(${this.hue}, 70%, 60%, ${this.opacity * 0.5})`;
    ctx.beginPath();
    ctx.arc(0, 0, this.size, 0, Math.PI * 2);
    const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, this.size);
    gradient.addColorStop(0, `hsla(${this.hue}, 80%, 70%, ${this.opacity})`);
    gradient.addColorStop(1, `hsla(${this.hue}, 60%, 40%, 0)`);
    ctx.fillStyle = gradient;
    ctx.fill();
    ctx.restore();
  }
};

// Orbit Icons Data - Email/SMS themed, blue
const ORBIT_CONFIG = [
  // Small orbit
  {
    radius: 0.35,
    duration: '45s',
    icons: ['fas fa-envelope', 'fas fa-paper-plane', 'fas fa-comment-dots', 'fas fa-users', 'fas fa-bolt'],
    reverse: false
  },
  // Medium
  {
    radius: 0.55,
    duration: '65s',
    icons: ['fas fa-mobile-alt', 'fas fa-chart-line', 'fas fa-bullhorn', 'fas fa-envelope-open', 'fas fa-rocket', 'fas fa-clock'],
    reverse: true
  },
  // Large
  {
    radius: 0.75,
    duration: '85s',
    icons: ['fas fa-sms', 'fas fa-globe', 'fas fa-share-alt', 'fas fa-tachometer-alt', 'fas fa-bell', 'fas fa-lightning-bolt', 'fas fa-check-circle'],
    reverse: false
  }
];

export default function ParticleHero({ 
  title = "Email Mastery",
  subtitle = "AI-powered email marketing platform with automation and insights.",
  videoSrc = "/my-project/public/videos/main.mp4",
  particleCount = 100 
}) {
  const particleCanvasRef = useRef(null);
  const orbitCanvasRef = useRef(null);
  const particlesRef = useRef([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef(0);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const timeRef = useRef(0);

  // Unified animation for both canvases
  const animate = useCallback((particleCanvas, orbitCanvas) => {
    if (!particleCanvas?.parentElement || !orbitCanvas?.parentElement) return;

    const pCtx = particleCanvas.getContext("2d");
    const oCtx = orbitCanvas.getContext("2d");

    // Update time
    timeRef.current += 0.016;

    // === ORBITS FIRST (background) ===
    oCtx.save();
    oCtx.globalCompositeOperation = 'destination-over';
    
    // Clear orbits with subtle trail
    oCtx.fillStyle = "rgba(255, 255, 255, 0.95)";
    oCtx.fillRect(0, 0, orbitCanvas.width, orbitCanvas.height);

    // Draw orbits
    const centerX = orbitCanvas.width / 2;
    const centerY = orbitCanvas.height / 2;

    ORBIT_CONFIG.forEach((config, orbitIndex) => {
      const radius = Math.min(centerX, centerY) * config.radius;
      const angleOffset = (timeRef.current / parseFloat(config.duration)) * Math.PI * 2 * (config.reverse ? -1 : 1);

      // Subtle blue circle border
      oCtx.strokeStyle = `rgba(59, 130, 246, 0.25)`;
      oCtx.lineWidth = 2;
      oCtx.setLineDash([5, 10]);
      oCtx.beginPath();
      oCtx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      oCtx.stroke();

      // Icons on orbit
      config.icons.forEach((iconClass, i) => {
        const angle = (i / config.icons.length) * Math.PI * 2 + angleOffset;
        const x = centerX + Math.cos(angle) * radius;
        const y = centerY + Math.sin(angle) * radius;

        oCtx.save();
        oCtx.translate(x, y);
        oCtx.rotate(angle + Math.PI / 2); // Face outward

        // Large blue icon (64px)
        oCtx.font = 'bold 64px "Font Awesome 6 Free"';
        oCtx.fillStyle = `rgba(59, 130, 246, 0.4)`;
        oCtx.textAlign = 'center';
        oCtx.textBaseline = 'middle';
        oCtx.shadowColor = 'rgba(59, 130, 246, 0.3)';
        oCtx.shadowBlur = 8;

        if (iconClass.includes('paper-plane')) unicode = '\uf1d8';
        if (iconClass.includes('comment-dots')) unicode = '\uf27b';
        if (iconClass.includes('users')) unicode = '\uf0c0';
        if (iconClass.includes('bolt')) unicode = '\uf0e7';
        if (iconClass.includes('mobile-alt')) unicode = '\uf3cd';
        if (iconClass.includes('chart-line')) unicode = '\uf201';
        if (iconClass.includes('bullhorn')) unicode = '\uf0a1';
        if (iconClass.includes('rocket')) unicode = '\uf135';
        if (iconClass.includes('clock')) unicode = '\uf017';
        if (iconClass.includes('sms')) unicode = '\uf7cd';
        if (iconClass.includes('globe')) unicode = '\uf0ac';
        if (iconClass.includes('share-alt')) unicode = '\uf1e0';
        if (iconClass.includes('tachometer-alt')) unicode = '\uf0e4';
        if (iconClass.includes('bell')) unicode = '\uf0f3';
        if (iconClass.includes('lightning-bolt')) unicode = '\uf0e7';
        if (iconClass.includes('check-circle')) unicode = '\uf058';

        oCtx.font = 'normal 900 64px "Font Awesome 6 Free"'; // Solid style
        oCtx.fillText(unicode, 0, 3); // Slight offset for crispness
        oCtx.restore();
      });
    });
    oCtx.restore();

    // === PARTICLES ON TOP ===
    pCtx.fillStyle = "rgba(255, 255, 255, 0.12)";
    pCtx.fillRect(0, 0, particleCanvas.width, particleCanvas.height);

    particlesRef.current.forEach(p => {
      p.update(mouseRef.current.x, mouseRef.current.y, timeRef.current * 1000);
      p.draw(pCtx);
    });

    rafRef.current = requestAnimationFrame(() => animate(particleCanvas, orbitCanvas));
  }, []);

  const handleResize = useCallback((canvas) => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    setDimensions({ width: canvas.width, height: canvas.height });
    particlesRef.current.forEach(p => p.canvas = canvas);
  }, []);

  useEffect(() => {
    const particleCanvas = particleCanvasRef.current;
    const orbitCanvas = orbitCanvasRef.current;
    
    if (!particleCanvas || !orbitCanvas) return;

    const ctxP = particleCanvas.getContext("2d");
    const ctxO = orbitCanvas.getContext("2d");
    
    // Font Awesome font load for orbits
    const checkFont = () => {
      ctxO.font = '64px "Font Awesome 6 Free"';
      if (ctxO.measureText('a').width > 0) {
        // Init particles
        for (let i = 0; i < particleCount; i++) {
          particlesRef.current.push(new Particle(particleCanvas));
        }
        // Start animation
        rafRef.current = requestAnimationFrame(() => animate(particleCanvas, orbitCanvas));
      } else {
        requestAnimationFrame(checkFont);
      }
    };
    checkFont();

    // Mouse/Touch
    const handleMouse = (e) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };
    const throttledMouse = (e) => requestAnimationFrame(() => handleMouse(e));
    const handleTouch = (e) => {
      const touch = e.touches[0];
      mouseRef.current.x = touch.clientX;
      mouseRef.current.y = touch.clientY;
    };

    particleCanvas.addEventListener('mousemove', throttledMouse);
    particleCanvas.addEventListener('touchmove', handleTouch, { passive: true });

    // Resize
    window.addEventListener('resize', () => handleResize(particleCanvas));
    const ro = new ResizeObserver(() => handleResize(particleCanvas));
    ro.observe(particleCanvas);

    return () => {
      cancelAnimationFrame(rafRef.current);
      particleCanvas.removeEventListener('mousemove', throttledMouse);
      particleCanvas.removeEventListener('touchmove', handleTouch);
      window.removeEventListener('resize', handleResize);
      ro.disconnect();
    };
  }, [animate, handleResize, particleCount]);

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50 overflow-hidden">
      {/* Orbit Canvas (z-0) */}
      <canvas
        ref={orbitCanvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ zIndex: 0, display: dimensions.width ? 'block' : 'none' }}
      />
      {/* Particle Canvas (z-10) */}
      <canvas
        ref={particleCanvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ zIndex: 10, display: dimensions.width ? 'block' : 'none' }}
      />

      {/* Content z-20 */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-10 items-center min-h-screen">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-1"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent drop-shadow-lg">
            {title}
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-8 leading-relaxed max-w-lg">
            {subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-2xl font-semibold hover:shadow-2xl hover:shadow-blue-500/25 transition-all duration-300"
            >
              Start Free
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              className="px-8 py-4 border-2 border-blue-200 rounded-2xl font-semibold text-blue-700 hover:bg-blue-50 transition-all duration-300"
            >
              Watch Demo
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="bg-white/70 backdrop-blur-xl p-6 md:p-8 rounded-3xl shadow-2xl border border-white/50">
            <video
              src={videoSrc}
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-64 md:h-80 lg:h-96 object-cover rounded-2xl"
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
