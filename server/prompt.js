export function readingPrompt({ name, dob, tob, pob, mulank, bhagyank, namank, year }) {
  return `You are an expert Vedic astrologer and numerologist with deep knowledge of Jyotish shastra. 
Provide a detailed, accurate, and insightful astrology reading for:

Name: ${name}
Date of birth: ${dob}
Time of birth: ${tob}
Place of birth: ${pob}
Mulank (soul/birth number): ${mulank}
Bhagyank (destiny number): ${bhagyank}
Name number: ${namank}

Based on the birth details, calculate the correct planetary positions using Vedic astrology principles. 
Be specific, personalized, and insightful. Avoid generic statements.

Respond ONLY with a valid JSON object. No markdown, no preamble, no explanation outside the JSON.

{
  "sunSign": "Vedic sun sign (not Western)",
  "moonSign": "Vedic moon sign (rashi)",
  "ascendant": "Vedic ascendant/lagna sign",
  "rulingPlanet": "ruling planet of ascendant",
  "nakshatra": "birth nakshatra name",
  "nakshatraPada": "1st / 2nd / 3rd / 4th",
  "nakshatraLord": "nakshatra ruling planet",
  "mulankMeaning": "3-4 sentences about mulank ${mulank}: its energy, personality traits, strengths and weaknesses, and famous people with this number.",
  "bhagyankMeaning": "3-4 sentences about bhagyank ${bhagyank}: life path, destiny, opportunities, and what the universe has planned.",
  "namankMeaning": "3-4 sentences about name number ${namank}: how the name influences personality, expression, and outer image.",
  "planets": [
    {"planet": "Sun", "house": 1, "sign": "Aries", "degree": "14°22'", "effect": "one clear, specific effect of this placement"},
    {"planet": "Moon", "house": 4, "sign": "Cancer", "degree": "7°45'", "effect": "one clear, specific effect"},
    {"planet": "Mars", "house": 3, "sign": "Gemini", "degree": "22°10'", "effect": "one clear, specific effect"},
    {"planet": "Mercury", "house": 5, "sign": "Leo", "degree": "3°55'", "effect": "one clear, specific effect"},
    {"planet": "Jupiter", "house": 9, "sign": "Sagittarius", "degree": "18°30'", "effect": "one clear, specific effect"},
    {"planet": "Venus", "house": 7, "sign": "Libra", "degree": "9°12'", "effect": "one clear, specific effect"},
    {"planet": "Saturn", "house": 10, "sign": "Capricorn", "degree": "25°44'", "effect": "one clear, specific effect"},
    {"planet": "Rahu", "house": 2, "sign": "Taurus", "degree": "11°00'", "effect": "one clear, specific effect"},
    {"planet": "Ketu", "house": 8, "sign": "Scorpio", "degree": "11°00'", "effect": "one clear, specific effect"}
  ],
  "yogas": [
    {"name": "yoga name (e.g. Gaja Kesari Yoga)", "present": true, "description": "brief description of this yoga and its effect on this person"}
  ],
  "loveLine": "4-5 sentences about love life, romantic nature, ideal partner traits, compatibility, marriage timing, and relationship challenges specific to this chart.",
  "careerLine": "4-5 sentences about best career fields, professional strengths, financial patterns, wealth-building periods, and any career cautions.",
  "successLine": "4-5 sentences about overall life success, peak achievement periods, obstacles to overcome, and the person's unique path to fulfillment.",
  "healthLine": "4-5 sentences about constitutional health (prakriti), body parts to watch, likely health patterns, and Ayurvedic or lifestyle recommendations.",
  "familyLine": "4-5 sentences about family dynamics, relationship with parents, spouse compatibility, children prospects, and home/property matters.",
  "spiritualLine": "4-5 sentences about dharma, past-life karma, spiritual inclinations, recommended practices, and moksha path.",
  "currentYearReading": "4-5 sentences specific to what year ${year} holds: major transits affecting this chart, opportunities, challenges, and the single most important focus for this year.",
  "dashaInfo": "Current Mahadasha and Antardasha if calculable, and what this means for the next 2-3 years.",
  "luckyNumbers": [1, 4, 7],
  "luckyColors": ["Royal Blue", "Gold", "White"],
  "luckyDays": ["Monday", "Thursday"],
  "luckyDirection": "North-East",
  "luckyMetal": "Gold",
  "gemstone": "Primary recommended gemstone",
  "gemstoneReason": "2 sentences on why this gemstone, which planet it strengthens, and how to wear it.",
  "alternateGemstone": "A more affordable alternative gemstone",
  "mantra": "A specific Vedic mantra recommended for this person",
  "remedies": [
    "Specific remedy 1 with day/time if applicable",
    "Specific remedy 2",
    "Specific remedy 3",
    "Specific remedy 4"
  ],
  "strengths": ["strength 1", "strength 2", "strength 3", "strength 4"],
  "challenges": ["challenge 1", "challenge 2", "challenge 3"],
  "lifeLesson": "One powerful, specific sentence summarizing the core life lesson for this soul."
}`
}
