/**
 * Quiz Selection, Skip/Replacement, and Back-Navigation Engine
 * Guarantees:
 * - Question 1 is always Zodiac (mandatory, unskippable)
 * - Exactly 4 additional distinct random questions are answered (5 total)
 * - Skipping swaps in an unused question without advancing the step count
 * - No answered or skipped question repeats during a session
 * - Back navigation preserves previously selected answers
 */

import { ZODIAC_QUESTION, QUESTION_BANK, TOTAL_QUESTIONS, RANDOM_QUESTION_COUNT } from "./questions.js";

const MICROCOPY_POOL = [
  "Interesting choice — noted quietly.",
  "Follow your instinct on this one.",
  "No right answers in this sky.",
  "Take a beat — or just go with your gut.",
  "Ooh, this one's a fun one.",
  "Almost through the constellations.",
];

function shuffle(array) {
  const copy = array.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export class QuizEngine {
  constructor() {
    this.reset();
  }

  reset() {
    const shuffledBank = shuffle(QUESTION_BANK);
    // Active 5-question sequence: index 0 is Zodiac, 1..4 are random questions
    this.activeQuestions = [ZODIAC_QUESTION, ...shuffledBank.slice(0, RANDOM_QUESTION_COUNT)];
    // Unused reserve pool for replacements
    this.reservePool = shuffledBank.slice(RANDOM_QUESTION_COUNT);
    // Track every question ID ever shown or skipped in this session
    this.seenIds = new Set(this.activeQuestions.map((q) => q.id));
    // Map of question index (0..4) -> selected option object
    this.answers = new Map();
    // Current question index (0..4)
    this.currentIndex = 0;
  }

  getCurrentQuestion() {
    return this.activeQuestions[this.currentIndex];
  }

  getCurrentAnswer() {
    return this.answers.get(this.currentIndex) || null;
  }

  getStepNumber() {
    return this.currentIndex + 1;
  }

  getTotalSteps() {
    return TOTAL_QUESTIONS;
  }

  getMicrocopy(index = this.currentIndex) {
    const question = this.activeQuestions[index];
    if (question && question.microcopy) return question.microcopy;
    return MICROCOPY_POOL[(index + this.seenIds.size) % MICROCOPY_POOL.length];
  }

  canSkip() {
    const q = this.getCurrentQuestion();
    return Boolean(q && !q.isZodiac && this.reservePool.length > 0);
  }

  selectAnswer(optionId) {
    const question = this.getCurrentQuestion();
    if (!question) return null;
    const option = question.options.find((opt) => opt.id === optionId);
    if (!option) return null;
    this.answers.set(this.currentIndex, {
      questionId: question.id,
      category: question.category,
      option,
    });
    return option;
  }

  /**
   * Replaces the current non-zodiac question with a fresh, unseen question.
   * Does not advance currentIndex and never repeats an answered or skipped question.
   */
  skipCurrentQuestion() {
    if (!this.canSkip()) return null;

    // Pick first unseen question from reserve pool
    let nextQuestion = null;
    while (this.reservePool.length > 0) {
      const candidate = this.reservePool.shift();
      if (!this.seenIds.has(candidate.id)) {
        nextQuestion = candidate;
        break;
      }
    }

    if (!nextQuestion) return null;

    this.seenIds.add(nextQuestion.id);
    this.activeQuestions[this.currentIndex] = nextQuestion;
    this.answers.delete(this.currentIndex);
    return nextQuestion;
  }

  goNext() {
    if (!this.answers.has(this.currentIndex)) return false;
    if (this.currentIndex < TOTAL_QUESTIONS - 1) {
      this.currentIndex += 1;
      return true;
    }
    return false;
  }

  goBack() {
    if (this.currentIndex > 0) {
      this.currentIndex -= 1;
      return true;
    }
    return false;
  }

  isComplete() {
    return this.answers.size === TOTAL_QUESTIONS;
  }

  getResults() {
    const zodiacEntry = this.answers.get(0) || null;
    const otherEntries = [];
    for (let i = 1; i < TOTAL_QUESTIONS; i++) {
      const entry = this.answers.get(i);
      if (entry) otherEntries.push(entry);
    }
    return {
      zodiac: zodiacEntry,
      others: otherEntries,
      all: this.activeQuestions.map((_, i) => this.answers.get(i)).filter(Boolean),
    };
  }
}
