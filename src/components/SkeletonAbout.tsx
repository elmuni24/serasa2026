import React from "react";

const SkeletonAbout = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-width">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <div className="space-y-6">
            <div className="h-4 bg-slate-700 rounded w-1/3 animate-pulse"></div>
            <div className="h-12 bg-slate-700 rounded w-2/3 animate-pulse"></div>
            <div className="space-y-3">
              <div className="h-3 bg-slate-600 rounded animate-pulse"></div>
              <div className="h-3 bg-slate-600 rounded animate-pulse"></div>
              <div className="h-3 bg-slate-600 rounded w-5/6 animate-pulse"></div>
            </div>
            <div className="grid grid-cols-3 gap-4 pt-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="text-center">
                  <div className="h-8 bg-slate-700 rounded mb-2 animate-pulse"></div>
                  <div className="h-3 bg-slate-600 rounded animate-pulse"></div>
                </div>
              ))}
            </div>
          </div>
          <div className="h-96 bg-slate-700 rounded-lg animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default SkeletonAbout;
