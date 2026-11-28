
import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Search, ShoppingBag, ArrowLeft } from "lucide-react";

import { CHAAP_JUNCTION_DATA } from "../data/chaapData";
import { DOSA_JUNCTION_DATA } from "../data/dosaData";

import { useCart } from "../context/CartContext";
import MenuItemCard from "../components/MenuItemCard";

import {
  getCategoryItems,
} from "../utils/menuHelpers";

const MENUS = {
  "chaap-junction": CHAAP_JUNCTION_DATA,
  "dosa-junction": DOSA_JUNCTION_DATA,
};

function Menu() {
  const { brandId } = useParams();

  const brand = MENUS[brandId];

  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");

  const { cart, totalItems, addToCart, subtotal } = useCart();

  const items = useMemo(function () {
    if (!brand) return [];

    return getCategoryItems(brand, activeCategory, search);
  }, [brand, activeCategory, search]);

  if (!brand) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black text-white">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Restaurant not found</h1>
          <Link to="/" className="mt-4 inline-block text-red-400">
            Go Home
          </Link>
        </div>
      </div>
    );
  }

  const hasDifferentBrand =
    cart.brandId && cart.brandId !== brand.id;

  function handleAdd(selectedBrand, item, variant) {
    if (hasDifferentBrand) {
      window.alert(
        `Your cart contains ${cart.brandName} items. Clear your cart before ordering from ${brand.name}.`
      );
      return;
    }

    addToCart(selectedBrand, item, variant);
  }

  return (
    <main className={`min-h-screen bg-gradient-to-b ${brand.theme.bgGradient} text-white`}>
      <header className="border-b border-white/10 px-4 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-sm text-neutral-400 hover:text-white">
            <ArrowLeft size={17} />
            Back
          </Link>

          <Link to="/cart" className="relative flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2">
            <ShoppingBag size={18} />
            <span className="text-sm font-semibold">Cart</span>
            <span className="rounded-full bg-red-600 px-2 py-0.5 text-xs">
              {totalItems}
            </span>
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-4 pb-10 pt-10">
        <div className="mb-10">
          <p className={`mb-3 text-xs font-bold tracking-[0.3em] ${brand.theme.primary}`}>
            {brand.brandTitle}
          </p>

          <h1 className="text-4xl font-black tracking-tight sm:text-6xl">
            {brand.name}
          </h1>

          <p className="mt-3 text-sm text-neutral-400 sm:text-base">
            {brand.tagline}
          </p>

          <div className="mt-5 flex flex-wrap gap-3 text-xs text-neutral-400">
            <span className="rounded-full border border-white/10 px-3 py-2">
              {brand.items.length} Menu Items
            </span>
            <span className="rounded-full border border-white/10 px-3 py-2">
              Pure Vegetarian
            </span>
          </div>
        </div>

        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" size={19} />

            <input
              type="search"
              value={search}
              onChange={function (event) {
                setSearch(event.target.value);
              }}
              placeholder={`Search ${brand.name} menu...`}
              className="w-full rounded-xl border border-white/10 bg-neutral-900 py-4 pl-12 pr-4 text-sm text-white outline-none placeholder:text-neutral-500 focus:border-white/30"
            />
          </div>
        </div>

        <div className="mb-8 flex gap-2 overflow-x-auto pb-3">
          {brand.categories.map(function (category) {
            return (
              <button
                key={category.id}
                type="button"
                onClick={function () {
                  setActiveCategory(category.id);
                }}
                className={`shrink-0 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  activeCategory === category.id
                    ? brand.theme.pillActive
                    : "border border-white/10 bg-white/5 text-neutral-400 hover:text-white"
                }`}
              >
                {category.name}
              </button>
            );
          })}
        </div>

        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-bold">
            {brand.categories.find(function (category) {
              return category.id === activeCategory;
            })?.name || "Menu"}
          </h2>

          <span className="text-xs text-neutral-500">
            {items.length} items
          </span>
        </div>

        {items.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map(function (item) {
              return (
                <MenuItemCard
                  key={item.id}
                  item={item}
                  brand={brand}
                  onAdd={handleAdd}
                />
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-white/10 bg-white/5 py-16 text-center">
            <p className="text-lg font-semibold">No items found</p>
            <p className="mt-2 text-sm text-neutral-500">
              Try another search or category.
            </p>
          </div>
        )}
      </section>

      {totalItems > 0 && (
        <div className="fixed bottom-4 left-4 right-4 z-40 mx-auto max-w-xl">
          <Link
            to="/cart"
            className="flex items-center justify-between rounded-2xl bg-white px-5 py-4 text-black shadow-2xl"
          >
            <div>
              <p className="text-sm font-bold">
                {totalItems} items added
              </p>
              <p className="text-xs text-neutral-500">
                {cart.brandName}
              </p>
            </div>

            <div className="text-right">
              <p className="font-black">₹{subtotal}</p>
              <p className="text-xs font-semibold">View Cart →</p>
            </div>
          </Link>
        </div>
      )}
    </main>
  );
}

export default Menu;
