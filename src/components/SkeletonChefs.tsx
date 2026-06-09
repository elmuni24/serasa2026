import React from "react";

const SkeletonChefs = () => {
  return (
    <section className="section-padding bg-muted/30">
      <div className="container-width">
        <div className="text-center mb-12">
          <div className="h-4 bg-slate-700 rounded w-1/4 mx-auto mb-4 animate-pulse"></div>
          <div className="h-10 bg-slate-700 rounded w-1/2 mx-auto animate-pulse"></div>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-muted/70 rounded-lg p-6">
              <div className="h-48 bg-slate-700 rounded mb-4 animate-pulse"></div>
              <div className="h-6 bg-slate-700 rounded w-3/4 mb-2 animate-pulse"></div>
              <div className="h-3 bg-slate-600 rounded mb-3 animate-pulse"></div>
              <div className="space-y-2">
                <div className="h-3 bg-slate-600 rounded animate-pulse"></div>
                <div className="h-3 bg-slate-600 rounded animate-pulse"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkeletonChefs;
