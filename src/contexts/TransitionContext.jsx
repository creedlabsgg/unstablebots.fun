import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { TransitionContext } from './transitionHook';

const PAGE_ORDER = {
  '/': 0,
  '/bots': 1,
  '/arena': 2,
  '/commands': 3,
  '/pricing': 4,
  '/community': 5,
  '/dashboard': 6,
  '/about': 7,
  '/legal': 8,
};

export function TransitionProvider({ children }) {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [direction, setDirection] = useState('right-to-left');
  const [inviteBotId, setInviteBotId] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  const openInviteModal = (botId = 'all') => setInviteBotId(botId);
  const closeInviteModal = () => setInviteBotId(null);

  const executeTransition = (newTarget, dir) => {
    if (!newTarget) return;
    const [targetPath, targetHash] = newTarget.split('#');
    const cleanTarget = targetPath || '/';

    if (location.pathname === cleanTarget) {
      if (targetHash) {
        const el = document.getElementById(targetHash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const currentIndex = PAGE_ORDER[location.pathname] ?? 0;
    const targetIndex = PAGE_ORDER[cleanTarget] ?? 0;
    const resolvedDir =
      dir === 'right-to-left' || dir === 'left-to-right'
        ? dir
        : targetIndex >= currentIndex
          ? 'right-to-left'
          : 'left-to-right';

    setDirection(resolvedDir);
    setIsTransitioning(true);

    // Instant, non-blocking client navigation with sleek top progress bar
    navigate(cleanTarget);
    window.scrollTo(0, 0);

    if (targetHash) {
      setTimeout(() => {
        const el = document.getElementById(targetHash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    }

    setTimeout(() => {
      setIsTransitioning(false);
    }, 260);
  };

  return (
    <TransitionContext.Provider
      value={{
        isTransitioning,
        direction,
        executeTransition,
        inviteBotId,
        openInviteModal,
        closeInviteModal,
      }}
    >
      {children}

      {/* Sleek Quark-style top progress shimmer on route navigation */}
      {isTransitioning && (
        <div
          className="fixed top-0 inset-x-0 h-[2px] z-[99999] pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          <div className="h-full w-full bg-gradient-to-r from-[#FF1744] via-[#FFB703] to-[#00E5FF] animate-pulse" />
        </div>
      )}
    </TransitionContext.Provider>
  );
}
