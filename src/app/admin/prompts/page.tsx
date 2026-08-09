'use client';

import React, { useEffect, useState } from 'react';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { Plus, History } from 'lucide-react';

export default function AdminPromptsPage() {
  const [templates, setTemplates] = useState<any[]>([]);
  const [name, setName] = useState('');
  const [targetAction, setTargetAction] = useState('diet');
  const [templateText, setTemplateText] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchTemplates = async () => {
    try {
      const res = await fetch('/api/admin/prompts');
      const data = await res.json();
      if (data.success) setTemplates(data.templates);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTemplates();
  }, []);

  const handleSavePrompt = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/prompts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, targetAction, templateText }),
      });
      const data = await res.json();
      if (data.success) {
        setName('');
        setTemplateText('');
        fetchTemplates();
      }
    } catch (e) {
      console.error(e);
    }
  };

  if (loading) return <div className="container" style={{ textAlign: 'center', padding: '100px 0' }}>Loading prompt templates...</div>;

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '8px' }}>Prompt Template Management</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '30px' }}>
        Create and version system prompts for diet generation, workout generation, chatbot RAG, and body analysis.
      </p>

      <div className="grid" style={{ gridTemplateColumns: '1fr 2fr' }}>
        <Card title="Create New Versioned Prompt">
          <form onSubmit={handleSavePrompt}>
            <div className="form-group">
              <label>Template Name</label>
              <input
                type="text"
                className="form-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. High-Protein Muscle Diet Prompt v2"
                required
              />
            </div>
            <div className="form-group">
              <label>Target AI Action</label>
              <select className="form-input" value={targetAction} onChange={(e) => setTargetAction(e.target.value)}>
                <option value="diet">Diet Generation</option>
                <option value="workout">Workout Generation</option>
                <option value="body_analysis">Body Analysis</option>
                <option value="chat">Chatbot RAG</option>
                <option value="progress_insight">Progress Insights</option>
              </select>
            </div>
            <div className="form-group">
              <label>Prompt Template Content</label>
              <textarea
                className="form-input"
                value={templateText}
                onChange={(e) => setTemplateText(e.target.value)}
                placeholder="You are an expert nutritionist. Generate a daily meal plan..."
                rows={6}
                required
              />
            </div>
            <Button variant="primary" type="submit" style={{ width: '100%' }}>
              <Plus size={16} /> Save New Version
            </Button>
          </form>
        </Card>

        <Card title="Existing Prompt Templates & Version History">
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Action</th>
                  <th>Version</th>
                  <th>Status</th>
                  <th>Created At</th>
                </tr>
              </thead>
              <tbody>
                {templates.map((t) => (
                  <tr key={t._id}>
                    <td style={{ fontWeight: '600' }}>{t.name}</td>
                    <td>{t.targetAction}</td>
                    <td style={{ fontWeight: 'bold', color: '#6366f1' }}>v{t.version}</td>
                    <td>
                      <span style={{ color: t.isActive ? '#22c55e' : 'var(--text-secondary)', fontWeight: '600' }}>
                        {t.isActive ? 'Active' : 'Archived'}
                      </span>
                    </td>
                    <td>{new Date(t.createdAt).toLocaleDateString()}</td>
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
