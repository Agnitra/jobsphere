'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export interface SuitcaseLoaderProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  text?: string;
  subtext?: string;
  fullPage?: boolean;
  compact?: boolean;
  className?: string;
}

const SIZE_CONFIGS = {
  sm: {
    width: 64,
    height: 54,
    titleClass: 'text-sm font-bold',
    subtextClass: 'text-[11px]',
    gap: 'gap-2',
  },
  md: {
    width: 96,
    height: 80,
    titleClass: 'text-base font-bold',
    subtextClass: 'text-xs',
    gap: 'gap-3',
  },
  lg: {
    width: 124,
    height: 104,
    titleClass: 'text-lg font-bold',
    subtextClass: 'text-sm',
    gap: 'gap-3.5',
  },
  xl: {
    width: 156,
    height: 130,
    titleClass: 'text-xl font-bold',
    subtextClass: 'text-sm',
    gap: 'gap-4',
  },
};

export default function SuitcaseLoader({
  size = 'md',
  text = 'JobSphere',
  subtext = 'Finding your next opportunity...',
  fullPage = false,
  compact = false,
  className,
}: SuitcaseLoaderProps) {
  const config = SIZE_CONFIGS[size] || SIZE_CONFIGS.md;

  const loaderContent = (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading"
      className={cn(
        'flex flex-col items-center justify-center text-center select-none',
        config.gap,
        className
      )}
    >
      <span className="sr-only">Loading, please wait...</span>

      {/* Briefcase Animated Container */}
      <div className="relative flex flex-col items-center justify-center">
        {/* Ambient Glow / Aura behind suitcase */}
        <div
          className="absolute -inset-2 rounded-full bg-violet-600/20 dark:bg-violet-500/25 blur-xl pointer-events-none animate-pulse"
          style={{ width: config.width * 1.3, height: config.height * 1.3 }}
        />

        {/* Floating Suitcase Vector */}
        <div className="animate-suitcase-float relative z-10">
          <svg
            width={config.width}
            height={config.height}
            viewBox="0 0 100 84"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="overflow-visible drop-shadow-md"
          >
            <defs>
              {/* Outer Body Gradients */}
              <linearGradient id="suitcaseBodyLight" x1="0" y1="0" x2="100" y2="84" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#8b5cf6" />
                <stop offset="50%" stopColor="#7c3aed" />
                <stop offset="100%" stopColor="#6d28d9" />
              </linearGradient>

              <linearGradient id="suitcaseBodyDark" x1="0" y1="0" x2="100" y2="84" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#a78bfa" />
                <stop offset="50%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#7c3aed" />
              </linearGradient>

              {/* Interior Glow Gradient */}
              <radialGradient id="interiorGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#ddd6fe" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
              </radialGradient>

              {/* Gold Metal Latch Gradient */}
              <linearGradient id="goldLatch" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="50%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#d97706" />
              </linearGradient>
            </defs>

            {/* 1. SUITCASE HANDLE (Anchored on top) */}
            <path
              d="M38 18V10C38 7.79086 39.7909 6 42 6H58C60.2091 6 62 7.79086 62 10V18"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-violet-900 dark:text-violet-300"
            />
            {/* Handle Metallic Brackets */}
            <rect x="36" y="16" width="5" height="4" rx="1" fill="url(#goldLatch)" />
            <rect x="59" y="16" width="5" height="4" rx="1" fill="url(#goldLatch)" />

            {/* 2. LOWER BASE / GLOBE SPHERE BODY (Stationary half) */}
            <path
              d="M12 40H88C88 61 71 78 50 78C29 78 12 61 12 40Z"
              fill="url(#suitcaseBodyLight)"
              className="dark:hidden"
            />
            <path
              d="M12 40H88C88 61 71 78 50 78C29 78 12 61 12 40Z"
              fill="url(#suitcaseBodyDark)"
              className="hidden dark:block"
            />

            {/* Globe Sphere Grid Lines */}
            <path d="M50 40V78" stroke="#ffffff" strokeWidth="2" strokeOpacity="0.75" />
            <path d="M30 40C30 54 39 68 50 78" stroke="#ffffff" strokeWidth="2" strokeOpacity="0.75" />
            <path d="M70 40C70 54 61 68 50 78" stroke="#ffffff" strokeWidth="2" strokeOpacity="0.75" />
            <path d="M15 52C24 60 36 64 50 64C64 64 76 60 85 52" stroke="#ffffff" strokeWidth="2" strokeOpacity="0.75" />

            {/* 3. INTERIOR GLOW & REVEALED DOCUMENT (Visible when lid opens) */}
            <g className="animate-suitcase-glow">
              {/* Inner Radiant Aura */}
              <ellipse cx="50" cy="40" rx="30" ry="16" fill="url(#interiorGlow)" />
            </g>

            {/* Revealed Job Document / Opportunity Sheet */}
            <g className="animate-suitcase-doc">
              <rect
                x="36"
                y="26"
                width="28"
                height="22"
                rx="2"
                fill="#ffffff"
                stroke="#c4b5fd"
                strokeWidth="1"
                className="drop-shadow-sm"
              />
              {/* Document Text Lines */}
              <line x1="40" y1="31" x2="52" y2="31" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" />
              <line x1="40" y1="36" x2="60" y2="36" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="40" y1="40" x2="56" y2="40" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
              {/* Small Star / Sparkle Icon on Document */}
              <circle cx="58" cy="30" r="1.5" fill="#f59e0b" />
            </g>

            {/* 4. UPPER LID (Hinged along Y=40 seam, opens upward with perspective) */}
            <g className="animate-suitcase-lid">
              <rect
                x="12"
                y="18"
                width="76"
                height="22"
                rx="6"
                fill="url(#suitcaseBodyLight)"
                className="dark:hidden"
              />
              <rect
                x="12"
                y="18"
                width="76"
                height="22"
                rx="6"
                fill="url(#suitcaseBodyDark)"
                className="hidden dark:block"
              />
              
              {/* Lid Top Edge Highlight */}
              <path
                d="M16 20H84"
                stroke="#ffffff"
                strokeWidth="1.5"
                strokeOpacity="0.4"
                strokeLinecap="round"
              />

              {/* Upper Lid Latches (Gold) */}
              <rect x="26" y="34" width="7" height="6" rx="1.5" fill="url(#goldLatch)" />
              <rect x="67" y="34" width="7" height="6" rx="1.5" fill="url(#goldLatch)" />
              <circle cx="29.5" cy="37" r="1" fill="#78350f" />
              <circle cx="70.5" cy="37" r="1" fill="#78350f" />
            </g>

            {/* Lower Latches / Locks */}
            <rect x="26" y="40" width="7" height="5" rx="1.5" fill="url(#goldLatch)" />
            <rect x="67" y="40" width="7" height="5" rx="1.5" fill="url(#goldLatch)" />

            {/* Central Leather Strap / Accent */}
            <rect x="47" y="36" width="6" height="12" rx="1" fill="#4c1d95" fillOpacity="0.4" />
          </svg>
        </div>

        {/* Dynamic Ground Shadow */}
        <div
          className="animate-suitcase-shadow h-2 rounded-full bg-violet-950/20 dark:bg-black/40 blur-[3px] mt-1"
          style={{ width: config.width * 0.75 }}
        />
      </div>

      {/* Typography & Subtext */}
      {!compact && (
        <div className="flex flex-col items-center">
          {text && (
            <div className={cn(config.titleClass, 'tracking-tight text-foreground flex items-center gap-1')}>
              <span>Job</span>
              <span className="text-primary font-extrabold">sphere</span>
            </div>
          )}
          {subtext && (
            <p className={cn(config.subtextClass, 'text-muted-foreground mt-0.5 max-w-xs font-medium animate-pulse')}>
              {subtext}
            </p>
          )}
        </div>
      )}
    </div>
  );

  if (fullPage) {
    return (
      <div className="fixed inset-0 z-50 flex min-h-screen w-full items-center justify-center bg-background/85 backdrop-blur-md transition-all duration-300">
        {loaderContent}
      </div>
    );
  }

  return loaderContent;
}
