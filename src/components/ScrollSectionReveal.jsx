import React, { useRef, useState, useEffect } from 'react';

/**
 * ScrollSectionReveal
 * Wraps any section with lightweight CSS 3D perspective scroll parallax:
 * - Uses IntersectionObserver to trigger clean cinematic entrance
 * - Applies subtle Y-axis elevation and opacity transition
 * - Eliminates layout shift by using relative translation
 * - Respects prefers-reduced-motion
 */
export default function ScrollSectionReveal({ children, id, className = '', delay = 0 }) {
  const domRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    const currentTarget = domRef.current;
    if (currentTarget) {
      observer.observe(currentTarget);
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget);
      }
    };
  }, []);

  return (
    <div
      ref={domRef}
      id={id}
      style={{
        transition: `opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0px) scale(1)' : 'translateY(28px) scale(0.99)',
      }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
