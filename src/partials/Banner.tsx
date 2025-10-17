"use client";
import { useScrollFocus } from "@app/hooks";
import styles from "./css/Banner.module.css";
import { useEffect, useRef } from "react";
import { Navigation } from "@app/components/Nav";

export function Banner() {
  const bannerRef = useRef<HTMLDivElement>(null);
  const shouldFocus = useScrollFocus(bannerRef, 0.7);

  useEffect(() => {
    if (shouldFocus && bannerRef.current) {
      bannerRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    } else {
      window.scrollTo({
        top:
          (bannerRef.current?.offsetTop ?? 0) +
          (bannerRef.current?.offsetHeight ?? 0),
        behavior: "smooth",
      });
    }
  }, [shouldFocus]);

  return (
    <>
      <Navigation transparent={shouldFocus} />
      <div
        ref={bannerRef}
        className="w-full h-[80vh] bg-background flex items-center justify-center relative p-0 m-0 overflow-hidden"
      >
        <div
          className={`absolute inset-0 w-full h-full z-0 ${styles.objectOverlay}`}
        >
          <img
            src="/wallpaper.webp"
            alt="wallpaper"
            className={`${styles.objectCover} w-full h-full`}
          />
        </div>
        <form action="/" method="GET" className="z-1 w-full max-w-md px-4">
          <div className="relative">
            <input
              type="text"
              name="search"
              placeholder="Search for characters..."
              className="w-full py-3 px-5 pr-12 rounded-full bg-background text-foreground placeholder-foreground focus:outline-none focus:ring-2 focus:ring-moonstone transition-all duration-300 shadow-md"
            />
            <button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-moonstone hover:bg-android transition-all duration-300"
            >
              <svg
                className="h-5 w-5 text-background"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
                />
              </svg>
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
