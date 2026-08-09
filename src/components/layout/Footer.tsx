import React from 'react';
import Link from 'next/link';
import { Sparkles, Shield, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div className="logo-badge" style={{ width: '30px', height: '30px', borderRadius: '8px' }}>
            <Sparkles size={16} color="#ffffff" />
          </div>
          <span style={{ fontWeight: '700', fontSize: '1.05rem', color: '#fff' }}>
            AI Fitness<span style={{ color: '#a855f7' }}>Coach</span>
          </span>
        </div>

        <div className="footer-text">
          &copy; {new Date().getFullYear()} AI Fitness Coach. Next-Gen Intelligent Wellness Engine.
        </div>

        <div className="footer-links">
          <Link href="/privacy" className="footer-link">Privacy Policy</Link>
          <Link href="/terms" className="footer-link">Terms of Service</Link>
          <Link href="/coach" className="footer-link">AI Support</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
