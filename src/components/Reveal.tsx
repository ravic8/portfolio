// src/components/Reveal.tsx
import React from "react";

type Props = React.PropsWithChildren<{
  as?: keyof React.JSX.IntrinsicElements;
  delay?: number;
  className?: string;
}>;

const DURATION_MS = 500;

/**
 * Scroll reveal with a guaranteed fallback.
 *
 * Content must never be permanently invisible, so three things force it
 * visible independently of the observer: reduced-motion preference, a missing
 * IntersectionObserver, and a timeout that fires if no intersection has been
 * reported shortly after mount. The animation is a progressive enhancement,
 * not a precondition for reading the page.
 */
export default function Reveal({
  as = "div",
  delay = 0,
  className,
  children,
}: Props) {
  const Comp = as as React.ElementType;
  const ref = React.useRef<HTMLElement | null>(null);
  const [shown, setShown] = React.useState(false);

  React.useEffect(() => {
    const node = ref.current;

    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (reduce || !node || typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    observer.observe(node);

    // Safety net: never leave content hidden because the observer stayed quiet.
    const failsafe = window.setTimeout(() => {
      setShown(true);
      observer.disconnect();
    }, 1800);

    return () => {
      observer.disconnect();
      window.clearTimeout(failsafe);
    };
  }, []);

  return (
    <Comp
      ref={ref as React.Ref<never>}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? "none" : "translateY(14px)",
        transition: `opacity ${DURATION_MS}ms cubic-bezier(0.22,1,0.36,1) ${delay}s, transform ${DURATION_MS}ms cubic-bezier(0.22,1,0.36,1) ${delay}s`,
        willChange: shown ? undefined : "opacity, transform",
      }}
    >
      {children}
    </Comp>
  );
}
