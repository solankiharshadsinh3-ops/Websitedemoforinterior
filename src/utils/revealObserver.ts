type RevealCallback = () => void;

const callbacks = new Map<Element, RevealCallback>();
let sharedObserver: IntersectionObserver | null = null;

function getObserver(): IntersectionObserver | null {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
    return null;
  }

  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const cb = callbacks.get(entry.target);
            if (cb) {
              cb();
              callbacks.delete(entry.target);
            }
            sharedObserver?.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.04, rootMargin: '0px 0px -24px 0px' }
    );
  }

  return sharedObserver;
}

export function observeReveal(element: Element, onReveal: RevealCallback): () => void {
  const observer = getObserver();
  if (!observer) {
    onReveal();
    return () => {};
  }

  callbacks.set(element, onReveal);
  observer.observe(element);

  return () => {
    callbacks.delete(element);
    observer.unobserve(element);
  };
}
