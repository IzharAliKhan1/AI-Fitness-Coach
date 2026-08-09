'use client';

import React, { useEffect, useState } from 'react';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { ShieldAlert, Check, X } from 'lucide-react';

export default function AdminModerationPage() {
  const [items, setItems] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/moderation')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setItems(data);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="container" style={{ textAlign: 'center', padding: '100px 0' }}>Loading Moderation Desk...</div>;

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '8px' }}>Image & Chat Moderation Desk</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '30px' }}>
        Review user uploaded 4-view body photos and flagged chatbot conversations to ensure platform safety.
      </p>

      <Card title="Uploaded Body Photos for Review">
        <div className="grid">
          {items?.bodyImages?.map((img: any) => (
            <div key={img._id} style={{ background: 'var(--bg-secondary)', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
              <div style={{ fontWeight: '600', marginBottom: '8px' }}>User: {img.userId?.name || 'User'} ({img.userId?.email})</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                Status: <strong>{img.status}</strong> | Confidence: {(img.confidenceScore * 100).toFixed(0)}%
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
                <span style={{ background: 'rgba(255,255,255,0.05)', padding: '4px', textAlign: 'center', borderRadius: '4px', fontSize: '0.75rem' }}>Front</span>
                <span style={{ background: 'rgba(255,255,255,0.05)', padding: '4px', textAlign: 'center', borderRadius: '4px', fontSize: '0.75rem' }}>Back</span>
                <span style={{ background: 'rgba(255,255,255,0.05)', padding: '4px', textAlign: 'center', borderRadius: '4px', fontSize: '0.75rem' }}>Left</span>
                <span style={{ background: 'rgba(255,255,255,0.05)', padding: '4px', textAlign: 'center', borderRadius: '4px', fontSize: '0.75rem' }}>Right</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
