'use client';

import Image from 'next/image';
import { Activity, Search } from 'lucide-react';
import { useEffect, useState } from 'react';

function getGreeting(hour) {
  if (hour < 12) return 'Good morning!';
  if (hour < 17) return 'Good afternoon!';
  return 'Good evening!';
}

export default function WelcomeBanner({ onOpenSearch }) {
  const [greeting, setGreeting] = useState('Good morning!');

  useEffect(() => {
    setGreeting(getGreeting(new Date().getHours()));
  }, []);

  return (
    <section className="relative overflow-hidden rounded-2xl border border-[var(--dash-border)] bg-[#111111] shadow-[var(--dash-shadow)]">
      <div className="absolute inset-0">
        <Image
          src="/images/kiit-campus.jpg"
          alt="KIIT University campus building in Bhubaneswar, Odisha"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 1200px"
          className="object-cover object-[center_38%]"
        />
        {/* Overlay ensures text contrast in both themes */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />
      </div>

      <div className="relative flex min-h-[190px] flex-col justify-end px-6 py-7 sm:min-h-[214px] sm:px-8 sm:py-8">
        <p className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-medium tracking-wide text-white/90 backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-[#5EE3A0]" aria-hidden="true" />
          KIIT Web Society • Competitive Programming
        </p>
        <h1 className="mt-4 text-[28px] font-bold leading-tight tracking-[-0.02em] text-white sm:text-[34px]">
          {greeting}
        </h1>
        <p className="mt-2 max-w-xl text-[14px] leading-6 text-white/80 sm:text-[15px]">
          Track your progress, sharpen your skills, and keep the streak alive.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            className="dash-focus inline-flex items-center gap-2 rounded-lg bg-white px-3.5 py-2 text-[12px] font-semibold text-[#111111] shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-[#F2F2F2]"
          >
            <Search size={14} aria-hidden="true" />
            Find a problem
          </button>
          <a
            href="#activity"
            className="dash-focus inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-3.5 py-2 text-[12px] font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
          >
            <Activity size={14} aria-hidden="true" />
            View activity
          </a>
        </div>
      </div>

      <div className="pointer-events-none absolute right-6 top-6 hidden items-center gap-2.5 rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-white/90 backdrop-blur-sm md:flex" aria-hidden="true">
        <Image
          src="/images/kiit-logo.svg"
          alt=""
          width={30}
          height={24}
          unoptimized
          className="h-8 w-10 rounded-md bg-white/90 p-1 object-contain"
        />
        <div className="text-right">
          <p className="text-[10px] uppercase tracking-[0.14em] text-white/65">Platform</p>
          <p className="text-[13px] font-semibold tracking-[-0.01em]">Competitive Programming</p>
        </div>
      </div>
    </section>
  );
}
