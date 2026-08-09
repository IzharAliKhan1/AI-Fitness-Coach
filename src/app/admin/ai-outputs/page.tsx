'use client';

import React, { useEffect, useState } from 'react';
import { Card } from '@/components/common/Card';
import { Cpu, Eye } from 'lucide-react';

export default function AdminAIOutputsPage() {
  const [outputs, setOutputs] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/ai-outputs')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setOutputs(data.outputs);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="container" style={{ textAlign: 'center', padding: '100px 0' }}>Loading AI outputs...</div>;

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '8px' }}>AI Output Monitoring</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '30px' }}>
        Inspect generated diet plans, workout splits, and AI chatbot responses to ensure safety & quality.
      </p>

      <div className="grid">
        <Card title="Latest Generated Diet Plans">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {outputs?.dietPlans?.map((plan: any) => (
              <div key={plan._id} style={{ background: 'var(--bg-secondary)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', fontSize: '0.9rem' }}>
                <div style={{ fontWeight: '600', color: '#6366f1' }}>User: {plan.userId?.name || 'User'}</div>
                <div style={{ color: 'var(--text-secondary)' }}>Calories: {plan.dailyCalories} kcal | Version {plan.version}</div>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Latest Generated Workout Plans">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {outputs?.workoutPlans?.map((plan: any) => (
              <div key={plan._id} style={{ background: 'var(--bg-secondary)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', fontSize: '0.9rem' }}>
                <div style={{ fontWeight: '600', color: '#a855f7' }}>User: {plan.userId?.name || 'User'}</div>
                <div style={{ color: 'var(--text-secondary)' }}>Split: {plan.weeklySplit}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
