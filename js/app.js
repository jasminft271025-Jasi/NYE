/**
 * Before the Clock Strikes Twelve — Main App Controller
 * Connects galaxy canvas, audio, custom cursor, 5 narrative screens,
 * quiz engine, anticipation sequence, and personalized letter reveal.
 * Zero backend, zero localStorage persistence of visitor answers.
 */

import { GalaxyBackground } from "./background.js";
import { AmbientAudio } from "./audio.js";
import { CustomCursor } from "./cursor.js";
import { QuizEngine } from "./quiz.js";
import { generatePersonalizedLetter } from "./personalization.js";

const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const ANTICIPATION_MESSAGES = [
  "Interesting choices...",
  "Well, that was unexpected.",
  "Putting a few things together...",
  "Some things deserve the right words.",
  "Almost there.",
];

class App {
  constructor() {
    this.state = {
      name: "",
      activeScreen: "arrival",
      currentLetter: null,
      isTransitioning: false,
      revealTimers: [],
      anticipationTimers: [],
    };

    this.galaxy = new GalaxyBackground(document.getElementById("galaxy-canvas"));
    this.audio = new AmbientAudio();
    this.cursor = new CustomCursor(
      document.getElementById("custom-cursor"),
      document.getElementById("cursor-canvas")
    );
    this.quiz = new QuizEngine();

    this.cacheElements();
    this.buildClockTicks();
    this.buildProgressNodes();
    this.bindEvents();
  }

  cacheElements() {
    this.screens = {
      arrival: document.getElementById("screen-arrival"),
      intro: document.getElementById("screen-intro"),
      quiz: document.getElementById("screen-quiz"),
      anticipation: document.getElementById("screen-anticipation"),
      reveal: document.getElementById("screen-reveal"),
    };

    this.brandMark = document.getElementById("brand-mark");
    this.soundToggle = document.getElementById("sound-toggle");
    this.toastEl = document.getElementById("toast");

    // Screen 1
    this.btnEnter = document.getElementById("btn-enter");

    // Screen 2
    this.nameForm = document.getElementById("name-form");
    this.nameField = document.getElementById("name-field");
    this.nameInput = document.getElementById("visitor-name");
    this.nameFeedback = document.getElementById("name-feedback");
    this.btnNameBack = document.getElementById("btn-name-back");

    // Screen 3
    this.progressFill = document.getElementById("progress-fill");
    this.progressNodes = document.getElementById("progress-nodes");
    this.quizPersonalHint = document.getElementById("quiz-personal-hint");
    this.quizStepLabel = document.getElementById("quiz-step-label");
    this.quizStage = document.getElementById("quiz-stage");
    this.quizCategoryPill = document.getElementById("quiz-category-pill");
    this.quizQuestionText = document.getElementById("quiz-question-text");
    this.quizMicrocopy = document.getElementById("quiz-microcopy");
    this.quizOptions = document.getElementById("quiz-options");
    this.btnQuizBack = document.getElementById("btn-quiz-back");
    this.btnQuizSkip = document.getElementById("btn-quiz-skip");
    this.btnQuizNext = document.getElementById("btn-quiz-next");

    // Screen 4
    this.anticipationMessage = document.getElementById("anticipation-message");

    // Screen 5
    this.letterName = document.getElementById("letter-name");
    this.letterBody = document.getElementById("letter-body");
    this.letterSignature = document.getElementById("letter-signature");
    this.revealActions = document.getElementById("reveal-actions");
    this.btnReplay = document.getElementById("btn-replay");
    this.btnCopy = document.getElementById("btn-copy");
    this.btnShare = document.getElementById("btn-share");
    this.btnRestart = document.getElementById("btn-restart");
  }

  start() {
    this.galaxy.start();
    this.cursor.start();
  }

