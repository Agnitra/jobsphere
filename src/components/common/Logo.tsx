'use client';

import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export interface LogoIconProps {
  size?: number;
  className?: string;
}

export function LogoIcon({ size = 36, className }: LogoIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('shrink-0 transition-transform duration-300', className)}
      aria-hidden="true"
    >
      <defs>
        {/* Vibrant JobSphere Purple/Indigo Gradient */}
        <linearGradient id="jobsphereIconGradient" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4f46e5" />
          <stop offset="45%" stopColor="#7c3aed" />
          <stop offset="100%" stopColor="#9333ea" />
        </linearGradient>

        <linearGradient id="jobsphereHandleGradient" x1="34" y1="4" x2="66" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>

        <filter id="iconSoftShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#7c3aed" floodOpacity="0.3" />
        </filter>
      </defs>

      {/* 1. SUITCASE HANDLE (Top Arch) */}
      <path
        d="M36 18V12C36 8.68629 38.6863 6 42 6H58C61.3137 6 64 8.68629 64 12V18"
        stroke="url(#jobsphereHandleGradient)"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* 2. MAIN BRIEFCASE BODY + GLOBE SPHERE (United Geometry) */}
      <g filter="url(#iconSoftShadow)">
        {/* Top Briefcase Section */}
        <path
          d="M10 24C10 18.4772 14.4772 14 20 14H80C85.5228 14 90 18.4772 90 24V42H10V24Z"
          fill="url(#jobsphereIconGradient)"
        />

        {/* Bottom Hemispherical Globe Sphere */}
        <path
          d="M10 42H90C90 64.0914 72.0914 82 50 82C27.9086 82 10 64.0914 10 42Z"
          fill="url(#jobsphereIconGradient)"
        />
      </g>

      {/* 3. GLOBE GRID LINES (Spherical Meridians & Parallels) */}
      {/* Central Vertical Meridian */}
      <path
        d="M50 42V82"
        stroke="#ffffff"
        strokeWidth="3"
        strokeLinecap="round"
        strokeOpacity="0.85"
      />

      {/* Left Longitude Curved Meridian */}
      <path
        d="M28 42C28 58 38 72 50 82"
        stroke="#ffffff"
        strokeWidth="3"
        strokeLinecap="round"
        strokeOpacity="0.85"
      />

      {/* Right Longitude Curved Meridian */}
      <path
        d="M72 42C72 58 62 72 50 82"
        stroke="#ffffff"
        strokeWidth="3"
        strokeLinecap="round"
        strokeOpacity="0.85"
      />

      {/* Curved Latitude Parallel Arc */}
      <path
        d="M13 56C23 64 36 68 50 68C64 68 77 64 87 56"
        stroke="#ffffff"
        strokeWidth="3"
        strokeLinecap="round"
        strokeOpacity="0.85"
      />

      {/* Horizontal Seam Divider between top lid and globe */}
      <line
        x1="10"
        y1="42"
        x2="90"
        y2="42"
        stroke="#ffffff"
        strokeWidth="2.5"
        strokeOpacity="0.4"
      />

      {/* 4. CENTRAL CLASP / LOCK (Square Buckle with Inner Cutout) */}
      {/* Outer Lock Plate */}
      <rect
        x="42"
        y="34"
        width="16"
        height="16"
        rx="3.5"
        fill="#ffffff"
        className="drop-shadow-sm"
      />
      {/* Inner Lock Square Cutout */}
      <rect
        x="46.5"
        y="38.5"
        width="7"
        height="7"
        rx="1.5"
        fill="#7c3aed"
      />
    </svg>
  );
}

export interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'full' | 'icon-only';
  href?: string;
  onClick?: () => void;
  className?: string;
}

const SIZE_MAP = {
  sm: { iconSize: 28, textClass: 'text-lg', gap: 'gap-2' },
  md: { iconSize: 34, textClass: 'text-xl', gap: 'gap-2.5' },
  lg: { iconSize: 42, textClass: 'text-2xl', gap: 'gap-3' },
  xl: { iconSize: 52, textClass: 'text-3xl', gap: 'gap-3.5' },
};

export default function Logo({
  size = 'md',
  variant = 'full',
  href = '/',
  onClick,
  className,
}: LogoProps) {
  const currentSize = SIZE_MAP[size] || SIZE_MAP.md;

  const content = (
    <div className={cn('inline-flex items-center group select-none', currentSize.gap, className)}>
      <LogoIcon
        size={currentSize.iconSize}
        className="group-hover:scale-105 transition-transform duration-300"
      />

      {variant === 'full' && (
        <span className={cn('font-black tracking-tight leading-none', currentSize.textClass)}>
          {/* Gradient "Job" */}
          <span className="bg-gradient-to-r from-indigo-500 via-violet-600 to-purple-600 bg-clip-text text-transparent">
            Job
          </span>
          {/* Adaptive "Sphere" (Dark slate in light mode, pure white in dark mode) */}
          <span className="text-slate-900 dark:text-white transition-colors duration-200">
            Sphere
          </span>
        </span>
      )}
    </div>
  );

  if (href) {
    return (
      <Link
        href={href}
        onClick={onClick}
        className="inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded-lg"
      >
        {content}
      </Link>
    );
  }

  return <div onClick={onClick}>{content}</div>;
}
