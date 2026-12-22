"use client";

import Image from "next/image";
import {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode
} from "react";

import { avifImageLoader } from "@/lib/image-loader";

type Theme = "light" | "dark";

type LightboxImage = { src: string; alt: string };

const FEATURE_IMAGE_SIZES =
  "(min-width: 1080px) 520px, (min-width: 900px) 50vw, 100vw";

const OpenLightboxContext = createContext<(image: LightboxImage) => void>(
  () => {}
);

function getInitialTheme(): Theme {
  try {
    const stored = localStorage.getItem("searchpoint-theme");
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    // ignore
  }

  const prefersLight =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-color-scheme: light)").matches;
  return prefersLight ? "light" : "dark";
}

function setHtmlTheme(theme: Theme) {
  document.documentElement.setAttribute("data-searchpoint-theme", theme);
}

function persistTheme(theme: Theme) {
  try {
    localStorage.setItem("searchpoint-theme", theme);
  } catch {
    // ignore
  }
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const initial = getInitialTheme();
    setTheme(initial);
    setHtmlTheme(initial);
  }, []);

  useEffect(() => {
    setHtmlTheme(theme);
    persistTheme(theme);
  }, [theme]);

  const label =
    theme === "light" ? "Switch to dark mode" : "Switch to light mode";

  return (
    <button
      type="button"
      className="sp-theme-toggle"
      aria-label={label}
      title={label}
      onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true">
        {theme === "light" ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
          </>
        ) : (
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        )}
      </svg>
    </button>
  );
}

export function Lightbox({ children }: { children: ReactNode }) {
  const id = useId();
  const ref = useRef<HTMLDivElement | null>(null);
  const [image, setImage] = useState<LightboxImage | null>(null);
  const isOpen = image !== null;

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      setImage(null);
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      document.body.classList.remove("searchpoint-lightbox-open");
      return;
    }

    document.body.classList.add("searchpoint-lightbox-open");
    const t = window.setTimeout(() => ref.current?.focus(), 0);
    return () => window.clearTimeout(t);
  }, [isOpen]);

  return (
    <OpenLightboxContext.Provider value={setImage}>
      {children}
      {image && (
        <div
          id={id}
          className="sp-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged image"
          tabIndex={-1}
          ref={ref}
          onClick={(e) => {
            if (e.target === e.currentTarget) setImage(null);
          }}>
          <img
            className="sp-lightbox__img"
            src={image.src}
            alt={image.alt}
            onClick={(e) => e.stopPropagation()}
          />
          <button
            type="button"
            onClick={() => setImage(null)}
            className="sr-only">
            Close image
          </button>
        </div>
      )}
    </OpenLightboxContext.Provider>
  );
}

export function FeatureImage({
  src,
  alt,
  width,
  height
}: LightboxImage & { width: number; height: number }) {
  const openLightbox = useContext(OpenLightboxContext);

  return (
    <Image
      className="sp-feature-visual-img"
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={FEATURE_IMAGE_SIZES}
      loader={avifImageLoader}
      onClick={() => openLightbox({ src, alt })}
    />
  );
}

export function CurrentYear() {
  return new Date().getFullYear();
}
