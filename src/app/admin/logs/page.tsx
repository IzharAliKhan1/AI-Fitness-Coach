'use client';

import React, { useEffect, useState } from 'react';
import { Card } from '@/components/common/Card';
import { ShieldCheck, Cpu } from 'lucide-react';

export default function AdminLogsPage() {
  const [logs, setLogs] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/logs')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setLogs(data);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="container" style={{ textAlign: 'center', padding: '100px 0' }}>Loading system logs...</div>;

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '8px' }}>System Audit & AI Usage Logs</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '30px' }}>
        Complete security audit trails of admin actions and AI provider metrics.
      </p>

      <div className="grid">
        <Card title="Admin Action Security Audit Logs">
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Action</th>
                  <th>Target Resource</th>
                  <th>Timestamp</th>
                </tr>
              </thead>
              <tbody>
                {logs?.adminLogs?.map((log: any) => (
                  <tr key={log._id}>
                    <td style={{ fontWeight: '600', color: '#ef4444' }}>{log.action}</td>
                    <td>{log.targetResource}</td>
                    <td>{new Date(log.createdAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card title="AI Provider Usage & Token Logs">
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Request</th>
                  <th>Tokens</th>
                  <th>Latency</th>
                  <th>Provider</th>
                </tr>
              </thead>
              <tbody>
                {logs?.aiLogs?.map((log: any) => (
                  <tr key={log._id}>
                    <td style={{ fontWeight: '500' }}>{log.requestType}</td>
                    <td style={{ color: '#a855f7', fontWeight: 'bold' }}>{log.tokensUsed}</td>
                    <td>{log.latencyMs} ms</td>
                    <td>{log.provider}</td>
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
