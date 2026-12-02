"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { galleryCategories, galleryItems, type GalleryCategory } from "@/data/content";

type Filter = "All" | GalleryCategory;

export function GalleryGrid() {
  const [filter, setFilter] = useState<Filter>("All");
  const [active, setActive] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const items = filter === "All" ? galleryItems : galleryItems.filter((i) => i.category === filter);

  // Sync the native <dialog> with state.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (active !== null && !dialog.open) dialog.showModal();
    if (active === null && dialog.open) dialog.close();
  }, [active]);

  const step = useCallback(
    (dir: 1 | -1) => setActive((i) => (i === null ? i : (i + dir + items.length) % items.length)),
    [items.length],
  );

  function onKeyDown(e: KeyboardEvent<HTMLDialogElement>) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    }
  }

  const current = active !== null ? items[active] : null;
  const filters: Filter[] = ["All", ...galleryCategories];

  return (
    <div>
      <div role="group" aria-label="Filter gallery by category" className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`min-h-11 rounded-full border px-5 text-sm font-semibold transition ${
              filter === f ? "border-navy bg-navy text-white" : "border-line bg-white text-navy hover:border-navy"
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      <p role="status" aria-live="polite" className="mt-4 text-sm text-subtle">
        Showing {items.length} image{items.length === 1 ? "" : "s"}
        {filter === "All" ? "" : ` in ${filter}`}. Demo imagery.
      </p>

      <ul className="mt-6 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-haspopup="dialog"
              className="group relative block aspect-[4/3] w-full overflow-hidden rounded-3xl bg-sky text-left shadow-soft"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 480px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-navy/80 to-transparent p-4 pt-12 text-white">
                <span>
                  <span className="block text-xs font-bold uppercase tracking-wider text-mint">{item.category}</span>
                  <span className="block text-sm font-semibold">{item.caption}</span>
                </span>
                <Expand className="h-4 w-4 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                <span className="sr-only">Open larger view</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={current ? `Image viewer: ${current.caption}` : "Image viewer"}
        onClose={() => setActive(null)}
        onKeyDown={onKeyDown}
        onClick={(e) => e.target === dialogRef.current && setActive(null)}
        className="m-auto h-[min(92dvh,56rem)] w-[min(96vw,72rem)] overflow-hidden rounded-3xl bg-navy p-0 text-white"
      >
        {current && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between gap-4 px-5 py-4">
              <p className="text-sm">
                <span className="font-bold text-mint">{current.category}</span>
                <span className="mx-2 text-white/40" aria-hidden="true">
                  /
                </span>
                {current.caption}
                <span className="ml-3 text-white/60">
                  {(active ?? 0) + 1} of {items.length}
                </span>
              </p>
              <button
                type="button"
                autoFocus
                onClick={() => setActive(null)}
                aria-label="Close image viewer"
                className="rounded-full bg-white/10 p-3 hover:bg-white/20"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="relative min-h-0 flex-1">
              <Image key={current.id} src={current.src} alt={current.alt} fill sizes="96vw" className="object-contain" />
            </div>
            <div className="flex items-center justify-between gap-4 px-5 py-4">
              <button
                type="button"
                onClick={() => step(-1)}
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white/10 px-5 text-sm font-semibold hover:bg-white/20"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" /> Previous
              </button>
              <p className="hidden text-xs text-white/60 sm:block">Use ← → arrow keys to browse, Esc to close. Demo imagery.</p>
              <button
                type="button"
                onClick={() => step(1)}
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white/10 px-5 text-sm font-semibold hover:bg-white/20"
              >
                Next <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
