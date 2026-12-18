import React, { useEffect, useRef, useState } from "react";
import { cn } from "../../lib/utils";

function useInViewOnce(threshold = 0.12) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") {
      setVisible(true);
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}

interface WordRevealProps {
  text: string;
  className?: string;
  /** Delay in ms before the first word starts revealing */
  delay?: number;
  /** Stagger interval in ms between words */
  stagger?: number;
  /** Play immediately on mount (ideal for above-the-fold hero text) */
  immediate?: boolean;
}

export const WordReveal: React.FC<WordRevealProps> = ({
  text,
  className,
  delay = 0,
  stagger = 45,
  immediate = false,
}) => {
  const { ref, visible } = useInViewOnce(0.15);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (!immediate) return;
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, [immediate]);

  const isShown = immediate ? mounted : visible;
  const words = text.split(" ");

  return (
    <span ref={ref} className={cn("inline-block", className)}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]"
        >
          <span
            className="inline-block will-change-transform"
            style={{
              transform: isShown ? "translate3d(0, 0, 0)" : "translate3d(0, 105%, 0)",
              opacity: isShown ? 1 : 0,
              filter: isShown ? "blur(0px)" : "blur(4px)",
              transition: `transform 620ms cubic-bezier(0.22, 1, 0.36, 1) ${delay + idx * stagger}ms, opacity 520ms ease ${delay + idx * stagger}ms, filter 520ms ease ${delay + idx * stagger}ms`,
            }}
          >
            {word}
          </span>
          {idx < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </span>
  );
};

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  immediate?: boolean;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  className,
  delay = 0,
  y = 18,
  immediate = false,
}) => {
  const { ref, visible } = useInViewOnce(0.1);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (!immediate) return;
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, [immediate]);

  const isShown = immediate ? mounted : visible;

  return (
    <div
      ref={ref}
      className={cn("will-change-transform", className)}
      style={{
        transform: isShown ? "translate3d(0, 0, 0)" : `translate3d(0, ${y}px, 0)`,
        opacity: isShown ? 1 : 0,
        transition: `transform 650ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, opacity 550ms ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
};

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  delay?: number;
  immediate?: boolean;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className,
  delay = 0,
  immediate = false,
  onMouseMove,
  ...props
}) => {
  const { ref, visible } = useInViewOnce(0.08);
  const [mounted, setMounted] = useState(false);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    if (!immediate) return;
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, [immediate]);

  const isShown = immediate ? mounted : visible;

  useEffect(() => {
    if (!isShown) return;
    const timer = window.setTimeout(() => setSettled(true), delay + 680);
    return () => window.clearTimeout(timer);
  }, [isShown, delay]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    onMouseMove?.(e);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      className={cn("spotlight-card relative overflow-hidden", className)}
      style={{
        transform: isShown ? "translate3d(0, 0, 0)" : "translate3d(0, 22px, 0)",
        opacity: isShown ? 1 : 0,
        transition: settled
          ? "transform 240ms cubic-bezier(0.22, 1, 0.36, 1), border-color 260ms ease, box-shadow 260ms ease"
          : `transform 650ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, opacity 550ms ease ${delay}ms, border-color 300ms ease, box-shadow 300ms ease`,
      }}
      {...props}
    >
      {children}
    </div>
  );
};
