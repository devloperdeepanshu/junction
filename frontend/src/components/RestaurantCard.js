
import { Link } from "react-router-dom";
import { ArrowUpRight, Clock3, Utensils, Leaf } from "lucide-react";

function RestaurantCard({ restaurant }) {
  const isDosa = restaurant.id === "dosa-junction";

  return (
    <div className={`group relative overflow-hidden rounded-3xl border ${
      isDosa
        ? "border-emerald-500/20 hover:border-emerald-500/60"
        : "border-red-500/20 hover:border-red-500/60"
    } bg-[#111] transition-all duration-500 hover:-translate-y-2`}>

      <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 ${
        isDosa ? "bg-emerald-500/[0.04]" : "bg-red-500/[0.04]"
      }`} />

      <div className="relative p-7 sm:p-9">

        <div className="flex justify-between items-start">
          <div>
            <span className={`text-xs tracking-[3px] font-semibold ${
              isDosa ? "text-emerald-400" : "text-red-400"
            }`}>
              {isDosa ? "SOUTH INDIAN SPECIAL" : "NORTH INDIAN SPECIAL"}
            </span>

            {!isDosa && (
              <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-green-500/10 border border-green-500/30 px-3 py-1.5 text-green-400">
                <Leaf size={12} />
                <span className="text-[10px] font-bold tracking-widest">
                  PURE VEG
                </span>
              </div>
            )}
          </div>

          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
            isDosa ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400"
          }`}>
            <Utensils size={22} />
          </div>
        </div>

        <div className="mt-12">
          <h3 className="font-display text-3xl sm:text-4xl font-bold">
            {restaurant.name}
          </h3>

          <p className="text-gray-400 mt-3 text-sm leading-7 max-w-sm">
            {restaurant.tagline}
          </p>
        </div>

        <div className="flex items-center gap-5 mt-8 text-xs text-gray-400">
          <span className="flex items-center gap-2">
            <Clock3 size={15} /> Freshly prepared
          </span>

          <span className="flex items-center gap-2">
            <Utensils size={15} /> Pure Veg
          </span>
        </div>

        <Link
          to={`/menu/${restaurant.id}`}
          className={`relative mt-9 w-full flex items-center justify-between rounded-xl px-5 py-4 font-semibold text-sm transition ${
            isDosa
              ? "bg-emerald-500 hover:bg-emerald-400 text-black"
              : "bg-red-600 hover:bg-red-500 text-white"
          }`}
        >
          Explore Menu
          <ArrowUpRight size={19} />
        </Link>
      </div>
    </div>
  );
}

export default RestaurantCard;
