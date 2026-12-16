'use client';

import { useCallback, useState } from 'react';
import { CheckCircle2, Flame, Trophy, Target } from 'lucide-react';
import Sidebar from '@/components/dashboard/Sidebar';
import Header from '@/components/dashboard/Header';
import WelcomeBanner from '@/components/dashboard/WelcomeBanner';
import SearchPalette from '@/components/dashboard/SearchPalette';
import Toast from '@/components/dashboard/Toast';
import StatsCard from '@/components/dashboard/StatsCard';
import ActivityHeatmap from '@/components/dashboard/ActivityHeatmap';
import DifficultyBreakdown from '@/components/dashboard/DifficultyBreakdown';
import RatingProgress from '@/components/dashboard/RatingProgress';
import RecentSubmissions from '@/components/dashboard/RecentSubmissions';
import RecommendedProblems from '@/components/dashboard/RecommendedProblems';
import { useTheme } from '@/components/dashboard/ThemeProvider';
import {
  dashboardStats,
  activityData,
  difficultyBreakdown,
  ratingHistory,
  recentSubmissions,
  recommendedProblems,
} from '@/data/mockDashboard';

export default function DashboardPage() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [toast, setToast] = useState('');
  const { theme } = useTheme();

  const openSearch = useCallback(() => setSearchOpen(true), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);
  const closeToast = useCallback(() => setToast(''), []);
  const notify = useCallback((message) => setToast(message), []);

  const handleSearchSelect = useCallback((result) => {
    setSearchOpen(false);
    if (result.href === '/dashboard') {
      window.location.assign(result.href);
      return;
    }
    if (result.href === '#') {
      setToast(`${result.title} is outside this dashboard preview.`);
      return;
    }
    setToast(`“${result.title}” is a preview problem. Full problem pages are not in this scope.`);
  }, []);

  return (
    <div className="kiit-dashboard min-h-screen" data-theme={theme}>
      <div className="flex min-h-screen">
        <Sidebar mobileOpen={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />

        <div className="flex min-w-0 flex-1 flex-col">
          <Header
            onMenuClick={() => setMobileNavOpen(true)}
            onOpenSearch={openSearch}
            onNotify={notify}
          />

          <main className="flex-1 px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
            <div className="mx-auto flex w-full max-w-[1520px] flex-col gap-5 sm:gap-6">
              <WelcomeBanner onOpenSearch={openSearch} />

              {/* Stats */}
              <section aria-label="Performance statistics">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  <StatsCard
                    icon={CheckCircle2}
                    label={dashboardStats.problemsSolved.label}
                    value={dashboardStats.problemsSolved.value}
                    note={`out of ${dashboardStats.problemsSolved.total}`}
                    trend={dashboardStats.problemsSolved.trend}
                    accent="green"
                  />
                  <StatsCard
                    icon={Flame}
                    label={dashboardStats.dayStreak.label}
                    value={dashboardStats.dayStreak.value}
                    suffix="days"
                    note={dashboardStats.dayStreak.note}
                    accent="orange"
                  />
                  <StatsCard
                    icon={Trophy}
                    label={dashboardStats.contestRating.label}
                    value={dashboardStats.contestRating.value}
                    note={dashboardStats.contestRating.tier}
                    trend={dashboardStats.contestRating.trend}
                    accent="blue"
                  />
                  <StatsCard
                    icon={Target}
                    label={dashboardStats.accuracy.label}
                    value={`${dashboardStats.accuracy.value}%`}
                    note={`${dashboardStats.accuracy.accepted} / ${dashboardStats.accuracy.attempts} accepted`}
                    accent="green"
                  />
                </div>
              </section>

              {/* Heatmap */}
              <ActivityHeatmap data={activityData} />

              {/* Charts */}
              <div className="grid grid-cols-1 gap-5 xl:grid-cols-2 xl:gap-6">
                <DifficultyBreakdown data={difficultyBreakdown} />
                <RatingProgress data={ratingHistory} />
              </div>

              {/* Bottom */}
              <div className="grid grid-cols-1 gap-5 xl:grid-cols-5 xl:gap-6">
                <div className="xl:col-span-3">
                  <RecentSubmissions submissions={recentSubmissions} />
                </div>
                <div className="xl:col-span-2">
                  <RecommendedProblems problems={recommendedProblems} />
                </div>
              </div>

              <footer className="flex flex-col items-start justify-between gap-2 border-t border-[var(--dash-border)] pt-4 pb-2 text-[12px] text-[var(--dash-text-soft)] sm:flex-row sm:items-center">
                <p>© 2026 KIIT. Built for the campus coding community.</p>
                <p className="text-[11px]">Dashboard overview • Frontend preview</p>
              </footer>
            </div>
          </main>
        </div>
      </div>

      <SearchPalette open={searchOpen} onClose={closeSearch} onSelect={handleSearchSelect} />
      <Toast message={toast} onClose={closeToast} />
    </div>
  );
}
