const weights = {
  urgency: { low: 10, med: 25, high: 45, critical: 60 },
  incidentType: { sante: 10, comportement: 20, violence: 35, negligence: 25, autre: 8 }
} as const;

const criticalDictionary = ['sang', 'agression', 'abus', 'fracture', 'arme', 'viol', 'menace', 'urgence'];

export function extractCriticalKeywords(text: string) {
  const normalized = text.toLowerCase();
  return criticalDictionary.filter((kw) => normalized.includes(kw));
}

export function computeSeverity(input: { urgency: keyof typeof weights.urgency; incidentType: keyof typeof weights.incidentType; description: string; }) {
  const keywords = extractCriticalKeywords(input.description);
  const keywordBoost = Math.min(30, keywords.length * 8);
  const score = Math.min(100, weights.urgency[input.urgency] + weights.incidentType[input.incidentType] + keywordBoost);
  const priority = score >= 70 ? 'red' : score >= 40 ? 'orange' : 'green';
  return { score, keywords, priority };
}