  buildClockTicks() {
    const group = document.getElementById("clock-ticks");
    if (!group) return;
    const svgNS = "http://www.w3.org/2000/svg";
    const cx = 110;
    const cy = 110;
    for (let i = 0; i < 60; i++) {
      const isHour = i % 5 === 0;
      const angle = (i * 6 - 90) * (Math.PI / 180);
      const rOuter = 74;
      const rInner = isHour ? 66 : 70.5;
      const line = document.createElementNS(svgNS, "line");
      line.setAttribute("x1", (cx + Math.cos(angle) * rInner).toFixed(2));
      line.setAttribute("y1", (cy + Math.sin(angle) * rInner).toFixed(2));
      line.setAttribute("x2", (cx + Math.cos(angle) * rOuter).toFixed(2));
      line.setAttribute("y2", (cy + Math.sin(angle) * rOuter).toFixed(2));
      line.setAttribute("stroke", isHour ? "rgba(214,183,121,0.62)" : "rgba(245,240,230,0.2)");
      line.setAttribute("stroke-width", isHour ? "1.1" : "0.65");
      line.setAttribute("stroke-linecap", "round");
      group.appendChild(line);
    }
  }

  buildProgressNodes() {
    if (!this.progressNodes) return;
    this.progressNodes.innerHTML = "";
    const total = this.quiz.getTotalSteps();
    for (let i = 0; i < total; i++) {
      const node = document.createElement("span");
      node.className = "progress-node";
      node.dataset.step = String(i);
      this.progressNodes.appendChild(node);
    }
  }

  bindEvents() {
    // Sound toggle
    this.soundToggle.addEventListener("click", () => {
      const playing = this.audio.toggle();
      this.soundToggle.setAttribute("aria-pressed", String(playing));
      this.soundToggle.setAttribute("aria-label", playing ? "Mute ambient sound" : "Enable ambient sound");
      this.showToast(playing ? "Ambient sound on" : "Ambient sound muted");
    });

    // Top-left brand mark returns cleanly to Arrival / resets
    this.brandMark.addEventListener("click", () => {
      if (this.state.activeScreen !== "arrival") {
        this.restartExperience();
      }
    });

    // Screen 1 -> Screen 2
    this.btnEnter.addEventListener("click", () => {
      this.audio.playChime();
      this.transitionTo("intro", () => {
        window.setTimeout(() => this.nameInput.focus({ preventScroll: true }), 260);
      });
    });

    // Screen 2: name input feedback & validation
    let typingTimeout = null;
    this.nameInput.addEventListener("focus", () => {
      this.nameField.classList.add("is-focused");
    });

    this.nameInput.addEventListener("blur", () => {
      this.nameField.classList.remove("is-focused");
    });

    this.nameInput.addEventListener("input", () => {
      const hasValue = this.nameInput.value.trim().length > 0;
      this.nameField.classList.toggle("has-value", hasValue);
      this.nameField.classList.remove("has-error");
      this.nameFeedback.textContent = hasValue ? "" : "";
      this.nameFeedback.classList.remove("is-hint");

      this.nameField.classList.add("is-typing");
      window.clearTimeout(typingTimeout);
      typingTimeout = window.setTimeout(() => {
        this.nameField.classList.remove("is-typing");
      }, 280);
    });

    this.btnNameBack.addEventListener("click", () => {
      this.transitionTo("arrival");
    });

    this.nameForm.addEventListener("submit", (e) => {
      e.preventDefault();
      this.handleNameSubmit();
    });

    // Screen 3: quiz controls
    this.btnQuizBack.addEventListener("click", () => {
      if (this.quiz.currentIndex === 0) {
        this.transitionTo("intro");
        return;
      }
      this.swapQuestionView(() => {
        this.quiz.goBack();
        this.renderCurrentQuestion();
      });
    });

    this.btnQuizSkip.addEventListener("click", () => {
      if (!this.quiz.canSkip()) return;
      this.swapQuestionView(() => {
        this.quiz.skipCurrentQuestion();
        this.renderCurrentQuestion("Fresh question — let's see where this one lands.");
      });
    });

    this.btnQuizNext.addEventListener("click", () => {
      this.advanceQuiz();
    });

    // Screen 5: final actions
    this.btnReplay.addEventListener("click", () => {
      this.playLetterReveal(true);
      this.galaxy.triggerCelebration();
      this.audio.playChime();
    });

    this.btnCopy.addEventListener("click", () => this.copyLetter());
    this.btnShare.addEventListener("click", () => this.shareExperience());
    this.btnRestart.addEventListener("click", () => this.restartExperience());
  }

