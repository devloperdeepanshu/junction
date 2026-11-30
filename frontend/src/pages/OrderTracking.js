
import React, { useState } from "react";
import {
  Search,
  Package,
  Clock,
  CheckCircle,
  ChefHat,
  Truck,
  MapPin,
  Receipt,
  XCircle,
  ChevronDown,
  ChevronUp,
  RefreshCw,
  History,
  ShoppingBag,
} from "lucide-react";

import { getCustomerOrders } from "../services/orderService";

function OrderTracking() {
  const [phone, setPhone] = useState("");
  const [currentOrders, setCurrentOrders] = useState([]);
  const [pastOrders, setPastOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState("");
  const [expandedOrder, setExpandedOrder] = useState(null);

  const statusSteps = [
    { id: "pending", label: "Order Placed", icon: Receipt },
    { id: "accepted", label: "Accepted", icon: CheckCircle },
    { id: "preparing", label: "Preparing", icon: ChefHat },
    { id: "ready", label: "Ready", icon: Package },
    { id: "out-for-delivery", label: "Out for Delivery", icon: Truck },
    { id: "delivered", label: "Delivered", icon: MapPin },
    { id: "completed", label: "Completed", icon: CheckCircle },
  ];

  async function searchOrders(e) {
    e.preventDefault();

    const cleanPhone = phone.replace(/\s+/g, "");

    if (!/^\+?[0-9]{10,15}$/.test(cleanPhone)) {
      setError("Please enter a valid mobile number.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSearched(false);
      setExpandedOrder(null);

      const data = await getCustomerOrders(cleanPhone);

      if (!data.success) {
        throw new Error(data.message || "Unable to fetch orders.");
      }

      setCurrentOrders(data.currentOrders || []);
      setPastOrders(data.pastOrders || []);
      setSearched(true);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  function getStatusColor(status) {
    if (["rejected", "cancelled"].includes(status)) {
      return "bg-red-500/10 text-red-400 border-red-500/20";
    }

    if (["delivered", "completed"].includes(status)) {
      return "bg-green-500/10 text-green-400 border-green-500/20";
    }

    return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20";
  }

  function getBrandName(brandId) {
    return brandId === "chaap-junction"
      ? "Chaap Junction"
      : "Dosa Junction";
  }

  function formatDate(date) {
    return new Date(date).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  function OrderCard({ order, isPast = false }) {
    const isExpanded = expandedOrder === order.orderNumber;
    const status = order.orderStatus;
    const currentIndex = statusSteps.findIndex(
      (step) => step.id === status
    );

    const isCancelled = ["cancelled", "rejected"].includes(status);

    return (
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-neutral-900">

        <div className="p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">

            <div>
              <p className="text-xs text-neutral-500">
                ORDER NUMBER
              </p>

              <h3 className="mt-1 text-lg font-bold">
                {order.orderNumber}
              </h3>

              <p className="mt-1 text-sm text-neutral-400">
                {getBrandName(order.brandId)}
              </p>
            </div>

            <span
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold capitalize ${getStatusColor(
                status
              )}`}
            >
              {status.replaceAll("-", " ")}
            </span>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-4 border-t border-white/10 pt-4">

            <div>
              <p className="text-xs text-neutral-500">
                Order Amount
              </p>

              <p className="mt-1 text-lg font-bold">
                ₹{order.totalAmount}
              </p>
            </div>

            <div>
              <p className="text-xs text-neutral-500">
                Order Date
              </p>

              <p className="mt-1 text-sm text-neutral-300">
                {formatDate(order.createdAt)}
              </p>
            </div>

          </div>

          <button
            onClick={() =>
              setExpandedOrder(isExpanded ? null : order.orderNumber)
            }
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 py-3 text-sm font-medium transition hover:bg-white/5"
          >
            {isExpanded ? "Hide Details" : "View Order Details"}

            {isExpanded ? (
              <ChevronUp size={17} />
            ) : (
              <ChevronDown size={17} />
            )}
          </button>
        </div>

        {isExpanded && (
          <div className="border-t border-white/10 bg-black/20 p-5">

            {/* Order Progress */}
            {!isCancelled && (
              <div className="mb-6">
                <h4 className="mb-5 font-semibold">
                  Order Progress
                </h4>

                <div className="space-y-5">
                  {statusSteps.map((step, index) => {
                    const Icon = step.icon;
                    const completed =
                      currentIndex >= 0 && index <= currentIndex;

                    return (
                      <div key={step.id} className="flex gap-3">
                        <div className="flex flex-col items-center">
                          <div
                            className={`flex h-9 w-9 items-center justify-center rounded-full ${
                              completed
                                ? "bg-green-500/15 text-green-400"
                                : "bg-white/5 text-neutral-600"
                            }`}
                          >
                            <Icon size={17} />
                          </div>

                          {index !== statusSteps.length - 1 && (
                            <div
                              className={`mt-1 min-h-5 w-0.5 flex-1 ${
                                index < currentIndex
                                  ? "bg-green-500"
                                  : "bg-white/10"
                              }`}
                            />
                          )}
                        </div>

                        <div>
                          <p className="text-sm font-medium">
                            {step.label}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {isCancelled && (
              <div className="mb-5 flex items-center gap-2 rounded-xl bg-red-500/10 p-3 text-sm text-red-400">
                <XCircle size={18} />
                {status === "rejected"
                  ? "This order was rejected."
                  : "This order was cancelled."}
              </div>
            )}

            {order.rejectionReason && (
              <p className="mb-5 text-sm text-red-400">
                Reason: {order.rejectionReason}
              </p>
            )}

            {/* Items */}
            <h4 className="mb-3 font-semibold">
              Ordered Items
            </h4>

            <div className="space-y-3">
              {order.items?.map((item, index) => (
                <div
                  key={item.itemId || index}
                  className="flex justify-between gap-3 text-sm"
                >
                  <div>
                    <p>{item.name}</p>

                    {item.variant && (
                      <p className="text-xs text-neutral-500">
                        {item.variant}
                      </p>
                    )}

                    <p className="text-xs text-neutral-500">
                      {item.quantity} × ₹{item.unitPrice}
                    </p>
                  </div>

                  <p className="font-medium">
                    ₹{item.lineTotal}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 space-y-2 border-t border-white/10 pt-4 text-sm">
              <div className="flex justify-between text-neutral-400">
                <span>Subtotal</span>
                <span>₹{order.subtotal}</span>
              </div>

              <div className="flex justify-between text-neutral-400">
                <span>Delivery Fee</span>
                <span>₹{order.deliveryFee}</span>
              </div>

              <div className="flex justify-between text-base font-bold">
                <span>Total</span>
                <span>₹{order.totalAmount}</span>
              </div>
            </div>

            {/* Payment */}
            <div className="mt-4 flex justify-between border-t border-white/10 pt-4 text-sm">
              <span className="text-neutral-400">
                Payment
              </span>

              <span className="capitalize">
                {order.paymentMethod} · {order.paymentStatus}
              </span>
            </div>

            {/* History */}
            {order.statusHistory?.length > 0 && (
              <div className="mt-6 border-t border-white/10 pt-5">
                <h4 className="mb-4 font-semibold">
                  Status History
                </h4>

                <div className="space-y-4">
                  {order.statusHistory.map((history, index) => (
                    <div key={index} className="flex gap-3 text-sm">
                      <Clock
                        size={16}
                        className="mt-0.5 shrink-0 text-neutral-500"
                      />

                      <div>
                        <p className="capitalize">
                          {history.status.replaceAll("-", " ")}
                        </p>

                        {history.note && (
                          <p className="mt-1 text-xs text-neutral-400">
                            {history.note}
                          </p>
                        )}

                        <p className="mt-1 text-xs text-neutral-500">
                          {formatDate(history.changedAt)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-950 px-4 py-10 text-white">
      <div className="mx-auto max-w-3xl">

        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-600/15 text-red-500">
            <ShoppingBag size={32} />
          </div>

          <h1 className="text-3xl font-bold">
            My Orders
          </h1>

          <p className="mt-2 text-sm text-neutral-400">
            Enter your mobile number to view all your orders.
          </p>
        </div>

        {/* Search */}
        <form
          onSubmit={searchOrders}
          className="mb-8 rounded-2xl border border-white/10 bg-neutral-900 p-5"
        >
          <label className="mb-2 block text-sm font-medium text-neutral-300">
            Mobile Number
          </label>

          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Enter registered mobile number"
            className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 outline-none transition focus:border-red-500"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 py-3 font-semibold transition hover:bg-red-700 disabled:opacity-50"
          >
            {loading ? (
              <RefreshCw size={18} className="animate-spin" />
            ) : (
              <Search size={18} />
            )}

            {loading ? "Searching..." : "Find My Orders"}
          </button>
        </form>

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
            {error}
          </div>
        )}

        {/* Results */}
        {searched && (
          <div className="space-y-8">

            {/* Current Orders */}
            <section>
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Package className="text-green-400" size={21} />

                  <h2 className="text-xl font-bold">
                    Current Orders
                  </h2>
                </div>

                <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs text-green-400">
                  {currentOrders.length}
                </span>
              </div>

              {currentOrders.length > 0 ? (
                <div className="space-y-4">
                  {currentOrders.map((order) => (
                    <OrderCard
                      key={order.orderNumber}
                      order={order}
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-white/10 bg-neutral-900 p-6 text-center">
                  <Package
                    size={30}
                    className="mx-auto mb-3 text-neutral-600"
                  />

                  <p className="text-neutral-300">
                    No current orders.
                  </p>
                </div>
              )}
            </section>

            {/* Past Orders */}
            <section>
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <History className="text-neutral-400" size={21} />

                  <h2 className="text-xl font-bold">
                    Past Orders
                  </h2>
                </div>

                <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-neutral-300">
                  {pastOrders.length}
                </span>
              </div>

              {pastOrders.length > 0 ? (
                <div className="space-y-4">
                  {pastOrders.map((order) => (
                    <OrderCard
                      key={order.orderNumber}
                      order={order}
                      isPast
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-white/10 bg-neutral-900 p-6 text-center">
                  <History
                    size={30}
                    className="mx-auto mb-3 text-neutral-600"
                  />

                  <p className="text-neutral-300">
                    No past orders found.
                  </p>
                </div>
              )}
            </section>

            <p className="text-center text-xs text-neutral-500">
              Showing up to 50 most recent orders.
            </p>

          </div>
        )}
      </div>
    </div>
  );
}

export default OrderTracking;