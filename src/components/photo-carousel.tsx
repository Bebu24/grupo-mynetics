"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import type { Photo } from "@/content/services";

type Edges = { start: boolean; end: boolean };

function readEdges(el: HTMLElement): Edges {
  return { start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 };
}

const arrow = "M15 18l-6-6 6-6";

export function PhotoCarousel({ photos, label, className = "" }: { photos: Photo[]; label: string; className?: string }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [edges, setEdges] = useState<Edges>({ start: true, end: false });
  const [scrollable, setScrollable] = useState(photos.length > 4);
  const [index, setIndex] = useState(0);
  const lenis = useLenis();
  const current = photos[index];

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const observer = new ResizeObserver(() => {
      setEdges(readEdges(el));
      setScrollable(el.scrollWidth > el.clientWidth + 8);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  function page(direction: number) {
    const el = trackRef.current;
    if (el) el.scrollBy({ left: direction * el.clientWidth * 0.85, behavior: "smooth" });
  }

  function open(i: number) {
    setIndex(i);
    dialogRef.current?.showModal();
    lenis?.stop();
  }

  function step(delta: number) {
    setIndex((value) => (value + delta + photos.length) % photos.length);
  }

  if (photos.length === 0) return null;

  return (
    <div className={className}>
      <div className={`mb-5 justify-end gap-2 ${scrollable ? "flex" : "hidden"}`}>
          {[-1, 1].map((direction) => (
            <button
              key={direction}
              type="button"
              onClick={() => page(direction)}
              disabled={direction < 0 ? edges.start : edges.end}
              aria-label={direction < 0 ? "Fotos anteriores" : "Fotos siguientes"}
              className="grid size-11 place-items-center rounded-full border border-line bg-white text-ink transition-colors hover:border-blue hover:text-blue disabled:cursor-default disabled:opacity-35 disabled:hover:border-line disabled:hover:text-ink"
            >
              <svg viewBox="0 0 24 24" className={`size-5 ${direction > 0 ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d={arrow} />
              </svg>
            </button>
          ))}
      </div>
      <div
        ref={trackRef}
        onScroll={(event) => setEdges(readEdges(event.currentTarget))}
        data-lenis-prevent-horizontal
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 md:-mx-10 md:scroll-px-10 md:gap-4 md:px-10 lg:-mx-16 lg:scroll-px-16 lg:px-16"
      >
        {photos.map((photo, i) => (
          <button
            key={photo.src.src}
            type="button"
            onClick={() => open(i)}
            aria-label={`Ampliar foto: ${photo.alt}`}
            className={`group relative aspect-[4/3] w-[80%] shrink-0 snap-start overflow-hidden rounded-[24px] bg-line sm:w-[46%] ${
              photos.length <= 4 ? "lg:w-[calc((100%-3rem)/4)]" : "lg:w-[31%] xl:w-[24%]"
            }`}
          >
            <Image
              src={photo.src}
              alt=""
              fill
              sizes="(min-width: 1280px) 24vw, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, 80vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              style={photo.position ? { objectPosition: photo.position } : undefined}
            />
          </button>
        ))}
      </div>
      <dialog
        ref={dialogRef}
        aria-label={`Fotos: ${label}`}
        onClose={() => lenis?.start()}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
        className="m-auto w-[min(94vw,1200px)] max-w-none overflow-visible bg-transparent p-0 text-white backdrop:bg-navy/90 backdrop:backdrop-blur-sm"
      >
        <figure>
          <Image src={current.src} alt={current.alt} sizes="94vw" className="mx-auto h-auto max-h-[76vh] w-auto rounded-2xl object-contain" />
          <figcaption className="mt-4 flex items-center justify-between gap-4 px-1 text-[15px] text-white/80">
            <span>{current.alt}</span>
            <span className="shrink-0 tabular-nums">
              {index + 1} / {photos.length}
            </span>
          </figcaption>
        </figure>
        <div className="mt-5 flex justify-center gap-2">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Foto anterior"
            className="grid size-12 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d={arrow} />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="rounded-full bg-white px-6 text-[15px] font-semibold text-navy transition-colors hover:bg-mist"
          >
            Cerrar
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Foto siguiente"
            className="grid size-12 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
          >
            <svg viewBox="0 0 24 24" className="size-5 rotate-180" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d={arrow} />
            </svg>
          </button>
        </div>
      </dialog>
    </div>
  );
}
