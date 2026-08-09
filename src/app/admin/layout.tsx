'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Shield,
  Users,
  Cpu,
  Sliders,
  AlertOctagon,
  FileSpreadsheet,
  History,
  LayoutDashboard,
  ArrowLeft,
  Sparkles,
} from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === '/admin') return pathname === '/admin';
    return pathname.startsWith(path);
  };

  const navItems = [
    { label: 'Control Center', href: '/admin', icon: <LayoutDashboard size={18} /> },
    { label: 'User Management', href: '/admin/users', icon: <Users size={18} /> },
    { label: 'AI Output Logs', href: '/admin/ai-outputs', icon: <Cpu size={18} /> },
    { label: 'Prompt Templates', href: '/admin/prompts', icon: <Sliders size={18} /> },
    { label: 'Moderation Desk', href: '/admin/moderation', icon: <AlertOctagon size={18} /> },
    { label: 'Plan Overrides', href: '/admin/plans', icon: <FileSpreadsheet size={18} /> },
    { label: 'Audit Logs', href: '/admin/logs', icon: <History size={18} /> },
  ];

  return (
    <div className="container" style={{ display: 'flex', gap: '28px', padding: '30px 20px 80px', maxWidth: '1360px' }}>
      {/* Left Admin Sidebar */}
      <aside
        style={{
          width: '260px',
          flexShrink: 0,
          background: 'rgba(11, 17, 32, 0.85)',
          border: '1px solid rgba(239, 68, 68, 0.2)',
          borderRadius: '20px',
          padding: '24px 16px',
          backdropFilter: 'blur(16px)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignSelf: 'flex-start',
          position: 'sticky',
          top: '96px',
          maxHeight: 'calc(100vh - 120px)',
          boxShadow: '0 12px 32px -8px rgba(0, 0, 0, 0.5)',
        }}
      >
        <div>
          {/* Admin Brand Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px', paddingLeft: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #ef4444 0%, #f97316 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 16px rgba(239, 68, 68, 0.4)',
              }}
            >
              <Shield size={20} color="#ffffff" />
            </div>
            <div>
              <h2 style={{ fontSize: '1.05rem', fontWeight: '800', color: '#fff', lineHeight: '1.2' }}>Admin Portal</h2>
              <span style={{ fontSize: '0.72rem', color: '#fca5a5', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                System Controls
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px 14px',
                    borderRadius: '12px',
                    fontSize: '0.9rem',
                    fontWeight: active ? '700' : '500',
                    color: active ? '#ffffff' : 'var(--text-secondary)',
                    background: active
                      ? 'linear-gradient(135deg, rgba(239, 68, 68, 0.2) 0%, rgba(249, 115, 22, 0.15) 100%)'
                      : 'transparent',
                    border: active ? '1px solid rgba(239, 68, 68, 0.35)' : '1px solid transparent',
                    textDecoration: 'none',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <span style={{ color: active ? '#f87171' : 'var(--text-muted)' }}>{item.icon}</span>
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer Return Link */}
        <div style={{ paddingTop: '20px', borderTop: '1px solid var(--border-color)', marginTop: '20px' }}>
          <Link
            href="/dashboard"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              color: 'var(--text-secondary)',
              fontSize: '0.85rem',
              fontWeight: '600',
              textDecoration: 'none',
              padding: '10px 12px',
              borderRadius: '10px',
              background: 'rgba(255, 255, 255, 0.04)',
              transition: 'all 0.2s ease',
            }}
          >
            <ArrowLeft size={16} /> Exit to Main App
          </Link>
        </div>
      </aside>

      {/* Main Admin Content Workspace */}
      <main style={{ flex: 1, minWidth: 0 }}>{children}</main>
    </div>
  );
}
