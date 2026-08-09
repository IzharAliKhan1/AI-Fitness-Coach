import { DietPlanSchema, WorkoutPlanSchema } from '../validation/schemas';
import { z } from 'zod';

export type DietPlanOutput = z.infer<typeof DietPlanSchema>;
export type WorkoutPlanOutput = z.infer<typeof WorkoutPlanSchema>;

export interface AIProvider {
  generateDietPlan(userContext: any): Promise<DietPlanOutput>;
  generateWorkoutPlan(userContext: any): Promise<WorkoutPlanOutput>;
  chat(userContext: any, prompt: string): Promise<{ text: string; tokenUsage: { total: number } }>;
}

// Helper: Parse JSON safely (response may wrap in ```json blocks)
function extractJSON(text: string): string {
  const match = text.match(/```json\s*([\s\S]*?)```/);
  if (match) return match[1].trim();
  const firstBrace = text.indexOf('{');
  const lastBrace = text.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace !== -1) {
    return text.slice(firstBrace, lastBrace + 1);
  }
  return text.trim();
}

// OpenRouter API call — compatible with OpenAI format
async function callOpenRouter(messages: { role: string; content: string }[]): Promise<{ text: string; totalTokens: number }> {
  const apiKey = process.env.OPENROUTER_API_KEY || process.env.GEMINI_API_KEY || '';

  if (!apiKey || apiKey === 'YOUR_GEMINI_API_KEY_HERE' || apiKey === 'mock-key-for-development') {
    throw new Error('OpenRouter API key not set. Please add OPENROUTER_API_KEY to your .env.local file. Get it free from https://openrouter.ai/keys');
  }

  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
      'X-Title': 'AI Fitness Coach',
    },
    body: JSON.stringify({
      model: 'google/gemini-2.5-flash-lite',  // Gemini 2.5 Flash Lite via OpenRouter
      messages,
      temperature: 0.7,
      max_tokens: 1500,
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`OpenRouter API error (${response.status}): ${errText}`);
  }

  const data = await response.json();
  const text = data.choices?.[0]?.message?.content || '';
  const totalTokens = data.usage?.total_tokens || 150;

  return { text, totalTokens };
}

class OpenRouterAIProvider implements AIProvider {

