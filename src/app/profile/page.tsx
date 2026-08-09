'use client';

import React, { useEffect, useState, useRef } from 'react';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import {
  User,
  Mail,
  Calendar,
  Activity,
  Flame,
  Dumbbell,
  MessageSquare,
  LineChart,
  Edit3,
  CheckCircle2,
  Sparkles,
  Shield,
  Clock,
  Save,
  Zap,
  Camera,
  Upload,
  FileText,
} from 'lucide-react';
import Link from 'next/link';

export default function ProfilePage() {
  const [profileData, setProfileData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'chat' | 'habits' | 'progress' | 'edit'>('overview');
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saving, setSaving] = useState(false);
  const [expandedConv, setExpandedConv] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Edit Form State
  const [formData, setFormData] = useState({
    name: '',
    avatarUrl: '',
    bio: '',
    age: 25,
    gender: 'male',
    heightCm: 175,
    weightKg: 70,
    activityLevel: 'moderate',
    fitnessGoal: 'muscle_gain',
    workoutEnvironment: 'gym',
  });

  const fetchProfile = async () => {
    try {
      const res = await fetch('/api/user/profile');
      const data = await res.json();
      if (data.success) {
        setProfileData(data);
        const p = data.user.profile || {};
        setFormData({
          name: data.user.name || '',
          avatarUrl: p.avatarUrl || '',
          bio: p.bio || '',
          age: p.age || 25,
          gender: p.gender || 'male',
          heightCm: p.heightCm || 175,
          weightKg: p.weightKg || 70,
          activityLevel: p.activityLevel || 'moderate',
          fitnessGoal: p.fitnessGoal || 'muscle_gain',
          workoutEnvironment: p.workoutEnvironment || 'gym',
        });
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('File size exceeds 5MB limit. Please choose a smaller image.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({ ...prev, avatarUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaveSuccess(false);

    try {
      const res = await fetch('/api/user/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        fetchProfile();
        setTimeout(() => setSaveSuccess(false), 3500);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '100px 0' }}>
        <div className="logo-badge" style={{ width: '48px', height: '48px', margin: '0 auto 16px' }}>
          <Sparkles size={26} color="#fff" />
        </div>
        <h2>Loading Profile & History...</h2>
      </div>
    );
  }

  const user = profileData?.user;
  const history = profileData?.history || {};
  const profile = user?.profile || {};

  // Calculate BMI
  const heightM = (profile.heightCm || 170) / 100;
  const bmi = heightM > 0 ? ((profile.weightKg || 70) / (heightM * heightM)).toFixed(1) : 'N/A';

  const avatarDisplay = formData.avatarUrl || profile.avatarUrl;

  return (
    <div className="container" style={{ padding: '40px 20px 80px' }}>
      {/* Hidden File Input for Image Upload */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleImageChange}
        accept="image/*"
        style={{ display: 'none' }}
      />

      {/* Header Profile Banner */}
      <Card style={{ marginBottom: '30px', padding: '32px', background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.9) 0%, rgba(30, 27, 75, 0.5) 100%)', border: '1px solid rgba(99, 102, 241, 0.25)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px', flexWrap: 'wrap' }}>
          {/* Avatar Picture with Hover Edit Overlay */}
          <div style={{ position: 'relative' }}>
            <div
              onClick={() => fileInputRef.current?.click()}
              title="Click to change profile picture"
              style={{
                width: '90px',
                height: '90px',
                borderRadius: '26px',
                background: 'var(--accent-gradient)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2.2rem',
                fontWeight: '800',
                color: '#fff',
                boxShadow: '0 0 25px rgba(99, 102, 241, 0.4)',
                overflow: 'hidden',
                cursor: 'pointer',
                border: '2px solid rgba(255, 255, 255, 0.2)',
              }}
            >
              {avatarDisplay ? (
                <img src={avatarDisplay} alt={user?.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                user?.name ? user.name.charAt(0).toUpperCase() : 'U'
              )}
            </div>

            <button
              onClick={() => fileInputRef.current?.click()}
              title="Change Picture"
              style={{
                position: 'absolute',
                bottom: '-4px',
                right: '-4px',
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: '#6366f1',
                border: '2px solid #090d16',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: '0 4px 10px rgba(0,0,0,0.5)',
              }}
            >
              <Camera size={16} />
            </button>
          </div>

          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <h1 style={{ fontSize: '2rem', fontWeight: '800' }}>{user?.name}</h1>
              <span
                style={{
                  fontSize: '0.75rem',
                  fontWeight: '700',
                  padding: '4px 12px',
                  borderRadius: '20px',
                  background: user?.role === 'ADMIN' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(99, 102, 241, 0.2)',
                  color: user?.role === 'ADMIN' ? '#fca5a5' : '#a5b4fc',
                  border: `1px solid ${user?.role === 'ADMIN' ? 'rgba(239, 68, 68, 0.4)' : 'rgba(99, 102, 241, 0.4)'}`,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                {user?.role === 'ADMIN' ? <Shield size={13} /> : <Zap size={13} />}
                {user?.role} ACCOUNT
              </span>
            </div>

            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: '6px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Mail size={15} color="#6366f1" /> {user?.email}
            </p>

            {profile.bio && (
              <p style={{ color: 'var(--text-primary)', fontSize: '0.9rem', marginTop: '8px', fontStyle: 'italic', background: 'rgba(255,255,255,0.04)', padding: '6px 12px', borderRadius: '8px', display: 'inline-block' }}>
                "{profile.bio}"
              </p>
            )}
          </div>

          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px 20px', borderRadius: '14px', border: '1px solid var(--border-color)', textAlign: 'center' }}>
              <div style={{ fontSize: '1.4rem', fontWeight: '800', color: '#6366f1' }}>{profile.weightKg || '--'} <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>kg</span></div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Weight</div>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px 20px', borderRadius: '14px', border: '1px solid var(--border-color)', textAlign: 'center' }}>
              <div style={{ fontSize: '1.4rem', fontWeight: '800', color: '#a855f7' }}>{profile.heightCm || '--'} <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>cm</span></div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Height</div>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px 20px', borderRadius: '14px', border: '1px solid var(--border-color)', textAlign: 'center' }}>
              <div style={{ fontSize: '1.4rem', fontWeight: '800', color: '#10b981' }}>{bmi}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Body Mass Index</div>
            </div>
          </div>
        </div>
      </Card>

      {/* Tabs Navigation */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '28px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px', overflowX: 'auto' }}>
        <button
          onClick={() => setActiveTab('overview')}
          className={`btn ${activeTab === 'overview' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ padding: '10px 20px', fontSize: '0.9rem' }}
        >
          <User size={16} /> Overview & Metrics
        </button>
        <button
          onClick={() => setActiveTab('chat')}
          className={`btn ${activeTab === 'chat' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ padding: '10px 20px', fontSize: '0.9rem' }}
        >
          <MessageSquare size={16} /> AI Chat History ({history.conversations?.length || 0})
        </button>
        <button
          onClick={() => setActiveTab('habits')}
          className={`btn ${activeTab === 'habits' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ padding: '10px 20px', fontSize: '0.9rem' }}
        >
          <Flame size={16} /> Habit History ({history.habits?.length || 0})
        </button>
        <button
          onClick={() => setActiveTab('progress')}
          className={`btn ${activeTab === 'progress' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ padding: '10px 20px', fontSize: '0.9rem' }}
        >
          <LineChart size={16} /> Weight Logs ({history.progressLogs?.length || 0})
        </button>
        <button
          onClick={() => setActiveTab('edit')}
          className={`btn ${activeTab === 'edit' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ padding: '10px 20px', fontSize: '0.9rem' }}
        >
          <Edit3 size={16} /> Edit Profile & Photo
        </button>
      </div>

      {/* Tab 1: Overview & Metrics */}
      {activeTab === 'overview' && (
        <div className="grid">
          <Card title="Body Composition & Personal Info">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '0.95rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Full Name</span>
                <strong>{user?.name}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Age / Gender</span>
                <strong>{profile.age || 25} yrs / {profile.gender || 'male'}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Height</span>
                <strong>{profile.heightCm || 175} cm</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Weight</span>
                <strong>{profile.weightKg || 70} kg</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Calculated BMI</span>
                <strong style={{ color: '#10b981' }}>{bmi}</strong>
              </div>
            </div>
          </Card>

          <Card title="Fitness Goals & Bio">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '0.95rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Target Goal</span>
                <strong style={{ textTransform: 'capitalize', color: '#6366f1' }}>
                  {profile.fitnessGoal?.replace('_', ' ') || 'Muscle Gain'}
                </strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Activity Level</span>
                <strong style={{ textTransform: 'capitalize' }}>
                  {profile.activityLevel?.replace('_', ' ') || 'Moderate'}
                </strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Workout Environment</span>
                <strong style={{ textTransform: 'capitalize' }}>
                  {profile.workoutEnvironment || 'Gym'}
                </strong>
              </div>
              <div>
                <span style={{ color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>Personal Bio</span>
                <p style={{ color: 'var(--text-primary)', fontSize: '0.9rem' }}>{profile.bio || 'No bio provided yet.'}</p>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Tab 2: AI Chat History */}
      {activeTab === 'chat' && (
        <div>
          <h2 style={{ fontSize: '1.4rem', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <MessageSquare color="#6366f1" /> AI Coach Questions & Conversation History
          </h2>
          {history.conversations && history.conversations.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {history.conversations.map((conv: any) => (
                <Card key={conv._id}>
                  <div
                    onClick={() => setExpandedConv(expandedConv === conv._id ? null : conv._id)}
                    style={{ cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                  >
                    <div>
                      <h3 style={{ fontSize: '1.1rem', color: '#fff', fontWeight: '700' }}>{conv.title}</h3>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span><Clock size={13} style={{ display: 'inline', marginRight: '4px' }} /> {new Date(conv.createdAt).toLocaleDateString()}</span>
                        <span>💬 {conv.messages?.length || 0} Messages</span>
                      </div>
                    </div>
                    <Button variant="secondary" style={{ padding: '6px 14px', fontSize: '0.82rem' }}>
                      {expandedConv === conv._id ? 'Hide Chat' : 'View History'}
                    </Button>
                  </div>

                  {expandedConv === conv._id && (
                    <div style={{ marginTop: '20px', paddingTop: '20px', borderTop: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {conv.messages?.map((msg: any, idx: number) => (
                        <div
                          key={idx}
                          style={{
                            padding: '14px 18px',
                            borderRadius: '12px',
                            background: msg.sender === 'user' ? 'rgba(99, 102, 241, 0.15)' : 'rgba(255, 255, 255, 0.04)',
                            border: `1px solid ${msg.sender === 'user' ? 'rgba(99, 102, 241, 0.3)' : 'var(--border-color)'}`,
                            maxWidth: '90%',
                            alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                          }}
                        >
                          <div style={{ fontSize: '0.78rem', fontWeight: '700', color: msg.sender === 'user' ? '#a5b4fc' : '#a855f7', marginBottom: '4px' }}>
                            {msg.sender === 'user' ? '👤 You Asked:' : '🤖 AI Coach Response:'}
                          </div>
                          <p style={{ fontSize: '0.92rem', lineHeight: '1.5' }}>{msg.text}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </Card>
              ))}
            </div>
          ) : (
            <Card style={{ textAlign: 'center', padding: '40px' }}>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>No past AI Coach conversations found.</p>
              <Link href="/coach">
                <Button variant="primary"><Sparkles size={16} /> Start Chatting with AI Coach</Button>
              </Link>
            </Card>
          )}
        </div>
      )}

      {/* Tab 3: Habit History */}
      {activeTab === 'habits' && (
        <div>
          <h2 style={{ fontSize: '1.4rem', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Flame color="#f97316" /> Logged Daily Habit History
          </h2>
          {history.habits && history.habits.length > 0 ? (
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Meals Logged</th>
                    <th>Water Intake</th>
                    <th>Workout Completed</th>
                    <th>Sleep Hours</th>
                    <th>Streak</th>
                  </tr>
                </thead>
                <tbody>
                  {history.habits.map((h: any, idx: number) => (
                    <tr key={idx}>
                      <td style={{ fontWeight: '600' }}>{h.date}</td>
                      <td>🥗 {h.mealsCompleted || 0} / 4</td>
                      <td>💧 {h.waterMl || 0} ml</td>
                      <td>
                        {h.workoutDone ? (
                          <span style={{ color: '#10b981', fontWeight: '700' }}>✓ Completed</span>
                        ) : (
                          <span style={{ color: 'var(--text-secondary)' }}>Rest / Pending</span>
                        )}
                      </td>
                      <td>😴 {h.sleepHours || 0} hrs</td>
                      <td>🔥 <strong style={{ color: '#f97316' }}>{h.streakCount || 0} Days</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <Card style={{ textAlign: 'center', padding: '40px' }}>
              <p style={{ color: 'var(--text-secondary)' }}>No logged habit history found yet.</p>
            </Card>
          )}
        </div>
      )}

      {/* Tab 4: Progress Logs */}
      {activeTab === 'progress' && (
        <div>
          <h2 style={{ fontSize: '1.4rem', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <LineChart color="#10b981" /> Weight History & AI Insights
          </h2>
          {history.progressLogs && history.progressLogs.length > 0 ? (
            <div className="grid">
              {history.progressLogs.map((p: any, idx: number) => (
                <Card key={idx}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <Clock size={13} style={{ display: 'inline', marginRight: '4px' }} />
                      {new Date(p.createdAt).toLocaleDateString()}
                    </span>
                    <strong style={{ fontSize: '1.4rem', color: '#10b981' }}>{p.weightKg} kg</strong>
                  </div>
                  {p.notes && <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>"{p.notes}"</p>}
                  {p.aiInsight && (
                    <div style={{ background: 'rgba(99, 102, 241, 0.1)', padding: '12px', borderRadius: '10px', border: '1px solid rgba(99, 102, 241, 0.2)', fontSize: '0.85rem' }}>
                      <strong style={{ color: '#a5b4fc', display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '4px' }}>
                        <Sparkles size={14} /> AI Insight:
                      </strong>
                      {p.aiInsight}
                    </div>
                  )}
                </Card>
              ))}
            </div>
          ) : (
            <Card style={{ textAlign: 'center', padding: '40px' }}>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>No progress weight entries recorded.</p>
              <Link href="/progress">
                <Button variant="primary"><LineChart size={16} /> Record Weight Progress</Button>
              </Link>
            </Card>
          )}
        </div>
      )}

      {/* Tab 5: Edit Profile & Photo */}
      {activeTab === 'edit' && (
        <Card style={{ maxWidth: '680px', margin: '0 auto', padding: '32px' }}>
          <h2 style={{ fontSize: '1.3rem', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Edit3 color="#6366f1" /> Edit Personal Information & Avatar Photo
          </h2>

          {saveSuccess && (
            <div style={{ background: 'rgba(16, 185, 129, 0.15)', border: '1px solid rgba(16, 185, 129, 0.4)', color: '#6ee7b7', padding: '12px 18px', borderRadius: '10px', marginBottom: '20px', fontSize: '0.9rem' }}>
              ✓ Profile & picture updated successfully!
            </div>
          )}

          {/* Profile Picture Upload Section */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '24px', background: 'rgba(255,255,255,0.03)', padding: '20px', borderRadius: '14px', border: '1px solid var(--border-color)' }}>
            <div
              style={{
                width: '70px',
                height: '70px',
                borderRadius: '20px',
                background: 'var(--accent-gradient)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                fontSize: '1.8rem',
                fontWeight: '700',
                color: '#fff',
                border: '2px solid rgba(255, 255, 255, 0.2)',
              }}
            >
              {avatarDisplay ? (
                <img src={avatarDisplay} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                user?.name ? user.name.charAt(0).toUpperCase() : 'U'
              )}
            </div>

            <div>
              <h4 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '4px' }}>Profile Picture</h4>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '10px' }}>
                Upload a JPG or PNG photo (Max 5MB)
              </p>
              <Button variant="secondary" onClick={() => fileInputRef.current?.click()} style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
                <Upload size={15} /> Choose New Photo
              </Button>
            </div>
          </div>

          <form onSubmit={handleUpdateProfile}>
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                className="form-input"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label>Personal Bio / Notes</label>
              <textarea
                className="form-input"
                rows={3}
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                placeholder="Share a short bio or fitness motto..."
                style={{ resize: 'vertical' }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="form-group">
                <label>Age (years)</label>
                <input
                  type="number"
                  className="form-input"
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: Number(e.target.value) })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Gender</label>
                <select
                  className="form-input"
                  value={formData.gender}
                  onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="form-group">
                <label>Height (cm)</label>
                <input
                  type="number"
                  className="form-input"
                  value={formData.heightCm}
                  onChange={(e) => setFormData({ ...formData, heightCm: Number(e.target.value) })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Weight (kg)</label>
                <input
                  type="number"
                  className="form-input"
                  value={formData.weightKg}
                  onChange={(e) => setFormData({ ...formData, weightKg: Number(e.target.value) })}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Fitness Goal</label>
              <select
                className="form-input"
                value={formData.fitnessGoal}
                onChange={(e) => setFormData({ ...formData, fitnessGoal: e.target.value })}
              >
                <option value="muscle_gain">Muscle Gain</option>
                <option value="weight_loss">Weight Loss</option>
                <option value="maintenance">Maintenance</option>
                <option value="recomposition">Body Recomposition</option>
              </select>
            </div>

            <div className="form-group">
              <label>Workout Environment</label>
              <select
                className="form-input"
                value={formData.workoutEnvironment}
                onChange={(e) => setFormData({ ...formData, workoutEnvironment: e.target.value })}
              >
                <option value="gym">Gym Workout</option>
                <option value="home">Home Workout</option>
                <option value="hybrid">Hybrid</option>
              </select>
            </div>

            <Button variant="primary" type="submit" disabled={saving} style={{ width: '100%', marginTop: '16px', padding: '14px' }}>
              <Save size={18} /> {saving ? 'Saving Profile...' : 'Save Profile & Photo Changes'}
            </Button>
          </form>
        </Card>
      )}
    </div>
  );
}
