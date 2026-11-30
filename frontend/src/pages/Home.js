
import { Link } from "react-router-dom";
import { ArrowRight, Utensils, Leaf } from "lucide-react";

import { CHAAP_JUNCTION_DATA } from "../data/chaapData";
import { DOSA_JUNCTION_DATA } from "../data/dosaData";

function Home() {
  const brands = [
    {
      data: CHAAP_JUNCTION_DATA,
      path: "/menu/chaap-junction",
      number: "01",
      description: "Signature chaap, tandoori starters, rich gravies and North Indian favourites.",
    },
    {
      data: DOSA_JUNCTION_DATA,
      path: "/menu/dosa-junction",
      number: "02",
      description: "Crispy dosas, South Indian classics, uttappam and quick bites.",
    },
  ];

  return (
    <main className="min-h-screen bg-black text-white">
      <nav className="border-b border-white/10 px-5 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div>
            <h1 className="text-xl font-black tracking-tight">
              FOOD<span className="text-red-500"> JUNCTION</span>
            </h1>
            <p className="mt-1 text-[10px] tracking-[0.25em] text-neutral-500">
              GOOD FOOD. GOOD MOOD.
            </p>
          </div>

          <Link
            to="/cart"
            className="rounded-xl border border-white/10 px-4 py-2 text-sm text-neutral-300 hover:bg-white/5"
          >
            My Cart
          </Link>
        </div>
      </nav>

      <section className="mx-auto max-w-7xl px-5 pb-20 pt-20">
        <div className="mb-14 max-w-3xl">
          <p className="mb-4 text-xs font-bold tracking-[0.35em] text-red-400">
            WELCOME TO OUR KITCHEN
          </p>

          <h2 className="text-5xl font-black leading-tight sm:text-7xl">
            What are you
            <br />
            <span className="text-neutral-500">craving today?</span>
          </h2>

          <p className="mt-6 max-w-xl text-base leading-7 text-neutral-400">
            Choose your favourite kitchen and explore our freshly prepared
            vegetarian menu.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {brands.map(function (brand) {
            const data = brand.data;
            const isChaap = data.id === "chaap-junction";

            return (
              <Link
                key={data.id}
                to={brand.path}
                className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br ${data.theme.bgGradient} p-7 transition duration-300 hover:-translate-y-1 hover:border-white/30 sm:p-10`}
              >
                <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full bg-white/5 blur-3xl transition group-hover:bg-white/10" />

                <div className="relative">
                  <div className="mb-14 flex items-center justify-between">
                    <span className="text-xs font-bold tracking-[0.3em] text-neutral-500">
                      KITCHEN {brand.number}
                    </span>

                    <Utensils className={data.theme.primary} size={24} />
                  </div>

                  <p className={`mb-3 text-xs font-bold tracking-[0.2em] ${data.theme.primary}`}>
                    {data.brandTitle}
                  </p>

                  <h3 className="text-4xl font-black sm:text-5xl">
                    {data.name}
                  </h3>

                  {isChaap && (
                    <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1.5 text-green-400">
                      <Leaf size={13} />
                      <span className="text-[10px] font-bold tracking-[0.2em]">
                        PURE VEG
                      </span>
                    </div>
                  )}

                  <p className="mt-4 max-w-sm text-sm leading-6 text-neutral-400">
                    {brand.description}
                  </p>

                  <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">
                    <span className="text-sm text-neutral-400">
                      {data.items.length} menu items
                    </span>

                    <span className={`flex items-center gap-2 text-sm font-bold ${data.theme.primary}`}>
                      Explore Menu
                      <ArrowRight
                        size={18}
                        className="transition group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-7 text-center text-xs text-neutral-500">
        © {new Date().getFullYear()} Food Junction. All rights reserved.
      </footer>
    </main>
  );
}

export default Home;