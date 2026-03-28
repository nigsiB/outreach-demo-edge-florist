import Image from "next/image";

const occasions = [
  "Birthday",
  "Sympathy",
  "Wedding",
  "New home",
  "Just because",
  "Corporate",
];

export default function Page() {
  return (
    <main>
      <header className="bg-[var(--leaf)] px-4 py-10 text-center text-white">
        <p className="text-xs tracking-[0.3em] text-white/70">CRANLEIGH · 01483 277177</p>
        <h1 className="font-serif mt-3 text-4xl sm:text-5xl">The Edge of the Florist</h1>
        <p className="mx-auto mt-4 max-w-lg text-sm text-white/75">
          Demo rebuild: occasion-first navigation inspired by the breadth of the current ecommerce tree — without cloning legacy
          ASP.NET chrome.
        </p>
        <a
          href="tel:+441483277177"
          className="mt-6 inline-block rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-[var(--leaf)]"
        >
          Call the shop
        </a>
      </header>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="font-serif text-2xl text-[var(--leaf)]">Shop by occasion</h2>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {occasions.map((o) => (
            <button
              key={o}
              type="button"
              className="rounded-2xl bg-white p-4 text-left text-sm font-semibold shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5"
            >
              {o}
              <span className="mt-1 block text-xs font-normal text-black/50">Browse demo</span>
            </button>
          ))}
        </div>
      </section>

      <section className="bg-[var(--petal)] px-4 py-12">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-square overflow-hidden rounded-3xl">
            <Image
              src="https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=1200&q=80"
              alt="Florist bouquet"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
          </div>
          <div>
            <h2 className="font-serif text-3xl text-[var(--leaf)]">Same-day &amp; local delivery</h2>
            <p className="mt-3 text-sm leading-relaxed text-black/65">
              Public site lists extensive ranges (roses, hat boxes, funerals, weddings). Here we foreground trust + speed — a
              different hierarchy than the cat groomer or cafe menu.
            </p>
            <p className="mt-4 text-sm">
              Email:{" "}
              <a className="font-semibold text-[var(--leaf)] underline" href="mailto:info@theedgeoftheflorist.com">
                info@theedgeoftheflorist.com
              </a>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
