import React, { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import {
  LayoutDashboard,
  ShoppingBag,
  FileSpreadsheet,
  RefreshCw,
  LogOut,
  Search,
  CalendarDays,
  IndianRupee,
  Clock,
  CheckCircle2,
  Wallet,
  Bike,
  Store,
  Menu,
  X,
  Download,
  AlertCircle,
  ChefHat,
  Volume2,
  VolumeX,
  BellRing,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { connectOwnerSocket } from "../services/socket";
import {
  getSoundEnabled,
  playNewOrderAlert,
  setSoundEnabled as persistSoundEnabled,
  unlockAudio,
} from "../utils/notificationSound";
import {
  getAdminOrders,
  updateAdminOrderStatus,
  markCashCollected,
  getDailyReport,
  downloadDailyExcel,
} from "../services/adminService";

function getToday() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
  }).format(new Date());
}

function money(value = 0) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);
}

function getOrders(response) {
  return response?.orders || response?.data?.orders || [];
}

function getReport(response) {
  return response?.report || response?.data?.report || response?.data || response || {};
}

function getTime(date) {
  if (!date) return "";

  return new Date(date).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
  });
}

function statusStyle(status) {
  const styles = {
    pending: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    accepted: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    preparing: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    ready: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
    "out-for-delivery": "bg-orange-500/10 text-orange-400 border-orange-500/20",
    delivered: "bg-green-500/10 text-green-400 border-green-500/20",
    completed: "bg-green-500/10 text-green-400 border-green-500/20",
    rejected: "bg-red-500/10 text-red-400 border-red-500/20",
    cancelled: "bg-neutral-500/10 text-neutral-400 border-neutral-500/20",
  };

  return styles[status] || "bg-neutral-500/10 text-neutral-400 border-neutral-500/20";
}

function getNextActions(order) {
  const status = order.orderStatus;

  if (status === "pending") return ["accepted", "rejected"];
  if (status === "accepted") return ["preparing", "cancelled"];
  if (status === "preparing") return ["ready", "cancelled"];

  if (status === "ready" && order.orderType === "delivery") {
    return ["out-for-delivery"];
  }

  if (status === "ready" && order.paymentStatus === "paid") {
    return ["completed"];
  }

  if (status === "out-for-delivery") return ["delivered"];

  if (status === "delivered" && order.paymentStatus === "paid") {
    return ["completed"];
  }

  return [];
}

