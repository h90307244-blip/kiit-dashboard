'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Bell,
  CheckCheck,
  ChevronDown,
  LogOut,
  Menu,
  Search,
  Settings,
  UserRound,
} from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { notifications } from '@/data/mockDashboard';

export default function Header({ onMenuClick, onOpenSearch, onNotify }) {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [readIds, setReadIds] = useState(() => new Set());
  const notificationRef = useRef(null);
  const userMenuRef = useRef(null);

  const unreadCount = notifications.filter((item) => item.unread && !readIds.has(item.id)).length;

  useEffect(() => {
    const handleShortcut = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        onOpenSearch();
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, [onOpenSearch]);

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setNotificationsOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setUserMenuOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      setNotificationsOpen(false);
      setUserMenuOpen(false);
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const markRead = (id) => {
    setReadIds((previous) => new Set(previous).add(id));
  };

  const markAllRead = () => {
    setReadIds(new Set(notifications.map((item) => item.id)));
  };

  const accountAction = (label) => {
    setUserMenuOpen(false);
    onNotify(`${label} is available in the full platform.`);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--dash-border)] bg-[var(--dash-surface)]/95 backdrop-blur supports-[backdrop-filter]:bg-[var(--dash-surface)]/85">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6">
        <button
          type="button"
          onClick={onMenuClick}
          className="dash-focus inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--dash-border)] text-[var(--dash-text-muted)] hover:bg-[var(--dash-surface-alt)] hover:text-[var(--dash-text)] lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu size={18} aria-hidden="true" />
        </button>

        <div className="min-w-0 flex-1">
          <button
            type="button"
            onClick={onOpenSearch}
            className="dash-focus group flex h-10 w-full max-w-md items-center gap-2.5 rounded-lg border border-[var(--dash-border)] bg-[var(--dash-bg)] px-3 text-left transition-colors hover:border-[var(--dash-border-strong)] hover:bg-[var(--dash-surface-alt)]"
            aria-label="Open search"
          >
            <Search size={16} className="shrink-0 text-[var(--dash-text-soft)]" aria-hidden="true" />
            <span className="min-w-0 flex-1 truncate text-[13px] text-[var(--dash-text-soft)]">
              Search problems, contests...
            </span>
            <span className="hidden shrink-0 rounded border border-[var(--dash-border)] bg-[var(--dash-surface)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--dash-text-soft)] sm:inline-flex">
              Ctrl K
            </span>
          </button>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />

          <div className="relative" ref={notificationRef}>
            <button
              type="button"
              onClick={() => {
                setNotificationsOpen((open) => !open);
                setUserMenuOpen(false);
              }}
              className="dash-focus relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--dash-border)] bg-[var(--dash-surface)] text-[var(--dash-text-muted)] transition-colors hover:bg-[var(--dash-surface-alt)] hover:text-[var(--dash-text)]"
              aria-label={`Notifications, ${unreadCount} unread`}
              aria-expanded={notificationsOpen}
              aria-haspopup="dialog"
            >
              <Bell size={18} aria-hidden="true" />
              {unreadCount > 0 ? (
                <span className="absolute right-1.5 top-1.5 flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--dash-text)] opacity-35" aria-hidden="true" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--dash-text)]" aria-hidden="true" />
                </span>
              ) : null}
            </button>

            {notificationsOpen ? (
              <div
                role="dialog"
                aria-label="Notifications"
                className="absolute right-0 top-11 z-40 w-[min(360px,calc(100vw-2rem))] overflow-hidden rounded-xl border border-[var(--dash-border)] bg-[var(--dash-surface)] shadow-[0_18px_48px_rgba(0,0,0,0.22)]"
              >
                <div className="flex items-center justify-between border-b border-[var(--dash-border)] px-4 py-3">
                  <div>
                    <p className="text-[13px] font-semibold text-[var(--dash-text)]">Notifications</p>
                    <p className="text-[11px] text-[var(--dash-text-soft)]">
                      {unreadCount ? `${unreadCount} unread` : 'All caught up'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={markAllRead}
                    disabled={!unreadCount}
                    className="dash-focus inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-medium text-[var(--dash-text)] hover:bg-[var(--dash-surface-alt)] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <CheckCheck size={13} aria-hidden="true" />
                    Mark all read
                  </button>
                </div>
                <div className="max-h-[320px] overflow-y-auto">
                  {notifications.map((item) => {
                    const isUnread = item.unread && !readIds.has(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => markRead(item.id)}
                        className={`dash-focus flex w-full gap-3 border-b border-[var(--dash-border)] px-4 py-3 text-left transition-colors last:border-b-0 hover:bg-[var(--dash-surface-alt)] ${
                          isUnread ? 'bg-[var(--dash-surface-alt)]' : ''
                        }`}
                      >
                        <span
                          className={`mt-0.5 h-2 w-2 shrink-0 rounded-full ${isUnread ? 'bg-[var(--dash-text)]' : 'bg-[var(--dash-border-strong)]'}`}
                          aria-hidden="true"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="flex items-start justify-between gap-2">
                            <span className="text-[12px] font-semibold text-[var(--dash-text)]">{item.title}</span>
                            <span className="shrink-0 text-[10px] text-[var(--dash-text-soft)]">{item.time}</span>
                          </span>
                          <span className="mt-1 block text-[11px] leading-4 text-[var(--dash-text-muted)]">{item.message}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </div>

          <div className="hidden h-6 w-px bg-[var(--dash-border)] sm:block" aria-hidden="true" />

          <div className="relative" ref={userMenuRef}>
            <button
              type="button"
              onClick={() => {
                setUserMenuOpen((open) => !open);
                setNotificationsOpen(false);
              }}
              className="dash-focus inline-flex items-center gap-1.5 rounded-lg border border-transparent px-1.5 py-1.5 transition-colors hover:bg-[var(--dash-surface-alt)] sm:border-[var(--dash-border)] sm:bg-[var(--dash-surface)] sm:px-2"
              aria-label="Open account menu"
              aria-expanded={userMenuOpen}
              aria-haspopup="menu"
            >
              <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[#1A1A1A] text-white ring-1 ring-[var(--dash-border)]">
                <UserRound size={16} aria-hidden="true" />
                <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-[var(--dash-surface)] bg-[var(--dash-green)]" aria-hidden="true" />
              </span>
              <ChevronDown size={15} className="hidden text-[var(--dash-text-soft)] sm:block" aria-hidden="true" />
            </button>

            {userMenuOpen ? (
              <div
                role="menu"
                aria-label="Account menu"
                className="absolute right-0 top-11 z-40 w-52 overflow-hidden rounded-xl border border-[var(--dash-border)] bg-[var(--dash-surface)] p-1.5 shadow-[0_18px_48px_rgba(0,0,0,0.22)]"
              >
                <div className="border-b border-[var(--dash-border)] px-3 py-2.5">
                  <p className="text-[12px] font-semibold text-[var(--dash-text)]">Student account</p>
                  <p className="mt-0.5 text-[10px] text-[var(--dash-text-soft)]">Dashboard preview</p>
                </div>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => accountAction('Profile')}
                  className="dash-focus mt-1 flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[12px] text-[var(--dash-text-muted)] hover:bg-[var(--dash-surface-alt)] hover:text-[var(--dash-text)]"
                >
                  <UserRound size={15} aria-hidden="true" /> Profile
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => accountAction('Settings')}
                  className="dash-focus flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[12px] text-[var(--dash-text-muted)] hover:bg-[var(--dash-surface-alt)] hover:text-[var(--dash-text)]"
                >
                  <Settings size={15} aria-hidden="true" /> Settings
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => accountAction('Sign out')}
                  className="dash-focus flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[12px] text-[var(--dash-red)] hover:bg-[var(--dash-red-soft)]"
                >
                  <LogOut size={15} aria-hidden="true" /> Sign out
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
}
