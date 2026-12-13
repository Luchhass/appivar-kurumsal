"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const IDLE_MS = 220;
const ALIGN_MS = 280;
const WHEEL_STEP = .12;
const SNAP_RADIUS_RATIO = .18;
const SNAP_RADIUS_MAX = 180;

type WheelGesture = { origin: number; direction: number; timestamp: number };

function nearbySection(gesture?: WheelGesture) {
  const viewport = window.innerHeight;
  const radius = Math.min(SNAP_RADIUS_MAX, viewport * SNAP_RADIUS_RATIO);
  const sections = document.querySelectorAll('main [data-section]:not([data-section="intro"])');

  for (const section of sections) {
    const { height, top } = section.getBoundingClientRect();
    // Taller sections need free scrolling, especially when text wraps on mobile.
    if (Math.abs(height - viewport) > 4 || Math.abs(top) > radius || Math.abs(top) < 2) continue;

    const target = window.scrollY + top;
    if (gesture) {
      const { origin, direction } = gesture;
      if ((target - origin) * direction <= 2 || top * direction < -24) continue;
    }
    return target;
  }
}

function wheelPixels(event: WheelEvent) {
  if (event.deltaMode === WheelEvent.DOM_DELTA_LINE) return event.deltaY * 16;
  if (event.deltaMode === WheelEvent.DOM_DELTA_PAGE) return event.deltaY * window.innerHeight;
  return event.deltaY;
}

function enableSectionSnap() {
  const controller = new AbortController();
  const { signal } = controller;
  let idleTimer = 0;
  let animation = 0;
  let touching = false;
  let touchMoved = false;
  let gesture: WheelGesture | undefined;
  let wheelTarget = window.scrollY;
  let wheelPosition = window.scrollY;

  function cancel() {
    window.clearTimeout(idleTimer);
    window.cancelAnimationFrame(animation);
    animation = 0;
    gesture = undefined;
  }

  function align() {
    if (animation || touching || document.hidden) return;
    const target = nearbySection(gesture);
    gesture = undefined;
    if (target === undefined) return;

    const start = window.scrollY;
    const distance = target - start;
    const startedAt = performance.now();
    function step(now: number) {
      const progress = Math.min(1, (now - startedAt) / ALIGN_MS);
      window.scrollTo(0, start + distance * (1 - (1 - progress) ** 3));
      animation = progress < 1 ? window.requestAnimationFrame(step) : 0;
    }
    animation = window.requestAnimationFrame(step);
  }

  function scheduleAlignment() {
    if (touching) touchMoved = true;
    if (animation || touching) return;
    window.clearTimeout(idleTimer);
    idleTimer = window.setTimeout(align, IDLE_MS);
  }

  function stepWheel() {
    // Keep fractional progress even when the browser rounds scrollY to pixels.
    wheelPosition += (wheelTarget - wheelPosition) * WHEEL_STEP;
    if (Math.abs(wheelTarget - wheelPosition) < .6) {
      window.scrollTo(0, wheelTarget);
      animation = 0;
      scheduleAlignment();
      return;
    }
    window.scrollTo(0, wheelPosition);
    animation = window.requestAnimationFrame(stepWheel);
  }

  function onWheel(event: WheelEvent) {
    if (event.ctrlKey || event.shiftKey || !event.cancelable || !event.deltaY ||
        Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
    const target = event.target instanceof Element ? event.target : null;
    const panel = target?.closest("[data-project-panel]");
    if (target?.closest('textarea, header:has([data-open="true"])') ||
        (panel && panel.scrollHeight > panel.clientHeight + 1)) {
      cancel();
      return;
    }

    event.preventDefault();
    window.clearTimeout(idleTimer);
    const timestamp = performance.now();
    const delta = wheelPixels(event);
    const direction = Math.sign(delta);
    if (gesture?.direction !== direction) cancel();

    if (!gesture || timestamp - gesture.timestamp >= 110) {
      gesture = { origin: window.scrollY, direction, timestamp };
    }
    gesture.timestamp = timestamp;
    if (!animation) {
      wheelPosition = window.scrollY;
      wheelTarget = wheelPosition;
    }

    const limit = document.documentElement.scrollHeight - window.innerHeight;
    wheelTarget = Math.max(0, Math.min(limit, wheelTarget + delta));
    if (!animation) animation = window.requestAnimationFrame(stepWheel);
  }

  function endTouch() {
    touching = false;
    if (touchMoved) scheduleAlignment();
  }

  const passive = { passive: true, signal };
  window.addEventListener("scroll", scheduleAlignment, passive);
  window.addEventListener("wheel", onWheel, { passive: false, signal });
  window.addEventListener("pointerdown", cancel, passive);
  window.addEventListener("keydown", cancel, { signal });
  window.addEventListener("touchstart", () => {
    touching = true;
    touchMoved = false;
    cancel();
  }, passive);
  window.addEventListener("touchend", endTouch, passive);
  window.addEventListener("touchcancel", endTouch, passive);

  return () => {
    cancel();
    controller.abort();
  };
}

export function ViewportSectionSnap() {
  const pathname = usePathname();

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cleanup: (() => void) | undefined;
    function sync() {
      cleanup?.();
      cleanup = preference.matches ? undefined : enableSectionSnap();
    }
    sync();
    preference.addEventListener("change", sync);
    return () => {
      preference.removeEventListener("change", sync);
      cleanup?.();
    };
  }, [pathname]);

  return null;
}
