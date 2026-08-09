'use client';

import React, { useEffect, useState } from 'react';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { useAuthContext } from '@/context/AuthContext';
import {
  Flame,
  Activity,
  Dumbbell,
  AlertCircle,
  Sparkles,
  Check,
  Plus,
  ArrowRight,
  TrendingUp,
  Utensils,
  Droplet,
  Zap,
} from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const { user } = useAuthContext();
  const [habit, setHabit] = useState<any>(null);
  const [dietPlan, setDietPlan] = useState<any>(null);
  const [workoutPlan, setWorkoutPlan] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = async () => {
    try {
      const [habitRes, dietRes, workoutRes] = await Promise.all([
        fetch('/api/habits'),
        fetch('/api/diet'),
        fetch('/api/workout'),
      ]);

      const habitData = await habitRes.json();
      const dietData = await dietRes.json();
      const workoutData = await workoutRes.json();

      if (habitData.success) setHabit(habitData.todayHabit);
      if (dietData.success) setDietPlan(dietData.activePlan);
      if (workoutData.success) setWorkoutPlan(workoutData.activePlan);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleUpdateHabit = async (updates: any) => {
    const today = new Date().toISOString().split('T')[0];
    const newHabit = { ...habit, ...updates, date: today };
    setHabit(newHabit);

    await fetch('/api/habits', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        mealsCompleted: newHabit.mealsCompleted,
        waterMl: newHabit.waterMl,
        workoutDone: newHabit.workoutDone,
        sleepHours: newHabit.sleepHours,
        date: today,
      }),
    });
  };

  if (loading) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '100px 0' }}>
        <div className="logo-badge" style={{ width: '48px', height: '48px', margin: '0 auto 16px' }}>
          <Sparkles size={26} color="#fff" />
        </div>
        <h2>Loading your fitness dashboard...</h2>
      </div>
    );
  }

  const meals = habit?.mealsCompleted || 0;
  const water = habit?.waterMl || 0;
  const waterPercent = Math.min(Math.round((water / 3000) * 100), 100);

  const dailyCalories = dietPlan?.dailyCalories || 2800;
  const protein = dietPlan?.macros?.protein || 210;
  const carbs = dietPlan?.macros?.carbs || 280;
  const fat = dietPlan?.macros?.fat || 93;

  return (
    <div className="container" style={{ padding: '36px 20px 80px' }}>
      {/* Sleek Medical Disclaimer Pill */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '10px 18px',
          borderRadius: '30px',
          background: 'rgba(239, 68, 68, 0.08)',
          border: '1px solid rgba(239, 68, 68, 0.2)',
          color: '#fca5a5',
          fontSize: '0.85rem',
          marginBottom: '28px',
          backdropFilter: 'blur(10px)',
        }}
      >
        <AlertCircle size={16} color="#ef4444" style={{ flexShrink: 0 }} />
        <span>
          <strong>Medical Disclaimer:</strong> AI Fitness suggestions are for general wellness. Always consult a medical professional.
        </span>
      </div>

      {/* Header & Streak Banner */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap', gap: '20px' }}>
        <div>
          <h1 style={{ fontSize: '2.2rem', fontWeight: '800', letterSpacing: '-0.02em' }}>
            Welcome back, <span className="gradient-text">{user?.name || 'Athlete'}</span> 👋
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem', marginTop: '4px' }}>
            Here is your daily AI health overview and activity progress.
          </p>
        </div>

        {/* Streak Pill Badge */}
        <div
          style={{
            background: 'linear-gradient(135deg, rgba(249, 115, 22, 0.12) 0%, rgba(239, 68, 68, 0.08) 100%)',
            border: '1px solid rgba(249, 115, 22, 0.3)',
            padding: '14px 26px',
            borderRadius: '20px',
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            boxShadow: '0 8px 24px -6px rgba(249, 115, 22, 0.2)',
          }}
        >
          <div
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #f97316 0%, #ef4444 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 16px rgba(249, 115, 22, 0.5)',
            }}
          >
            <Flame size={24} color="#ffffff" />
          </div>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: '800', color: '#fff', lineHeight: '1.1' }}>
              {habit?.streakCount || 0} <span style={{ fontSize: '0.9rem', color: '#fdba74' }}>Days</span>
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Current Streak
            </div>
          </div>
        </div>
      </div>

      {/* Top 3 Metric Cards Grid */}
      <div className="grid" style={{ marginBottom: '32px' }}>
        {/* Card 1: Today's Habit Tracker */}
        <Card title="Today's Habit Tracker">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', marginTop: '10px' }}>
            {/* Meals Progress */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span style={{ fontSize: '0.9rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Utensils size={16} color="#a855f7" /> Meals Logged ({meals}/4)
                </span>
                <button
                  onClick={() => handleUpdateHabit({ mealsCompleted: Math.min(meals + 1, 4) })}
                  style={{
                    padding: '5px 12px',
                    borderRadius: '8px',
                    border: '1px solid rgba(168, 85, 247, 0.3)',
                    background: 'rgba(168, 85, 247, 0.12)',
                    color: '#c084fc',
                    fontSize: '0.82rem',
                    fontWeight: '700',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <Plus size={14} /> Log Meal
                </button>
              </div>
              <div style={{ width: '100%', height: '8px', background: 'rgba(255, 255, 255, 0.06)', borderRadius: '4px', overflow: 'hidden', display: 'flex', gap: '4px' }}>
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      height: '100%',
                      background: i <= meals ? 'linear-gradient(90deg, #a855f7, #c084fc)' : 'transparent',
                      borderRadius: '2px',
                      transition: 'all 0.3s ease',
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Water Intake Progress */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span style={{ fontSize: '0.9rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Droplet size={16} color="#3b82f6" /> Water Intake ({water} / 3000 ml)
                </span>
                <button
                  onClick={() => handleUpdateHabit({ waterMl: water + 500 })}
                  style={{
                    padding: '5px 12px',
                    borderRadius: '8px',
                    border: '1px solid rgba(59, 130, 246, 0.3)',
                    background: 'rgba(59, 130, 246, 0.12)',
                    color: '#60a5fa',
                    fontSize: '0.82rem',
                    fontWeight: '700',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <Plus size={14} /> 500ml
                </button>
              </div>
              <div style={{ width: '100%', height: '8px', background: 'rgba(255, 255, 255, 0.06)', borderRadius: '4px', overflow: 'hidden' }}>
                <div
                  style={{
                    width: `${waterPercent}%`,
                    height: '100%',
                    background: 'linear-gradient(90deg, #3b82f6, #60a5fa)',
                    borderRadius: '4px',
                    transition: 'all 0.4s ease',
                  }}
                />
              </div>
            </div>

            {/* Workout Done Checkbox */}
            <div
              onClick={() => handleUpdateHabit({ workoutDone: !habit?.workoutDone })}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '12px 16px',
                borderRadius: '12px',
                background: habit?.workoutDone ? 'rgba(16, 185, 129, 0.12)' : 'rgba(255, 255, 255, 0.03)',
                border: `1px solid ${habit?.workoutDone ? 'rgba(16, 185, 129, 0.3)' : 'var(--border-color)'}`,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              <span style={{ fontSize: '0.9rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Dumbbell size={18} color={habit?.workoutDone ? '#10b981' : '#94a3b8'} />
                Workout Session
              </span>
              <span
                style={{
                  fontSize: '0.82rem',
                  fontWeight: '700',
                  color: habit?.workoutDone ? '#10b981' : 'var(--text-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                {habit?.workoutDone ? (
                  <>
                    <Check size={16} /> Completed
                  </>
                ) : (
                  'Mark Complete'
                )}
              </span>
            </div>
          </div>
        </Card>

        {/* Card 2: Daily Calorie Target & Macro Breakdown */}
        <Card title="Daily Target & Macros">
          <div style={{ textAlign: 'center', margin: '6px 0 18px' }}>
            <div style={{ fontSize: '2.6rem', fontWeight: '800', color: '#fff', letterSpacing: '-0.02em' }}>
              {dailyCalories.toLocaleString()}{' '}
              <span style={{ fontSize: '1rem', color: 'var(--text-secondary)', fontWeight: '600' }}>kcal / day</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {/* Protein Macro */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: '600', marginBottom: '4px' }}>
                <span style={{ color: '#c084fc' }}>Protein Target</span>
                <span>{protein}g</span>
              </div>
              <div style={{ height: '6px', width: '100%', background: 'rgba(255, 255, 255, 0.06)', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{ width: '85%', height: '100%', background: '#a855f7', borderRadius: '3px' }} />
              </div>
            </div>

            {/* Carbs Macro */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: '600', marginBottom: '4px' }}>
                <span style={{ color: '#60a5fa' }}>Carbohydrates</span>
                <span>{carbs}g</span>
              </div>
              <div style={{ height: '6px', width: '100%', background: 'rgba(255, 255, 255, 0.06)', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{ width: '75%', height: '100%', background: '#3b82f6', borderRadius: '3px' }} />
              </div>
            </div>

            {/* Fat Macro */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: '600', marginBottom: '4px' }}>
                <span style={{ color: '#fde047' }}>Healthy Fats</span>
                <span>{fat}g</span>
              </div>
              <div style={{ height: '6px', width: '100%', background: 'rgba(255, 255, 255, 0.06)', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{ width: '60%', height: '100%', background: '#eab308', borderRadius: '3px' }} />
              </div>
            </div>
          </div>
        </Card>

        {/* Card 3: Quick AI Coach Assistance */}
        <Card
          style={{
            background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.8) 0%, rgba(99, 102, 241, 0.15) 100%)',
            border: '1px solid rgba(99, 102, 241, 0.3)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
              <div className="logo-badge" style={{ width: '32px', height: '32px', borderRadius: '10px' }}>
                <Sparkles size={18} color="#ffffff" />
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: '#fff' }}>24/7 AI Coach Assistance</h3>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.6', marginBottom: '20px' }}>
              Need custom meal replacements, workout weight guidance, or instant nutrition advice? Ask your personalized RAG AI Coach.
            </p>
          </div>

          <Link href="/coach" style={{ textDecoration: 'none' }}>
            <Button variant="primary" style={{ width: '100%', padding: '14px', fontSize: '0.95rem' }}>
              <Sparkles size={18} /> Launch AI Coach Chat <ArrowRight size={16} />
            </Button>
          </Link>
        </Card>
      </div>

      {/* Bottom Summary Cards */}
      <div className="grid">
        {/* Diet Summary */}
        <Card title="Active Diet Plan Overview">
          {dietPlan ? (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                <span
                  style={{
                    padding: '4px 10px',
                    borderRadius: '20px',
                    background: 'rgba(99, 102, 241, 0.15)',
                    color: '#a5b4fc',
                    fontSize: '0.8rem',
                    fontWeight: '700',
                  }}
                >
                  {dietPlan.meals?.length || 0} Scheduled Meals
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
                {dietPlan.meals?.slice(0, 3).map((m: any, idx: number) => (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '10px 14px',
                      borderRadius: '10px',
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid var(--border-color)',
                      fontSize: '0.88rem',
                    }}
                  >
                    <span style={{ fontWeight: '600' }}>{m.name}</span>
                    <span style={{ color: '#a855f7', fontWeight: '700' }}>{m.calories} kcal</span>
                  </div>
                ))}
              </div>

              <Link href="/diet" style={{ color: '#6366f1', fontWeight: '700', textDecoration: 'none', fontSize: '0.92rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                View Full Diet Plan <ArrowRight size={16} />
              </Link>
            </div>
          ) : (
            <div style={{ padding: '20px 0', textAlign: 'center', color: 'var(--text-secondary)' }}>
              No active diet plan found.
            </div>
          )}
        </Card>

        {/* Workout Summary */}
        <Card title="Active Workout Routine Overview">
          {workoutPlan ? (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                <span
                  style={{
                    padding: '4px 10px',
                    borderRadius: '20px',
                    background: 'rgba(6, 182, 212, 0.15)',
                    color: '#67e8f9',
                    fontSize: '0.8rem',
                    fontWeight: '700',
                  }}
                >
                  {workoutPlan.weeklySplit}
                </span>
              </div>

              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.6', marginBottom: '20px' }}>
                Customized program targeting <strong>{workoutPlan.days?.length || 0} training sessions</strong> per week.
              </p>

              <Link href="/workout" style={{ color: '#06b6d4', fontWeight: '700', textDecoration: 'none', fontSize: '0.92rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                View Full Workout Routine <ArrowRight size={16} />
              </Link>
            </div>
          ) : (
            <div style={{ padding: '20px 0', textAlign: 'center', color: 'var(--text-secondary)' }}>
              No active workout plan found.
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