  handleNameSubmit() {
    const raw = this.nameInput.value.replace(/\s+/g, " ").trim();
    if (!raw) {
      this.nameField.classList.add("has-error");
      this.nameFeedback.textContent = "Just a first name or nickname is plenty.";
      this.nameInput.focus();
      return;
    }

    const validNamePattern = /[\p{L}\p{N}]/u;
    if (!validNamePattern.test(raw)) {
      this.nameField.classList.add("has-error");
      this.nameFeedback.textContent = "Please enter at least one letter so I know what to call you.";
      this.nameInput.focus();
      return;
    }

    this.state.name = raw.slice(0, 40);
    this.nameField.classList.remove("has-error");
    this.nameFeedback.textContent = "";

    this.renderCurrentQuestion();
    this.transitionTo("quiz");
  }

  advanceQuiz() {
    if (!this.quiz.getCurrentAnswer()) return;

    if (this.quiz.currentIndex < this.quiz.getTotalSteps() - 1) {
      this.swapQuestionView(() => {
        this.quiz.goNext();
        this.renderCurrentQuestion();
      });
      return;
    }

    if (this.quiz.isComplete()) {
      this.startAnticipationSequence();
    }
  }

  swapQuestionView(mutateFn) {
    if (REDUCED_MOTION) {
      mutateFn();
      return;
    }
    this.quizStage.classList.add("is-swapping");
    window.setTimeout(() => {
      mutateFn();
      this.quizStage.classList.remove("is-swapping");
    }, 240);
  }

