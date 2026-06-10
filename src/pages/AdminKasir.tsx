import React, { Suspense, useEffect, useMemo, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useNavigate } from "react-router-dom";

type Role = "customer" | "admin";

type Order = {
  id: string;
  createdAt: number;
  status: "pending" | "accepted" | "done" | "canceled";
  items: { name: string; qty: number; priceText: string }[];
  total: number;
};

const ROLE_KEY = "__kasir_role__";
const ORDERS_KEY = "__kasir_orders__";

const AdminKasir = () => {
  const navigate = useNavigate();

  const [role, setRole] = useState<Role>(() => {
    const saved = window.localStorage.getItem(ROLE_KEY);
    return saved === "customer" ? "customer" : "admin";
  });

  const [orders, setOrders] = useState<Order[]>([]);

  const formatRupiah = (value: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatDateTime = (ts: number) => {
    const d = new Date(ts);
    return new Intl.DateTimeFormat("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
      year: "numeric",
      month: "short",
      day: "2-digit",
    }).format(d);
  };

  const loadOrders = () => {
    const raw = window.localStorage.getItem(ORDERS_KEY);
    const parsed = raw ? (JSON.parse(raw) as Order[]) : [];
    setOrders(parsed);
  };

  useEffect(() => {
    loadOrders();
    // polling sederhana untuk coming-soon (tanpa backend)
    const t = window.setInterval(loadOrders, 1500);
    return () => window.clearInterval(t);
  }, []);

  useEffect(() => {
    if (role !== "admin") {
      // fallback: kembalikan ke halaman kasir
      navigate("/kasir");
    }
  }, [role, navigate]);

  const setOrderStatus = (id: string, status: Order["status"]) => {
    const raw = window.localStorage.getItem(ORDERS_KEY);
    const parsed = raw ? (JSON.parse(raw) as Order[]) : [];

    const next = parsed.map((o) => (o.id === id ? { ...o, status } : o));
    window.localStorage.setItem(ORDERS_KEY, JSON.stringify(next));
    setOrders(next);
  };

  const stats = useMemo(() => {
    const pending = orders.filter((o) => o.status === "pending").length;
    const accepted = orders.filter((o) => o.status === "accepted").length;
    const done = orders.filter((o) => o.status === "done").length;
    const total = orders.filter((o) => o.status !== "canceled").reduce((sum, o) => sum + o.total, 0);
    return { pending, accepted, done, total };
  }, [orders]);

  const switchRole = (nextRole: Role) => {
    setRole(nextRole);
    window.localStorage.setItem(ROLE_KEY, nextRole);
    if (nextRole === "customer") navigate("/kasir");
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />

      <div className="container-width flex-1 py-24">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-muted-foreground mb-2">Admin</p>
            <h1 className="text-3xl sm:text-4xl font-bold text-white">Admin Kasir</h1>
            <div className="mt-2 text-sm text-muted-foreground">
              Coming soon: status pesanan bisa diubah (pending → accepted → done).
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => switchRole("customer")}
              className={
                role === "customer"
                  ? "px-4 py-2 rounded-xl bg-primary text-slate-100"
                  : "px-4 py-2 rounded-xl border border-border bg-background/50"
              }
            >
              Customer
            </button>
            <button
              onClick={() => switchRole("admin")}
              className={
                role === "admin"
                  ? "px-4 py-2 rounded-xl bg-primary text-slate-100"
                  : "px-4 py-2 rounded-xl border border-border bg-background/50"
              }
            >
              Admin
            </button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-4 mb-6">
          <div className="rounded-2xl border border-border bg-background/70 p-4">
            <div className="text-muted-foreground text-sm">Pending</div>
            <div className="text-white text-2xl font-bold mt-1">{stats.pending}</div>
          </div>
          <div className="rounded-2xl border border-border bg-background/70 p-4">
            <div className="text-muted-foreground text-sm">Accepted</div>
            <div className="text-white text-2xl font-bold mt-1">{stats.accepted}</div>
          </div>
          <div className="rounded-2xl border border-border bg-background/70 p-4">
            <div className="text-muted-foreground text-sm">Done</div>
            <div className="text-white text-2xl font-bold mt-1">{stats.done}</div>
          </div>
          <div className="rounded-2xl border border-border bg-background/70 p-4">
            <div className="text-muted-foreground text-sm">Omzet (non-canceled)</div>
            <div className="text-white text-2xl font-bold mt-1">{formatRupiah(stats.total)}</div>
          </div>
        </div>

        <div className="space-y-4">
          {orders.length === 0 ? (
            <div className="rounded-[2rem] border border-border bg-background/70 p-8 text-muted-foreground">
              Belum ada pesanan.
            </div>
          ) : (
            orders.map((o) => (
              <div key={o.id} className="rounded-[2rem] border border-border bg-background/70 p-6 shadow-2xl shadow-black/10">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="text-white font-bold text-lg">Order #{o.id.slice(-6)}</div>
                    <div className="text-muted-foreground text-sm mt-1">{formatDateTime(o.createdAt)}</div>
                    <div className="mt-3 space-y-1">
                      {o.items.map((it, idx) => (
                        <div key={idx} className="flex items-center justify-between gap-3 text-sm">
                          <div className="text-slate-200">
                            {it.qty}x {it.name}
                          </div>
                          <div className="text-muted-foreground">{it.priceText}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="sm:text-right">
                    <div className="text-white font-bold text-xl">{formatRupiah(o.total)}</div>
                    <div className="mt-1">
                      <span
                        className={
                          o.status === "pending"
                            ? "px-3 py-1 rounded-full text-xs border border-yellow-500/40 bg-yellow-500/10 text-yellow-200"
                            : o.status === "accepted"
                              ? "px-3 py-1 rounded-full text-xs border border-blue-500/40 bg-blue-500/10 text-blue-200"
                              : o.status === "done"
                                ? "px-3 py-1 rounded-full text-xs border border-emerald-500/40 bg-emerald-500/10 text-emerald-200"
                                : "px-3 py-1 rounded-full text-xs border border-rose-500/40 bg-rose-500/10 text-rose-200"
                        }
                      >
                        {o.status.toUpperCase()}
                      </span>
                    </div>

                    <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-end">
                      <button
                        disabled={o.status !== "pending"}
                        onClick={() => setOrderStatus(o.id, "accepted")}
                        className={
                          o.status !== "pending"
                            ? "px-4 py-2 rounded-xl bg-muted/50 text-muted-foreground cursor-not-allowed"
                            : "px-4 py-2 rounded-xl bg-primary text-slate-50 hover:bg-primary/90 transition"
                        }
                      >
                        Terima
                      </button>
                      <button
                        disabled={o.status !== "accepted"}
                        onClick={() => setOrderStatus(o.id, "done")}
                        className={
                          o.status !== "accepted"
                            ? "px-4 py-2 rounded-xl bg-muted/50 text-muted-foreground cursor-not-allowed"
                            : "px-4 py-2 rounded-xl bg-emerald-600 text-white hover:bg-emerald-600/90 transition"
                        }
                      >
                        Selesai
                      </button>
                      <button
                        disabled={o.status === "done" || o.status === "canceled"}
                        onClick={() => setOrderStatus(o.id, "canceled")}
                        className={
                          o.status === "done" || o.status === "canceled"
                            ? "px-4 py-2 rounded-xl bg-muted/50 text-muted-foreground cursor-not-allowed"
                            : "px-4 py-2 rounded-xl bg-rose-600 text-white hover:bg-rose-600/90 transition"
                        }
                      >
                        Batal
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default AdminKasir;

