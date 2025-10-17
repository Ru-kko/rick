import { RefObject, useEffect, useState } from "react";


export function useScrollFocus(ref: RefObject<HTMLElement|null>, threshold = 0.5) {
  const [isScrollingOut, setIsScrollingOut] = useState(false);

  useEffect(() => {
    const container = ref.current;

    if (!container) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsScrollingOut(entry.intersectionRatio > threshold),
      { threshold: [threshold] }
    );
    observer.observe(container);
    
    return () => {
      observer.disconnect();
    };
  }, []);

  return isScrollingOut;
}
