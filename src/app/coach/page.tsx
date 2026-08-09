'use client';

import React, { useState } from 'react';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { MessageSquare, Send, Sparkles, AlertCircle } from 'lucide-react';

interface Message {
  sender: 'user' | 'assistant';
  text: string;
  isWarning?: boolean;
}

export default function CoachPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'assistant',
      text: 'Hello! I am your AI Fitness Coach. I have access to your active diet plan, workout routines, and habit streak to give you personalized guidance. How can I assist you today?',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userText = input;
    setInput('');
    setMessages((prev) => [...prev, { sender: 'user', text: userText }]);
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userText }),
      });

      const data = await res.json();
      if (data.success) {
        setMessages((prev) => [
          ...prev,
          { sender: 'assistant', text: data.reply, isWarning: data.isWarning },
        ]);
      } else {
        // Show actual error so user knows what's wrong
        const errorMsg = data.error || 'Could not fetch response from AI coach.';
        setMessages((prev) => [
          ...prev,
          { sender: 'assistant', text: `⚠️ Error: ${errorMsg}`, isWarning: true },
        ]);
      }
    } catch (e: any) {
      console.error(e);
      setMessages((prev) => [
        ...prev,
        { sender: 'assistant', text: '⚠️ Network error. Please check if the server is running.', isWarning: true },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ maxWidth: '850px', padding: '40px 20px' }}>
      <div style={{ textAlign: 'center', marginBottom: '24px' }}>
        <h1 style={{ fontSize: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          <Sparkles color="#a855f7" /> RAG AI Fitness Assistant
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Context-aware AI coach retrieving your goals, macro targets, and habit progress.
        </p>
      </div>

      <Card style={{ minHeight: '500px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '20px', paddingRight: '6px' }}>
          {messages.map((msg, idx) => (
            <div
              key={idx}
              style={{
                alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '80%',
                background: msg.sender === 'user' ? 'var(--accent-gradient)' : msg.isWarning ? 'rgba(239, 68, 68, 0.15)' : 'var(--bg-secondary)',
                border: msg.isWarning ? '1px solid #ef4444' : '1px solid var(--border-color)',
                padding: '14px 18px',
                borderRadius: '12px',
                color: msg.isWarning ? '#fca5a5' : '#fff',
                fontSize: '0.95rem',
                whiteSpace: 'pre-wrap',
              }}
            >
              {msg.isWarning && <AlertCircle size={16} style={{ display: 'inline', marginRight: '6px', color: '#ef4444' }} />}
              {msg.text}
            </div>
          ))}
          {loading && (
            <div style={{ alignSelf: 'flex-start', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              AI Coach is thinking...
            </div>
          )}
        </div>

        <form onSubmit={handleSend} style={{ display: 'flex', gap: '10px' }}>
          <input
            type="text"
            className="form-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about meal swaps, exercise form, or recovery tips..."
          />
          <Button variant="primary" type="submit" disabled={loading}>
            <Send size={16} /> Send
          </Button>
        </form>
      </Card>
    </div>
  );
}
