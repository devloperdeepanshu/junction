
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Loader2 } from "lucide-react";

import { useCart } from "../context/CartContext";
import api from "../services/api";
import { formatPrice } from "../utils/menuHelpers";

function Checkout() {
  const navigate = useNavigate();

  const { cart, subtotal, clearCart } = useCart();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    orderType: "delivery",
    tableNumber: "",
    deliveryAddress: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [placedOrder, setPlacedOrder] = useState(null);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm(function (previous) {
      return {
        ...previous,
        [name]: value,
      };
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!cart.items.length) {
      setError("Your cart is empty.");
      return;
    }

    if (form.name.trim().length < 2) {
      setError("Please enter your name.");
      return;
    }

    const phone = form.phone.replace(/\s+/g, "");

    if (!/^\+?[0-9]{10,15}$/.test(phone)) {
      setError("Please enter a valid phone number.");
      return;
    }

    if (
      form.orderType === "dine-in" &&
      !form.tableNumber.trim()
    ) {
      setError("Please enter your table number.");
      return;
    }

    if (
      form.orderType === "delivery" &&
      form.deliveryAddress.trim().length < 10
    ) {
      setError("Please enter your complete delivery address.");
      return;
    }

    const orderData = {
      brandId: cart.brandId,

      customer: {
        name: form.name.trim(),
        phone,
      },

      orderType: form.orderType,

      tableNumber:
        form.orderType === "dine-in"
          ? form.tableNumber.trim()
          : undefined,

      deliveryAddress:
        form.orderType === "delivery"
          ? form.deliveryAddress.trim()
          : undefined,

      items: cart.items.map(function (item) {
        return {
          itemId: item.itemId,
          variant: item.variant,
          quantity: item.quantity,
        };
      }),

      paymentMethod: "cash",
    };

    try {
      setLoading(true);

      const response = await api.post("/orders", orderData);

      if (!response.data.success || !response.data.order) {
        throw new Error(
          response.data.message || "Unable to place order."
        );
      }

      setPlacedOrder(response.data.order);
      clearCart();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  if (placedOrder) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-black px-5 py-12 text-white">
        <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-neutral-900 p-7 text-center">

          <CheckCircle2
            size={65}
            className="mx-auto text-green-500"
          />

          <p className="mt-6 text-xs font-bold tracking-[0.25em] text-green-400">
            ORDER CONFIRMED
          </p>

          <h1 className="mt-3 text-3xl font-black">
            Thank You!
          </h1>

          <p className="mt-2 text-sm text-neutral-400">
            Your order has been received successfully.
          </p>

          <div className="mt-7 rounded-2xl border border-white/10 bg-black p-5 text-left">
            <div className="flex justify-between gap-4">
              <span className="text-sm text-neutral-500">
                Order Number
              </span>
              <span className="font-bold">
                {placedOrder.orderNumber}
              </span>
            </div>

            <div className="mt-4 flex justify-between gap-4">
              <span className="text-sm text-neutral-500">
                Restaurant
              </span>
              <span className="font-semibold">
                {placedOrder.brandId === "chaap-junction"
                  ? "Chaap Junction"
                  : "Dosa Junction"}
              </span>
            </div>

            <div className="mt-4 flex justify-between gap-4">
              <span className="text-sm text-neutral-500">
                Total Amount
              </span>
              <span className="font-bold text-green-400">
                {formatPrice(placedOrder.totalAmount)}
              </span>
            </div>

            <div className="mt-4 flex justify-between gap-4">
              <span className="text-sm text-neutral-500">
                Payment
              </span>
              <span className="font-semibold">Cash</span>
            </div>

            <div className="mt-4 flex justify-between gap-4">
              <span className="text-sm text-neutral-500">
                Order Status
              </span>
              <span className="font-semibold text-yellow-400">
                Pending
              </span>
            </div>
          </div>

          <p className="mt-5 text-xs text-neutral-500">
            Keep your order number safe for tracking your order.
          </p>

          <button
            type="button"
            onClick={function () {
              navigate("/");
            }}
            className="mt-7 w-full rounded-xl bg-red-600 py-4 font-bold hover:bg-red-500"
          >
            Back to Home
          </button>
        </div>
      </main>
    );
  }

  if (!cart.items.length) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-black px-5 text-white">
        <div className="text-center">
          <h1 className="text-2xl font-black">
            Your cart is empty
          </h1>

          <Link
            to="/"
            className="mt-5 inline-block rounded-xl bg-red-600 px-6 py-3 font-bold"
          >
            Browse Menus
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black px-4 py-10 text-white">
      <div className="mx-auto max-w-5xl">

        <Link
          to="/cart"
          className="mb-7 inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-white"
        >
          <ArrowLeft size={17} />
          Back to Cart
        </Link>

        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">

          <section>
            <p className="text-xs font-bold tracking-[0.2em] text-red-400">
              FINAL STEP
            </p>

            <h1 className="mt-2 text-4xl font-black">
              Checkout
            </h1>

            <p className="mt-2 text-sm text-neutral-500">
              Complete your details to place your order.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-8 space-y-6"
            >
              <div className="rounded-2xl border border-white/10 bg-neutral-900 p-5">
                <h2 className="mb-5 text-lg font-bold">
                  Customer Details
                </h2>

                <label className="mb-2 block text-sm text-neutral-400">
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  maxLength={80}
                  className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 outline-none focus:border-red-500"
                />

                <label className="mb-2 mt-5 block text-sm text-neutral-400">
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  required
                  maxLength={16}
                  className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 outline-none focus:border-red-500"
                />
              </div>

              <div className="rounded-2xl border border-white/10 bg-neutral-900 p-5">
                <h2 className="mb-5 text-lg font-bold">
                  Order Type
                </h2>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={function () {
                      setForm(function (previous) {
                        return { ...previous, orderType: "delivery" };
                      });
                    }}
                    className={`rounded-xl border p-4 text-sm font-bold ${
                      form.orderType === "delivery"
                        ? "border-red-500 bg-red-500/10 text-red-400"
                        : "border-white/10 text-neutral-400"
                    }`}
                  >
                    Home Delivery
                  </button>

                  <button
                    type="button"
                    onClick={function () {
                      setForm(function (previous) {
                        return { ...previous, orderType: "dine-in" };
                      });
                    }}
                    className={`rounded-xl border p-4 text-sm font-bold ${
                      form.orderType === "dine-in"
                        ? "border-red-500 bg-red-500/10 text-red-400"
                        : "border-white/10 text-neutral-400"
                    }`}
                  >
                    Dine In
                  </button>
                </div>

                {form.orderType === "delivery" ? (
                  <>
                    <label className="mb-2 mt-5 block text-sm text-neutral-400">
                      Delivery Address
                    </label>

                    <textarea
                      name="deliveryAddress"
                      value={form.deliveryAddress}
                      onChange={handleChange}
                      placeholder="House number, street, area, city..."
                      rows={4}
                      maxLength={500}
                      required
                      className="w-full resize-none rounded-xl border border-white/10 bg-black px-4 py-3 outline-none focus:border-red-500"
                    />
                  </>
                ) : (
                  <>
                    <label className="mb-2 mt-5 block text-sm text-neutral-400">
                      Table Number
                    </label>

                    <input
                      type="text"
                      name="tableNumber"
                      value={form.tableNumber}
                      onChange={handleChange}
                      placeholder="Enter table number"
                      required
                      className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 outline-none focus:border-red-500"
                    />
                  </>
                )}
              </div>

              <div className="rounded-2xl border border-white/10 bg-neutral-900 p-5">
                <h2 className="text-lg font-bold">
                  Payment Method
                </h2>

                <div className="mt-4 rounded-xl border border-red-500 bg-red-500/10 p-4">
                  <p className="font-bold">Cash Payment</p>
                  <p className="mt-1 text-xs text-neutral-400">
                    Pay cash when your order is delivered or at the restaurant.
                  </p>
                </div>
              </div>

              {error && (
                <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 py-4 font-bold hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin" size={19} />
                    Placing Order...
                  </>
                ) : (
                  `Place Order • ${formatPrice(subtotal)}`
                )}
              </button>
            </form>
          </section>

          <aside className="h-fit rounded-2xl border border-white/10 bg-neutral-900 p-5 lg:sticky lg:top-24">
            <h2 className="text-lg font-bold">
              Order Summary
            </h2>

            <p className="mt-2 text-sm text-neutral-500">
              {cart.brandName}
            </p>

            <div className="mt-5 space-y-4">
              {cart.items.map(function (item) {
                return (
                  <div
                    key={`${item.itemId}-${item.variant}`}
                    className="flex justify-between gap-3 text-sm"
                  >
                    <div>
                      <p className="font-semibold">{item.name}</p>
                      <p className="mt-1 text-xs text-neutral-500">
                        {item.variantLabel} × {item.quantity}
                      </p>
                    </div>

                    <span className="font-semibold">
                      {formatPrice(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="my-5 border-t border-white/10" />

            <div className="flex justify-between font-bold">
              <span>Total</span>
              <span>{formatPrice(subtotal)}</span>
            </div>

            <p className="mt-4 text-xs text-neutral-500">
              Final amount is calculated and verified by the server.
            </p>
          </aside>

        </div>
      </div>
    </main>
  );
}

export default Checkout;
