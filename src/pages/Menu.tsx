import React, { Suspense, useEffect } from "react";
import LoadingScreen from "@/components/LoadingScreen";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Logo from "../assets/images/logo.png";

const MenuItems = React.lazy(() => import("@/components/MenuItems"));

const Menu = () => {
  useEffect(() => {
    document.title = "Menu - Warung Serasa";
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />

      <main className="container-width flex-1 py-20">
        <section className="relative overflow-hidden rounded-[2rem] border border-border bg-background/70 p-8 shadow-2xl shadow-black/20">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-secondary/10 pointer-events-none"></div>
          <div className="relative z-10 grid gap-10 lg:grid-cols-[1.3fr_0.9fr] items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] mb-4" style={{ color: "#facc15" }}>
                Menu Warung Serasa
              </p>
              <h1 className="text-4xl sm:text-5xl font-playfair font-bold text-white leading-tight mb-6">
                Rasa rumahan, porsi pas, harga bersahabat
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                Pilihan lauk dan nasi ala warung: ayam goreng, ayam geprek, sambal pedas, plus camilan goreng yang pas buat ngenyangin. Rasa rumahan, harga ramah, cocok buat makan sehari-hari.
              </p>
              <div className="mt-8 inline-flex rounded-full border border-primary/30 bg-primary/5 p-4 text-sm text-slate-100 shadow-sm shadow-primary/10">
                <span className="font-semibold">Note : </span> Harga dan Menu bisa berubah sewaktu-waktu
              </div>
            </div>

            <div className="flex justify-center">
              <div className="relative w-52 h-52 rounded-full border border-primary/30 bg-white/5 shadow-xl shadow-primary/20 backdrop-blur-sm animate-fade-in-out overflow-hidden">
  <img
    src={Logo}
    alt="Logo Warung Serasa"
    loading="lazy"
    className="w-full h-full object-cover"
  />
</div>
            </div>
          </div>
        </section>

        <section className="mt-16">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-muted-foreground mb-2">
                Pilihannya
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                Menu Andalan Warung Serasa
              </h2>
            </div>
            <div className="rounded-2xl bg-muted/40 px-4 py-3 text-sm text-muted-foreground shadow-lg shadow-black/10">
              Semua item ditampilkan dengan tampilan responsif untuk desktop dan mobile.
            </div>
          </div>

          <Suspense fallback={<LoadingScreen />}>
            <MenuItems />
          </Suspense>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Menu;
