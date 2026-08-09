'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { useAuthContext } from '@/context/AuthContext';
import Link from 'next/link';
import { Lock, Mail, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuthContext();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Login failed');

      login(data.user);

      if (data.user.role === 'ADMIN') {
        router.push('/admin');
      } else if (!data.user.onboardingCompleted) {
        router.push('/onboarding');
      } else {
        router.push('/dashboard');
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ maxWidth: '480px', padding: '80px 20px 100px' }}>
      <div style={{ textAlign: 'center', marginBottom: '28px' }}>
        <div
          className="logo-badge"
          style={{ width: '48px', height: '48px', margin: '0 auto 16px', borderRadius: '14px' }}
        >
          <Sparkles size={26} color="#ffffff" />
        </div>
        <h1 style={{ fontSize: '1.8rem', fontWeight: '800' }}>Welcome Back</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: '6px' }}>
          Access your AI fitness plans, workout logs, and daily progress
        </p>
      </div>

      <Card style={{ padding: '32px' }}>
        {error && <div className="disclaimer-banner">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Mail size={15} color="#6366f1" /> Email Address
            </label>
            <input
              type="email"
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </div>
          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Lock size={15} color="#6366f1" /> Password
            </label>
            <input
              type="password"
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>
          <Button variant="primary" type="submit" disabled={loading} style={{ width: '100%', marginTop: '12px', padding: '14px' }}>
            {loading ? 'Logging in...' : 'Sign In'} <ArrowRight size={18} />
          </Button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '24px', paddingTop: '20px', borderTop: '1px solid var(--border-color)', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          Don't have an account?{' '}
          <Link href="/signup" style={{ color: '#6366f1', fontWeight: '700', textDecoration: 'none' }}>
            Create Account
          </Link>
        </div>
      </Card>
    </div>
  );
}
