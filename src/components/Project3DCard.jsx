import React, { useRef, useState, useEffect } from 'react';

/**
 * Project3DCard
 * Premium 3D perspective card with:
 * - Dynamic cursor-following 3D tilt (rotateX, rotateY)
 * - Layered depth parallax (image shifts opposite to tilt, badges float)
 * - Dynamic pointer-based lighting/specular glare effect
 * - Smooth entrance and resting interpolation
 * - Respects prefers-reduced-motion and disables tilt on touch devices
 * - Preserves click events for modal and child action buttons
 */
export default function Project3DCard({
  children,
  onClick,
  isFeatured = false,
  className = '',
  accentGlow = 'emerald',
}) {
  const cardRef = useRef(null);
  const [style, setStyle] = useState({
    transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
    transition: 'transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)',
  });
  const [glareStyle, setGlareStyle] = useState({
    opacity: 0,
    background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.15) 0%, transparent 65%)',
  });
  const [isHovered, setIsHovered] = useState(false);
  const isTouchRef = useRef(false);
  const prefersReducedMotionRef = useRef(false);

  useEffect(() => {
    isTouchRef.current = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    prefersReducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  const handleMouseMove = (e) => {
    if (isTouchRef.current || prefersReducedMotionRef.current) return;
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Calculate rotation (-8 to +8 deg max for restrained sophisticated feel)
    const maxTilt = isFeatured ? 7 : 6;
    const rotateX = -((y - centerY) / centerY) * maxTilt;
    const rotateY = ((x - centerX) / centerX) * maxTilt;

    // Elevation scale on hover
    const scale = isFeatured ? 1.018 : 1.012;

    setStyle({
      transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale}) translateZ(10px)`,
      transition: 'transform 0.1s ease-out',
    });

    // Dynamic light reflection/glare following cursor
    const glareX = (x / rect.width) * 100;
    const glareY = (y / rect.height) * 100;
    setGlareStyle({
      opacity: isFeatured ? 0.22 : 0.16,
      background: `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(16, 185, 129, 0.22) 0%, rgba(255,255,255,0.06) 30%, transparent 70%)`,
    });
  };

  const handleMouseEnter = () => {
    if (isTouchRef.current) return;
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    if (isTouchRef.current) return;
    setIsHovered(false);
    setStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1) translateZ(0px)',
      transition: 'transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)',
    });
    setGlareStyle({
      opacity: 0,
      background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.12) 0%, transparent 65%)',
    });
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (onClick) onClick(e);
    }
  };

  return (
    <div
      ref={cardRef}
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={style}
      className={`group relative rounded-2xl overflow-hidden cursor-pointer select-none transition-shadow duration-500 will-change-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
        isHovered
          ? isFeatured
            ? 'shadow-[0_24px_50px_-12px_rgba(16,185,129,0.22)] border-emerald-500/50'
            : 'shadow-[0_20px_40px_-15px_rgba(0,0,0,0.8)] border-zinc-700'
          : 'border-zinc-800/90 shadow-lg'
      } ${className}`}
    >
      {/* Dynamic Specular Glare Overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-300 rounded-2xl"
        style={glareStyle}
      />

      {/* Subtle 3D Edge Highlight Border */}
      <div className="pointer-events-none absolute inset-0 z-20 rounded-2xl border border-white/5 group-hover:border-emerald-500/30 transition-colors duration-500" />

      {/* Card Body with 3D Depth Layering */}
      <div className="relative z-10 w-full h-full flex flex-col justify-between">
        {children}
      </div>
    </div>
  );
}
