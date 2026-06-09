import React from "react";

const SkeletonHero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.3)), url(data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='800'%3E%3Crect fill='%23222' width='1200' height='800'/%3E%3C/svg%3E)" }}>
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <div className="mb-6 h-16 bg-slate-700 rounded animate-pulse"></div>
        <div className="mb-8 h-8 bg-slate-700 rounded w-2/3 mx-auto animate-pulse"></div>
        <div className="mb-8 space-y-3">
          <div className="h-4 bg-slate-600 rounded mx-auto w-3/4 animate-pulse"></div>
          <div className="h-4 bg-slate-600 rounded mx-auto w-2/3 animate-pulse"></div>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <div className="h-12 bg-slate-600 rounded w-32 mx-auto animate-pulse"></div>
          <div className="h-12 bg-slate-700 rounded w-32 mx-auto animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default SkeletonHero;
