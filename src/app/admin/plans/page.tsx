'use client';

import React, { useEffect, useState } from 'react';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { Edit3, Check } from 'lucide-react';

export default function AdminPlansPage() {
  const [dietPlans, setDietPlans] = useState<any[]>([]);
  const [workoutPlans, setWorkoutPlans] = useState<any[]>([]);
  const [editingPlan, setEditingPlan] = useState<any>(null);
  const [newCalories, setNewCalories] = useState('');
  const [overrideReason, setOverrideReason] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchPlans = async () => {
    try {
      const res = await fetch('/api/admin/plans');
      const data = await res.json();
      if (data.success) {
        setDietPlans(data.dietPlans);
        setWorkoutPlans(data.workoutPlans);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  const handleApplyOverride = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPlan) return;

    try {
      const res = await fetch('/api/admin/plans', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          planType: 'diet',
          planId: editingPlan._id,
          updatedData: { dailyCalories: Number(newCalories) },
          reason: overrideReason,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setEditingPlan(null);
        fetchPlans();
      }
    } catch (e) {
      console.error(e);
    }
  };

  if (loading) return <div className="container" style={{ textAlign: 'center', padding: '100px 0' }}>Loading plans...</div>;

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '8px' }}>Plan Management & Admin Override System</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '30px' }}>
        Manually edit AI-generated user plans with full audit tracking.
      </p>

      {editingPlan && (
        <Card style={{ marginBottom: '30px', border: '1px solid #6366f1' }}>
          <h3 className="card-title">Override Diet Plan for {editingPlan.userId?.name}</h3>
          <form onSubmit={handleApplyOverride}>
            <div className="form-group">
              <label>Adjusted Daily Calories</label>
              <input
                type="number"
                className="form-input"
                value={newCalories}
                onChange={(e) => setNewCalories(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Reason for Admin Override</label>
              <input
                type="text"
                className="form-input"
                value={overrideReason}
                onChange={(e) => setOverrideReason(e.target.value)}
                placeholder="e.g. Adjusted based on doctor recommendation."
                required
              />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <Button variant="primary" type="submit"><Check size={16} /> Save Admin Override</Button>
              <Button variant="secondary" type="button" onClick={() => setEditingPlan(null)}>Cancel</Button>
            </div>
          </form>
        </Card>
      )}

      <div className="grid">
        <Card title="User Diet Plans & Override Actions">
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>User</th>
                  <th>Calories</th>
                  <th>Override Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {dietPlans.map((plan) => (
                  <tr key={plan._id}>
                    <td>{plan.userId?.name}</td>
                    <td style={{ fontWeight: 'bold' }}>{plan.dailyCalories} kcal</td>
                    <td>
                      {plan.isCustomAdminOverride ? (
                        <span style={{ color: '#eab308' }}>⚠️ Admin Overridden</span>
                      ) : (
                        <span style={{ color: 'var(--text-secondary)' }}>Standard AI</span>
                      )}
                    </td>
                    <td>
                      <Button
                        variant="secondary"
                        onClick={() => {
                          setEditingPlan(plan);
                          setNewCalories(plan.dailyCalories);
                        }}
                        style={{ padding: '4px 10px', fontSize: '0.8rem' }}
                      >
                        <Edit3 size={14} /> Override
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
