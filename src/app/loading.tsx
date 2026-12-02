export default function Loading() {
  return (
    <div role="status" aria-live="polite" className="flex min-h-[50vh] items-center justify-center">
      <span className="h-10 w-10 animate-spin rounded-full border-4 border-sky border-t-brand-dark" aria-hidden="true" />
      <span className="sr-only">Loading…</span>
    </div>
  );
}
