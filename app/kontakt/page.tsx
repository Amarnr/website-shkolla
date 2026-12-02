
import Link from "next/link";

export default function Kontakt() {
  return (
    <main className="min-h-screen bg-[#222222] text-white">
      {/* NAVBAR */}
      <header className="border-b border-white/10 px-6 py-5 md:px-16">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5">
          <Link href="/" className="text-2xl font-black italic">
            AUTO SERVIC <span className="text-[#639FAB]">DAFI</span>
          </Link>

          <nav className="flex flex-wrap gap-6 text-sm">
            <Link href="/" className="hover:text-[#639FAB]">
              Home
            </Link>
            <Link href="/rreth-nesh" className="hover:text-[#639FAB]">
              Rreth Nesh
            </Link>
            <Link href="/galeria" className="hover:text-[#639FAB]">
              Galeria
            </Link>
            <Link href="/kontakt" className="text-[#639FAB]">
              Kontakt
            </Link>
          </nav>
        </div>
      </header>

      {/* CONTACT HERO */}
      <section className="px-6 py-20 md:px-16">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 font-semibold tracking-[0.2em] text-[#639FAB]">
            AUTO SERVIC DAFI · GOSTIVAR
          </p>

          <h1 className="max-w-3xl text-4xl font-black leading-tight md:text-6xl">
            Jemi këtu për
            <span className="text-[#639FAB]"> t'ju ndihmuar.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-400">
            Keni probleme me sistemin elektrik të automjetit tuaj?
            Na kontaktoni për diagnostikim, riparim dhe mirëmbajtje
            profesionale.
          </p>
        </div>
      </section>

      {/* CONTACT CARDS */}
      <section className="px-6 pb-20 md:px-16">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          {/* LOCATION */}
          <div className="rounded-xl border border-white/10 bg-[#292929] p-8 transition hover:border-[#639FAB]/60">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-lg bg-[#639FAB]/15 text-2xl text-[#639FAB]">
              📍
            </div>

            <h2 className="text-xl font-bold">Lokacioni</h2>

            <p className="mt-3 leading-7 text-gray-400">
              Gostivar, Maqedonia e Veriut
            </p>

            <a
              href="https://www.google.com/maps?q=41.795472,20.898972"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block font-semibold text-[#639FAB] hover:underline"
            >
              Na gjeni në hartë →
            </a>
          </div>

          {/* PHONE */}
          <div className="rounded-xl border border-white/10 bg-[#292929] p-8 transition hover:border-[#639FAB]/60">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-lg bg-[#639FAB]/15 text-2xl text-[#639FAB]">
              ☎
            </div>

            <h2 className="text-xl font-bold">Telefoni</h2>

            <p className="mt-3 leading-7 text-gray-400">
              Na kontaktoni për informacione rreth shërbimeve tona.
            </p>

            <a
              href="tel:+38978376777"
              className="mt-6 inline-block font-semibold text-[#639FAB] hover:underline"
            >
              +389 078 376 777
            </a>
          </div>

          {/* WORKING HOURS */}
          <div className="rounded-xl border border-white/10 bg-[#292929] p-8 transition hover:border-[#639FAB]/60">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-lg bg-[#639FAB]/15 text-2xl text-[#639FAB]">
              ◷
            </div>

            <h2 className="text-xl font-bold">Orari i punës</h2>

            <p className="mt-3 leading-7 text-gray-400">
              09:00–18:00
            </p>

            <p className="mt-6 font-semibold text-[#639FAB]">
              Ju mirëpresim!
            </p>
          </div>
        </div>
      </section>

      {/* MAP SECTION */}
      <section className="bg-[#292929] px-6 py-20 md:px-16">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-4 font-semibold tracking-widest text-[#639FAB]">
              NA VIZITONI
            </p>

            <h2 className="text-3xl font-black md:text-4xl">
              Auto Servic Dafi
              <span className="block text-[#639FAB]">Gostivar</span>
            </h2>

            <p className="mt-6 max-w-xl leading-8 text-gray-400">
              Ju mirëpresim në servisin tonë për shërbime të
              sistemeve elektrike të automjeteve. Na vizitoni
              dhe ne do të kujdesemi për automjetin tuaj.
            </p>

            <a
              href="https://www.google.com/maps?q=41.795472,20.898972"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block rounded-md bg-[#639FAB] px-7 py-4 font-bold text-white transition hover:bg-[#1C5D99]"
            >
              Hap Google Maps
            </a>
          </div>

          {/* EXACT WORKSHOP PIN */}
          <div className="overflow-hidden rounded-xl border border-white/10">
            <iframe
              src="https://maps.google.com/maps?q=41.795472,20.898972&z=17&output=embed"
              width="100%"
              height="350"
              loading="lazy"
              className="border-0 grayscale"
              title="Lokacioni i Auto Servic Dafi"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-gray-500">
        © 2026 Auto Servic Dafi · Gostivar
      </footer>
    </main>
  );
}
