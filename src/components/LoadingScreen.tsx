import React from "react";

const LoadingScreen = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background text-foreground px-6">
      <div className="rounded-3xl border border-border bg-muted/80 p-10 text-center shadow-2xl shadow-black/20 backdrop-blur-xl">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary animate-fade-in-out">
          <div className="loader"></div>
        </div>
        <h2 className="text-2xl font-semibold mb-2">Memuat Warung Serasa...</h2>
        <p className="text-sm text-muted-foreground max-w-xs mx-auto">
          Mohon tunggu sebentar, kami sedang menyiapkan tampilan dan menu khusus untuk Anda.
        </p>
      </div>
    </div>
  );
};

export default LoadingScreen;
