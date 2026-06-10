import React, { Suspense, useMemo, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useNavigate } from "react-router-dom";

const MenuItems = React.lazy(() => import("@/components/MenuItems"));

type Role = "customer" | "admin";

type MenuItem = {
  name: string;
  category: string;
  price: string;
  description: string;
  image: string;
};

// NOTE: Karena data menu saat ini ada di komponen MenuItems sebagai konstanta lokal,
// untuk fase coming-soon kita tetap pakai UI keranjang sederhana berbasis klik kartu.
// Untuk sekarang, kita expose "name/category/price" dari string parsing tampilan.
// Jika nanti mau akurat, kita refactor MenuItems agar mengekspor data mentah.

const parsePriceToNumber = (price: string) => {
  // "Rp 12.000" => 12000
  const digits = price.replace(/[^0-9]/g, "");
  return Number(digits || 0);
};

type CartLine = {
  id: string;
  name: string;
  priceText: string;
  qty: number;
};

const ROLE_KEY = "__kasir_role__";

const Kasir = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState<Role>(() => {
    const saved = window.localStorage.getItem(ROLE_KEY);
    return saved === "admin" ? "admin" : "customer";
  });

  const [lines, setLines] = useState<CartLine[]>([]);

  const cartTotal = useMemo(() => {
    return lines.reduce((sum, l) => sum + parsePriceToNumber(l.priceText) * l.qty, 0);
  }, [lines]);

  const formatRupiah = (value: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(value);
  };

  const addFakeItemFromDOM = (name: string, priceText: string) => {
    // Coming-soon: id dibuat dari name (cukup untuk demo)
    setLines((prev) => {
      const existing = prev.find((x) => x.id === name);
      if (existing) {
        return prev.map((x) => (x.id === name ? { ...x, qty: x.qty + 1 } : x));
      }
      return [...prev, { id: name, name, priceText, qty: 1 }];
    });
  };

  const onAddToCartClick = (e: React.MouseEvent) => {
    // MenuItems saat ini tidak punya tombol add-to-cart,
    // jadi untuk demo kita tangkap klik kartu MenuItems sebagai heuristik.
    // Karena markup MenuItems kita belum ubah, kita ambil text terdekat.
    const target = e.target as HTMLElement;
    const card = target.closest("[data-aos]") || target.closest("div");
    if (!card) return;

    const titleEl = card.querySelector("h3, h2, [class*='CardTitle'], [class*='text-xl']");
    const priceEl = card.querySelector("span");

    // Heuristik: gunakan label harga yang bentuknya "Rp"
    const allSpans = Array.from(card.querySelectorAll("span")) as HTMLSpanElement[];
    const priceSpan = allSpans.find((s) => /Rp\s*[0-9]/i.test(s.textContent || ""));

    const name = (titleEl?.textContent || "").trim();
    const priceText = (priceSpan?.textContent || "").trim();

    if (!name || !priceText) return;

    addFakeItemFromDOM(name, priceText);
  };

  const placeOrder = () => {
    if (role !== "customer") return;
    if (lines.length === 0) return;

    const ordersKey = "__kasir_orders__";
    const prevRaw = window.localStorage.getItem(ordersKey);
    type OrderDraft = {
      id: string;
      createdAt: number;
      status: string;
      items: { name: string; qty: number; priceText: string }[];
      total: number;
    };
    const prev = prevRaw ? (JSON.parse(prevRaw) as OrderDraft[]) : [];



    const newOrder = {
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      createdAt: Date.now(),
      status: "pending",
      items: lines.map((l) => ({ name: l.name, qty: l.qty, priceText: l.priceText })),
      total: cartTotal,
    };

    const next = [newOrder, ...prev].slice(0, 50);
    window.localStorage.setItem(ordersKey, JSON.stringify(next));

    setLines([]);
    navigate("/admin/kasir");
  };

  const switchRole = (nextRole: Role) => {
    setRole(nextRole);
    window.localStorage.setItem(ROLE_KEY, nextRole);
    if (nextRole === "admin") navigate("/admin/kasir");
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />

      <div className="container-width flex-1 py-24">
        <div className="flex flex-col gap-6 lg:flex-row lg:gap-8">
          <div className="flex-1">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-muted-foreground mb-2">Kasir</p>
                <h1 className="text-3xl sm:text-4xl font-bold text-white">Pesan dari Menu</h1>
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

            <div onClick={onAddToCartClick} className="cursor-pointer">
              <Suspense fallback={<div className="text-muted-foreground">Loading menu...</div>}>
                <MenuItems />
              </Suspense>
            </div>

            <div className="mt-6 text-xs text-muted-foreground">
              Coming soon: klik kartu menu untuk menambahkan ke keranjang.
            </div>
          </div>

          <aside className="w-full lg:w-[380px]">
            <div className="rounded-[2rem] border border-border bg-background/70 p-6 shadow-2xl shadow-black/20">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-white">Keranjang</h2>
                <div className="text-sm text-muted-foreground">{lines.length} item</div>
              </div>

              <div className="mt-4 space-y-3">
                {lines.length === 0 ? (
                  <div className="text-sm text-muted-foreground">Keranjang masih kosong.</div>
                ) : (
                  lines.map((l) => (
                    <div key={l.id} className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-white font-medium">{l.name}</div>
                        <div className="text-muted-foreground text-sm">{l.priceText}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          className="px-2 py-1 rounded-lg border border-border bg-background/50"
                          onClick={() =>
                            setLines((prev) =>
                              prev
                                .map((x) => (x.id === l.id ? { ...x, qty: x.qty - 1 } : x))
                                .filter((x) => x.qty > 0)
                            )
                          }
                        >
                          -
                        </button>
                        <div className="min-w-[28px] text-center text-white">{l.qty}</div>
                        <button
                          className="px-2 py-1 rounded-lg border border-border bg-background/50"
                          onClick={() =>
                            setLines((prev) => prev.map((x) => (x.id === l.id ? { ...x, qty: x.qty + 1 } : x)))
                          }
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="mt-6 border-t border-border pt-4">
                <div className="flex items-center justify-between">
                  <div className="text-muted-foreground">Total</div>
                  <div className="text-white font-bold">{formatRupiah(cartTotal)}</div>
                </div>

                <button
                  onClick={placeOrder}
                  disabled={role !== "customer" || lines.length === 0}
                  className={
                    role !== "customer" || lines.length === 0
                      ? "w-full mt-4 px-4 py-3 rounded-xl bg-muted/50 text-muted-foreground cursor-not-allowed"
                      : "w-full mt-4 px-4 py-3 rounded-xl bg-primary text-slate-50 hover:bg-primary/90 transition"
                  }
                >
                  Pesan
                </button>

                <div className="mt-2 text-xs text-muted-foreground">
                  Pesanan akan muncul di halaman Admin Kasir (read-only).
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Kasir;

