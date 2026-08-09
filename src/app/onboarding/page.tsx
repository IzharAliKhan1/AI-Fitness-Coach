'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { Camera, CheckCircle, Sparkles, User, Target } from 'lucide-react';

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Step 1: Profile
  const [age, setAge] = useState(25);
  const [gender, setGender] = useState('male');
  const [heightCm, setHeightCm] = useState(175);
  const [weightKg, setWeightKg] = useState(70);
  const [activityLevel, setActivityLevel] = useState('moderate');

  // Step 2: 4-View Photos
  const [frontImage, setFrontImage] = useState('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==');
  const [backImage, setBackImage] = useState('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==');
  const [leftImage, setLeftImage] = useState('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==');
  const [rightImage, setRightImage] = useState('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==');

  // Step 3: Goal & Preferences
  const [fitnessGoal, setFitnessGoal] = useState('muscle_gain');
  const [workoutEnvironment, setWorkoutEnvironment] = useState('gym');
  const [allergiesText, setAllergiesText] = useState('');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, setter: (val: string) => void) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setter(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCompleteOnboarding = async () => {
    setLoading(true);
    setError('');

    try {
      // 1. Upload 4 Body Images for analysis
      await fetch('/api/body-analysis/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ frontImage, backImage, leftImage, rightImage }),
      });

      // 2. Submit Onboarding Data & Generate AI Plans
      const res = await fetch('/api/onboarding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          age: Number(age),
          gender,
          heightCm: Number(heightCm),
          weightKg: Number(weightKg),
          activityLevel,
          fitnessGoal,
          workoutEnvironment,
          allergies: allergiesText ? allergiesText.split(',').map((s) => s.trim()) : [],
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Onboarding failed');

      router.push('/dashboard');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ maxWidth: '700px', padding: '50px 20px' }}>
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h1 style={{ fontSize: '2.2rem', marginBottom: '10px' }}>Welcome to AI Fitness Coach</h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          Step {step} of 3 — Let's analyze your body and generate your personalized fitness & diet plans.
        </p>
      </div>

      {error && <div className="disclaimer-banner">{error}</div>}

      <Card>
        {step === 1 && (
          <div>
            <h3 className="card-title"><User size={20} style={{ display: 'inline', marginRight: '8px' }} /> Basic Body Metrics</h3>
            <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="form-group">
                <label>Age</label>
                <input type="number" className="form-input" value={age} onChange={(e) => setAge(Number(e.target.value))} />
              </div>
              <div className="form-group">
                <label>Gender</label>
                <select className="form-input" value={gender} onChange={(e) => setGender(e.target.value)}>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label>Height (cm)</label>
                <input type="number" className="form-input" value={heightCm} onChange={(e) => setHeightCm(Number(e.target.value))} />
              </div>
              <div className="form-group">
                <label>Weight (kg)</label>
                <input type="number" className="form-input" value={weightKg} onChange={(e) => setWeightKg(Number(e.target.value))} />
              </div>
            </div>
            <div className="form-group" style={{ marginTop: '16px' }}>
              <label>Activity Level</label>
              <select className="form-input" value={activityLevel} onChange={(e) => setActivityLevel(e.target.value)}>
                <option value="sedentary">Sedentary (Little or no exercise)</option>
                <option value="light">Lightly Active (1-3 days/week)</option>
                <option value="moderate">Moderately Active (3-5 days/week)</option>
                <option value="active">Very Active (6-7 days/week)</option>
              </select>
            </div>
            <Button variant="primary" onClick={() => setStep(2)} style={{ width: '100%', marginTop: '20px' }}>
              Next: 4-Angle Body Upload →
            </Button>
          </div>
        )}

        {step === 2 && (
          <div>
            <h3 className="card-title"><Camera size={20} style={{ display: 'inline', marginRight: '8px' }} /> 4-Angle Body Photo Analysis</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
              Please upload 4 body photos (Front, Back, Left, Right). Computer Vision landmark analysis will estimate body structure and posture symmetry.
            </p>

            <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Front View</label>
                <input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, setFrontImage)} className="form-input" />
              </div>
              <div>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Back View</label>
                <input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, setBackImage)} className="form-input" />
              </div>
              <div>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Left View</label>
                <input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, setLeftImage)} className="form-input" />
              </div>
              <div>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Right View</label>
                <input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, setRightImage)} className="form-input" />
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
              <Button variant="secondary" onClick={() => setStep(1)}>← Back</Button>
              <Button variant="primary" onClick={() => setStep(3)} style={{ flex: 1 }}>Next: Select Goals →</Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h3 className="card-title"><Target size={20} style={{ display: 'inline', marginRight: '8px' }} /> Fitness Goal & Preferences</h3>
            <div className="form-group">
              <label>Primary Fitness Goal</label>
              <select className="form-input" value={fitnessGoal} onChange={(e) => setFitnessGoal(e.target.value)}>
                <option value="weight_loss">Weight Loss (Caloric Deficit)</option>
                <option value="muscle_gain">Muscle Gain (Hypertrophy Surplus)</option>
                <option value="maintenance">Weight Maintenance</option>
                <option value="recomposition">Body Recomposition</option>
              </select>
            </div>
            <div className="form-group">
              <label>Workout Environment</label>
              <select className="form-input" value={workoutEnvironment} onChange={(e) => setWorkoutEnvironment(e.target.value)}>
                <option value="gym">Gym (Barbells, Dumbbells, Machines)</option>
                <option value="home">Home (Bodyweight & Dumbbells)</option>
              </select>
            </div>
            <div className="form-group">
              <label>Allergies or Dietary Restrictions (Comma separated)</label>
              <input
                type="text"
                className="form-input"
                value={allergiesText}
                onChange={(e) => setAllergiesText(e.target.value)}
                placeholder="e.g. Peanuts, Lactose, Gluten"
              />
            </div>

            <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
              <Button variant="secondary" onClick={() => setStep(2)}>← Back</Button>
              <Button variant="primary" onClick={handleCompleteOnboarding} disabled={loading} style={{ flex: 1 }}>
                <Sparkles size={18} /> {loading ? 'Generating AI Plans...' : 'Generate Personalized Plans'}
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
