// Ambient Midnight AI Studio backdrop: architectural grid and soft indigo/cyan light fields.
export default function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="bg-studio-grid absolute inset-0 opacity-65 dark:opacity-50" />
      <div className="absolute -top-48 left-[6%] h-[36rem] w-[36rem] rounded-full bg-cool/15 blur-[120px] dark:bg-cool/14" />
      <div className="absolute -top-24 right-[-6rem] h-[34rem] w-[34rem] rounded-full bg-accent/15 blur-[120px] dark:bg-accent/18" />
      <div className="absolute bottom-[-14rem] left-1/3 h-[28rem] w-[28rem] rounded-full bg-accent/8 blur-[120px] dark:bg-accent/10" />
    </div>
  );
}
