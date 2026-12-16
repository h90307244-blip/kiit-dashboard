'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Code2,
  Trophy,
  BarChart3,
  Users,
  BookOpen,
  User,
  Settings,
  X,
  GraduationCap,
} from 'lucide-react';
import { navItems } from '@/data/mockDashboard';

const iconMap = {
  LayoutDashboard,
  Code2,
  Trophy,
  BarChart3,
  Users,
  BookOpen,
  User,
  Settings,
};

function NavItem({ item, active, onNavigate }) {
  const Icon = iconMap[item.icon] || LayoutDashboard;
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      className={`dash-focus group flex items-center gap-3 rounded-lg px-3 py-2.5 text-[14px] font-medium transition-colors ${
        active
          ? 'bg-[var(--dash-sidebar-active)] text-white'
          : 'text-[#B8B8B8] hover:bg-[var(--dash-sidebar-hover)] hover:text-white'
      }`}
      aria-current={active ? 'page' : undefined}
    >
      <Icon
        size={18}
        className={active ? 'text-white' : 'text-[#9A9A9A] group-hover:text-[#D6D6D6]'}
        aria-hidden="true"
      />
      <span className="truncate">{item.label}</span>
      {active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />}
    </Link>
  );
}

function SidebarContent({ onNavigate }) {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col">
      <div className="px-5 pb-6 pt-6">
        <Link href="/dashboard" className="dash-focus inline-flex items-center gap-3 rounded-md" onClick={onNavigate}>
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-[0_8px_20px_rgba(0,0,0,0.35)] ring-1 ring-white/10">
            <Image
              src="/images/kiit-logo.svg"
              alt="KIIT University logo"
              width={40}
              height={32}
              unoptimized
              className="h-full w-full object-contain"
              priority
            />
          </div>
          <div className="min-w-0">
            <p className="text-[14px] font-semibold leading-tight tracking-[-0.01em] text-white">Competitive Programming</p>
            <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#8A8A8A]">Code. Compete. Grow.</p>
          </div>
        </Link>
      </div>

      <div className="px-3">
        <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7A7A7A]">Workspace</p>
        <nav aria-label="Dashboard navigation" className="space-y-1">
          {navItems.map((item) => {
            const active = item.key === 'overview' ? pathname === '/dashboard' : pathname === item.href;
            return <NavItem key={item.key} item={item} active={active} onNavigate={onNavigate} />;
          })}
        </nav>
      </div>

      <div className="mt-auto p-4">
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-white">
              <GraduationCap size={18} aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-[13px] font-semibold text-white" >KIIT Developer Community</p>
              <p className="mt-1 text-[11px] leading-5 text-[#A8A8A8]">Learn, build, and compete with fellow KIIT coders.</p>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between gap-2">
            <p className="text-[11px] font-medium text-[#D4D4D4]">A campus coding community</p>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-2 py-0.5 text-[9px] uppercase tracking-[0.12em] text-[#A8A8A8]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#34C88A]" aria-hidden="true" />
              Live
            </span>
          </div>
        </div>
        <p className="mt-4 px-1 text-[10px] tracking-wide text-[#7A7A7A]">© 2026 KIIT Web Society</p>
      </div>
    </div>
  );
}

export default function Sidebar({ mobileOpen, onClose }) {
  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden w-[260px] shrink-0 border-r border-white/5 bg-[var(--dash-sidebar)] lg:flex lg:flex-col">
        <SidebarContent onNavigate={undefined} />
      </aside>

      {/* Mobile drawer */}
      <div className={`fixed inset-0 z-50 lg:hidden ${mobileOpen ? '' : 'pointer-events-none'}`} aria-hidden={!mobileOpen}>
        <div
          className={`absolute inset-0 bg-black/55 transition-opacity duration-200 ${mobileOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={onClose}
        />
        <aside
          className={`absolute inset-y-0 left-0 flex w-[280px] max-w-[85vw] flex-col bg-[var(--dash-sidebar)] shadow-2xl transition-transform duration-200 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}
          aria-label="Mobile navigation"
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={onClose}
            className="dash-focus absolute right-3 top-4 inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#B8B8B8] hover:bg-white/5 hover:text-white"
            aria-label="Close navigation menu"
          >
            <X size={20} aria-hidden="true" />
          </button>
          <SidebarContent onNavigate={onClose} />
        </aside>
      </div>
    </>
  );
}
