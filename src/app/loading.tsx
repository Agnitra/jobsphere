export default function Loading() {
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-7xl items-center justify-center px-4">
      <div className="flex items-center gap-3 rounded-2xl border border-border bg-background/70 px-6 py-4 text-muted-foreground">
        <div className="h-3 w-3 animate-pulse rounded-full bg-violet-400" />
        Loading Jobsphere...
      </div>
    </div>
  );
}
