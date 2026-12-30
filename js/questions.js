/**
 * Question Bank — Before the Clock Strikes Twelve
 * - Mandatory Question 1: Zodiac (14 options with refined SVG glyphs)
 * - 32 non-zodiac MCQs across 5 distinct categories
 * All text and personalization hooks strictly gender-neutral and non-presumptive.
 */

export const ZODIAC_QUESTION = {
  id: "zodiac",
  category: "The Stars",
  prompt: "Let's start with the stars. What's your zodiac sign?",
  microcopy: "No judgment either way — the sky has plenty of room.",
  required: true,
  isZodiac: true,
  options: [
    {
      id: "aries",
      label: "Aries",
      dates: "Mar 21 – Apr 19",
      glyph: `<path d="M12 19V9M12 11c0-3.5-2.6-5.5-5-5.5S3 7.5 3 10m9 1c0-3.5 2.6-5.5 5-5.5s4 2 4 4.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>`,
      note: "I'm resisting the urge to make a very obvious Aries joke right now, so I'll just say the energy you bring definitely never goes unnoticed.",
    },
    {
      id: "taurus",
      label: "Taurus",
      dates: "Apr 20 – May 20",
      glyph: `<circle cx="12" cy="14" r="5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M6 5c0 2.8 2.7 4 6 4s6-1.2 6-4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>`,
      note: "In true Taurus fashion, I hope you get to claim your fair share of comfort, good food, and unhurried evenings.",
    },
    {
      id: "gemini",
      label: "Gemini",
      dates: "May 21 – Jun 20",
      glyph: `<path d="M6 6c3.8 1.5 8.2 1.5 12 0M6 18c3.8-1.5 8.2-1.5 12 0M9 7v10M15 7v10" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>`,
      note: "With Gemini curiosity in the mix, I imagine a single year rarely feels like just one storyline for you.",
    },
    {
      id: "cancer",
      label: "Cancer",
      dates: "Jun 21 – Jul 22",
      glyph: `<circle cx="8" cy="10" r="3" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="16" cy="14" r="3" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M8 7c4.5 0 8.5 1.8 10 4.5M16 17c-4.5 0-8.5-1.8-10-4.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>`,
      note: "If the stars get even half of it right about Cancer, I hope the warmth you put into the world finds its way right back to you.",
    },
    {
      id: "leo",
      label: "Leo",
      dates: "Jul 23 – Aug 22",
      glyph: `<circle cx="8.5" cy="15.5" r="3" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M11 14c1.2-3 1.5-8 5-8 2.5 0 3.5 2 3.2 4.5-.3 2.8-2.2 5-.8 7 .6.8 1.6.9 2.6.3" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>`,
      note: "Naturally, I'll spare you the Leo spotlight commentary — though 2027 certainly deserves a little of that brightness.",
    },
    {
      id: "virgo",
      label: "Virgo",
      dates: "Aug 23 – Sep 22",
      glyph: `<path d="M5 7v9M5 9.5c0-2 1.8-3 3-3s2 1.2 2 3V16M10 9.5c0-2 1.8-3 3-3s2 1.2 2 3v6.5c0 2.5 1.2 3.5 3.5 3.5M15 11.5c1.8-2.2 4-1.8 4 .5 0 2.6-2 4.8-5.5 6.5" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>`,
      note: "As a Virgo, you've probably already spotted three tiny details in this page that could be aligned one pixel better — thank you for forgiving me.",
    },
    {
      id: "libra",
      label: "Libra",
      dates: "Sep 23 – Oct 22",
      glyph: `<path d="M4 17h16M4 13h4.2a3.8 3.8 0 1 1 7.6 0H20" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>`,
      note: "If there's a sign that understands the quiet art of balance, it's Libra — and I hope next year gives you plenty of it.",
    },
    {
      id: "scorpio",
      label: "Scorpio",
      dates: "Oct 23 – Nov 21",
      glyph: `<path d="M4.5 7v9M4.5 9.5c0-2 1.7-3 2.8-3s2 1.2 2 3V16M9.3 9.5c0-2 1.7-3 2.8-3s2 1.2 2 3v6c0 1.8 1.2 2.5 2.5 2.5h2.2M17 15.5l2.5 2.5-2.5 2.5" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>`,
      note: "I'm choosing to be respectful of Scorpio territory here — no wild predictions, just genuine admiration for the quiet depth you carry.",
    },
    {
      id: "sagittarius",
      label: "Sagittarius",
      dates: "Nov 22 – Dec 21",
      glyph: `<path d="M6 18L18 6M11 6h7v7M7 11l6 6" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>`,
      note: "With a Sagittarius horizon in play, it feels fitting to wish you wide-open roads and stories worth telling.",
    },
    {
      id: "capricorn",
      label: "Capricorn",
      dates: "Dec 22 – Jan 19",
      glyph: `<path d="M5 7v7.5c0 2 1.5 3 2.8 3s2.5-1 2.5-3V10c0-1.8 1.3-3 2.7-3 1.5 0 2.5 1.2 2.5 3v5a3.5 3.5 0 1 1 0-5.2" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>`,
      note: "Very Capricorn energy to make it all the way to the end of 2026 still standing tall — I hope you remember to pause and enjoy the view too.",
    },
    {
      id: "aquarius",
      label: "Aquarius",
      dates: "Jan 20 – Feb 18",
      glyph: `<path d="M4 9.5l2.8-2.5 2.7 2.5 2.7-2.5 2.7 2.5 2.7-2.5L20 9.5M4 16l2.8-2.5L9.5 16l2.7-2.5 2.7 2.5 2.7-2.5L20 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>`,
      note: "Classic Aquarius to keep things a little unexpected — which honestly makes the world a much more interesting place.",
    },
    {
      id: "pisces",
      label: "Pisces",
      dates: "Feb 19 – Mar 20",
      glyph: `<path d="M7 5c3 4 3 10 0 14M17 5c-3 4-3 10 0 14M5 12h14" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>`,
      note: "Very Pisces to end up in a midnight galaxy right before the new year — I'll try to match the daydream energy.",
    },
    {
      id: "unknown",
      label: "I don't know.",
      dates: "",
      isOther: true,
      glyph: `<circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="2 3"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/>`,
      note: "Skipping the zodiac guessing game entirely is honestly refreshing — mystery suits you just fine.",
    },
    {
      id: "none",
      label: "I don't follow zodiac signs.",
      dates: "",
      isOther: true,
      glyph: `<path d="M12 4l1.5 5 5 1.5-5 1.5-1.5 5-1.5-5-5-1.5 5-1.5z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>`,
      note: "I appreciate that you're not leaving things up to planetary alignment — we can keep the stars strictly decorative.",
    },
  ],
};

