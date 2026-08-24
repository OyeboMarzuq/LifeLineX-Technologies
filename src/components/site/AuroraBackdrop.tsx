export function AuroraBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="animate-aurora absolute -top-1/3 left-1/4 size-[46rem] rounded-full bg-primary/25 blur-[140px]" />
      <div
        className="animate-aurora absolute top-1/3 -right-1/4 size-[38rem] rounded-full bg-accent/20 blur-[150px]"
        style={{ animationDelay: "-8s" }}
      />
      <div className="grid-lines absolute inset-0 opacity-40 [mask-image:radial-gradient(70%_60%_at_50%_40%,black,transparent)]" />
    </div>
  );
}
