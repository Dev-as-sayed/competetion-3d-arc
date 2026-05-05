"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, ArrowUpRight, Clock, Sparkles } from "lucide-react";

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  fullDescription?: string;
  keyTakeaways?: string;
  category?: string;
  image?: string;
}

interface TimelineProps {
  events?: TimelineEvent[];
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  onEventSelect?: (event: TimelineEvent) => void;
}

export function Timeline({
  events = [],
  eyebrow = "Historical Milestones",
  heading = "The March of Empires",
  subheading = "A chronological journey through the rise and fall of the world's greatest dynasties.",
  onEventSelect,
}: TimelineProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<Array<HTMLButtonElement | null>>([]);

  // Auto-center the active card
  useEffect(() => {
    const card = cardsRef.current[activeIndex];
    const container = containerRef.current;
    if (!card || !container) return;

    const target =
      card.offsetLeft - container.clientWidth / 2 + card.clientWidth / 2;
    container.scrollTo({ left: target, behavior: "smooth" });
  }, [activeIndex]);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight")
        setActiveIndex((p) => Math.min(p + 1, events.length - 1));
      if (e.key === "ArrowLeft") setActiveIndex((p) => Math.max(p - 1, 0));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [events.length]);

  const handleSelect = useCallback(
    (i: number) => {
      setActiveIndex(i);
      onEventSelect?.(events[i]);
    },
    [events, onEventSelect]
  );

  const scrollBy = (dir: "left" | "right") => {
    if (!containerRef.current) return;
    containerRef.current.scrollBy({
      left: dir === "left" ? -320 : 320,
      behavior: "smooth",
    });
  };

  if (!events.length) return null;

  const active = events[activeIndex];

  return (
    <section className="relative w-full overflow-hidden py-20 sm:py-28 lg:py-32">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink-black via-ink-black-light/30 to-ink-black" />
      <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-royal-gold/20 to-transparent" />
      
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-royal-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-64 h-64 bg-imperial-red/5 rounded-full blur-3xl" />

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="max-w-3xl mb-14">
          <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-royal-gold mb-5">
            <span className="h-px w-12 bg-gradient-to-r from-royal-gold to-transparent" />
            <Clock className="h-4 w-4" />
            <span>{eyebrow}</span>
          </div>

          <h2 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            <span className="bg-gradient-to-r from-imperial-red via-royal-gold to-royal-gold bg-clip-text text-transparent">
              {heading}
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-porcelain-white-dark">
            {subheading}
          </p>
        </header>

        {/* Toolbar */}
        <div className="flex items-end justify-between gap-4 border-b border-royal-gold/30 pb-4 mb-8">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-3xl font-bold tabular-nums text-royal-gold">
              {String(activeIndex + 1).padStart(2, "0")}
            </span>
            <span className="font-mono text-sm tabular-nums text-porcelain-white-dark">
              / {String(events.length).padStart(2, "0")}
            </span>
            <span className="ml-4 hidden text-sm text-porcelain-white-dark sm:inline px-3 py-1 rounded-full bg-royal-gold/10 border border-royal-gold/20">
              {active.year}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollBy("left")}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-royal-gold/30 bg-ink-black-light text-porcelain-white-dark transition-all duration-300 hover:border-royal-gold hover:text-royal-gold hover:bg-royal-gold/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-royal-gold"
              aria-label="Scroll timeline left"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollBy("right")}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-royal-gold/30 bg-ink-black-light text-porcelain-white-dark transition-all duration-300 hover:border-royal-gold hover:text-royal-gold hover:bg-royal-gold/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-royal-gold"
              aria-label="Scroll timeline right"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Timeline rail */}
        <div className="relative">
          {/* Baseline */}
          <div
            className="pointer-events-none absolute inset-x-0 top-[46px] h-px bg-gradient-to-r from-imperial-red via-royal-gold to-imperial-red"
            aria-hidden
          />

          {/* Fade edges */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-ink-black to-transparent"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-ink-black to-transparent"
            aria-hidden
          />

          {/* Scrollable rail */}
          <div
            ref={containerRef}
            className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 pt-1 scrollbar-hide"
            role="tablist"
            aria-label="Timeline events"
          >
            {events.map((event, i) => {
              const isActive = activeIndex === i;
              return (
                <button
                  key={`${event.year}-${i}`}
                  ref={(el) => {
                    cardsRef.current[i] = el;
                  }}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelect(i)}
                  className="group relative flex w-60 shrink-0 snap-start flex-col pt-0 text-left focus:outline-none sm:w-72"
                >
                  {/* Year */}
                  <span
                    className={`font-mono text-xs font-semibold tracking-widest transition-colors duration-300 ${
                      isActive ? "text-royal-gold" : "text-porcelain-white-dark group-hover:text-royal-gold/70"
                    }`}
                  >
                    {event.year}
                  </span>

                  {/* Node */}
                  <div className="relative mt-3 h-6">
                    <span
                      className={`absolute left-0 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border-2 transition-all duration-300 ${
                        isActive
                          ? "border-royal-gold bg-royal-gold shadow-[0_0_15px_rgba(212,175,55,0.5)]"
                          : "border-royal-gold/50 bg-ink-black group-hover:border-royal-gold group-hover:bg-royal-gold/20"
                      }`}
                      aria-hidden
                    />
                    {isActive && (
                      <span
                        className="absolute left-0 top-1/2 h-5 w-5 -translate-x-1 -translate-y-1/2 rounded-full border border-royal-gold/30 animate-ping"
                        aria-hidden
                      />
                    )}
                  </div>

                  {/* Category */}
                  {event.category && (
                    <span className="mt-4 text-xs font-semibold uppercase tracking-wider text-imperial-red">
                      {event.category}
                    </span>
                  )}

                  {/* Title */}
                  <h3
                    className={`mt-2 line-clamp-2 text-lg font-bold leading-snug transition-colors duration-300 ${
                      isActive ? "text-porcelain-white" : "text-porcelain-white/70 group-hover:text-porcelain-white"
                    }`}
                  >
                    {event.title}
                  </h3>

                  {/* Description preview */}
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-porcelain-white-dark">
                    {event.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Detail panel */}
        <article
          key={activeIndex}
          className="mt-12 grid grid-cols-1 gap-10 rounded-2xl border border-royal-gold/20 bg-ink-black-light/50 p-8 backdrop-blur-sm lg:grid-cols-12 animate-in fade-in slide-in-from-bottom-4 duration-500"
        >
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-mono text-sm font-semibold tracking-widest text-royal-gold px-3 py-1 rounded-full bg-royal-gold/10">
                {active.year}
              </span>
              {active.category && (
                <>
                  <span className="h-4 w-px bg-royal-gold/30" aria-hidden />
                  <span className="text-xs font-semibold uppercase tracking-wider text-imperial-red">
                    {active.category}
                  </span>
                </>
              )}
            </div>
            <h3 className="text-pretty text-2xl font-bold leading-tight tracking-tight text-porcelain-white sm:text-3xl">
              {active.title}
            </h3>
          </div>

          <div className="lg:col-span-8">
            <p className="text-pretty text-base leading-relaxed text-porcelain-white-dark sm:text-lg">
              {active.fullDescription ?? active.description}
            </p>

            {active.keyTakeaways && (
              <aside className="mt-8 border-l-2 border-royal-gold pl-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-royal-gold flex items-center gap-2">
                  <Sparkles className="h-4 w-4" />
                  Key Insight
                </p>
                <p className="mt-3 text-pretty text-base leading-relaxed text-porcelain-white">
                  {active.keyTakeaways}
                </p>
              </aside>
            )}
          </div>
        </article>

        {/* Footer controls */}
        <div className="mt-10 flex flex-col-reverse items-start justify-between gap-6 border-t border-royal-gold/20 pt-6 sm:flex-row sm:items-center">
          <p className="flex items-center gap-2 text-xs text-porcelain-white-dark">
            <Kbd>←</Kbd>
            <Kbd>→</Kbd>
            <span>to navigate</span>
          </p>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setActiveIndex((p) => Math.max(p - 1, 0))}
              disabled={activeIndex === 0}
              className="inline-flex items-center gap-2 text-sm font-medium text-porcelain-white-dark transition-colors hover:text-royal-gold disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </button>
            <span className="h-5 w-px bg-royal-gold/30" aria-hidden />
            <button
              type="button"
              onClick={() =>
                setActiveIndex((p) => Math.min(p + 1, events.length - 1))
              }
              disabled={activeIndex === events.length - 1}
              className="group inline-flex items-center gap-2 text-sm font-medium text-royal-gold transition-colors disabled:cursor-not-allowed disabled:text-porcelain-white-dark disabled:opacity-40"
            >
              Next
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-disabled:translate-x-0 group-disabled:translate-y-0" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="inline-flex h-6 min-w-[24px] items-center justify-center rounded-md border border-royal-gold/30 bg-ink-black-light px-1.5 font-mono text-[10px] font-medium text-royal-gold">
      {children}
    </kbd>
  );
}

export default Timeline;
