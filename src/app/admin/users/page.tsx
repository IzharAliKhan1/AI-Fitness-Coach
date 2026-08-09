'use client';

import React, { useEffect, useState } from 'react';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { Search, ShieldAlert, UserCheck, UserX } from 'lucide-react';

export default function AdminUsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const url = `/api/admin/users?search=${encodeURIComponent(search)}&status=${statusFilter}`;
      const res = await fetch(url);
      const data = await res.json();
      if (data.success) setUsers(data.users);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [statusFilter]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchUsers();
  };

  const handleUpdateStatus = async (userId: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/admin/users/${userId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (data.success) fetchUsers();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '8px' }}>User Management</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '30px' }}>
        Monitor accounts, inspect onboarding profiles, and change user access statuses.
      </p>

      <Card style={{ marginBottom: '24px' }}>
        <form onSubmit={handleSearchSubmit} style={{ display: 'flex', gap: '12px' }}>
          <input
            type="text"
            className="form-input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or email..."
            style={{ flex: 1 }}
          />
          <select className="form-input" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} style={{ width: '180px' }}>
            <option value="">All Statuses</option>
            <option value="active">Active</option>
            <option value="suspended">Suspended</option>
            <option value="banned">Banned</option>
          </select>
          <Button variant="primary" type="submit">
            <Search size={16} /> Search
          </Button>
        </form>
      </Card>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>User Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Onboarded</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id}>
                <td style={{ fontWeight: '600' }}>{u.name}</td>
                <td style={{ color: 'var(--text-secondary)' }}>{u.email}</td>
                <td>
                  <span style={{ padding: '4px 8px', borderRadius: '4px', background: u.role === 'ADMIN' ? 'rgba(239, 68, 68, 0.2)' : 'var(--bg-secondary)', color: u.role === 'ADMIN' ? '#ef4444' : '#fff', fontSize: '0.8rem' }}>
                    {u.role}
                  </span>
                </td>
                <td>
                  <span style={{ color: u.status === 'active' ? '#22c55e' : u.status === 'suspended' ? '#eab308' : '#ef4444', fontWeight: '600' }}>
                    {u.status}
                  </span>
                </td>
                <td>{u.onboardingCompleted ? '✅ Yes' : '❌ Pending'}</td>
                <td>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    {u.status !== 'active' && (
                      <Button variant="secondary" onClick={() => handleUpdateStatus(u._id, 'active')} style={{ padding: '4px 10px', fontSize: '0.8rem' }}>
                        Activate
                      </Button>
                    )}
                    {u.status !== 'suspended' && (
                      <Button variant="secondary" onClick={() => handleUpdateStatus(u._id, 'suspended')} style={{ padding: '4px 10px', fontSize: '0.8rem', color: '#eab308' }}>
                        Suspend
                      </Button>
                    )}
                    {u.status !== 'banned' && (
                      <Button variant="secondary" onClick={() => handleUpdateStatus(u._id, 'banned')} style={{ padding: '4px 10px', fontSize: '0.8rem', color: '#ef4444' }}>
                        Ban
                      </Button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
