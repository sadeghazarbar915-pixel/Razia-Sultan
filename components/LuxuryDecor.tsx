'use client';

import type { ReactNode } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';

interface SculpturalOrbProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'obsidian' | 'ivory';
  reverse?: boolean;
}

/**
 * 3D-inspired translucent champagne crystal sphere with Fresnel refraction.
 * Hidden or scaled gracefully on small screens via caller className.
 */
export function SculpturalOrb({
  className = '',
  size = 'md',
  variant = 'obsidian',
  reverse = false,
}: SculpturalOrbProps) {
  const sizeClass =
    size === 'sm'
      ? 'h-14 w-14'
      : size === 'lg'
        ? 'h-32 w-32'
        : 'h-20 w-20';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none rounded-full ${sizeClass} ${
        variant === 'ivory' ? 'sculptural-orb-ivory' : 'sculptural-orb'
      } ${reverse ? 'animate-float-reverse' : 'animate-float-slow'} ${className}`}
    />
  );
}

interface ChampagneRing3DProps {
  className?: string;
  sizeClass?: string;
  tone?: 'dark' | 'light';
}

/**
 * Perspective-tilted metallic champagne-gold 3D orbital halo.
 * Uses pure GPU-composited transforms for crisp 60fps depth.
 */
export function ChampagneRing3D({
  className = '',
  sizeClass = 'h-[440px] w-[440px]',
  tone = 'dark',
}: ChampagneRing3DProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${sizeClass} ${className}`}
      style={{ perspective: '1000px' }}
    >
      <div
        className="relative h-full w-full rounded-full"
        style={{
          transform: 'rotateX(66deg) rotateZ(-18deg)',
          border:
            tone === 'dark'
              ? '1.5px solid rgba(198, 164, 106, 0.42)'
              : '1.5px solid rgba(198, 164, 106, 0.5)',
          boxShadow:
            tone === 'dark'
              ? '0 0 36px rgba(198, 164, 106, 0.14), inset 0 0 28px rgba(198, 164, 106, 0.12)'
              : '0 0 28px rgba(198, 164, 106, 0.18)',
        }}
      >
        {/* Inner secondary gold hairline orbit */}
        <div
          className="absolute inset-5 rounded-full"
          style={{
            border:
              tone === 'dark'
                ? '1px solid rgba(247, 243, 237, 0.12)'
                : '1px solid rgba(145, 113, 59, 0.22)',
          }}
        />
      </div>
    </div>
  );
}

interface GlassSpecularCardProps {
  children: ReactNode;
  className?: string;
  enableTilt?: boolean;
}

/**
 * Interactive glassmorphism card with subtle desktop 3D tilt and ambient champagne reflection.
 * Automatically stays flat and lightweight on touch devices and prefers-reduced-motion.
 */
export function GlassSpecularCard({
  children,
  className = '',
  enableTilt = true,
}: GlassSpecularCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(pointerY, [0, 1], [3, -3]), {
    stiffness: 190,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(pointerX, [0, 1], [-3, 3]), {
    stiffness: 190,
    damping: 26,
  });

  const sheenX = useTransform(pointerX, [0, 1], ['0%', '100%']);
  const sheenY = useTransform(pointerY, [0, 1], ['0%', '100%']);
  const sheenBackground = useMotionTemplate`radial-gradient(360px circle at ${sheenX} ${sheenY}, rgba(198,164,106,0.14), transparent 68%)`;

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width);
    pointerY.set((event.clientY - rect.top) / rect.height);
  };

  const handlePointerLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  return (
    <motion.div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        prefersReducedMotion || !enableTilt
          ? undefined
          : { rotateX, rotateY, transformPerspective: 1200 }
      }
      className={`group/glass relative ${className}`}
    >
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ background: sheenBackground }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/glass:opacity-100"
        />
      )}
      {children}
    </motion.div>
  );
}

/**
 * Faceted champagne hairline divider accent for luxury editorial transitions.
 */
export function EditorialDiamondRule({
  className = '',
  tone = 'dark',
}: {
  className?: string;
  tone?: 'dark' | 'light';
}) {
  const lineColor = tone === 'dark' ? 'bg-[#C6A46A]/45' : 'bg-[#C6A46A]/65';
  const diamondBorder =
    tone === 'dark' ? 'border-[#C6A46A]/80' : 'border-[#91713B]/80';

  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 ${className}`}
    >
      <span className={`h-px w-10 ${lineColor}`} />
      <span className={`h-1.5 w-1.5 rotate-45 border ${diamondBorder}`} />
      <span className={`h-px w-10 ${lineColor}`} />
    </div>
  );
}
