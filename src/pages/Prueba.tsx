export function Prueba() {
  return (
    <div className="min-h-screen bg-[#F5F5F5] text-slate-900">
      {/* NAVBAR */}
      <header className="w-full border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-emerald-600" />
            <span className="text-xl font-semibold tracking-tight">INWOOD</span>
          </div>

          {/* Nav links */}
          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <button className="hover:text-slate-900">Home</button>
            <button className="hover:text-slate-900">Shop</button>
            <button className="hover:text-slate-900">About</button>
            <button className="hover:text-slate-900">Contact</button>
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-4">
            <button className="hidden text-sm font-medium text-slate-600 hover:text-slate-900 md:inline">
              Sign in
            </button>
            <button className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800">
              Sign up
            </button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <main className="mx-auto max-w-6xl px-4 pb-20 pt-10 md:pt-16">
        <section className="grid gap-10 md:grid-cols-[1.1fr,1fr] md:items-center">
          {/* Left: text */}
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600">
              New collection
            </p>
            <h1 className="mb-4 text-4xl font-semibold leading-tight tracking-tight text-slate-900 md:text-5xl">
              Modern wooden furniture for your{' '}
              <span className="underline decoration-emerald-500 decoration-4 underline-offset-4">
                cozy home
              </span>
            </h1>
            <p className="mb-6 max-w-xl text-sm text-slate-600 md:text-base">
              Discover handcrafted pieces made from sustainable wood, designed
              to bring warmth, comfort, and style into every room.
            </p>

            {/* CTA */}
            <div className="mb-6 flex flex-wrap items-center gap-4">
              <button className="rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700">
                Shop now
              </button>
              <button className="flex items-center gap-2 text-sm font-medium text-slate-800 hover:text-slate-900">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-300">
                  ▶
                </span>
                Watch video
              </button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 text-sm text-slate-700">
              <div>
                <p className="text-2xl font-semibold text-slate-900">4.9</p>
                <p className="text-xs text-slate-500">Customer rating</p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-slate-900">2k+</p>
                <p className="text-xs text-slate-500">Products sold</p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-slate-900">120+</p>
                <p className="text-xs text-slate-500">Designs available</p>
              </div>
            </div>
          </div>

          {/* Right: hero card */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-3xl bg-white shadow-lg">
              <div className="h-64 bg-gradient-to-tr from-amber-900 via-amber-700 to-amber-500 md:h-80">
                {/* Fake product image placeholder */}
                <div className="flex h-full items-end justify-center pb-6">
                  <div className="h-40 w-64 rounded-3xl bg-[#D9B38C] shadow-2xl md:h-48 md:w-80" />
                </div>
              </div>

              <div className="space-y-3 px-6 py-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      INWOOD Lounge Chair
                    </p>
                    <p className="text-xs text-slate-500">
                      Solid oak • Natural finish
                    </p>
                  </div>
                  <p className="text-base font-semibold text-slate-900">$249</p>
                </div>

                {/* Rating + tag */}
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1 text-amber-500">
                    <span>★</span>
                    <span className="font-medium text-slate-800">4.8</span>
                    <span className="text-slate-400">(320 reviews)</span>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-medium text-emerald-700">
                    Best seller
                  </span>
                </div>

                {/* Color options */}
                <div className="mt-2 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-slate-500">
                      Colors
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button className="h-5 w-5 rounded-full border-2 border-slate-900 bg-[#D9B38C]" />
                      <button className="h-5 w-5 rounded-full bg-[#8B5A2B]" />
                      <button className="h-5 w-5 rounded-full bg-[#2F3A3C]" />
                    </div>
                  </div>
                  <button className="rounded-full bg-slate-900 px-4 py-1.5 text-xs font-medium text-white hover:bg-slate-800">
                    Add to cart
                  </button>
                </div>
              </div>
            </div>

            {/* Floating small card */}
            <div className="absolute -left-4 -bottom-6 w-40 rounded-2xl bg-white p-3 text-xs shadow-lg md:-left-10">
              <p className="mb-1 font-semibold text-slate-900">Free shipping</p>
              <p className="text-[11px] text-slate-500">
                On all orders over $150. Delivered in 3–5 business days.
              </p>
            </div>
          </div>
        </section>

        {/* FEATURED CATEGORIES */}
        <section className="mt-16">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">
              Explore categories
            </h2>
            <button className="text-xs font-medium text-slate-600 hover:text-slate-900">
              View all
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <div className="mb-4 h-32 rounded-xl bg-gradient-to-tr from-slate-900 to-slate-700" />
              <p className="text-sm font-semibold text-slate-900">
                Living room
              </p>
              <p className="text-xs text-slate-500">
                Sofas, coffee tables, TV stands and more.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <div className="mb-4 h-32 rounded-xl bg-gradient-to-tr from-amber-700 to-amber-400" />
              <p className="text-sm font-semibold text-slate-900">Bedroom</p>
              <p className="text-xs text-slate-500">
                Beds, nightstands, wardrobes and storage.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <div className="mb-4 h-32 rounded-xl bg-gradient-to-tr from-emerald-700 to-emerald-400" />
              <p className="text-sm font-semibold text-slate-900">Workspace</p>
              <p className="text-xs text-slate-500">
                Desks, chairs and shelves for productivity.
              </p>
            </div>
          </div>
        </section>

        {/* BENEFITS */}
        <section className="mt-16 grid gap-6 rounded-3xl bg-white p-6 shadow-sm md:grid-cols-3">
          <div>
            <p className="mb-1 text-sm font-semibold text-slate-900">
              Sustainable materials
            </p>
            <p className="text-xs text-slate-500">
              All wood is sourced from certified forests with responsible
              harvesting.
            </p>
          </div>
          <div>
            <p className="mb-1 text-sm font-semibold text-slate-900">
              10-year warranty
            </p>
            <p className="text-xs text-slate-500">
              Built to last with premium craftsmanship and durable finishes.
            </p>
          </div>
          <div>
            <p className="mb-1 text-sm font-semibold text-slate-900">
              Easy assembly
            </p>
            <p className="text-xs text-slate-500">
              Clear instructions and minimal tools required for setup.
            </p>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 text-xs text-slate-500 md:flex-row">
          <p>© {new Date().getFullYear()} INWOOD. All rights reserved.</p>
          <div className="flex gap-4">
            <button className="hover:text-slate-800">Privacy policy</button>
            <button className="hover:text-slate-800">Terms</button>
            <button className="hover:text-slate-800">Support</button>
          </div>
        </div>
      </footer>
    </div>
  );
}