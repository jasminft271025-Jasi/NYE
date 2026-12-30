/**
 * Living Multi-Layer Galaxy Background
 * - Parallax starfields across 3 depth layers
 * - Delicate constellation connections
 * - Drifting champagne-gold dust particles
 * - Occasional shooting stars
 * - Modes: 'ambient', 'converge' (Screen 4 anticipation)
 * - One-shot golden spark bursts (Screen 5 grand reveal / replay)
 */

const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export class GalaxyBackground {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d", { alpha: true });
    this.width = 0;
    this.height = 0;
    this.dpr = 1;
    this.rafId = null;
    this.lastTime = 0;
    this.elapsed = 0;

    // Cursor parallax state
    this.pointer = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 };

    // Visual mode
    this.mode = "ambient"; // 'ambient' | 'converge'
    this.luminance = 1;
    this.targetLuminance = 1;

    // Scene objects
    this.stars = [];
    this.goldDust = [];
    this.constellations = [];
    this.shootingStars = [];
    this.sparks = [];
    this.nextShootingStar = 3.5;

    this.handleResize = this.handleResize.bind(this);
    this.handlePointerMove = this.handlePointerMove.bind(this);
    this.tick = this.tick.bind(this);
  }

  start() {
    this.handleResize();
    window.addEventListener("resize", this.handleResize, { passive: true });
    window.addEventListener("pointermove", this.handlePointerMove, { passive: true });

    if (REDUCED_MOTION) {
      this.renderStatic();
      return;
    }

    this.lastTime = performance.now();
    this.rafId = requestAnimationFrame(this.tick);
  }

  destroy() {
    if (this.rafId) cancelAnimationFrame(this.rafId);
    window.removeEventListener("resize", this.handleResize);
    window.removeEventListener("pointermove", this.handlePointerMove);
  }

  setMode(mode) {
    this.mode = mode;
    this.targetLuminance = mode === "converge" ? 1.45 : 1;
  }

  triggerCelebration() {
    if (REDUCED_MOTION) return;
    const cx = this.width * 0.5;
    const cy = this.height * 0.36;
    // Two gentle, staggered golden star bursts
    this.spawnSparkBurst(cx - this.width * 0.18, cy, 26, "#D6B779");
    this.spawnSparkBurst(cx + this.width * 0.18, cy + 22, 26, "#EBD4A0");
    setTimeout(() => {
      if (!this.canvas) return;
      this.spawnSparkBurst(cx, cy - 30, 34, "#F5F0E6");
    }, 340);
  }

  spawnSparkBurst(x, y, count, color) {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.32;
      const speed = 38 + Math.random() * 115;
      this.sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: 1.1 + Math.random() * 1.1,
        size: 1.1 + Math.random() * 2.1,
        color,
      });
    }
  }

  handleResize() {
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

    this.initScene();
    if (REDUCED_MOTION) {
      this.renderStatic();
    }
  }

  handlePointerMove(e) {
    if (this.width === 0 || this.height === 0) return;
    this.pointer.targetX = e.clientX / this.width;
    this.pointer.targetY = e.clientY / this.height;
  }

  initScene() {
    const area = this.width * this.height;
    const isMobile = this.width < 700;
    const starCount = Math.min(isMobile ? 120 : 240, Math.max(80, Math.floor(area / 6200)));

    // 3 depth layers for parallax & richness
    this.stars = Array.from({ length: starCount }, () => {
      const layer = Math.random() < 0.58 ? 0 : Math.random() < 0.72 ? 1 : 2;
      const tintRoll = Math.random();
      let color = "#F5F0E6";
      if (tintRoll > 0.78) color = "#D6B779";
      else if (tintRoll > 0.62) color = "#B9C9E8";
      else if (tintRoll > 0.5) color = "#C5B9DE";

      return {
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        layer,
        radius: layer === 0 ? 0.55 + Math.random() * 0.7 : layer === 1 ? 0.9 + Math.random() * 0.9 : 1.3 + Math.random() * 1.15,
        baseAlpha: layer === 0 ? 0.25 + Math.random() * 0.42 : layer === 1 ? 0.4 + Math.random() * 0.45 : 0.58 + Math.random() * 0.4,
        twinkleSpeed: 0.7 + Math.random() * 1.9,
        twinklePhase: Math.random() * Math.PI * 2,
        driftX: (Math.random() - 0.5) * (layer + 1) * 2.2,
        driftY: -(1.2 + Math.random() * 2.6) * (layer * 0.45 + 0.5),
        color,
      };
    });

    // Floating champagne-gold dust particles
    const dustCount = isMobile ? 22 : 42;
    this.goldDust = Array.from({ length: dustCount }, () => ({
      x: Math.random() * this.width,
      y: Math.random() * this.height,
      vx: (Math.random() - 0.5) * 12,
      vy: -(4 + Math.random() * 10),
      size: 1.2 + Math.random() * 2.6,
      alpha: 0.16 + Math.random() * 0.34,
      phase: Math.random() * Math.PI * 2,
    }));

    // Subtle delicate constellations (2 or 3 clusters near corners/sides)
    this.constellations = this.buildConstellations(isMobile ? 2 : 3);
  }

  buildConstellations(count) {
    const anchors = [
      { cx: 0.16, cy: 0.22 },
      { cx: 0.84, cy: 0.26 },
      { cx: 0.78, cy: 0.76 },
    ].slice(0, count);

    return anchors.map((anchor) => {
      const nodeCount = 5;
      const spread = Math.min(this.width, this.height) * 0.11;
      const nodes = Array.from({ length: nodeCount }, (_, i) => {
        const angle = (Math.PI * 2 * i) / nodeCount + Math.random() * 0.6;
        const dist = spread * (0.35 + Math.random() * 0.75);
        return {
          x: anchor.cx * this.width + Math.cos(angle) * dist,
          y: anchor.cy * this.height + Math.sin(angle) * dist,
          r: 1.1 + Math.random() * 1.1,
        };
      });
      const edges = [];
      for (let i = 0; i < nodes.length - 1; i++) {
        edges.push([i, i + 1]);
      }
      if (nodes.length > 3) edges.push([1, 3]);
      return { nodes, edges };
    });
  }

  spawnShootingStar() {
    const startX = Math.random() * this.width * 0.82;
    const startY = Math.random() * this.height * 0.42;
    const angle = Math.PI * (0.14 + Math.random() * 0.14);
    const speed = 420 + Math.random() * 240;
    this.shootingStars.push({
      x: startX,
      y: startY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      length: 95 + Math.random() * 90,
      life: 0,
      maxLife: 0.75 + Math.random() * 0.55,
    });
  }

  renderStatic() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);
    this.drawConstellations(ctx, 0, 0);
    for (const star of this.stars) {
      ctx.globalAlpha = star.baseAlpha;
      ctx.fillStyle = star.color;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  tick(now) {
    const dt = Math.min(0.05, (now - this.lastTime) / 1000);
    this.lastTime = now;
    this.elapsed += dt;

    // Smooth pointer parallax easing
    this.pointer.x += (this.pointer.targetX - this.pointer.x) * Math.min(1, dt * 3.5);
    this.pointer.y += (this.pointer.targetY - this.pointer.y) * Math.min(1, dt * 3.5);
    this.luminance += (this.targetLuminance - this.luminance) * Math.min(1, dt * 2.2);

    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    const offsetX = (this.pointer.x - 0.5) * 32;
    const offsetY = (this.pointer.y - 0.5) * 24;

    // Subtle constellations
    this.drawConstellations(ctx, -offsetX * 0.35, -offsetY * 0.35);

    // Multi-layer stars
    for (const star of this.stars) {
      star.x += star.driftX * dt;
      star.y += star.driftY * dt;

      if (star.x < -10) star.x = this.width + 10;
      if (star.x > this.width + 10) star.x = -10;
      if (star.y < -10) star.y = this.height + 10;
      if (star.y > this.height + 10) star.y = -10;

      const parallax = star.layer === 0 ? 0.25 : star.layer === 1 ? 0.6 : 1.05;
      const px = star.x - offsetX * parallax;
      const py = star.y - offsetY * parallax;

      const twinkle = 0.72 + 0.28 * Math.sin(this.elapsed * star.twinkleSpeed + star.twinklePhase);
      const alpha = Math.min(1, star.baseAlpha * twinkle * this.luminance);

      ctx.globalAlpha = alpha;
      ctx.fillStyle = star.color;
      ctx.beginPath();
      ctx.arc(px, py, star.radius, 0, Math.PI * 2);
      ctx.fill();

      if (star.layer === 2 && star.radius > 1.8) {
        ctx.globalAlpha = alpha * 0.24;
        ctx.beginPath();
        ctx.arc(px, py, star.radius * 3.1, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Floating champagne-gold dust particles (converge gently in Screen 4)
    const cx = this.width * 0.5;
    const cy = this.height * 0.5;
    for (const p of this.goldDust) {
      if (this.mode === "converge") {
        const dx = cx - p.x;
        const dy = cy - p.y;
        const dist = Math.hypot(dx, dy) || 1;
        p.x += (dx / dist) * (90 + Math.min(200, dist * 0.45)) * dt;
        p.y += (dy / dist) * (90 + Math.min(200, dist * 0.45)) * dt;
        if (dist < 18) {
          const edgeAngle = Math.random() * Math.PI * 2;
          const r = Math.max(this.width, this.height) * 0.55;
          p.x = cx + Math.cos(edgeAngle) * r;
          p.y = cy + Math.sin(edgeAngle) * r;
        }
      } else {
        p.x += (p.vx + Math.sin(this.elapsed * 0.7 + p.phase) * 5) * dt;
        p.y += p.vy * dt;
        if (p.y < -12) {
          p.y = this.height + 12;
          p.x = Math.random() * this.width;
        }
        if (p.x < -12) p.x = this.width + 12;
        if (p.x > this.width + 12) p.x = -12;
      }

      const alpha = Math.min(0.85, p.alpha * (0.78 + 0.22 * Math.sin(this.elapsed * 1.4 + p.phase)) * this.luminance);
      const px = p.x - offsetX * 0.85;
      const py = p.y - offsetY * 0.85;

      const grad = ctx.createRadialGradient(px, py, 0, px, py, p.size * 2.8);
      grad.addColorStop(0, `rgba(235, 212, 160, ${alpha})`);
      grad.addColorStop(1, "rgba(214, 183, 121, 0)");
      ctx.globalAlpha = 1;
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(px, py, p.size * 2.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Shooting stars
    this.nextShootingStar -= dt;
    if (this.nextShootingStar <= 0 && this.mode === "ambient") {
      this.spawnShootingStar();
      this.nextShootingStar = 6 + Math.random() * 9;
    }

    for (let i = this.shootingStars.length - 1; i >= 0; i--) {
      const s = this.shootingStars[i];
      s.life += dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      const progress = s.life / s.maxLife;
      if (progress >= 1) {
        this.shootingStars.splice(i, 1);
        continue;
      }

      const fade = Math.sin(progress * Math.PI);
      const norm = Math.hypot(s.vx, s.vy) || 1;
      const tailX = s.x - (s.vx / norm) * s.length;
      const tailY = s.y - (s.vy / norm) * s.length;

      const grad = ctx.createLinearGradient(s.x, s.y, tailX, tailY);
      grad.addColorStop(0, `rgba(245, 240, 230, ${fade * 0.92})`);
      grad.addColorStop(0.32, `rgba(214, 183, 121, ${fade * 0.55})`);
      grad.addColorStop(1, "rgba(214, 183, 121, 0)");

      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.4;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(tailX, tailY);
      ctx.stroke();
    }

    // Celebration sparks (Screen 5 reveal)
    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const sp = this.sparks[i];
      sp.life += dt;
      if (sp.life >= sp.maxLife) {
        this.sparks.splice(i, 1);
        continue;
      }
      sp.vx *= 0.97;
      sp.vy *= 0.97;
      sp.vy += 18 * dt;
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;

      const fade = 1 - sp.life / sp.maxLife;
      ctx.globalAlpha = fade * 0.9;
      ctx.fillStyle = sp.color;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.size * fade, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalAlpha = 1;
    this.rafId = requestAnimationFrame(this.tick);
  }

  drawConstellations(ctx, ox, oy) {
    ctx.save();
    for (const group of this.constellations) {
      ctx.strokeStyle = "rgba(214, 183, 121, 0.13)";
      ctx.lineWidth = 0.7;
      for (const [a, b] of group.edges) {
        const na = group.nodes[a];
        const nb = group.nodes[b];
        ctx.beginPath();
        ctx.moveTo(na.x + ox, na.y + oy);
        ctx.lineTo(nb.x + ox, nb.y + oy);
        ctx.stroke();
      }
      for (const n of group.nodes) {
        ctx.fillStyle = "rgba(245, 240, 230, 0.42)";
        ctx.beginPath();
        ctx.arc(n.x + ox, n.y + oy, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }
}
