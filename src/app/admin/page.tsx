'use client';

import React, { useEffect, useState } from 'react';
import { Card } from '@/components/common/Card';
import { Users, Activity, Shield, Cpu, Flame, BarChart3, AlertCircle } from 'lucide-react';

export default function AdminDashboardPage() {
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/admin/analytics')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setAnalytics(data.analytics);
        } else {
          setError(data.error || 'Access denied');
        }
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div style={{ textAlign: 'center', padding: '100px 0' }}>Loading Admin Control Center...</div>;
  if (error) return <div style={{ padding: '60px 0', textAlign: 'center', color: '#ef4444' }}><h2>{error}</h2></div>;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Shield color="#ef4444" /> System Control Center
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginTop: '4px' }}>
            Real-time infrastructure analytics, user management, and AI prompt metrics.
          </p>
        </div>
      </div>

      <div className="grid" style={{ marginBottom: '28px' }}>
        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: '600' }}>
            <span>Total Registered Users</span>
            <Users size={18} color="#6366f1" />
          </div>
          <div style={{ fontSize: '2.2rem', fontWeight: '800', color: '#6366f1', marginTop: '8px' }}>
            {analytics?.totalUsers || 0}
          </div>
        </Card>

        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: '600' }}>
            <span>Daily Active (DAU)</span>
            <Activity size={18} color="#22c55e" />
          </div>
          <div style={{ fontSize: '2.2rem', fontWeight: '800', color: '#22c55e', marginTop: '8px' }}>
            {analytics?.dau || 0}
          </div>
        </Card>

        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: '600' }}>
            <span>Weekly Active (WAU)</span>
            <Flame size={18} color="#f97316" />
          </div>
          <div style={{ fontSize: '2.2rem', fontWeight: '800', color: '#f97316', marginTop: '8px' }}>
            {analytics?.wau || 0}
          </div>
        </Card>

        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: '600' }}>
            <span>AI Tokens Consumed</span>
            <Cpu size={18} color="#a855f7" />
          </div>
          <div style={{ fontSize: '2.2rem', fontWeight: '800', color: '#a855f7', marginTop: '8px' }}>
            {analytics?.aiMetrics?.totalTokens || 0}
          </div>
        </Card>
      </div>

      <div className="grid">
        <Card title="AI Provider Latency & Executions">
          <div style={{ display: 'flex', justifyContent: 'space-around', padding: '20px 0', textAlign: 'center' }}>
            <div>
              <div style={{ fontSize: '2rem', fontWeight: '800', color: '#3b82f6' }}>
                {analytics?.aiMetrics?.avgLatencyMs || 0} <span style={{ fontSize: '1rem' }}>ms</span>
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Avg API Latency</div>
            </div>
            <div>
              <div style={{ fontSize: '2rem', fontWeight: '800', color: '#22c55e' }}>
                {analytics?.aiMetrics?.totalRequests || 0}
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Total AI Requests</div>
            </div>
          </div>
        </Card>

        <Card title="Generated System Plans">
          <div style={{ display: 'flex', justifyContent: 'space-around', padding: '20px 0', textAlign: 'center' }}>
            <div>
              <div style={{ fontSize: '2rem', fontWeight: '800', color: '#a855f7' }}>
                {analytics?.totalDietPlans || 0}
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Active Diet Plans</div>
            </div>
            <div>
              <div style={{ fontSize: '2rem', fontWeight: '800', color: '#eab308' }}>
                {analytics?.totalWorkoutPlans || 0}
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Active Workout Plans</div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
