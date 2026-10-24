import { useEffect, useRef } from 'react';

/**
 * Adds `is-visible` to elements with the `reveal` class when they scroll into view.
 * Lightweight, one shared IntersectionObserver.
 */
export function useReveal<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const root = ref.current ?? document;
    const targets = Array.from(
      root instanceof HTMLElement ? root.querySelectorAll<HTMLElement>('.reveal') : [],
    );
    if (root === document) {
      targets.push(
        ...Array.from(document.querySelectorAll<HTMLElement>('.reveal')),
      );
    }

    if (targets.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    );

    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  return ref;
}
