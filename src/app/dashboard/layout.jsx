import ThemeProvider from '@/components/dashboard/ThemeProvider';

export const metadata = {
  // `absolute` prevents the root portfolio title template from appending a personal name.
  title: {
    absolute: 'Dashboard | KIIT',
  },
  description: 'KIIT competitive programming dashboard - track your coding progress, contests, and submissions.',
  openGraph: {
    title: 'Dashboard | KIIT',
    description: 'KIIT competitive programming dashboard - track your coding progress, contests, and submissions.',
    siteName: 'KIIT Competitive Programming',
  },
  twitter: {
    title: 'Dashboard | KIIT',
    description: 'KIIT competitive programming dashboard - track your coding progress, contests, and submissions.',
  },
};

export default function DashboardLayout({ children }) {
  return (
    <ThemeProvider>
      {children}
    </ThemeProvider>
  );
}