export const QUESTION_BANK = [
  // =========================================================================
  // POP CULTURE (7)
  // =========================================================================
  {
    id: "pop_universe",
    category: "Pop Culture",
    prompt: "Which fictional universe would you happily move into tomorrow?",
    options: [
      { id: "cozy_magic", label: "A cozy, lantern-lit world of quiet magic", tone: "wonder", ref: "a lantern-lit corner of magic" },
      { id: "sci_fi", label: "A sleek sci-fi galaxy with endless horizons", tone: "adventure", ref: "distant galaxies and open horizons" },
      { id: "slice_of_life", label: "A charming small town where everyone has a story", tone: "warm", ref: "a quiet town full of familiar faces" },
      { id: "mystery", label: "An atmospheric detective city after dark", tone: "curious", ref: "late-night mysteries worth solving" },
      { id: "none", label: "Honestly, none — I'll stick to this one", tone: "grounded", ref: "keeping both feet in the real world" },
    ],
  },
  {
    id: "pop_dinner",
    category: "Pop Culture",
    prompt: "Pick a spontaneous dinner companion for one unforgettable evening.",
    options: [
      { id: "filmmaker", label: "A brilliant director with endless behind-the-scenes stories", tone: "curious", ref: "the kind of dinner conversation that runs hours past dessert" },
      { id: "musician", label: "A legendary musician who might hum a new song at the table", tone: "creative", ref: "good stories and a song lingering in the air" },
      { id: "comedian", label: "A sharp comedian who guarantees zero awkward silences", tone: "playful", ref: "unfiltered laughter that makes an ordinary night feel light" },
      { id: "author", label: "A favorite author who sees the poetry in everyday life", tone: "reflective", ref: "a quiet table where every sentence lands a little deeper" },
      { id: "unsure", label: "Not sure — can I just bring my own playlist?", tone: "relaxed", ref: "keeping the evening effortlessly unscripted" },
    ],
  },
  {
    id: "pop_spinoff",
    category: "Pop Culture",
    prompt: "Which type of side character always deserves their own spin-off?",
    options: [
      { id: "dry_wit", label: "The calm one with immaculate timing and one-liners", tone: "playful", ref: "the quiet comedic timing that steals the whole scene" },
      { id: "loyal_guide", label: "The wise, understated mentor who shows up right on time", tone: "warm", ref: "the steady presence people secretly look forward to seeing" },
      { id: "chaotic_wild", label: "The wildly unpredictable wildcard who makes every plot fun", tone: "adventure", ref: "the best kind of plot twist" },
      { id: "quiet_hero", label: "The background observer who knew everything from episode one", tone: "curious", ref: "noticing the little details everyone else rushes past" },
    ],
  },
  {
    id: "pop_rewatch",
    category: "Pop Culture",
    prompt: "What kind of movie or series could you rewatch forever?",
    options: [
      { id: "comfort_sitcom", label: "A comfort sitcom that feels like coming home", tone: "warm", ref: "the kind of comfort you never really tire of" },
      { id: "epic_trilogy", label: "A sweeping epic trilogy with unforgettable scores", tone: "wonder", ref: "stories big enough to get completely lost in" },
      { id: "mind_bender", label: "A clever twisty thriller that rewards paying attention", tone: "curious", ref: "stories that keep unfolding long after the credits roll" },
      { id: "indie_film", label: "A gentle indie film with golden-hour cinematography", tone: "reflective", ref: "unhurried scenes that stay with you quietly" },
    ],
  },
  {
    id: "pop_travel_buddy",
    category: "Pop Culture",
    prompt: "Choose your ideal fictional travel companion energy.",
    options: [
      { id: "navigator", label: "Has the map, snacks, and three backup plans", tone: "grounded", ref: "someone who keeps the map straight and the mood easy" },
      { id: "storyteller", label: "Befriends locals and turns detours into highlights", tone: "warm", ref: "turning unexpected detours into the best part of the trip" },
      { id: "dreamer", label: "Knows the best sunset spot in every city", tone: "wonder", ref: "always finding the view worth slowing down for" },
      { id: "solo", label: "None of these — solo window-seat energy", tone: "peaceful", ref: "enjoying the quiet luxury of your own window seat" },
    ],
  },
  {
    id: "pop_genre_year",
    category: "Pop Culture",
    prompt: "If 2026 were a film genre, which title card fits best?",
    options: [
      { id: "coming_of_age", label: "A coming-of-age indie with a surprisingly good soundtrack", tone: "reflective", ref: "a year that felt like its own coming-of-age chapter" },
      { id: "drifting_comedy", label: "A chaotic dramedy nobody could have scripted", tone: "playful", ref: "a plot nobody could have pitched with a straight face" },
      { id: "slow_burn", label: "A slow-burn drama with a hopeful third act", tone: "hopeful", ref: "a slow-burn story that finally opens toward brighter scenes" },
      { id: "adventure_doc", label: "An adventure documentary full of unexpected stops", tone: "adventure", ref: "a highlight reel of detours and discoveries" },
    ],
  },
  {
    id: "pop_opening_scene",
    category: "Pop Culture",
    prompt: "How should your 2027 movie open?",
    options: [
      { id: "morning_sun", label: "Morning light pouring through an open window", tone: "peaceful", ref: "mornings that arrive gently" },
      { id: "airport_gate", label: "A departure board flipping to a brand-new city", tone: "adventure", ref: "fresh pages and new horizons" },
      { id: "rooftop_laugh", label: "A rooftop table already mid-laugh at midnight", tone: "warm", ref: "nights that already feel easy from the first minute" },
      { id: "not_sure", label: "Fade in slowly — let it surprise me", tone: "wonder", ref: "leaving room for the unexpected to unfold" },
    ],
  },

  // =========================================================================
  // MUSIC (6)
  // =========================================================================
  {
    id: "music_playlist",
    category: "Music",
    prompt: "What's been quietly dominating your headphones lately?",
    options: [
      { id: "indie_acoustic", label: "Warm indie, acoustic, or lo-fi calm", tone: "peaceful", ref: "that warm, unhurried soundtrack you reach for" },
      { id: "nostalgia", label: "Throwbacks that still hit every single time", tone: "warm", ref: "songs that somehow still know how to show up right on cue" },
      { id: "upbeat_pop", label: "Feel-good grooves that instantly lift the room", tone: "playful", ref: "the kind of rhythm that makes the whole room feel lighter" },
      { id: "cinematic", label: "Atmospheric instrumentals or late-night R&B", tone: "reflective", ref: "late-night melodies built for quiet thoughts" },
      { id: "shuffle", label: "Total chaos — every genre on shuffle", tone: "curious", ref: "a playlist that refuses to stay in just one lane" },
    ],
  },
  {
    id: "music_live",
    category: "Music",
    prompt: "Pick the dream live-music setting.",
    options: [
      { id: "intimate_club", label: "A tiny candlelit venue where every note feels close", tone: "warm", ref: "music close enough to feel personal" },
      { id: "stadium", label: "A glowing stadium singing the chorus together", tone: "hopeful", ref: "the rush of a chorus echoing across a sky full of lights" },
      { id: "open_air", label: "An outdoor twilight festival under real stars", tone: "wonder", ref: "open air and music drifting beneath the stars" },
      { id: "headphones", label: "Honestly, front row from my own couch", tone: "grounded", ref: "quiet comfort with zero crowds required" },
    ],
  },
  {
    id: "music_roadtrip",
    category: "Music",
    prompt: "You're handed the aux cable on a long midnight drive. First track vibe?",
    options: [
      { id: "windows_down", label: "Windows-down anthems everyone knows the bridge to", tone: "playful", ref: "windows-down energy on a quiet stretch of road" },
      { id: "dreamy_drive", label: "Dreamy synth or slow evening classics", tone: "reflective", ref: "streetlights blurring past to a slow, steady song" },
      { id: "story_songs", label: "Lyrics you can get completely lost in", tone: "curious", ref: "lyrics that make the miles disappear" },
      { id: "pass_aux", label: "Pass it back — I'm enjoying the ride", tone: "peaceful", ref: "letting the road hum along at its own pace" },
    ],
  },
  {
    id: "music_mood",
    category: "Music",
    prompt: "Which musical dynamic matches your current mood?",
    options: [
      { id: "crescendo", label: "A slow build into something unexpectedly bright", tone: "hopeful", ref: "a slow build that finally opens into something bright" },
      { id: "acoustic_pause", label: "A quiet acoustic interlude between big chapters", tone: "peaceful", ref: "a calm pause between chapters" },
      { id: "encore", label: "An upbeat encore with energy left to spare", tone: "playful", ref: "encore energy with plenty left to spare" },
      { id: "jazz", label: "Smooth jazz — relaxed, improvised, no rush", tone: "grounded", ref: "an improvised rhythm with no unnecessary rush" },
    ],
  },
  {
    id: "music_rainy_song",
    category: "Music",
    prompt: "It's raining outside. What's the audio backdrop?",
    options: [
      { id: "piano", label: "Soft piano echoing through the room", tone: "reflective", ref: "soft notes that leave plenty of room to breathe" },
      { id: "classics", label: "Timeless old-school classics on low volume", tone: "warm", ref: "timeless songs playing low in the background" },
      { id: "just_rain", label: "Just the rain — no track needed", tone: "peaceful", ref: "the quiet comfort of simply listening to the rain" },
      { id: "energetic", label: "Something bright to outshine the clouds", tone: "hopeful", ref: "bringing your own sunshine to a grey afternoon" },
    ],
  },
  {
    id: "music_memory_sense",
    category: "Music",
    prompt: "Which part of a song hooks you first?",
    options: [
      { id: "lyrics", label: "One honest line that says it perfectly", tone: "reflective", ref: "the quiet power of one well-chosen line" },
      { id: "melody", label: "A melody that stays with you for days", tone: "wonder", ref: "a melody that lingers long after it ends" },
      { id: "beat", label: "The beat that shifts the mood immediately", tone: "playful", ref: "a rhythm that turns the whole evening around" },
      { id: "voice", label: "A voice that feels unmistakably real", tone: "warm", ref: "something honest and unmistakably real" },
    ],
  },

  // =========================================================================
  // HYPOTHETICALS (7)
  // =========================================================================
  {
    id: "hyp_teleport",
    category: "Hypothetical",
    prompt: "You can teleport anywhere for one quiet afternoon. Where to?",
    options: [
      { id: "mountains", label: "A crisp mountain cabin above the clouds", tone: "peaceful", ref: "thin mountain air and quiet horizons" },
      { id: "ocean", label: "A quiet coastline right before sunset", tone: "wonder", ref: "salt air and an unhurried sunset" },
      { id: "old_city", label: "A lantern-lit city full of bookshops and cafés", tone: "curious", ref: "wandering through unfamiliar streets with nowhere urgent to be" },
      { id: "home", label: "Right into my coziest corner at home", tone: "grounded", ref: "the simple peace of feeling right at home" },
    ],
  },
  {
    id: "hyp_skill",
    category: "Hypothetical",
    prompt: "If you could wake up tomorrow having mastered one skill, which wins?",
    options: [
      { id: "instrument", label: "Playing any instrument effortlessly by ear", tone: "creative", ref: "making something lovely simply because you feel like it" },
      { id: "languages", label: "Speaking every language fluently", tone: "curious", ref: "understanding the world a little more effortlessly" },
      { id: "cooking", label: "Cooking unforgettable meals without a recipe", tone: "warm", ref: "turning ordinary ingredients into moments worth gathering around" },
      { id: "art", label: "Capturing life beautifully through art or photography", tone: "wonder", ref: "noticing and keeping the beauty in passing moments" },
    ],
  },
  {
    id: "hyp_unlimited",
    category: "Hypothetical",
    prompt: "Time and money are suddenly unlimited. What's chapter one?",
    options: [
      { id: "slow_travel", label: "Travel slowly and live a few months in new places", tone: "adventure", ref: "unhurried days spent discovering new corners of the map" },
      { id: "passion_project", label: "Build a dream project purely for the joy of it", tone: "creative", ref: "chasing ideas simply because they light you up" },
      { id: "share_it", label: "Plan something unforgettable for the people I care about", tone: "warm", ref: "generosity that turns milestones into shared joy" },
      { id: "rest_learn", label: "Sleep properly, read everything, and exhale", tone: "peaceful", ref: "the rare freedom to rest without rushing" },
    ],
  },
  {
    id: "hyp_narrator",
    category: "Hypothetical",
    prompt: "If your life had a narrator for a week, what voice are you casting?",
    options: [
      { id: "nature_doc", label: "A soothing nature-documentary whisper", tone: "playful", ref: "a gentle documentary voice narrating even the coffee runs" },
      { id: "witty_friend", label: "A dry, witty storyteller with affectionate sarcasm", tone: "playful", ref: "a narrator who appreciates a well-timed sigh" },
      { id: "cinema_grand", label: "An overly dramatic movie-trailer voice", tone: "adventure", ref: "giving even small Tuesdays a cinematic score" },
      { id: "none", label: "No narrator — silence works nicely", tone: "peaceful", ref: "keeping life blissfully un-narrated" },
    ],
  },
  {
    id: "hyp_explore",
    category: "Hypothetical",
    prompt: "Choose one expedition ticket — no hesitation.",
    options: [
      { id: "space", label: "Deep space and quiet constellations", tone: "wonder", ref: "looking far beyond the usual horizon" },
      { id: "ocean", label: "The calm mysteries of the deep ocean", tone: "curious", ref: "exploring the quieter, deeper corners of the world" },
      { id: "country", label: "A country I've never even stepped foot in", tone: "adventure", ref: "new streets, new food, and a fresh stamp in the passport" },
      { id: "unsure", label: "Not sure — tell me how good the snacks are", tone: "grounded", ref: "keeping priorities delightfully sensible" },
    ],
  },
  {
    id: "hyp_time_machine",
    category: "Hypothetical",
    prompt: "One quick round-trip in a time machine — where do you peek?",
    options: [
      { id: "future", label: "A decade ahead, just to smile at how it turns out", tone: "hopeful", ref: "trusting that the road ahead holds good surprises" },
      { id: "golden_era", label: "An iconic past decade for the music and fashion", tone: "creative", ref: "a soft spot for timeless eras" },
      { id: "stay_now", label: "Stay right here — today is enough to navigate", tone: "grounded", ref: "staying present right where you are" },
    ],
  },
  {
    id: "hyp_superpower_real",
    category: "Hypothetical",
    prompt: "Pick a completely unnecessary dream superpower.",
    options: [
      { id: "perfect_temp", label: "Always having the exact right weather and jacket", tone: "playful", ref: "effortlessly comfortable days" },
      { id: "instant_coffee", label: "Summoning a perfect warm drink on demand", tone: "warm", ref: "small comforts right when you need them" },
      { id: "green_lights", label: "Hitting every green light and shortest queue", tone: "grounded", ref: "smooth roads and fewer minor detours" },
      { id: "find_lost", label: "Finding anything misplaced in three seconds flat", tone: "curious", ref: "quietly sparing yourself life's tiny frustrations" },
    ],
  },

  // =========================================================================
  // PERSONALITY (6)
  // =========================================================================
  {
    id: "pers_planning",
    category: "Personality",
    prompt: "When plans appear on the calendar, what's your instinct?",
    options: [
      { id: "planner", label: "Color-coded itinerary and peace of mind", tone: "grounded", ref: "knowing where you're headed while leaving room to enjoy it" },
      { id: "spontaneous", label: "Let's decide when we step out the door", tone: "adventure", ref: "leaving the best moments to happy spontaneity" },
      { id: "hybrid", label: "One loose plan, plenty of room to improvise", tone: "balanced", ref: "that sweet spot between structure and surprise" },
      { id: "homebody", label: "Honestly, a polite cancellation feels magical too", tone: "peaceful", ref: "honoring the quiet recharge you genuinely need" },
    ],
  },
  {
    id: "pers_2am",
    category: "Personality",
    prompt: "What's your most realistic 2 AM activity?",
    options: [
      { id: "rabbit_hole", label: "Learning something weirdly specific on the internet", tone: "curious", ref: "late-night curiosity with zero apologies" },
      { id: "music_stare", label: "Music on, ceiling stare, deep thoughts", tone: "reflective", ref: "quiet midnight clarity" },
      { id: "snack", label: "Sneaking a completely justified midnight snack", tone: "playful", ref: "the unmatched charm of a late-night snack" },
      { id: "asleep", label: "Asleep — my pillow wins every time", tone: "grounded", ref: "protecting your peace (and your sleep schedule)" },
    ],
  },
  {
    id: "pers_drink",
    category: "Personality",
    prompt: "Important tie-breaker: what's in your mug?",
    options: [
      { id: "coffee", label: "Coffee, no negotiations", tone: "grounded", ref: "the quiet ritual of a really good cup of coffee" },
      { id: "chai", label: "Chai — warmth in a cup", tone: "warm", ref: "the comforting warmth of a slow cup of chai" },
      { id: "both", label: "Depends entirely on the hour", tone: "balanced", ref: "reading the mood of the moment" },
      { id: "neither", label: "Neither — water, juice, or mystery beverage", tone: "playful", ref: "doing things happily on your own terms" },
    ],
  },
  {
    id: "pers_sunday",
    category: "Personality",
    prompt: "Describe your ideal lazy Sunday.",
    options: [
      { id: "slow_morning", label: "No alarm, slow breakfast, sunlight on the floor", tone: "peaceful", ref: "slow Sundays with nowhere you have to rush" },
      { id: "mini_adventure", label: "A spontaneous walk, new café, zero agenda", tone: "adventure", ref: "small wanderings that reset the whole week" },
      { id: "cozy_reset", label: "Fresh sheets, tidy desk, favorite show queued up", tone: "grounded", ref: "that crisp feeling of a quiet reset" },
      { id: "creative_drift", label: "Tinkering with a hobby until the evening slips in", tone: "creative", ref: "hours spent doing something purely because you love it" },
    ],
  },
  {
    id: "pers_texting",
    category: "Personality",
    prompt: "What's your signature reply style?",
    options: [
      { id: "instant", label: "Instant reply — usually before the screen dims", tone: "warm", ref: "showing up with effortless warmth" },
      { id: "essay", label: "Thoughtful paragraphs (with bonus voice notes)", tone: "reflective", ref: "taking the time to mean what you say" },
      { id: "mental_reply", label: "Replied in my head three days ago", tone: "playful", ref: "good intentions delivered slightly off-schedule" },
      { id: "depends", label: "Depends on the energy and the hour", tone: "balanced", ref: "moving at a pace that feels honest" },
    ],
  },
  {
    id: "pers_season",
    category: "Personality",
    prompt: "Which season matches your spirit best?",
    options: [
      { id: "spring", label: "Spring — light returning, everything unfolding", tone: "hopeful", ref: "the quiet optimism of a new season opening up" },
      { id: "summer", label: "Summer — golden evenings that stretch past nine", tone: "playful", ref: "long golden evenings worth lingering in" },
      { id: "autumn", label: "Autumn — crisp air, warm colors, fresh notebooks", tone: "reflective", ref: "crisp air and thoughtful beginnings" },
      { id: "winter", label: "Winter — quiet skies, warm mugs, cozy stillness", tone: "peaceful", ref: "the calm stillness of winter evenings" },
    ],
  },

  // =========================================================================
  // LIGHT REFLECTIONS (6)
  // =========================================================================
  {
    id: "ref_mood_lift",
    category: "Little Things",
    prompt: "What's one small thing that almost always lifts your mood?",
    options: [
      { id: "good_sky", label: "A really good sunset or unexpected starry sky", tone: "wonder", ref: "a sky that unexpectedly makes you stop and look up" },
      { id: "good_food", label: "A comfort meal that tastes exactly right", tone: "warm", ref: "the simple happiness of a meal that hits just right" },
      { id: "good_laugh", label: "Laughing so hard you forget what was funny", tone: "playful", ref: "the kind of laugh that resets the whole day" },
      { id: "good_quiet", label: "An hour of uninterrupted calm just for me", tone: "peaceful", ref: "an hour of peace that belongs entirely to you" },
    ],
  },
  {
    id: "ref_value",
    category: "Little Things",
    prompt: "If you had to tip the scale gently, which matters more right now?",
    options: [
      { id: "adventures", label: "Adventures that stretch the comfort zone", tone: "adventure", ref: "brave little leaps that make life feel wide open" },
      { id: "peace", label: "Peaceful moments that let you exhale", tone: "peaceful", ref: "steady peace that feels genuinely earned" },
      { id: "both", label: "A fair balance of both", tone: "balanced", ref: "both excitement to chase and calm to return to" },
      { id: "unsure", label: "Still figuring that one out — and that's okay", tone: "reflective", ref: "giving yourself grace while you figure it out" },
    ],
  },
  {
    id: "ref_experience",
    category: "Little Things",
    prompt: "What's something you'd love to experience at least once?",
    options: [
      { id: "northern_lights", label: "Watching the sky glow with northern lights", tone: "wonder", ref: "moments that remind you how vast and quiet the world can be" },
      { id: "solo_trip", label: "A long trip guided only by curiosity", tone: "adventure", ref: "taking a path simply because it called to you" },
      { id: "masterpiece", label: "Finishing something creative I'm deeply proud of", tone: "creative", ref: "seeing something meaningful take shape in your own hands" },
      { id: "deep_rest", label: "A full season with zero rush and pure peace", tone: "peaceful", ref: "days that move at a kind, unhurried pace" },
    ],
  },
  {
    id: "ref_chapter",
    category: "Little Things",
    prompt: "Which word feels closest to your current chapter?",
    options: [
      { id: "becoming", label: "Becoming", tone: "hopeful", ref: "stepping gently into what comes next" },
      { id: "resetting", label: "Resetting", tone: "peaceful", ref: "clearing space and beginning lighter" },
      { id: "exploring", label: "Exploring", tone: "adventure", ref: "staying open to where curiosity leads" },
      { id: "steady", label: "Steady", tone: "grounded", ref: "finding quiet strength in simply showing up" },
      { id: "unsure", label: "Still naming it", tone: "reflective", ref: "letting the chapter speak for itself when it's ready" },
    ],
  },
  {
    id: "ref_reminder",
    category: "Little Things",
    prompt: "What's a gentle reminder you could use more often?",
    options: [
      { id: "no_rush", label: "There's no rush — good things take time", tone: "peaceful", ref: "trusting that you're right on time" },
      { id: "enough", label: "You've already handled more than you give yourself credit for", tone: "warm", ref: "acknowledging how far you've quietly come" },
      { id: "try_anyway", label: "Say yes to the thing that scares you a little", tone: "adventure", ref: "courage for the doors you haven't opened yet" },
      { id: "rest", label: "Rest is allowed without earning it first", tone: "grounded", ref: "softer days where simply resting is enough" },
    ],
  },
  {
    id: "ref_2027_wish",
    category: "Little Things",
    prompt: "Pick the quiet energy you'd love to carry into 2027.",
    options: [
      { id: "clarity", label: "Clarity", tone: "grounded", ref: "clarity about what deserves your energy" },
      { id: "joy", label: "Lightness & joy", tone: "playful", ref: "more effortless joy in ordinary weeks" },
      { id: "courage", label: "Courage", tone: "adventure", ref: "the courage to follow what genuinely excites you" },
      { id: "peace", label: "Deep peace", tone: "peaceful", ref: "a steady peace that isn't easily shaken" },
      { id: "connection", label: "Meaningful connection", tone: "warm", ref: "conversations and connections that truly feel like home" },
    ],
  },
];

export const TOTAL_QUESTIONS = 5;
export const RANDOM_QUESTION_COUNT = 4;
