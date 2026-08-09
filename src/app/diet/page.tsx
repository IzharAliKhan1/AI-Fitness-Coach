'use client';

import React, { useEffect, useState } from 'react';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { Sparkles, RefreshCw, Clock, Utensils } from 'lucide-react';

export default function DietPage() {
  const [dietPlan, setDietPlan] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

  const fetchDiet = async () => {
    try {
      const res = await fetch('/api/diet');
      const data = await res.json();
      if (data.success) setDietPlan(data.activePlan);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDiet();
  }, []);

  const handleRegenerateDiet = async () => {
    setGenerating(true);
    try {
      const res = await fetch('/api/diet', { method: 'POST' });
      const data = await res.json();
      if (data.success) setDietPlan(data.dietPlan);
      else alert('Error: ' + (data.error || 'Failed to generate diet plan'));
    } catch (e) {
      console.error(e);
    } finally {
      setGenerating(false);
    }
  };

  if (loading) {
    return <div className="container" style={{ textAlign: 'center', padding: '100px 0' }}>Loading diet plan...</div>;
  }

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div>
          <h1 style={{ fontSize: '2rem' }}>Personalized Diet & Nutrition Plan</h1>
          <p style={{ color: 'var(--text-secondary)' }}>AI-tailored meals with macro targets & calorie recommendations.</p>
        </div>
        <Button variant="primary" onClick={handleRegenerateDiet} disabled={generating}>
          <RefreshCw size={16} /> {generating ? 'Regenerating...' : 'Regenerate AI Diet'}
        </Button>
      </div>

      {dietPlan ? (
        <div>
          <div className="grid" style={{ marginBottom: '30px', gridTemplateColumns: 'repeat(4, 1fr)' }}>
            <Card>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Daily Target</div>
              <div style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#6366f1' }}>{dietPlan.dailyCalories} kcal</div>
            </Card>
            <Card>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Protein</div>
              <div style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#a855f7' }}>{dietPlan.macros?.protein}g</div>
            </Card>
            <Card>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Carbohydrates</div>
              <div style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#3b82f6' }}>{dietPlan.macros?.carbs}g</div>
            </Card>
            <Card>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Healthy Fats</div>
              <div style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#eab308' }}>{dietPlan.macros?.fat}g</div>
            </Card>
          </div>

          <h2 style={{ marginBottom: '20px' }}>Daily Meal Breakdown</h2>
          <div className="grid" style={{ gridTemplateColumns: '1fr' }}>
            {dietPlan.meals?.map((meal: any, idx: number) => (
              <Card key={idx}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <h3 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Utensils size={18} color="#6366f1" /> {meal.name}
                  </h3>
                  <span style={{ background: 'rgba(99, 102, 241, 0.15)', color: '#6366f1', padding: '4px 12px', borderRadius: '20px', fontSize: '0.85rem' }}>
                    <Clock size={12} style={{ display: 'inline', marginRight: '4px' }} /> {meal.time}
                  </span>
                </div>

                <div style={{ display: 'flex', gap: '20px', fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                  <span>Calories: <strong>{meal.calories} kcal</strong></span>
                  <span>Protein: <strong>{meal.protein}g</strong></span>
                  <span>Carbs: <strong>{meal.carbs}g</strong></span>
                  <span>Fat: <strong>{meal.fat}g</strong></span>
                </div>

                <div style={{ marginBottom: '12px' }}>
                  <strong>Ingredients:</strong>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '6px' }}>
                    {meal.ingredients?.map((ing: string, i: number) => (
                      <span key={i} style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', padding: '4px 10px', borderRadius: '6px', fontSize: '0.85rem' }}>
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <strong>Instructions:</strong>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>{meal.instructions}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      ) : (
        <p>No active diet plan found. Please generate one.</p>
      )}
    </div>
  );
}
