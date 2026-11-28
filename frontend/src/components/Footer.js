
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-[#070707] border-t border-white/10">
      <div className="section-container py-12 flex flex-col sm:flex-row justify-between gap-8">
        <div>
          <h2 className="font-display text-2xl font-bold">
            FOOD<span className="text-red-500">HUB</span>
          </h2>
          <p className="text-gray-500 text-sm mt-3">
            Good food. Great memories.
          </p>
        </div>

        <div className="flex flex-col gap-3 text-sm text-gray-400">
          <Link to="/" className="hover:text-white">Home</Link>
          <a href="/#restaurants" className="hover:text-white">Restaurants</a>
          <Link to="/track-order" className="hover:text-white">Track Order</Link>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-xs text-gray-600">
        © {new Date().getFullYear()} FoodHub. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
