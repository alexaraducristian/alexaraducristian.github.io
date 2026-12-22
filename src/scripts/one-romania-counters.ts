const counters = document.querySelectorAll<HTMLElement>('[data-counter]');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      const counter = entry.target;
      if (!(counter instanceof HTMLElement)) continue;
      const target = Number(counter.dataset.counter);
      if (!Number.isFinite(target) || target < 0) {
        console.error('Indicator demonstrativ invalid:', counter.dataset.counter);
        continue;
      }
      const startedAt = performance.now();
      const update = (now: number) => {
        const progress = reducedMotion.matches ? 1 : Math.min((now - startedAt) / 1400, 1);
        counter.textContent = String(Math.round(target * (1 - (1 - progress) ** 3)));
        if (progress < 1) requestAnimationFrame(update);
      };
      requestAnimationFrame(update);
    }
  }, { threshold: 0.3 });
  counters.forEach((counter) => observer.observe(counter));
}
