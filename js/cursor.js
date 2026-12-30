/**
 * Desktop Custom Cursor with Subtle Champagne-Gold Trail
 * Automatically disabled on touch devices and when prefers-reduced-motion is set.
 */

export class CustomCursor {
  constructor(cursorEl, trailCanvas) {
    this.el = cursorEl;
    this.canvas = trailCanvas;
    this.ctx = trailCanvas ? trailCanvas.getContext("2d") : null;
    this.enabled = false;
    this.rafId = null;

    this.x = -100;
    this.y = -100;
    this.tx = -100;
    this.ty = -100;
    this.trail = [];
    this.dpr = 1;
    this.width = 0;
    this.height = 0;

    this.onMove = this.onMove.bind(this);
    this.onDown = this.onDown.bind(this);
    this.onUp = this.onUp.bind(this);
    this.onLeave = this.onLeave.bind(this);
    this.onResize = this.onResize.bind(this);
    this.tick = this.tick.bind(this);
  }

  start() {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const hoverCapable = window.matchMedia("(hover: hover)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || !hoverCapable || reduced || !this.el) return;

    this.enabled = true;
    document.body.classList.add("has-custom-cursor");
    this.onResize();

    window.addEventListener("resize", this.onResize, { passive: true });
    window.addEventListener("pointermove", this.onMove, { passive: true });
    window.addEventListener("pointerdown", this.onDown, { passive: true });
    window.addEventListener("pointerup", this.onUp, { passive: true });
    document.addEventListener("pointerleave", this.onLeave);

    this.rafId = requestAnimationFrame(this.tick);
  }

  onResize() {
    if (!this.canvas || !this.ctx) return;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  onMove(e) {
    if (e.pointerType !== "mouse") return;
    this.tx = e.clientX;
    this.ty = e.clientY;
    this.el.classList.add("is-visible");

    const interactive = e.target && e.target.closest("button, a, input, [role='radio']");
    this.el.classList.toggle("is-hover", Boolean(interactive));

    this.trail.push({
      x: e.clientX,
      y: e.clientY,
      life: 1,
      size: 1.5 + Math.random() * 1.4,
    });
    if (this.trail.length > 22) {
      this.trail.shift();
    }
  }

  onDown() {
    this.el.classList.add("is-down");
  }

  onUp() {
    this.el.classList.remove("is-down");
  }

  onLeave() {
    this.el.classList.remove("is-visible");
  }

  tick() {
    this.x += (this.tx - this.x) * 0.24;
    this.y += (this.ty - this.y) * 0.24;
    this.el.style.transform = `translate3d(${this.x}px, ${this.y}px, 0)`;

    if (this.ctx) {
      this.ctx.clearRect(0, 0, this.width, this.height);
      for (let i = this.trail.length - 1; i >= 0; i--) {
        const pt = this.trail[i];
        pt.life -= 0.045;
        if (pt.life <= 0) {
          this.trail.splice(i, 1);
          continue;
        }
        this.ctx.globalAlpha = pt.life * 0.42;
        this.ctx.fillStyle = "#D6B779";
        this.ctx.beginPath();
        this.ctx.arc(pt.x, pt.y, pt.size * pt.life, 0, Math.PI * 2);
        this.ctx.fill();
      }
      this.ctx.globalAlpha = 1;
    }

    this.rafId = requestAnimationFrame(this.tick);
  }
}
