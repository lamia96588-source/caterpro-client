export function PageSkeleton() {
  return (
    <div role="status" aria-label="Loading" className="grid animate-pulse gap-7">
      <div className="h-9 w-56 rounded-lg bg-muted" />
      <div className="h-28 rounded-xl bg-muted" />
      <div className="h-72 rounded-xl bg-muted" />
    </div>
  );
}
