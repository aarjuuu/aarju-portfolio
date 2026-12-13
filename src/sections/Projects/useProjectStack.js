import { useEffect, useRef } from "react";
import { useMotionValue, useScroll } from "motion/react";

const MAX_STEP = 16; 
const MAX_TOTAL = 64; 
const GAP_BELOW_NAV = 16;
const BOTTOM_MARGIN = 12; 


export function stackStep(count) {
  return Math.min(MAX_STEP, MAX_TOTAL / Math.max(1, count - 1));
}

export function stackDepth(geo, index, scrollY) {
  const { listTop, slot, viewport, tops, heights } = geo;
  let depth = 0;

  for (let j = index + 1; j < tops.length; j++) {
    const touchesAt = Math.min(viewport, tops[j - 1] + heights[j - 1]); 
    const travel = touchesAt - tops[j];
    if (travel <= 0) continue;
    const topIfNotSticky = listTop + j * slot - scrollY; 
    depth += Math.min(1, Math.max(0, (touchesAt - topIfNotSticky) / travel));
  }
  return depth;
}

export function useProjectStack(count) {
  const listRef = useRef(null);
  const geo = useRef({ listTop: 0, slot: 0, viewport: 0, tops: [], heights: [] });
  const version = useMotionValue(0);
  const { scrollY } = useScroll();

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const step = stackStep(count);

    const measure = () => {
      const items = Array.from(list.children);
      if (items.length === 0) return;

      const nav = document.querySelector(".navbar");
      const navHeight = nav ? nav.getBoundingClientRect().height : 0;
      const viewport = window.innerHeight;

    
      let tallest = 0;
      items.forEach((item) => {
        if (item.classList.contains("is-open")) return;
        const panel = item.querySelector(".project__panel");
        const grid = item.querySelector(".project__grid");
        const style = getComputedStyle(panel);
        const frame =
          parseFloat(style.paddingTop) +
          parseFloat(style.paddingBottom) +
          parseFloat(style.borderTopWidth) +
          parseFloat(style.borderBottomWidth);
        tallest = Math.max(tallest, grid.offsetHeight + frame);
      });
      if (tallest > 0) list.style.setProperty("--panel-h", `${tallest}px`);

    
      const heights = items.map((item) => item.querySelector(".project__panel").offsetHeight);
      const tops = items.map((item, i) => {
        const wanted = navHeight + GAP_BELOW_NAV + i * step;
        const top = Math.min(wanted, viewport - heights[i] - BOTTOM_MARGIN);
        item.style.setProperty("--stuck-top", `${top}px`);
        return top;
      });

      geo.current = {
        listTop: list.getBoundingClientRect().top + window.scrollY,
        slot: items[0].offsetHeight,
        viewport,
        tops,
        heights,
      };
      version.set(version.get() + 1); 
    };

    let frame = 0;
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };

    
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    observer.observe(list);
    list.querySelectorAll(".project__panel").forEach((panel) => observer.observe(panel));
    window.addEventListener("resize", schedule);
    measure();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", schedule);
    };
  }, [count, version]);

  return { listRef, geo, version, scrollY };
}