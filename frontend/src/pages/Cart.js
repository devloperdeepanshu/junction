
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Minus, Plus, Trash2 } from "lucide-react";

import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/menuHelpers";

function Cart() {
  const navigate = useNavigate();

  const {
    cart,
    totalItems,
    subtotal,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  if (!cart.items.length) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-black px-5 text-white">
        <div className="text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/5 text-2xl">
            🛒
          </div>

          <h1 className="text-3xl font-black">Your cart is empty</h1>

          <p className="mt-3 text-sm text-neutral-500">
            Add something delicious from our menu.
          </p>

          <Link
            to="/"
            className="mt-7 inline-block rounded-xl bg-red-600 px-6 py-3 font-bold text-white hover:bg-red-500"
          >
            Browse Menus
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black px-4 py-8 text-white">
      <div className="mx-auto max-w-4xl">
        <Link
          to={`/menu/${cart.brandId}`}
          className="mb-8 inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-white"
        >
          <ArrowLeft size={17} />
          Continue Shopping
        </Link>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-red-400">
              YOUR ORDER
            </p>

            <h1 className="mt-2 text-4xl font-black">My Cart</h1>

            <p className="mt-2 text-sm text-neutral-500">
              Ordering from {cart.brandName}
            </p>
          </div>

          <button
            type="button"
            onClick={clearCart}
            className="flex items-center gap-2 text-sm text-red-400 hover:text-red-300"
          >
            <Trash2 size={16} />
            Clear Cart
          </button>
        </div>

        <div className="mt-8 space-y-3">
          {cart.items.map(function (item) {
            return (
              <div
                key={`${item.itemId}-${item.variant}`}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-neutral-900 p-4"
              >
                <div className="min-w-0 flex-1">
                  <h3 className="font-bold">{item.name}</h3>

                  <p className="mt-1 text-xs text-neutral-500">
                    {item.variantLabel}
                  </p>

                  <p className="mt-2 text-sm font-semibold text-neutral-300">
                    {formatPrice(item.unitPrice)} each
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={function () {
                      updateQuantity(
                        item.itemId,
                        item.variant,
                        item.quantity - 1
                      );
                    }}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 hover:bg-white/10"
                  >
                    <Minus size={14} />
                  </button>

                  <span className="w-5 text-center font-bold">
                    {item.quantity}
                  </span>

                  <button
                    type="button"
                    onClick={function () {
                      updateQuantity(
                        item.itemId,
                        item.variant,
                        item.quantity + 1
                      );
                    }}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 hover:bg-white/10"
                  >
                    <Plus size={14} />
                  </button>
                </div>

                <div className="w-20 text-right font-bold">
                  {formatPrice(item.unitPrice * item.quantity)}
                </div>

                <button
                  type="button"
                  onClick={function () {
                    removeFromCart(item.itemId, item.variant);
                  }}
                  className="text-neutral-500 hover:text-red-400"
                  aria-label={`Remove ${item.name}`}
                >
                  <Trash2 size={17} />
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-8 rounded-2xl border border-white/10 bg-neutral-900 p-5">
          <div className="flex justify-between text-sm text-neutral-400">
            <span>Total items</span>
            <span>{totalItems}</span>
          </div>

          <div className="mt-4 flex justify-between text-sm text-neutral-400">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>

          <div className="my-5 border-t border-white/10" />

          <div className="flex justify-between text-xl font-black">
            <span>Total</span>
            <span>{formatPrice(subtotal)}</span>
          </div>

          <button
            type="button"
            onClick={function () {
              navigate("/checkout");
            }}
            className="mt-6 w-full rounded-xl bg-red-600 py-4 font-bold text-white hover:bg-red-500"
          >
            Proceed to Checkout
          </button>

          <p className="mt-3 text-center text-xs text-neutral-500">
            Final delivery charges, if applicable, will be confirmed at checkout.
          </p>
        </div>
      </div>
    </main>
  );
}

export default Cart;
