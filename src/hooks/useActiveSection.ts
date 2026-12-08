import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds: string[]): string {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? 'hero');

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-22% 0px -55% 0px',
        threshold: [0.05, 0.2, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));

    const handleHashNavigation = () => {
      const hashId = window.location.hash.replace(/^#/, '');
      if (hashId && document.getElementById(hashId)) {
        scrollToSection(hashId, false);
      }
    };

    window.addEventListener('hashchange', handleHashNavigation);
    window.addEventListener('popstate', handleHashNavigation);

    if (window.location.hash) {
      window.setTimeout(handleHashNavigation, 80);
    }

    return () => {
      observer.disconnect();
      window.removeEventListener('hashchange', handleHashNavigation);
      window.removeEventListener('popstate', handleHashNavigation);
    };
  }, [sectionIds]);

  return activeId;
}

export function scrollToSection(id: string, updateHistory = true) {
  const target = document.getElementById(id);
  if (!target) return;

  if (updateHistory && typeof window !== 'undefined') {
    const nextHash = id === 'hero' ? window.location.pathname + window.location.search : `#${id}`;
    if (window.location.hash !== (id === 'hero' ? '' : `#${id}`)) {
      window.history.pushState(null, '', nextHash);
    }
  }

  const headerOffset = 84;
  const elementPosition = target.getBoundingClientRect().top + window.scrollY;
  const offsetPosition = Math.max(0, elementPosition - headerOffset);

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({
    top: offsetPosition,
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
  });
}
