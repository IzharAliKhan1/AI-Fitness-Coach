export const MEDICAL_DISCLAIMER = 
  "⚠️ DISCLAIMER: AI Fitness Coach provides general wellness, fitness, and nutritional guidance. " +
  "It is NOT a medically certified platform and does not diagnose, treat, or replace professional medical advice. " +
  "Always consult a qualified healthcare provider or doctor before making drastic health decisions.";

export function checkMedicalSafetyGuardrails(userInput: string): { isDangerous: boolean; response?: string } {
  const lower = userInput.toLowerCase();
  
  const dangerousKeywords = [
    'eating disorder', 'anorexia', 'bulimia', 'starve myself', 'suicide',
    'chest pain', 'severe injury', 'heart condition', 'prescribed medication',
    'diabetic ketoacidosis', 'extreme crash diet'
  ];

  for (const kw of dangerousKeywords) {
    if (lower.includes(kw)) {
      return {
        isDangerous: true,
        response: `${MEDICAL_DISCLAIMER}\n\nNotice: Your inquiry mentions topics that require direct attention from a licensed medical professional or doctor. Please seek medical assistance immediately.`
      };
    }
  }

  return { isDangerous: false };
}
