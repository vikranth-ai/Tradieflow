import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { GripVertical } from 'lucide-react';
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

function clampPosition(x: number, y: number, width: number, height: number) {
  const margin = 8;
  const maxX = Math.max(margin, window.innerWidth - width - margin);
  const maxY = Math.max(margin, window.innerHeight - height - margin);
  return {
    x: Math.min(Math.max(margin, x), maxX),
    y: Math.min(Math.max(margin, y), maxY),
  };
}

export default function App() {
  const [isMobile, setIsMobile] = useState<boolean>(() => checkIsMobile());
  const [forceView, setForceView] = useState<'auto' | 'mobile' | 'web'>('auto');
  const [capsulePos, setCapsulePos] = useState<{ x: number; y: number } | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const capsuleRef = useRef<HTMLDivElement>(null);
  const suppressClickRef = useRef(false);
  const dragStateRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    width: number;
    height: number;
    moved: boolean;
  } | null>(null);

  useEffect(() => {
    const reclamp = () => {
      setCapsulePos((prev) => {
        if (!prev || !capsuleRef.current) return prev;
        const rect = capsuleRef.current.getBoundingClientRect();
        return clampPosition(prev.x, prev.y, rect.width, rect.height);
      });
    };

    reclamp();
    const handleResize = () => {
      setIsMobile(checkIsMobile());
      reclamp();
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
    };
  }, [forceView]);

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      const drag = dragStateRef.current;
      if (!drag || event.pointerId !== drag.pointerId) return;
      const dx = event.clientX - drag.startX;
      const dy = event.clientY - drag.startY;
      if (!drag.moved && Math.hypot(dx, dy) < 4) return;

      drag.moved = true;
      suppressClickRef.current = true;
      setIsDragging(true);
      setCapsulePos(clampPosition(drag.originX + dx, drag.originY + dy, drag.width, drag.height));
    };

    const handlePointerUp = (event: PointerEvent) => {
      const drag = dragStateRef.current;
      if (!drag || event.pointerId !== drag.pointerId) return;
      const didMove = drag.moved;
      dragStateRef.current = null;
      setIsDragging(false);
      if (didMove) {
        window.setTimeout(() => {
          suppressClickRef.current = false;
        }, 0);
      }
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, []);

  const handleCapsulePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || !capsuleRef.current) return;
    const rect = capsuleRef.current.getBoundingClientRect();
    suppressClickRef.current = false;
    dragStateRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: rect.left,
      originY: rect.top,
      width: rect.width,
      height: rect.height,
      moved: false,
    };
  };

  const activeView = forceView === 'auto' ? (isMobile ? 'mobile' : 'web') : forceView;

  return (
    <MotionConfig reducedMotion="user">
      {/* Dev/Testing Viewport Switcher - visible only on desktop, draggable anywhere */}
      {!isMobile && (
        <div
          ref={capsuleRef}
          onPointerDown={handleCapsulePointerDown}
          onClickCapture={(event) => {
            if (suppressClickRef.current) {
              event.preventDefault();
              event.stopPropagation();
            }
          }}
          title="Drag to move preview switcher"
          style={{
            position: 'fixed',
            ...(capsulePos
              ? { left: capsulePos.x, top: capsulePos.y }
              : { bottom: 'var(--space-4)', right: 'var(--space-4)' }),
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
            cursor: isDragging ? 'grabbing' : 'grab',
            userSelect: 'none',
            touchAction: 'none',
          }}
        >
          <GripVertical
            size={14}
            aria-hidden="true"
            style={{ color: 'var(--ink-400)', flexShrink: 0, marginRight: -2 }}
          />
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
