import { useEffect, useRef, useState } from "react";

export const useScrollReveal = () => {
  const ref = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.2,
      },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return {
    ref,
    revealClassName: isVisible
      ? "opacity-100 translate-y-0"
      : "opacity-0 translate-y-10",
  };
};
