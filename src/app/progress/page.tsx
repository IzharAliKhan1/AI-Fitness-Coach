'use client';

import React, { useEffect, useState } from 'react';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { LineChart, Plus, Sparkles } from 'lucide-react';

export default function ProgressPage() {
  const [records, setRecords] = useState<any[]>([]);
  const [weightKg, setWeightKg] = useState('');
  const [notes, setNotes] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const fetchProgress = async () => {
    try {
      const res = await fetch('/api/progress');
      const data = await res.json();
      if (data.success) setRecords(data.records);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProgress();
  }, []);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddProgress = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ weightKg: Number(weightKg), notes, photoUrl }),
      });

      const data = await res.json();
      if (data.success) {
        setWeightKg('');
        setNotes('');
        setPhotoUrl('');
        fetchProgress();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="container" style={{ textAlign: 'center', padding: '100px 0' }}>Loading progress data...</div>;
  }

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '8px' }}>Weekly Progress & Body Logs</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '30px' }}>
        Record weight logs & progress photos to get AI-generated transformation insights.
      </p>

      <div className="grid" style={{ marginBottom: '40px', gridTemplateColumns: '1fr 2fr' }}>
        <Card title="Add New Progress Entry">
          <form onSubmit={handleAddProgress}>
            <div className="form-group">
              <label>Current Weight (kg)</label>
              <input
                type="number"
                step="0.1"
                className="form-input"
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
                placeholder="e.g. 72.5"
                required
              />
            </div>
            <div className="form-group">
              <label>Progress Photo (Optional)</label>
              <input type="file" accept="image/*" onChange={handleFileUpload} className="form-input" />
            </div>
            <div className="form-group">
              <label>Notes / Feeling</label>
              <textarea
                className="form-input"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Energy levels high, feeling stronger in squats."
                rows={3}
              />
            </div>
            <Button variant="primary" type="submit" disabled={submitting} style={{ width: '100%' }}>
              <Plus size={16} /> {submitting ? 'Saving...' : 'Save Weekly Log'}
            </Button>
          </form>
        </Card>

        <Card title="Recorded Progress Log History">
          {records.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {records.map((rec, idx) => (
                <div
                  key={idx}
                  style={{
                    background: 'var(--bg-secondary)',
                    padding: '16px',
                    borderRadius: '8px',
                    border: '1px solid var(--border-color)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <strong style={{ fontSize: '1.1rem', color: '#6366f1' }}>{rec.weightKg} kg</strong>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      {new Date(rec.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  {rec.notes && <p style={{ fontSize: '0.9rem', marginBottom: '8px' }}>"{rec.notes}"</p>}
                  {rec.aiInsight && (
                    <div style={{ background: 'rgba(99, 102, 241, 0.1)', padding: '10px', borderRadius: '6px', fontSize: '0.88rem', color: '#a855f7' }}>
                      <Sparkles size={14} style={{ display: 'inline', marginRight: '6px' }} />
                      <strong>AI Insight:</strong> {rec.aiInsight}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p style={{ color: 'var(--text-secondary)' }}>No progress logs recorded yet.</p>
          )}
        </Card>
      </div>
    </div>
  );
}
