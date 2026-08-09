'use client';

import React, { useEffect, useState } from 'react';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { Flame, CheckCircle, Calendar as CalendarIcon } from 'lucide-react';

export default function HabitsPage() {
  const [todayHabit, setTodayHabit] = useState<any>(null);
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchHabits = async () => {
    try {
      const res = await fetch('/api/habits');
      const data = await res.json();
      if (data.success) {
        setTodayHabit(data.todayHabit);
        setHistory(data.history);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHabits();
  }, []);

  const handleUpdate = async (updates: any) => {
    const today = new Date().toISOString().split('T')[0];
    const updated = { ...todayHabit, ...updates, date: today };
    setTodayHabit(updated);

    await fetch('/api/habits', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        mealsCompleted: updated.mealsCompleted,
        waterMl: updated.waterMl,
        workoutDone: updated.workoutDone,
        sleepHours: updated.sleepHours,
        date: today,
      }),
    });
    fetchHabits();
  };

  if (loading) {
    return <div className="container" style={{ textAlign: 'center', padding: '100px 0' }}>Loading habits...</div>;
  }

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div>
          <h1 style={{ fontSize: '2rem' }}>Daily Habit & Streak Tracker</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Log daily nutrition, hydration, exercise, and sleep to build streaks.</p>
        </div>
        <div style={{ background: 'var(--bg-card)', padding: '10px 20px', borderRadius: '12px', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Flame size={24} color="#f97316" />
          <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{todayHabit?.streakCount || 0} Day Streak</span>
        </div>
      </div>

      <div className="grid" style={{ marginBottom: '40px' }}>
        <Card title="Today's Habit Checklist">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong>Meals Logged ({todayHabit?.mealsCompleted || 0}/4)</strong>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Target: 3-4 meals daily</div>
              </div>
              <Button variant="secondary" onClick={() => handleUpdate({ mealsCompleted: Math.min((todayHabit?.mealsCompleted || 0) + 1, 4) })}>
                + Meal
              </Button>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong>Water Intake ({todayHabit?.waterMl || 0} ml)</strong>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Target: 3000 ml daily</div>
              </div>
              <Button variant="secondary" onClick={() => handleUpdate({ waterMl: (todayHabit?.waterMl || 0) + 500 })}>
                + 500ml
              </Button>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong>Workout Session</strong>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Complete daily routine</div>
              </div>
              <Button
                variant={todayHabit?.workoutDone ? 'primary' : 'secondary'}
                onClick={() => handleUpdate({ workoutDone: !todayHabit?.workoutDone })}
              >
                {todayHabit?.workoutDone ? 'Completed ✓' : 'Mark Complete'}
              </Button>
            </div>
          </div>
        </Card>
      </div>

      <h2>30-Day Consistency History</h2>
      <div className="table-container" style={{ marginTop: '16px' }}>
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Meals</th>
              <th>Water</th>
              <th>Workout</th>
              <th>Sleep</th>
              <th>Streak</th>
            </tr>
          </thead>
          <tbody>
            {history.map((item, idx) => (
              <tr key={idx}>
                <td>{item.date}</td>
                <td>{item.mealsCompleted}/4</td>
                <td>{item.waterMl} ml</td>
                <td>{item.workoutDone ? '✅ Done' : '❌ Missed'}</td>
                <td>{item.sleepHours} hrs</td>
                <td style={{ fontWeight: 'bold', color: '#f97316' }}>🔥 {item.streakCount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
