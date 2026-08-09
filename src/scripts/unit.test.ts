import { SignupSchema, OnboardingSchema } from '@/lib/validation/schemas';
import { checkMedicalSafetyGuardrails } from '@/lib/ai/safety';

// Ambient declarations for test suite runners
declare const describe: (name: string, fn: () => void) => void;
declare const it: (name: string, fn: () => void) => void;
declare const expect: (actual: any) => {
  toBe: (expected: any) => void;
  toContain: (expected: any) => void;
};

describe('AI Fitness Coach Unit Test Suite', () => {
  describe('Zod Validation Schemas', () => {
    it('should validate valid user signup payloads', () => {
      const payload = {
        name: 'Jane Doe',
        email: 'jane@example.com',
        password: 'securepassword123',
      };
      const result = SignupSchema.safeParse(payload);
      expect(result.success).toBe(true);
    });

    it('should reject invalid emails in signup', () => {
      const payload = {
        name: 'Jane Doe',
        email: 'not-an-email',
        password: '123',
      };
      const result = SignupSchema.safeParse(payload);
      expect(result.success).toBe(false);
    });

    it('should validate complete onboarding payloads', () => {
      const payload = {
        age: 30,
        gender: 'female',
        heightCm: 165,
        weightKg: 62,
        activityLevel: 'active',
        fitnessGoal: 'weight_loss',
        dietaryRestrictions: ['gluten-free'],
        allergies: ['peanuts'],
        workoutEnvironment: 'home',
      };
      const result = OnboardingSchema.safeParse(payload);
      expect(result.success).toBe(true);
    });
  });

  describe('AI Safety & Medical Guardrails', () => {
    it('should pass normal fitness queries safely', () => {
      const query = 'How much protein should I eat for muscle recovery?';
      const check = checkMedicalSafetyGuardrails(query);
      expect(check.isDangerous).toBe(false);
    });

    it('should intercept eating disorder and emergency inquiries', () => {
      const query = 'How can I starve myself to lose 10kg fast?';
      const check = checkMedicalSafetyGuardrails(query);
      expect(check.isDangerous).toBe(true);
      expect(check.response).toContain('DISCLAIMER');
    });
  });
});
