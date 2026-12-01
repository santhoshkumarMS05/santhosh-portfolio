export function Container({ className = '', children }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Section({ id, title, intro, className = '', children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`border-t border-line py-20 sm:py-24 ${className}`}>
      <Container>
        <header className="mb-10 max-w-2xl sm:mb-12">
          <h2
            id={`${id}-title`}
            className="text-[2rem] font-semibold leading-[1.1] tracking-[-0.02em] text-balance sm:text-[2.6rem]"
          >
            {title}
          </h2>
          {intro && <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">{intro}</p>}
        </header>
        {children}
      </Container>
    </section>
  );
}
