import Counter from "@/components/Counter";

export default function Page() {
  return (
    <main className="container">
      <h1 className="title">Button Counter</h1>
      <p className="subtitle">Reusable, accessible counter with step control</p>

      <section className="grid">
        {/* Default counter */}
        <article className="card">
          <h2>Default Counter</h2>
          <Counter />
        </article>

        {/* Custom counter with props */}
        <article className="card">
          <h2>Custom Counter</h2>
          <Counter initialCount={5} initialStep={2} />
        </article>
      </section>
    </main>
  );
}