  async generateDietPlan(userContext: any): Promise<DietPlanOutput> {
    const goal = userContext.fitnessGoal || 'maintenance';
    const calories = goal === 'weight_loss' ? 1800 : goal === 'muscle_gain' ? 2800 : 2200;
    const allergies = userContext.allergies?.join(', ') || 'None';
    const age = userContext.age || 'unknown';
    const weight = userContext.weight || 'unknown';

    const prompt = `You are a professional dietitian. Generate a personalized daily diet plan as valid JSON.

User profile:
- Fitness Goal: ${goal}
- Age: ${age}
- Weight: ${weight} kg
- Dietary restrictions/allergies: ${allergies}
- Target daily calories: ${calories}

Return ONLY a valid JSON object with this exact structure (no extra text, no markdown):
{
  "dailyCalories": ${calories},
  "macros": {
    "protein": <number in grams>,
    "carbs": <number in grams>,
    "fat": <number in grams>
  },
  "meals": [
    {
      "name": "<meal name>",
      "time": "<time like 8:00 AM>",
      "calories": <number>,
      "protein": <number>,
      "carbs": <number>,
      "fat": <number>,
      "ingredients": ["<ingredient 1>", "<ingredient 2>"],
      "instructions": "<cooking instructions>"
    }
  ],
  "notes": "<personalized notes>"
}

Include exactly 4 meals: breakfast, lunch, dinner, and evening snack. Make it varied and practical.`;

    try {
      const { text } = await callOpenRouter([
        { role: 'user', content: prompt }
      ]);
      const jsonStr = extractJSON(text);
      const parsed = JSON.parse(jsonStr);
      return DietPlanSchema.parse(parsed);
    } catch (error) {
      console.error('OpenRouter diet generation failed, using fallback:', error);
      return DietPlanSchema.parse({
        dailyCalories: calories,
        macros: {
          protein: Math.round((calories * 0.3) / 4),
          carbs: Math.round((calories * 0.4) / 4),
          fat: Math.round((calories * 0.3) / 9),
        },
        meals: [
          {
            name: 'Power Breakfast',
            time: '8:00 AM',
            calories: Math.round(calories * 0.25),
            protein: 30, carbs: 45, fat: 12,
            ingredients: ['Oatmeal (80g)', 'Whey Protein (1 scoop)', 'Almonds (15g)', 'Blueberries'],
            instructions: 'Cook oats with water, stir in protein powder, top with almonds and berries.',
          },
          {
            name: 'Lean Protein Lunch',
            time: '1:00 PM',
            calories: Math.round(calories * 0.35),
            protein: 45, carbs: 55, fat: 15,
            ingredients: ['Grilled Chicken Breast (200g)', 'Brown Rice (150g)', 'Steamed Broccoli'],
            instructions: 'Grill chicken with olive oil and spices. Serve with cooked rice and veggies.',
          },
          {
            name: 'Recovery Dinner',
            time: '7:00 PM',
            calories: Math.round(calories * 0.3),
            protein: 40, carbs: 40, fat: 16,
            ingredients: ['Salmon Fillet (180g)', 'Sweet Potato (200g)', 'Mixed Salad'],
            instructions: 'Bake salmon at 200°C for 15 mins. Roast sweet potatoes until tender.',
          },
          {
            name: 'Evening Snack',
            time: '9:30 PM',
            calories: Math.round(calories * 0.1),
            protein: 15, carbs: 10, fat: 5,
            ingredients: ['Greek Yogurt (150g)', 'Walnuts (10g)'],
            instructions: 'Serve cold Greek yogurt with chopped walnuts.',
          },
        ],
        notes: `Customized for goal: ${goal}. Dietary restrictions: ${allergies}.`,
      });
    }
  }

