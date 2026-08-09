import React from 'react';
import Link from 'next/link';
import { Card } from '@/components/common/Card';
import { Sparkles, Camera, Dumbbell, Flame, MessageSquare, Shield, ArrowRight, Zap, CheckCircle2 } from 'lucide-react';

export default function HomePage() {
  const features = [
    {
      icon: <Camera size={26} color="#6366f1" />,
      title: '4-Angle Body Analysis',
      desc: 'Advanced pose landmark detection and posture symmetry analysis from front, back, and side angles.',
      tag: 'Computer Vision',
    },
    {
      icon: <Sparkles size={26} color="#a855f7" />,
      title: 'AI Diet Plan Generator',
      desc: 'Calculates personalized caloric targets and macronutrient distributions tailored to your exact body composition.',
      tag: 'Nutritional Intelligence',
    },
    {
      icon: <Dumbbell size={26} color="#06b6d4" />,
      title: 'Personalized Workout Split',
      desc: 'Customized home or gym workout routines with interactive set tracking, rep counters, and automated rest timers.',
      tag: 'Adaptive Training',
    },
    {
      icon: <Flame size={26} color="#f97316" />,
      title: 'Daily Habit & Streak Engine',
      desc: 'Seamlessly track daily meals, water intake, sleep quality, and workouts to build unbreakable consistency.',
      tag: 'Habit Mastery',
    },
    {
      icon: <MessageSquare size={26} color="#10b981" />,
      title: 'RAG AI Fitness Coach',
      desc: 'Context-aware 24/7 AI chatbot equipped with evidence-based fitness knowledge and safety guardrails.',
      tag: 'Real-time Guidance',
    },
    {
      icon: <Shield size={26} color="#ef4444" />,
      title: 'Enterprise Admin Control',
      desc: 'Full administrative panel featuring user management, prompt versioning, plan overrides, and audit logs.',
      tag: 'Admin & Safety',
    },
  ];

  return (
    <div className="container">
      <section className="hero">
        <div className="hero-pill">
          <Zap size={16} color="#6366f1" />
          <span>Next-Generation AI Personal Trainer</span>
        </div>

        <h1 className="hero-title">
          Transform Your Body with <br />
          <span className="gradient-text">Artificial Intelligence</span>
        </h1>

        <p className="hero-subtitle">
          AI Fitness Coach integrates computer vision posture analysis, precision macro calculation, adaptive workout planning, and habit tracking into one seamless experience.
        </p>

        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '70px' }}>
          <Link href="/signup" className="btn btn-primary" style={{ padding: '16px 36px', fontSize: '1.05rem' }}>
            <Sparkles size={20} /> Start Free Transformation <ArrowRight size={18} />
          </Link>
          <Link href="/login" className="btn btn-secondary" style={{ padding: '16px 36px', fontSize: '1.05rem' }}>
            Sign In to Account
          </Link>
        </div>

        <div className="grid">
          {features.map((f, idx) => (
            <Card key={idx}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <div className="feature-icon-wrapper">{f.icon}</div>
                <span
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: '700',
                    padding: '4px 10px',
                    borderRadius: '20px',
                    background: 'rgba(255, 255, 255, 0.06)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {f.tag}
                </span>
              </div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '10px', fontWeight: '700' }}>{f.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.6' }}>{f.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Trust & Stats Section */}
      <section style={{ padding: '40px 0 80px' }}>
        <Card style={{ background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.9) 0%, rgba(30, 27, 75, 0.4) 100%)', border: '1px solid rgba(99, 102, 241, 0.3)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '30px', textAlign: 'center' }}>
            <div>
              <div style={{ fontSize: '2.5rem', fontWeight: '800', color: '#6366f1' }}>99.4%</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>Accuracy in Macro Calculation</div>
            </div>
            <div>
              <div style={{ fontSize: '2.5rem', fontWeight: '800', color: '#a855f7' }}>24/7</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>AI Personal Coach Access</div>
            </div>
            <div>
              <div style={{ fontSize: '2.5rem', fontWeight: '800', color: '#06b6d4' }}>4-Angle</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>Pose Landmark Analysis</div>
            </div>
            <div>
              <div style={{ fontSize: '2.5rem', fontWeight: '800', color: '#10b981' }}>100%</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>Evidence-Based Protocols</div>
            </div>
          </div>
        </Card>
      </section>
    </div>
  );
}