  renderCurrentQuestion(overrideMicrocopy = null) {
    const question = this.quiz.getCurrentQuestion();
    const currentAnswer = this.quiz.getCurrentAnswer();
    const step = this.quiz.getStepNumber();
    const total = this.quiz.getTotalSteps();

    // Update progress track & nodes
    const pct = ((step - 1) / (total - 1)) * 100;
    this.progressFill.style.width = `${pct}%`;
    Array.from(this.progressNodes.children).forEach((node, idx) => {
      node.classList.toggle("is-current", idx === this.quiz.currentIndex);
      node.classList.toggle("is-done", idx < this.quiz.currentIndex || (idx === this.quiz.currentIndex && Boolean(currentAnswer)));
    });

    // Subtle personal microcopy using name sparingly
    const hints = [
      `For ${this.state.name}`,
      "",
      `Good pace, ${this.state.name}`,
      "",
      `Last one, ${this.state.name}`,
    ];
    this.quizPersonalHint.textContent = hints[this.quiz.currentIndex] || "";
    this.quizStepLabel.textContent = `${step} of ${total}`;

    // Question content
    this.quizCategoryPill.textContent = question.category;
    this.quizQuestionText.textContent = question.prompt;
    this.quizMicrocopy.textContent = overrideMicrocopy || this.quiz.getMicrocopy();

    // Skip button visibility (never on Zodiac)
    this.btnQuizSkip.hidden = !this.quiz.canSkip();

    // Next button label & state
    const nextLabel = this.btnQuizNext.querySelector(".btn-text");
    if (nextLabel) {
      nextLabel.textContent = step === total ? "Finish" : "Next";
    }
    this.btnQuizNext.disabled = !currentAnswer;

    // Render options
    this.quizOptions.innerHTML = "";
    this.quizOptions.classList.toggle("is-zodiac-grid", Boolean(question.isZodiac));
    this.quizOptions.classList.toggle("is-single-col", !question.isZodiac && question.options.length === 3);

    question.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-card";
      btn.setAttribute("role", "radio");

      const isSelected = Boolean(currentAnswer && currentAnswer.option.id === opt.id);
      btn.setAttribute("aria-checked", String(isSelected));
      if (isSelected) btn.classList.add("is-selected");

      if (question.isZodiac) {
        btn.classList.add("zodiac-card");
        if (opt.isOther) btn.classList.add("is-zodiac-other");

        btn.innerHTML = `
          <span class="zodiac-glyph" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="24" height="24">${opt.glyph}</svg>
          </span>
          <span class="zodiac-name">${opt.label}</span>
          ${opt.dates ? `<span class="zodiac-dates">${opt.dates}</span>` : ""}
        `;
      } else {
        btn.innerHTML = `
          <span class="option-marker" aria-hidden="true"></span>
          <span class="option-label">${opt.label}</span>
        `;
      }

      btn.addEventListener("click", () => {
        this.handleOptionSelect(opt.id, btn);
      });

      this.quizOptions.appendChild(btn);
    });
  }

  handleOptionSelect(optionId, clickedButton) {
    const option = this.quiz.selectAnswer(optionId);
    if (!option) return;

    // Update selected visuals cleanly
    const cards = this.quizOptions.querySelectorAll(".option-card");
    cards.forEach((card) => {
      const active = card === clickedButton;
      card.classList.toggle("is-selected", active);
      card.setAttribute("aria-checked", String(active));
    });

    // Update current progress node to glow gold
    const currentNode = this.progressNodes.children[this.quiz.currentIndex];
    if (currentNode) currentNode.classList.add("is-done");

    this.btnQuizNext.disabled = false;
    this.audio.playChime();
  }

  startAnticipationSequence() {
    this.clearTimers("anticipationTimers");
    const results = this.quiz.getResults();
    this.state.currentLetter = generatePersonalizedLetter({
      name: this.state.name,
      zodiac: results.zodiac,
      others: results.others,
    });

    this.galaxy.setMode("converge");
    this.anticipationMessage.textContent = "";
    this.anticipationMessage.classList.remove("is-visible");

    this.transitionTo("anticipation", () => {
      if (REDUCED_MOTION) {
        this.anticipationMessage.textContent = ANTICIPATION_MESSAGES[ANTICIPATION_MESSAGES.length - 1];
        this.anticipationMessage.classList.add("is-visible");
        const t = window.setTimeout(() => this.showReveal(), 900);
        this.state.anticipationTimers.push(t);
        return;
      }

      const stepMs = 660;
      ANTICIPATION_MESSAGES.forEach((msg, index) => {
        const showTimer = window.setTimeout(() => {
          this.anticipationMessage.classList.remove("is-visible");
          const swapTimer = window.setTimeout(() => {
            this.anticipationMessage.textContent = msg;
            this.anticipationMessage.classList.add("is-visible");
          }, 140);
          this.state.anticipationTimers.push(swapTimer);
        }, index * stepMs);
        this.state.anticipationTimers.push(showTimer);
      });

      const finishTimer = window.setTimeout(() => {
        this.showReveal();
      }, ANTICIPATION_MESSAGES.length * stepMs + 340);
      this.state.anticipationTimers.push(finishTimer);
    });
  }

  showReveal() {
    const letter = this.state.currentLetter;
    if (!letter) return;

    this.galaxy.setMode("ambient");
    this.letterName.textContent = this.state.name;
    this.letterBody.innerHTML = "";
    letter.paragraphs.forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      this.letterBody.appendChild(p);
    });

    this.transitionTo("reveal", () => {
      window.scrollTo({ top: 0, behavior: REDUCED_MOTION ? "auto" : "smooth" });
      this.playLetterReveal(false);
      this.galaxy.triggerCelebration();
      this.audio.playChime();
    });
  }

  playLetterReveal(isReplay = false) {
    this.clearTimers("revealTimers");
    const revealScreen = this.screens.reveal;
    const paragraphs = Array.from(this.letterBody.querySelectorAll("p"));

    if (REDUCED_MOTION) {
      revealScreen.classList.add("is-revealed");
      paragraphs.forEach((p) => p.classList.add("is-visible"));
      this.letterSignature.classList.add("is-visible");
      this.revealActions.classList.add("is-visible");
      return;
    }

    revealScreen.classList.remove("is-revealed");
    paragraphs.forEach((p) => p.classList.remove("is-visible"));
    this.letterSignature.classList.remove("is-visible");
    if (isReplay) {
      this.revealActions.classList.remove("is-visible");
    }

    const startDelay = isReplay ? 180 : 120;
    const t0 = window.setTimeout(() => {
      revealScreen.classList.add("is-revealed");
    }, startDelay);
    this.state.revealTimers.push(t0);

    paragraphs.forEach((p, idx) => {
      const tp = window.setTimeout(() => {
        p.classList.add("is-visible");
      }, startDelay + 420 + idx * 460);
      this.state.revealTimers.push(tp);
    });

    const sigDelay = startDelay + 540 + paragraphs.length * 460;
    const tSig = window.setTimeout(() => {
      this.letterSignature.classList.add("is-visible");
    }, sigDelay);
    this.state.revealTimers.push(tSig);

    const tAct = window.setTimeout(() => {
      this.revealActions.classList.add("is-visible");
    }, sigDelay + 520);
    this.state.revealTimers.push(tAct);
  }

  async copyLetter() {
    const letter = this.state.currentLetter;
    if (!letter) return;
    const ok = await this.writeToClipboard(letter.plainText);
    this.showToast(
      ok ? "Copied — keep this little memory with you." : "Couldn't copy automatically. You can select the letter text."
    );
  }

  async shareExperience() {
    const url = window.location.href.split("#")[0];
    const shareData = {
      title: "Before the Clock Strikes Twelve",
      text: "Take a quiet minute before 2027 arrives.",
      url,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }

    const ok = await this.writeToClipboard(url);
    this.showToast(ok ? "Experience link copied — ready to share." : "Copy the page URL from your browser bar to share.");
  }

  async writeToClipboard(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // Fallback below
    }

    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand("copy");
      document.body.removeChild(textarea);
      return copied;
    } catch {
      return false;
    }
  }

  restartExperience() {
    this.clearTimers("anticipationTimers");
    this.clearTimers("revealTimers");
    this.galaxy.setMode("ambient");

    this.state.name = "";
    this.state.currentLetter = null;
    this.nameInput.value = "";
    this.nameField.classList.remove("has-value", "has-error");
    this.nameFeedback.textContent = "";

    this.quiz.reset();
    this.buildProgressNodes();

    this.screens.reveal.classList.remove("is-revealed");
    this.letterSignature.classList.remove("is-visible");
    this.revealActions.classList.remove("is-visible");

    this.transitionTo("arrival", () => {
      window.scrollTo({ top: 0, behavior: "auto" });
    });
  }

  transitionTo(screenName, onEntered = null) {
    if (this.state.activeScreen === screenName || this.state.isTransitioning) {
      if (onEntered) onEntered();
      return;
    }

    const currentEl = this.screens[this.state.activeScreen];
    const nextEl = this.screens[screenName];
    if (!nextEl) return;

    this.state.isTransitioning = true;
    const exitDelay = REDUCED_MOTION ? 0 : 320;

    if (currentEl) {
      currentEl.classList.add("is-exiting");
      currentEl.classList.remove("is-active");
    }

    window.setTimeout(() => {
      if (currentEl) {
        currentEl.hidden = true;
        currentEl.classList.remove("is-exiting");
      }

      nextEl.hidden = false;
      this.state.activeScreen = screenName;
      this.brandMark.classList.toggle("is-hidden", screenName === "arrival");

      // Trigger reflow for crisp enter transition
      void nextEl.offsetWidth;
      nextEl.classList.add("is-active");
      this.state.isTransitioning = false;

      if (onEntered) onEntered();
    }, exitDelay);
  }

  clearTimers(key) {
    this.state[key].forEach((id) => window.clearTimeout(id));
    this.state[key] = [];
  }

  showToast(message) {
    if (!this.toastEl) return;
    window.clearTimeout(this.toastTimer);
    this.toastEl.textContent = message;
    this.toastEl.hidden = false;
    void this.toastEl.offsetWidth;
    this.toastEl.classList.add("is-visible");

    this.toastTimer = window.setTimeout(() => {
      this.toastEl.classList.remove("is-visible");
      window.setTimeout(() => {
        this.toastEl.hidden = true;
      }, 280);
    }, 2600);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const app = new App();
  app.start();
});
