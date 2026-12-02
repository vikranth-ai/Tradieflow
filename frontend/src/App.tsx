import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import WebDashboard from './webview/WebDashboard';
import MobileApp from './mobileview';

function checkIsMobile(): boolean {
  if (typeof window === 'undefined') return false;

  // Check user-agent for mobile devices
  const userAgent = navigator.userAgent || navigator.vendor || (window as unknown as { opera?: string }).opera || '';
  const isMobileUA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent);

  // Check viewport width (standard mobile screen breakpoint: <= 640px)
  const isSmallScreen = window.innerWidth <= 640;

  return isMobileUA || isSmallScreen;
}

export default function App() {
  const [isMobile, setIsMobile] = useState<boolean>(() => checkIsMobile());
  const [forceView, setForceView] = useState<'auto' | 'mobile' | 'web'>('auto');

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(checkIsMobile());
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
    };
  }, []);

  const activeView = forceView === 'auto' ? (isMobile ? 'mobile' : 'web') : forceView;

  return (
    <MotionConfig reducedMotion="user">
      {/* Dev/Testing Viewport Switcher - visible only on desktop */}
      {!isMobile && (
        <div
          style={{
            position: 'fixed',
            bottom: 'var(--space-4)',
            right: 'var(--space-4)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-2)',
            backgroundColor: 'var(--ink-900)',
            padding: 'var(--space-1) var(--space-2)',
            borderRadius: 'var(--radius-medium)',
            border: '1px solid var(--ink-700)',
            boxShadow: 'var(--shadow-overlay)',
            color: 'var(--text-on-dark)',
            fontFamily: 'var(--font-body)',
            fontSize: 'var(--text-caption)',
            fontWeight: 600,
          }}
        >
          <span style={{ color: 'var(--ink-300)', fontSize: 'var(--text-caption)' }}>Preview:</span>
          <button
            onClick={() => setForceView('web')}
            style={{
              padding: 'var(--space-1) var(--space-3)',
              borderRadius: 'var(--radius-small)',
              border: 'none',
              backgroundColor: activeView === 'web' ? 'var(--paper-0)' : 'transparent',
              color: activeView === 'web' ? 'var(--ink-900)' : 'var(--ink-300)',
              cursor: 'pointer',
              fontWeight: activeView === 'web' ? 600 : 500,
              fontSize: 'var(--text-caption)',
              transition: 'background-color var(--duration-fast) var(--ease-standard)',
            }}
          >
            Web View
          </button>
          <button
            onClick={() => setForceView('mobile')}
            style={{
              padding: 'var(--space-1) var(--space-3)',
              borderRadius: 'var(--radius-small)',
              border: 'none',
              backgroundColor: activeView === 'mobile' ? 'var(--action-primary)' : 'transparent',
              color: activeView === 'mobile' ? 'var(--text-on-primary)' : 'var(--ink-300)',
              cursor: 'pointer',
              fontWeight: activeView === 'mobile' ? 600 : 500,
              fontSize: 'var(--text-caption)',
              transition: 'background-color var(--duration-fast) var(--ease-standard)',
            }}
          >
            Mobile View
          </button>
          {forceView !== 'auto' && (
            <button
              onClick={() => setForceView('auto')}
              style={{
                padding: 'var(--space-1) var(--space-2)',
                borderRadius: 'var(--radius-small)',
                border: 'none',
                backgroundColor: 'var(--ink-700)',
                color: 'var(--text-on-dark)',
                cursor: 'pointer',
                fontSize: 'var(--text-caption)',
              }}
              title="Reset to Auto"
            >
              ✕
            </button>
          )}
        </div>
      )}

      {/* Render the appropriate view */}
      {activeView === 'mobile' ? <MobileApp /> : <WebDashboard />}
    </MotionConfig>
  );
}
