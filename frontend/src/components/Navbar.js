
import { Link } from "react-router-dom";
import { UtensilsCrossed, ShoppingBag, Menu, X } from "lucide-react";
import { useState } from "react";

function Navbar() {
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#090909]/90 backdrop-blur-xl border-b border-white/10">
      <div className="section-container h-20 flex items-center justify-between">

        <Link to="/" className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-red-600 flex items-center justify-center">
            <UtensilsCrossed size={22} />
          </div>

          <div>
            <h1 className="font-display font-bold text-xl tracking-wide">
              CHAAP<span className="text-red-500">JUNCTION</span>
            </h1>

            <div className="flex items-center gap-2 mt-1">
              <span className="text-[9px] text-gray-500 tracking-[2px]">
                TASTE THE DIFFERENCE
              </span>

              <span className="text-[8px] font-bold tracking-wider text-green-400 bg-green-500/10 border border-green-500/30 px-2 py-0.5 rounded-full">
                PURE VEG
              </span>
            </div>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm text-gray-300">
          <Link to="/" className="hover:text-red-400 transition">Home</Link>
          <a href="#restaurants" className="hover:text-red-400 transition">Restaurants</a>
          <Link to="/track-order" className="hover:text-red-400 transition">Track Order</Link>
        </div>

        <div className="flex items-center gap-3">
          <button className="hidden sm:flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2.5 rounded-full text-sm hover:bg-white/10 transition">
            <ShoppingBag size={16} />
            <span>My Cart</span>
          </button>

          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="md:hidden p-2 text-white"
          >
            {mobileMenu ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {mobileMenu && (
        <div className="md:hidden bg-[#111] border-t border-white/10 p-5 flex flex-col gap-5">
          <Link onClick={() => setMobileMenu(false)} to="/">Home</Link>
          <a onClick={() => setMobileMenu(false)} href="#restaurants">Restaurants</a>
          <Link onClick={() => setMobileMenu(false)} to="/track-order">Track Order</Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
