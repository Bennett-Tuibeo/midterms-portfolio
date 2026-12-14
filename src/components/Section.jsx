export default function Section({ id, title, children }) {
  return (
    <section id={id} className="mx-auto max-w-5xl px-4 py-4 md:py-5">
      <div className="rounded-3xl border border-brass/50 bg-bone/85 p-6 shadow-sm backdrop-blur-sm dark:bg-void/80 md:p-10">
        <h2 className="font-display text-2xl font-bold uppercase tracking-widest md:text-3xl">{title}</h2>
        <div className="mt-6">{children}</div>
      </div>
    </section>
  )
}
