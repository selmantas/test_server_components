"use client";

import { useId } from "react";

/**
 * metric-card trend graphic — node 322:18461 ("Group 1").
 * Path data is the exported Figma geometry, so the curve matches the design exactly.
 */
export function Sparkline({ className = "" }: { className?: string }) {
  const gradientId = useId();

  return (
    <svg
      width={112}
      height={55.2975}
      viewBox="0 0 112 55.2975"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      className={`h-[54.797px] w-[111px] shrink-0 ${className}`}
      preserveAspectRatio="none"
    >
      <path
        d="M18.6813 19.5529L2.84315 35.391C1.34285 36.8913 0.5 38.9262 0.5 41.0479V47.2975C0.5 51.7157 4.08172 55.2975 8.5 55.2975H103.5C107.918 55.2975 111.5 51.7157 111.5 47.2975V0.500001L93.0984 20.0517C90.6771 22.6243 86.855 23.3041 83.6951 21.7242L81.8963 20.8248C79.3471 19.5501 76.3122 19.728 73.9294 21.2918L59.3761 30.8424C56.8715 32.486 53.6584 32.5926 51.0504 31.1185L28.2746 18.2452C25.1461 16.4769 21.2224 17.0118 18.6813 19.5529Z"
        fill={`url(#${gradientId})`}
      />
      <path
        d="M0.5 37.7342L18.6813 19.5529C21.2224 17.0118 25.1461 16.4769 28.2746 18.2452L51.0504 31.1185C53.6584 32.5926 56.8715 32.486 59.3761 30.8424L73.9294 21.2918C76.3122 19.728 79.3471 19.5501 81.8963 20.8248L83.6951 21.7242C86.855 23.3041 90.6771 22.6243 93.0984 20.0517L111.5 0.500001"
        stroke="#00B393"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id={gradientId} x1="56" y1="0.5" x2="56" y2="55.2975" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00B393" stopOpacity="0.29" />
          <stop offset="1" stopColor="#00B393" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}
