"use client";

import {
  type ReactNode,
  type CSSProperties,
  type ElementType,
  useEffect,
  useRef,
  useState,
} from "react";

/**
 * Lightweight framer-motion replacement using pure CSS.
 * Supports: motion.div, motion.a, motion.span, motion.p, motion.blockquote, motion.section
 * Plus: AnimatePresence (no-op), Reveal (IntersectionObserver)
 */

interface MotionProps {
  children?: ReactNode;
  initial?: Record<string, any>;
  animate?: Record<string, any>;
  exit?: Record<string, any>;
  transition?: { duration?: number; delay?: number; ease?: any };
  whileHover?: Record<string, any>;
  whileTap?: Record<string, any>;
  whileInView?: Record<string, any>;
  viewport?: { once?: boolean; margin?: string };
  variants?: any;
  style?: CSSProperties;
  className?: string;
  [key: string]: any;
}

function MotionComponent({
  as: Tag = "div",
  children,
  initial,
  animate,
  transition,
  whileInView,
  viewport,
  style,
  className,
  ...rest
}: MotionProps & { as?: ElementType }) {
  const [mounted, setMounted] = useState(false);
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!ref.current || !whileInView) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (viewport?.once !== false) observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: viewport?.margin || "0px" }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [whileInView, viewport]);

  const target = whileInView ? (inView ? whileInView : initial) : animate || initial;
  const dur = transition?.duration ?? 0.3;
  const delay = transition?.delay ?? 0;

  const animStyle: CSSProperties = {
    ...style,
    transition: `all ${dur}s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`,
  };

  if (!mounted && initial) {
    Object.assign(animStyle, toCss(initial));
  }
  if (mounted && target) {
    Object.assign(animStyle, toCss(target));
  }

  return (
    <Tag ref={ref} className={className} style={animStyle} {...rest}>
      {children}
    </Tag>
  );
}

function toCss(anim: Record<string, any>): CSSProperties {
  const css: CSSProperties = {};
  if (!anim) return css;
  if (anim.opacity !== undefined) css.opacity = anim.opacity;
  if (anim.x !== undefined || anim.y !== undefined) {
    css.transform = `translate(${anim.x || 0}px, ${anim.y || 0}px)`;
  }
  if (anim.scale !== undefined) css.transform = `scale(${anim.scale})`;
  if (anim.rotate !== undefined) css.transform = `rotate(${anim.rotate}deg)`;
  if (anim.width !== undefined) css.width = typeof anim.width === "number" ? `${anim.width}px` : anim.width;
  if (anim.height !== undefined) css.height = typeof anim.height === "number" ? `${anim.height}px` : anim.height;
  return css;
}

// Pre-defined motion components (no Proxy — stable component identity)
export const motion = {
  div: (props: MotionProps) => <MotionComponent as="div" {...props} />,
  a: (props: MotionProps) => <MotionComponent as="a" {...props} />,
  span: (props: MotionProps) => <MotionComponent as="span" {...props} />,
  p: (props: MotionProps) => <MotionComponent as="p" {...props} />,
  blockquote: (props: MotionProps) => <MotionComponent as="blockquote" {...props} />,
  section: (props: MotionProps) => <MotionComponent as="section" {...props} />,
};

export function AnimatePresence({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

export function Reveal({
  children,
  delay = 0,
  duration = 0.6,
  direction = "up",
  distance = 24,
  once = true,
  className,
}: {
  children: ReactNode;
  delay?: number;
  duration?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  distance?: number;
  once?: boolean;
  className?: string;
}) {
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "-60px" }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [once]);

  const transform =
    direction === "up" ? `translateY(${distance}px)`
    : direction === "down" ? `translateY(-${distance}px)`
    : direction === "left" ? `translateX(${distance}px)`
    : direction === "right" ? `translateX(-${distance}px)`
    : "none";

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "none" : transform,
        transition: `opacity ${duration}s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s, transform ${duration}s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

export { useInView, useScroll, useSpring, useMotionValue, useAnimation } from "./motion-hooks";

export type Variants = Record<string, any>;