  async generateWorkoutPlan(userContext: any): Promise<WorkoutPlanOutput> {
    const environment = userContext.workoutEnvironment || 'gym';
    const goal = userContext.fitnessGoal || 'maintenance';
    const fitnessLevel = userContext.fitnessLevel || 'intermediate';

    const prompt = `You are a certified personal trainer. Generate a personalized weekly workout split as valid JSON.

User profile:
- Fitness Goal: ${goal}
- Workout Environment: ${environment}
- Fitness Level: ${fitnessLevel}

Return ONLY a valid JSON object with this exact structure (no extra text, no markdown):
{
  "weeklySplit": "<e.g. 5-Day Push/Pull/Legs Gym Split>",
  "workoutType": "${environment}",
  "days": [
    {
      "dayName": "<Day 1: Upper Body / Push>",
      "targetFocus": "<Chest, Shoulders & Triceps>",
      "exercises": [
        {
          "name": "<exercise name>",
          "sets": <number>,
          "reps": "<e.g. 8-12>",
          "restSeconds": <number>,
          "instructions": "<execution instructions>"
        }
      ]
    }
  ],
  "notes": "<personalized notes for this user>"
}

Include 3-5 workout days with 3-5 exercises each. Tailor all exercises to ${environment} environment.`;

    try {
      const { text } = await callOpenRouter([
        { role: 'user', content: prompt }
      ]);
      const jsonStr = extractJSON(text);
      const parsed = JSON.parse(jsonStr);
      return WorkoutPlanSchema.parse(parsed);
    } catch (error) {
      console.error('OpenRouter workout generation failed, using fallback:', error);
      return WorkoutPlanSchema.parse({
        weeklySplit: environment === 'home' ? '4-Day Bodyweight & Dumbbell Split' : '5-Day Push/Pull/Legs Gym Split',
        workoutType: environment,
        days: [
          {
            dayName: 'Day 1: Upper Body / Push',
            targetFocus: 'Chest, Shoulders & Triceps',
            exercises: [
              { name: environment === 'home' ? 'Push-Ups' : 'Barbell Bench Press', sets: 4, reps: '8-12', restSeconds: 90, instructions: 'Maintain core tightness and controlled lowering phase.' },
              { name: environment === 'home' ? 'Pike Push-ups' : 'Overhead Dumbbell Press', sets: 3, reps: '10-12', restSeconds: 60, instructions: 'Keep elbows slightly tucked, press overhead smoothly.' },
              { name: 'Dips / Chair Dips', sets: 3, reps: '12-15', restSeconds: 60, instructions: 'Lower until upper arms are parallel to the floor.' },
            ],
          },
          {
            dayName: 'Day 2: Lower Body / Legs',
            targetFocus: 'Quads, Hamstrings & Calves',
            exercises: [
              { name: environment === 'home' ? 'Bodyweight Squats' : 'Barbell Back Squats', sets: 4, reps: '10-12', restSeconds: 90, instructions: 'Squat to parallel depth, keep chest upright.' },
              { name: 'Walking Lunges', sets: 3, reps: '12 per leg', restSeconds: 60, instructions: 'Step forward keeping front knee aligned over toe.' },
              { name: 'Romanian Deadlifts', sets: 3, reps: '10-12', restSeconds: 75, instructions: 'Hinge at the hips, feeling hamstrings stretch.' },
            ],
          },
          {
            dayName: 'Day 3: Pull & Core',
            targetFocus: 'Back, Biceps & Abs',
            exercises: [
              { name: environment === 'home' ? 'Doorframe Rows' : 'Lat Pulldowns', sets: 4, reps: '10-12', restSeconds: 60, instructions: 'Squeeze shoulder blades together at bottom of movement.' },
              { name: 'Plank Hold', sets: 3, reps: '60 seconds', restSeconds: 45, instructions: 'Engage glutes and core, avoid hip sagging.' },
            ],
          },
        ],
        notes: `Designed for ${environment} workout environment. Goal: ${goal}.`,
      });
    }
  }

  async chat(userContext: any, prompt: string): Promise<{ text: string; tokenUsage: { total: number } }> {
    const goalText = userContext?.goal || 'general fitness';
    const streakText = userContext?.streakDays ? `The user has a ${userContext.streakDays}-day habit streak. ` : '';
    const dietInfo = userContext?.activeDietPlan
      ? `Their active diet plan targets ${userContext.activeDietPlan.dailyCalories} kcal/day with ${userContext.activeDietPlan.macros?.protein}g protein. `
      : '';
    const workoutInfo = userContext?.activeWorkoutPlan
      ? `Their workout plan is: ${userContext.activeWorkoutPlan.weeklySplit}. `
      : '';
    const userName = userContext?.user?.name || 'the user';

    const systemPrompt = `You are an expert AI Fitness Coach assistant named "AI Coach". You are talking to ${userName}.

User context:
- Fitness Goal: ${goalText}
- ${streakText}
- ${dietInfo}
- ${workoutInfo}

Respond in a helpful, motivating, and personalized way. Keep responses concise (3-5 sentences or bullet points max).
If the user asks in Urdu or Roman Urdu, respond in Roman Urdu mixed with English fitness terms.
Be warm, encouraging, and address them by name when appropriate.
Do NOT say you are an AI model. You are their personal fitness coach.`;

    try {
      const { text, totalTokens } = await callOpenRouter([
        { role: 'system', content: systemPrompt },
        { role: 'user', content: prompt },
      ]);

      return {
        text,
        tokenUsage: { total: totalTokens },
      };
    } catch (error: any) {
      console.error('OpenRouter chat failed:', error);
      throw new Error(error.message || 'AI Coach is temporarily unavailable.');
    }
  }
}

export const aiProvider = new OpenRouterAIProvider();