function StatCard({ title, value, icon: Icon, color }) {
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-[#151515] p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-neutral-400">{title}</p>
          <h3 className="mt-3 text-2xl font-bold text-white">{value}</h3>
        </div>

        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
}

function AdminDashboard() {
  const navigate = useNavigate();
  const { token, user, logout: authLogout } = useAuth();

  const [tab, setTab] = useState("overview");
  const [view, setView] = useState("active");
  const [brandId, setBrandId] = useState("");
  const [date, setDate] = useState(getToday());
  const [search, setSearch] = useState("");

  const [orders, setOrders] = useState([]);
  const [report, setReport] = useState({});

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [actionLoading, setActionLoading] = useState("");
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);

  const [soundEnabled, setSoundEnabled] = useState(() => getSoundEnabled());
  const [audioBlocked, setAudioBlocked] = useState(false);
  const [newOrderAlert, setNewOrderAlert] = useState(null);

  const seenOrderIdsRef = useRef(new Set());
  const initializedOrdersRef = useRef(false);
  const soundEnabledRef = useRef(soundEnabled);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  const notifyNewOrder = useCallback(async (order) => {
    setNewOrderAlert({
      orderNumber: order.orderNumber || "New",
      totalAmount: order.totalAmount,
      brandId: order.brandId,
      orderType: order.orderType,
      tableNumber: order.tableNumber,
    });

    if (!soundEnabledRef.current) return;

    const played = await playNewOrderAlert(order);
    setAudioBlocked(!played);
  }, []);

  useEffect(() => {
    if (!newOrderAlert) return undefined;

    const timer = setTimeout(() => {
      setNewOrderAlert(null);
    }, 8000);

    return () => clearTimeout(timer);
  }, [newOrderAlert]);

  useEffect(() => {
    async function handleFirstInteraction() {
      const unlocked = await unlockAudio();
      if (unlocked) {
        setAudioBlocked(false);
      }
    }

    window.addEventListener("pointerdown", handleFirstInteraction, { passive: true });
    window.addEventListener("keydown", handleFirstInteraction);

    return () => {
      window.removeEventListener("pointerdown", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
    };
  }, []);

  useEffect(() => {
    initializedOrdersRef.current = false;
  }, [view, brandId]);

  const loadDashboard = useCallback(async (background = false) => {
    if (background) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    try {
      const [orderResult, reportResult] = await Promise.allSettled([
        getAdminOrders({ view, brandId, page: 1 }),
        getDailyReport(date),
      ]);

      if (orderResult.status === "fulfilled") {
        const fetchedOrders = getOrders(orderResult.value);

        if (!initializedOrdersRef.current) {
          fetchedOrders.forEach((order) => {
            if (order._id) {
              seenOrderIdsRef.current.add(String(order._id));
            }
          });
          initializedOrdersRef.current = true;
        } else {
          const freshPendingOrders = fetchedOrders.filter((order) => {
            const id = String(order._id || "");
            return (
              id &&
              order.orderStatus === "pending" &&
              !seenOrderIdsRef.current.has(id)
            );
          });

          fetchedOrders.forEach((order) => {
            if (order._id) {
              seenOrderIdsRef.current.add(String(order._id));
            }
          });

          if (freshPendingOrders.length > 0 && view === "active") {
            notifyNewOrder(freshPendingOrders[0]);
          }
        }

        setOrders(fetchedOrders);
      } else {
        setError(
          orderResult.reason?.response?.data?.message ||
            "Orders load nahi ho paaye."
        );
      }

      if (reportResult.status === "fulfilled") {
        setReport(getReport(reportResult.value));
      } else {
        setError(
          reportResult.reason?.response?.data?.message ||
            "Report load nahi hui."
        );
      }
    } catch (err) {
      setError(err?.response?.data?.message || "Dashboard load nahi hua.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [view, brandId, date, notifyNewOrder]);

  useEffect(() => {
    loadDashboard();

    const interval = setInterval(() => {
      loadDashboard(true);
    }, 10000);

    return () => clearInterval(interval);
  }, [loadDashboard]);

  useEffect(() => {
    if (!token || !process.env.REACT_APP_SOCKET_URL) return undefined;

    const socket = connectOwnerSocket(token);

    socket.on("new-order", (payload = {}) => {
      const orderId = String(payload.orderId || payload._id || "");

      if (orderId && seenOrderIdsRef.current.has(orderId)) {
        return;
      }

      // If a dine-in socket event arrives without tableNumber, fetch full order first so voice announces the table.
      if (payload.orderType === "dine-in" && !payload.tableNumber) {
        loadDashboard(true);
        return;
      }

      if (orderId) {
        seenOrderIdsRef.current.add(orderId);
      }

      notifyNewOrder(payload);
      loadDashboard(true);
    });

    return () => {
      socket.disconnect();
    };
  }, [token, notifyNewOrder, loadDashboard]);

  async function toggleSound() {
    const next = !soundEnabled;
    setSoundEnabled(next);
    persistSoundEnabled(next);

    if (next) {
      const played = await playNewOrderAlert(
        { orderType: "dine-in", tableNumber: "1" },
        { force: true }
      );
      setAudioBlocked(!played);
    } else {
      setAudioBlocked(false);
    }
  }

  async function testSound() {
    const played = await playNewOrderAlert(
      { orderType: "dine-in", tableNumber: "5" },
      { force: true }
    );
    setAudioBlocked(!played);
  }

  async function changeStatus(order, status) {
    let note = "";

    if (status === "rejected") {
      note = window.prompt("Order reject karne ka reason:");
      if (note === null) return;
    }

    try {
      setActionLoading(order._id);
      setError("");

      await updateAdminOrderStatus(order._id, status, note);
      await loadDashboard(true);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          "Status update nahi hua. Order status aur payment check karo."
      );
    } finally {
      setActionLoading("");
    }
  }

  async function collectCash(order) {
    const confirmed = window.confirm(
      "Kya customer se cash receive ho gaya hai?"
    );

    if (!confirmed) return;

    try {
      setActionLoading(order._id);
      setError("");

      await markCashCollected(order._id);
      await loadDashboard(true);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          "Cash collection update nahi hui."
      );
    } finally {
      setActionLoading("");
    }
  }

  async function exportExcel() {
    try {
      setExporting(true);
      await downloadDailyExcel(date);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          "Excel download nahi hui."
      );
    } finally {
      setExporting(false);
    }
  }

  function logout() {
    authLogout();
    navigate("/login", { replace: true });
  }

  const filteredOrders = orders.filter((order) => {
    const query = search.toLowerCase();

    return (
      String(order.orderNumber || "").toLowerCase().includes(query) ||
      String(order.customer?.name || "").toLowerCase().includes(query) ||
      String(order.customer?.phone || "").includes(query)
    );
  });

  const pendingOrders = orders.filter(
    (order) => order.orderStatus === "pending"
  );

  const summary = report.summary || {};

  const totalSales = Number(summary.totalSales || 0);
  const totalCollected = Number(summary.totalCollected || 0);
  const pendingPayment = Number(summary.pendingPayment || 0);
  const totalOrders = Number(
    summary.totalOrders ?? report.orders?.length ?? 0
  );

  const itemSales = report.itemSales || [];

  const navigation = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "orders", label: "Orders", icon: ShoppingBag },
    { id: "reports", label: "Reports", icon: FileSpreadsheet },
  ];

  return (
    <div className="min-h-screen bg-[#090909] text-white">
      <div className="flex min-h-screen">
        {/* SIDEBAR */}
        <aside
          className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-white/10 bg-[#111] transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
            mobileMenu ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
            <div>
              <h1 className="text-2xl font-black">
                RESTRO<span className="text-red-500">.</span>
              </h1>
              <p className="text-[10px] tracking-[3px] text-neutral-500">
                ADMIN PANEL
              </p>
            </div>

            <button onClick={() => setMobileMenu(false)} className="lg:hidden">
              <X size={20} />
            </button>
          </div>

          <div className="p-5">
            <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-red-500 p-3">
                  <ChefHat size={22} />
                </div>
                <div className="min-w-0">
                  <p className="truncate font-semibold">
                    {user?.name || "Restaurant"}
                  </p>
                  <p className="truncate text-xs text-neutral-400">
                    {user?.email || "Owner Dashboard"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="px-4">
            <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-widest text-neutral-600">
              Menu
            </p>

            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setTab(item.id);
                    setMobileMenu(false);
                  }}
                  className={`mb-1 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
                    tab === item.id
                      ? "bg-red-500 font-semibold text-white"
                      : "text-neutral-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon size={19} />
                  {item.label}

                  {item.id === "orders" && pendingOrders.length > 0 && (
                    <span className="ml-auto rounded-full bg-amber-500 px-2 py-0.5 text-[10px] font-bold text-black">
                      {pendingOrders.length}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-auto border-t border-white/10 p-4">
            <button
              onClick={logout}
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-neutral-400 hover:bg-red-500/10 hover:text-red-400"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </aside>

        {mobileMenu && (
          <button
            onClick={() => setMobileMenu(false)}
            className="fixed inset-0 z-30 bg-black/70 lg:hidden"
          />
        )}

        {/* MAIN */}
        <main className="min-w-0 flex-1">
          <header className="sticky top-0 z-20 flex min-h-20 items-center justify-between gap-3 border-b border-white/10 bg-[#090909]/95 px-4 py-4 backdrop-blur-xl sm:px-7">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileMenu(true)}
                className="rounded-lg border border-white/10 p-2 lg:hidden"
              >
                <Menu size={20} />
              </button>

              <div>
                <h2 className="text-lg font-bold">
                  {tab === "overview"
                    ? "Overview"
                    : tab === "orders"
                    ? "Order Management"
                    : "Daily Reports"}
                </h2>
                <p className="text-xs text-neutral-500">
                  Restaurant Management System
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={testSound}
                title="Test bell and voice alert"
                className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#151515] px-3 py-2.5 text-xs text-neutral-300 hover:text-white"
              >
                <BellRing size={15} className="text-amber-400" />
                <span className="hidden sm:inline">Test Alert</span>
              </button>

              <button
                type="button"
                onClick={toggleSound}
                title={soundEnabled ? "Mute order sound" : "Enable order sound"}
                className={`flex items-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs transition ${
                  soundEnabled
                    ? "border-green-500/30 bg-green-500/10 text-green-400 hover:bg-green-500/20"
                    : "border-white/10 bg-[#151515] text-neutral-400 hover:text-white"
                }`}
              >
                {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
                <span className="hidden sm:inline">
                  {soundEnabled ? "Sound On" : "Muted"}
                </span>
              </button>

              <button
                onClick={() => loadDashboard(true)}
                disabled={refreshing}
                className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#151515] px-4 py-2.5 text-xs text-neutral-300 hover:text-white"
              >
                <RefreshCw
                  size={15}
                  className={refreshing ? "animate-spin" : ""}
                />
                Refresh
              </button>
            </div>
          </header>

          <div className="mx-auto max-w-[1500px] space-y-6 p-4 sm:p-7">
            {audioBlocked && soundEnabled && (
              <button
                type="button"
                onClick={testSound}
                className="flex w-full items-center gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-left text-xs text-amber-300 hover:bg-amber-500/15"
              >
                <Volume2 size={17} className="shrink-0" />
                <span>
                  Browser paused sound alerts until your first tap. Click here to enable the new order bell sound.
                </span>
              </button>
            )}

            {newOrderAlert && (
              <div className="flex flex-wrap items-center gap-3 rounded-xl border border-green-500/30 bg-green-500/10 p-4 text-sm text-green-300">
                <BellRing size={18} className="shrink-0 animate-bounce text-green-400" />
                <span>
                  New order <strong>#{newOrderAlert.orderNumber}</strong> received
                  {newOrderAlert.orderType === "dine-in"
                    ? ` • Dine-in${newOrderAlert.tableNumber ? ` Table ${newOrderAlert.tableNumber}` : ""}`
                    : newOrderAlert.orderType === "delivery"
                    ? " • Delivery"
                    : ""}
                  {newOrderAlert.totalAmount !== undefined
                    ? ` (${money(newOrderAlert.totalAmount)})`
                    : ""}
                  !
                </span>
                <div className="ml-auto flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setTab("orders");
                      setNewOrderAlert(null);
                    }}
                    className="rounded-lg bg-green-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-green-500"
                  >
                    View Orders
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewOrderAlert(null)}
                    className="p-1 text-green-300 hover:text-white"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>
            )}

            {error && (
              <div className="flex items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300">
                <AlertCircle size={18} />
                <span>{error}</span>
                <button onClick={() => setError("")} className="ml-auto">
                  <X size={17} />
                </button>
              </div>
            )}

            {/* FILTERS */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-semibold">
                  {tab === "orders" ? "Incoming Orders" : "Business Summary"}
                </h3>
                <p className="mt-1 text-xs text-neutral-500">
                  Auto refresh every 10 seconds
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#151515] px-3">
                  <CalendarDays size={15} className="text-neutral-500" />
                  <input
                    type="date"
                    value={date}
                    max={getToday()}
                    onChange={(event) => setDate(event.target.value)}
                    className="bg-transparent py-2.5 text-xs text-white outline-none [color-scheme:dark]"
                  />
                </div>

                <select
                  value={brandId}
                  onChange={(event) => setBrandId(event.target.value)}
                  className="rounded-xl border border-white/10 bg-[#151515] px-3 py-2.5 text-xs text-white outline-none"
                >
                  <option value="">All Brands</option>
                  <option value="chaap-junction">Chaap Junction</option>
                  <option value="dosa-junction">Dosa Junction</option>
                </select>
              </div>
            </div>

            {loading ? (
              <div className="flex min-h-[350px] items-center justify-center">
                <RefreshCw className="animate-spin text-red-500" size={28} />
              </div>
            ) : (
              <>
                {/* OVERVIEW */}
                {tab === "overview" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                  >
                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                      <StatCard
                        title="Total Sales"
                        value={money(totalSales)}
                        icon={IndianRupee}
                        color="bg-red-500/10 text-red-400"
                      />
                      <StatCard
                        title="Total Collection"
                        value={money(totalCollected)}
                        icon={Wallet}
                        color="bg-green-500/10 text-green-400"
                      />
                      <StatCard
                        title="Total Orders"
                        value={totalOrders}
                        icon={ShoppingBag}
                        color="bg-blue-500/10 text-blue-400"
                      />
                      <StatCard
                        title="Pending Payment"
                        value={money(pendingPayment)}
                        icon={Clock}
                        color="bg-amber-500/10 text-amber-400"
                      />
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-[#151515] p-5">
                      <div className="mb-5 flex items-center justify-between">
                        <div>
                          <h3 className="font-bold">New Orders</h3>
                          <p className="mt-1 text-xs text-neutral-500">
                            Orders waiting for your response
                          </p>
                        </div>

                        <button
                          onClick={() => setTab("orders")}
                          className="text-xs font-semibold text-red-400 hover:text-red-300"
                        >
                          View all
                        </button>
                      </div>

                      {pendingOrders.length === 0 ? (
                        <p className="py-10 text-center text-sm text-neutral-500">
                          No new pending orders
                        </p>
                      ) : (
                        <div className="space-y-3">
                          {pendingOrders.slice(0, 5).map((order) => (
                            <div
                              key={order._id}
                              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-500/20 bg-amber-500/[0.04] p-4"
                            >
                              <div>
                                <p className="font-bold">#{order.orderNumber}</p>
                                <p className="mt-1 text-xs text-neutral-400">
                                  {order.customer?.name} • {getTime(order.createdAt)}
                                </p>
                                <p className="mt-1 text-xs text-neutral-500">
                                  {order.items?.length || 0} items • {money(order.totalAmount)}
                                </p>
                              </div>

                              <button
                                disabled={actionLoading === order._id}
                                onClick={() => changeStatus(order, "accepted")}
                                className="rounded-lg bg-green-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-green-500 disabled:opacity-50"
                              >
                                {actionLoading === order._id ? "Please wait..." : "Accept Order"}
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}

                {/* ORDERS */}
                {tab === "orders" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-2">
                        {["active", "history", "all"].map((item) => (
                          <button
                            key={item}
                            onClick={() => setView(item)}
                            className={`rounded-lg px-4 py-2 text-xs font-semibold capitalize ${
                              view === item
                                ? "bg-red-500 text-white"
                                : "border border-white/10 bg-[#151515] text-neutral-400"
                            }`}
                          >
                            {item}
                          </button>
                        ))}
                      </div>

                      <div className="relative w-full sm:w-72">
                        <Search
                          size={16}
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500"
                        />
                        <input
                          value={search}
                          onChange={(event) => setSearch(event.target.value)}
                          placeholder="Search order or customer..."
                          className="w-full rounded-xl border border-white/10 bg-[#151515] py-2.5 pl-9 pr-3 text-sm outline-none focus:border-red-500/50"
                        />
                      </div>
                    </div>

                    {filteredOrders.length === 0 ? (
                      <div className="rounded-2xl border border-white/10 bg-[#151515] py-16 text-center">
                        <ShoppingBag size={32} className="mx-auto text-neutral-600" />
                        <p className="mt-3 font-semibold">No orders found</p>
                        <p className="mt-1 text-xs text-neutral-500">
                          New customer orders will appear here
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {filteredOrders.map((order) => {
                          const actions = getNextActions(order);
                          const busy = actionLoading === order._id;

                          return (
                            <motion.div
                              layout
                              key={order._id}
                              className={`rounded-2xl border bg-[#151515] p-5 ${
                                order.orderStatus === "pending"
                                  ? "border-amber-500/30"
                                  : "border-white/10"
                              }`}
                            >
                              <div className="flex flex-wrap items-start justify-between gap-3">
                                <div>
                                  <div className="flex flex-wrap items-center gap-2">
                                    <h3 className="font-bold">
                                      #{order.orderNumber}
                                    </h3>
                                    <span
                                      className={`rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase ${statusStyle(
                                        order.orderStatus
                                      )}`}
                                    >
                                      {order.orderStatus}
                                    </span>
                                  </div>

                                  <p className="mt-2 text-xs text-neutral-500">
                                    {getTime(order.createdAt)} • {order.brandId}
                                  </p>
                                </div>

                                <p className="text-xl font-bold">
                                  {money(order.totalAmount)}
                                </p>
                              </div>

                              <div className="my-4 grid gap-4 border-y border-white/[0.06] py-4 sm:grid-cols-3">
                                <div>
                                  <p className="text-[10px] uppercase text-neutral-600">
                                    Customer
                                  </p>
                                  <p className="mt-1 text-sm font-semibold">
                                    {order.customer?.name || "Customer"}
                                  </p>
                                  <p className="mt-1 text-xs text-neutral-400">
                                    {order.customer?.phone || "—"}
                                  </p>
                                </div>

                                <div>
                                  <p className="text-[10px] uppercase text-neutral-600">
                                    Order Type
                                  </p>
                                  <p className="mt-2 flex items-center gap-2 text-sm">
                                    {order.orderType === "delivery" ? (
                                      <Bike size={16} className="text-red-400" />
                                    ) : (
                                      <Store size={16} className="text-red-400" />
                                    )}
                                    {order.orderType === "delivery"
                                      ? "Delivery"
                                      : `Dine-in • Table ${order.tableNumber || "—"}`}
                                  </p>

                                  {order.deliveryAddress && (
                                    <p className="mt-1 text-xs text-neutral-400">
                                      {order.deliveryAddress}
                                    </p>
                                  )}
                                </div>

                                <div>
                                  <p className="text-[10px] uppercase text-neutral-600">
                                    Payment
                                  </p>
                                  <p className="mt-1 text-sm capitalize">
                                    {order.paymentMethod} • {order.paymentStatus}
                                  </p>
                                </div>
                              </div>

                              <div className="space-y-2">
                                <p className="text-[10px] uppercase tracking-wider text-neutral-600">
                                  Items Ordered
                                </p>

                                {(order.items || []).map((item, index) => (
                                  <div
                                    key={`${item.itemId}-${index}`}
                                    className="flex justify-between gap-3 text-sm"
                                  >
                                    <span className="text-neutral-300">
                                      {item.name} × {item.quantity}
                                      {item.variant ? ` (${item.variant})` : ""}
                                    </span>
                                    <span className="text-neutral-400">
                                      {money(item.lineTotal)}
                                    </span>
                                  </div>
                                ))}
                              </div>

                              <div className="mt-5 flex flex-wrap gap-2 border-t border-white/[0.06] pt-4">
                                {actions.map((status) => (
                                  <button
                                    key={status}
                                    disabled={busy}
                                    onClick={() => changeStatus(order, status)}
                                    className={`rounded-lg px-3 py-2.5 text-xs font-bold capitalize disabled:opacity-50 ${
                                      ["rejected", "cancelled"].includes(status)
                                        ? "border border-red-500/30 text-red-400 hover:bg-red-500/10"
                                        : "bg-red-500 text-white hover:bg-red-600"
                                    }`}
                                  >
                                    {busy ? "Updating..." : status.replaceAll("-", " ")}
                                  </button>
                                ))}

                                {order.paymentMethod === "cash" &&
                                  order.paymentStatus !== "paid" &&
                                  !["rejected", "cancelled"].includes(order.orderStatus) && (
                                    <button
                                      disabled={busy}
                                      onClick={() => collectCash(order)}
                                      className="rounded-lg border border-green-500/30 px-3 py-2.5 text-xs font-bold text-green-400 hover:bg-green-500/10 disabled:opacity-50"
                                    >
                                      Mark Cash Collected
                                    </button>
                                  )}

                                {order.paymentStatus === "paid" && (
                                  <span className="ml-auto flex items-center gap-1 text-xs text-green-400">
                                    <CheckCircle2 size={15} />
                                    Payment received
                                  </span>
                                )}
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>
                    )}
                  </motion.div>
                )}

                {/* REPORTS */}
                {tab === "reports" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-5"
                  >
                    <div className="rounded-2xl border border-red-500/20 bg-gradient-to-r from-red-500/10 to-[#151515] p-6">
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                          <h3 className="text-xl font-bold">
                            Daily Business Report
                          </h3>
                          <p className="mt-2 text-sm text-neutral-400">
                            Download date-wise sales and collection details.
                          </p>
                        </div>

                        <button
                          onClick={exportExcel}
                          disabled={exporting}
                          className="flex items-center gap-2 rounded-xl bg-red-500 px-5 py-3 text-sm font-bold hover:bg-red-600 disabled:opacity-50"
                        >
                          {exporting ? (
                            <RefreshCw size={17} className="animate-spin" />
                          ) : (
                            <Download size={17} />
                          )}
                          Download Excel
                        </button>
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                      <StatCard
                        title="Total Sales"
                        value={money(totalSales)}
                        icon={IndianRupee}
                        color="bg-red-500/10 text-red-400"
                      />
                      <StatCard
                        title="Total Collection"
                        value={money(totalCollected)}
                        icon={Wallet}
                        color="bg-green-500/10 text-green-400"
                      />
                      <StatCard
                        title="Total Orders"
                        value={totalOrders}
                        icon={ShoppingBag}
                        color="bg-blue-500/10 text-blue-400"
                      />
                      <StatCard
                        title="Pending Payment"
                        value={money(pendingPayment)}
                        icon={Clock}
                        color="bg-amber-500/10 text-amber-400"
                      />
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-[#151515] p-5">
                      <h3 className="mb-4 font-bold">Item-wise Sales</h3>

                      <div className="overflow-x-auto">
                        <table className="w-full min-w-[450px] text-left text-sm">
                          <thead>
                            <tr className="border-b border-white/10 text-xs text-neutral-500">
                              <th className="pb-3">Item</th>
                              <th className="pb-3">Quantity</th>
                              <th className="pb-3 text-right">Revenue</th>
                            </tr>
                          </thead>

                          <tbody>
                            {itemSales.map((item, index) => (
                              <tr
                                key={`${item.itemId}-${index}`}
                                className="border-b border-white/[0.05] last:border-0"
                              >
                                <td className="py-4 text-neutral-200">
                                  {item.name || item.itemName || item.itemId}
                                  {item.variant ? ` (${item.variant})` : ""}
                                </td>

                                <td className="py-4 text-neutral-400">
                                  {Number(item.quantitySold || 0)}
                                </td>

                                <td className="py-4 text-right font-semibold">
                                  {money(item.totalAmount || 0)}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      {itemSales.length === 0 && (
                        <p className="py-10 text-center text-sm text-neutral-500">
                          No item sales found for this date.
                        </p>
                      )}
                    </div>
                  </motion.div>
                )}
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default AdminDashboard;
