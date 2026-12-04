import React, { useEffect } from 'react';

const BTN_CLICK_DURATION_MS = 280;
const SURFACE_FX_DURATION_MS = 740;

export const InteractiveEffects: React.FC = React.memo(() => {
  useEffect(() => {
    const surfaceTimers = new WeakMap<HTMLElement, number>();
    const buttonTimers = new WeakMap<HTMLElement, number>();

    const triggerButtonFlash = (btn: HTMLElement) => {
      const existingTimer = buttonTimers.get(btn);
      if (existingTimer) window.clearTimeout(existingTimer);

      btn.setAttribute('data-btn-clicked', 'true');
      const timer = window.setTimeout(() => {
        btn.removeAttribute('data-btn-clicked');
        buttonTimers.delete(btn);
      }, BTN_CLICK_DURATION_MS);

      buttonTimers.set(btn, timer);
    };

    const triggerSurfaceFx = (
      surface: HTMLElement,
      clientX: number,
      clientY: number
    ) => {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const existingTimer = surfaceTimers.get(surface);
      if (existingTimer) window.clearTimeout(existingTimer);

      // Remove any previous ephemeral layer before inserting fresh animation
      surface.querySelectorAll(':scope > .studio-click-layer').forEach((el) => el.remove());

      surface.setAttribute('data-fx-active', 'true');

      if (!reducedMotion) {
        const rect = surface.getBoundingClientRect();
        const hasPointerCoords = clientX > 0 || clientY > 0;
        const relX = hasPointerCoords ? clientX - rect.left : rect.width / 2;
        const relY = hasPointerCoords ? clientY - rect.top : rect.height / 2;

        const layer = document.createElement('span');
        layer.className = 'studio-click-layer';
        layer.setAttribute('aria-hidden', 'true');

        const ripple = document.createElement('span');
        ripple.className = 'studio-click-ripple';
        ripple.style.left = `${relX}px`;
        ripple.style.top = `${relY}px`;

        const sweep = document.createElement('span');
        sweep.className = 'studio-click-sweep';

        layer.appendChild(ripple);
        layer.appendChild(sweep);
        surface.appendChild(layer);

        const cleanupTimer = window.setTimeout(() => {
          layer.remove();
          surface.removeAttribute('data-fx-active');
          surfaceTimers.delete(surface);
        }, SURFACE_FX_DURATION_MS);

        surfaceTimers.set(surface, cleanupTimer);
      } else {
        const cleanupTimer = window.setTimeout(() => {
          surface.removeAttribute('data-fx-active');
          surfaceTimers.delete(surface);
        }, 250);
        surfaceTimers.set(surface, cleanupTimer);
      }
    };

    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target || target.closest('[data-fx-ignore]')) return;

      // Skip raw form fields
      if (target.closest('input, textarea, select, option')) return;

      // 1. Real UI Buttons & CTA Links (not card/image wrappers)
      const clickableControl = target.closest(
        'button:not([data-fx-surface]), a[role="button"], a[data-fx-btn], a.bg-\\[\\#292720\\], a.bg-\\[\\#FAF9F6\\], a[class*="border"]'
      ) as HTMLElement | null;

      if (clickableControl && !clickableControl.closest('[data-fx-ignore]')) {
        triggerButtonFlash(clickableControl);
        return;
      }

      // 2. Cards & Images -> Unique Ripple + Champagne Silk Sweep + Frame Halo
      const directSurface = target.closest('[data-fx-surface]') as HTMLElement | null;
      if (directSurface) {
        triggerSurfaceFx(directSurface, event.clientX, event.clientY);
        return;
      }

      // Fallback for any standalone image click
      const imgOrPicture = target.closest('picture, img') as HTMLElement | null;
      if (imgOrPicture && !imgOrPicture.closest('[data-fx-ignore]')) {
        const parentContainer = imgOrPicture.parentElement;
        if (parentContainer && !parentContainer.hasAttribute('data-fx-ignore')) {
          if (getComputedStyle(parentContainer).position === 'static') {
            parentContainer.style.position = 'relative';
          }
          parentContainer.style.overflow = 'hidden';
          triggerSurfaceFx(parentContainer, event.clientX, event.clientY);
        }
      }
    };

    document.addEventListener('click', handleClick);
    return () => {
      document.removeEventListener('click', handleClick);
    };
  }, []);

  return null;
});

InteractiveEffects.displayName = 'InteractiveEffects';
