'use client';

import Link from 'next/link';
import React from 'react';
import { usePathname } from 'next/navigation';
import { useAuthContext } from '@/context/AuthContext';
import { Shield, LogOut, Activity, Flame, Dumbbell, Calendar, MessageSquare, LineChart, Sparkles, User } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuthContext();
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <header className="navbar-header">
      <div className="container nav-container">
        <Link href="/" className="logo">
          <div className="logo-badge">
            <Sparkles size={20} color="#ffffff" />
          </div>
          AI Fitness<span>Coach</span>
        </Link>
        <nav className="nav-links">
          {user ? (
            <>
              <Link href="/dashboard" className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}>
                <Flame size={16} /> Dashboard
              </Link>
              <Link href="/diet" className={`nav-link ${isActive('/diet') ? 'active' : ''}`}>
                <Activity size={16} /> Diet
              </Link>
              <Link href="/workout" className={`nav-link ${isActive('/workout') ? 'active' : ''}`}>
                <Dumbbell size={16} /> Workout
              </Link>
              <Link href="/habits" className={`nav-link ${isActive('/habits') ? 'active' : ''}`}>
                <Calendar size={16} /> Habits
              </Link>
              <Link href="/progress" className={`nav-link ${isActive('/progress') ? 'active' : ''}`}>
                <LineChart size={16} /> Progress
              </Link>
              <Link href="/coach" className={`nav-link ${isActive('/coach') ? 'active' : ''}`}>
                <MessageSquare size={16} /> AI Coach
              </Link>
              <Link href="/profile" className={`nav-link ${isActive('/profile') ? 'active' : ''}`}>
                {user.profile?.avatarUrl ? (
                  <img
                    src={user.profile.avatarUrl}
                    alt="Avatar"
                    style={{ width: '20px', height: '20px', borderRadius: '50%', objectFit: 'cover' }}
                  />
                ) : (
                  <User size={16} />
                )}
                Profile
              </Link>

              {user.role === 'ADMIN' && (
                <Link href="/admin" className="admin-badge">
                  <Shield size={16} /> Admin Panel
                </Link>
              )}

              <button onClick={() => logout()} className="btn-logout">
                <LogOut size={16} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className={`nav-link ${isActive('/login') ? 'active' : ''}`}>
                Login
              </Link>
              <Link href="/signup" className="btn-nav">
                Get Started
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
