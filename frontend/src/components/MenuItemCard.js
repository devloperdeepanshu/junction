
import { useState } from "react";
import { Plus } from "lucide-react";
import { getItemVariants, formatPrice } from "../utils/menuHelpers";

function MenuItemCard({ item, brand, onAdd }) {
  const variants = getItemVariants(item);

  const [selectedVariant, setSelectedVariant] = useState(
    variants[0]?.key || ""
  );

  const selected = variants.find(function (variant) {
    return variant.key === selectedVariant;
  });

  function handleAdd() {
    if (!selected) return;

    onAdd(brand, item, selected.key);
  }

  return (
    <article className="flex flex-col justify-between rounded-2xl border border-white/10 bg-neutral-900 p-4 transition duration-300 hover:border-white/25">
      <div>
        <div className="mb-3 flex items-start justify-between gap-2">
          <div>
            {item.isBestseller && (
              <span className="mb-2 inline-block rounded-full bg-amber-500/10 px-2 py-1 text-xs font-semibold text-amber-400">
                ★ Bestseller
              </span>
            )}

            <h3 className="text-base font-bold text-white">
              {item.name}
            </h3>
          </div>

          <span className="shrink-0 rounded-full border border-green-500/40 px-2 py-1 text-[10px] text-green-400">
            VEG
          </span>
        </div>

        <p className="text-sm leading-6 text-neutral-400">
          {item.description}
        </p>

        <div className="mt-3 flex flex-wrap gap-2">
          {item.tags?.map(function (tag) {
            return (
              <span
                key={tag}
                className="rounded-full bg-white/5 px-2 py-1 text-[10px] text-neutral-400"
              >
                {tag}
              </span>
            );
          })}
        </div>
      </div>

      <div className="mt-5 border-t border-white/10 pt-4">
        <div className="flex flex-wrap gap-2">
          {variants.map(function (variant) {
            return (
              <button
                key={variant.key}
                type="button"
                onClick={function () {
                  setSelectedVariant(variant.key);
                }}
                className={`rounded-lg border px-3 py-2 text-xs font-medium ${
                  selectedVariant === variant.key
                    ? `${brand.theme.accentBorder} ${brand.theme.primary} bg-white/5`
                    : "border-white/10 text-neutral-400"
                }`}
              >
                {variant.label}
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-neutral-500">Price</p>
            <p className="text-xl font-bold text-white">
              {selected ? formatPrice(selected.price) : "—"}
            </p>
          </div>

          <button
            type="button"
            disabled={!selected}
            onClick={handleAdd}
            className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-bold text-white transition ${brand.theme.accentBg}`}
          >
            <Plus size={17} />
            Add
          </button>
        </div>
      </div>
    </article>
  );
}

export default MenuItemCard;
