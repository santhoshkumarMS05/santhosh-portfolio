// Ambient page backdrop: a fading dot grid and two soft colour fields
// that give the glass surfaces something to blur.
export default function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="bg-dots absolute inset-0 opacity-70" />
      <div className="absolute -top-48 left-[4%] h-[34rem] w-[34rem] rounded-full bg-cool/10 blur-3xl" />
      <div className="absolute -top-32 right-[-8rem] h-[30rem] w-[30rem] rounded-full bg-accent/10 blur-3xl" />
    </div>
  );
}
