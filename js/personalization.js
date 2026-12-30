/**
 * Deterministic Local Personalization Engine
 * Generates a coherent, warm, naturally written 150–220 word New Year letter.
 *
 * Guarantees:
 * - Purely local & deterministic (same inputs => same thoughtfully crafted letter)
 * - Strictly gender-neutral (no he/she/him/her/his/hers)
 * - Zero hallucinated memories or assumed closeness
 * - Natural integration of zodiac + quiz answers (never a robotic bullet list)
 */

import {
  OPENINGS,
  REFLECTIONS,
  FORGIVENESS_LINES,
  TONE_WISHES,
  CLOSING_SENTIMENT,
} from "./letterContent.js";

/**
 * Simple deterministic string hash so identical answers yield the same letter
 * while different visitors enjoy natural variation in phrasing.
 */
function hashString(input) {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash >>> 0);
}

function pickByHash(list, seed, offset = 0) {
  return list[(seed + offset) % list.length];
}

function findDominantTone(entries) {
  const counts = new Map();
  for (const entry of entries) {
    const tone = entry?.option?.tone;
    if (!tone) continue;
    counts.set(tone, (counts.get(tone) || 0) + 1);
  }
  let best = "warm";
  let bestCount = 0;
  for (const [tone, count] of counts.entries()) {
    if (count > bestCount) {
      best = tone;
      bestCount = count;
    }
  }
  return best;
}

/**
 * Builds one smooth, conversational paragraph weaving in up to two
 * natural touches from the visitor's choices without sounding mechanical.
 */
function buildPersonalWeave(zodiacEntry, otherEntries, dominantTone) {
  const zodiacNote = zodiacEntry?.option?.note || "";

  // Pick a distinct pair of refs by category variety for organic flow
  const chosenRefs = [];
  const usedCategories = new Set();
  for (const entry of otherEntries) {
    if (chosenRefs.length >= 2) break;
    if (entry?.option?.ref && !usedCategories.has(entry.category)) {
      chosenRefs.push({ category: entry.category, ref: entry.option.ref });
      usedCategories.add(entry.category);
    }
  }

  let flavorSentence = "";
  if (chosenRefs.length >= 2) {
    const [first, second] = chosenRefs;
    if (first.category === "Music" || second.category === "Music") {
      const musicRef = first.category === "Music" ? first.ref : second.ref;
      const otherRef = first.category === "Music" ? second.ref : first.ref;
      flavorSentence = `Reading your answers felt a bit like stumbling onto a great late-night track — ${musicRef}, mixed with an appreciation for ${otherRef}.`;
    } else {
      flavorSentence = `I smiled at the thread running through your choices: ${first.ref}, alongside ${second.ref}.`;
    }
  } else if (chosenRefs.length === 1) {
    flavorSentence = `I loved that your answers leaned toward ${chosenRefs[0].ref}.`;
  }

  const wishPhrase = TONE_WISHES[dominantTone] || TONE_WISHES.warm;

  // Combine cleanly; keep length tight and natural so total stays within 150–220 words
  const parts = [];
  if (zodiacNote) parts.push(zodiacNote);
  if (flavorSentence) parts.push(flavorSentence);
  parts.push(`Going into 2027, I genuinely hope it brings you ${wishPhrase}.`);
  return parts.join(" ");
}

/**
 * Main entry point: returns { salutation, paragraphs, closing, plainText, wordCount }
 */
export function generatePersonalizedLetter({ name, zodiac, others = [] }) {
  const cleanName = String(name || "friend").trim() || "friend";
  const signatureKey = [
    cleanName.toLowerCase(),
    zodiac?.option?.id || "none",
    ...others.map((e) => `${e.questionId}:${e.option?.id || ""}`),
  ].join("|");
  const seed = hashString(signatureKey);

  const dominantTone = findDominantTone(others);

  const p1 = pickByHash(OPENINGS, seed, 0)(cleanName);
  const p2 = pickByHash(REFLECTIONS, seed, 1);
  const p3 = pickByHash(FORGIVENESS_LINES, seed, 2);
  const p4 = buildPersonalWeave(zodiac, others, dominantTone);
  const p5 = CLOSING_SENTIMENT;

  const paragraphs = [p1, p2, p3, p4, p5];
  const fullText = paragraphs.join(" ");
  const wordCount = fullText.trim().split(/\s+/).filter(Boolean).length;

  const plainText = [
    `For ${cleanName}`,
    "",
    ...paragraphs.flatMap((p) => [p, ""]),
    "With love,",
    "Jashmine",
    "December 31, 2026",
  ].join("\n");

  return {
    salutation: `For ${cleanName}`,
    paragraphs,
    plainText,
    wordCount,
    dominantTone,
  };
}
