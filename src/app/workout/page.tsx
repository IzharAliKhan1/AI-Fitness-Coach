'use client';

import React, { useEffect, useState } from 'react';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { Dumbbell, RefreshCw, Play, CheckCircle } from 'lucide-react';

export default function WorkoutPage() {
  const [workoutPlan, setWorkoutPlan] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

  const fetchWorkout = async () => {
    try {
      const res = await fetch('/api/workout');
      const data = await res.json();
      if (data.success) setWorkoutPlan(data.activePlan);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkout();
  }, []);

  const handleRegenerateWorkout = async () => {
    setGenerating(true);
    try {
      const res = await fetch('/api/workout', { method: 'POST' });
      const data = await res.json();
      if (data.success) setWorkoutPlan(data.workoutPlan);
      else alert('Error: ' + (data.error || 'Failed to generate workout plan'));
    } catch (e) {
      console.error(e);
    } finally {
      setGenerating(false);
    }
  };

  if (loading) {
    return <div className="container" style={{ textAlign: 'center', padding: '100px 0' }}>Loading workout routine...</div>;
  }

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div>
          <h1 style={{ fontSize: '2rem' }}>Personalized Workout Split</h1>
          <p style={{ color: 'var(--text-secondary)' }}>{workoutPlan?.weeklySplit || 'Home / Gym Training Split'}</p>
        </div>
        <Button variant="primary" onClick={handleRegenerateWorkout} disabled={generating}>
          <RefreshCw size={16} /> {generating ? 'Regenerating...' : 'Regenerate AI Workout'}
        </Button>
      </div>

      {workoutPlan ? (
        <div className="grid" style={{ gridTemplateColumns: '1fr' }}>
          {workoutPlan.days?.map((day: any, idx: number) => (
            <Card key={idx}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <div>
                  <h3 style={{ fontSize: '1.2rem', color: '#6366f1' }}>{day.dayName}</h3>
                  <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>Focus: {day.targetFocus}</span>
                </div>
                <span style={{ background: 'var(--bg-secondary)', padding: '6px 12px', borderRadius: '8px', fontSize: '0.85rem' }}>
                  {day.exercises?.length || 0} Exercises
                </span>
              </div>

              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>Exercise Name</th>
                      <th>Sets</th>
                      <th>Reps</th>
                      <th>Rest</th>
                      <th>Execution Guide</th>
                    </tr>
                  </thead>
                  <tbody>
                    {day.exercises?.map((ex: any, eIdx: number) => (
                      <tr key={eIdx}>
                        <td style={{ fontWeight: '600', color: 'var(--text-primary)' }}>
                          <Dumbbell size={14} style={{ display: 'inline', marginRight: '6px', color: '#a855f7' }} />
                          {ex.name}
                        </td>
                        <td>{ex.sets}</td>
                        <td>{ex.reps}</td>
                        <td>{ex.restSeconds} sec</td>
                        <td style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{ex.instructions}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <p>No active workout plan found.</p>
      )}
    </div>
  );
}
