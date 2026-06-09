import React from "react";

const SkeletonFooter = () => {
  return (
    <footer className="bg-muted/50 border-t mt-12 md:mt-20">
      <div className="container-width py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="space-y-4">
              <div className="h-6 bg-slate-700 rounded w-3/4 animate-pulse"></div>
              <div className="space-y-2">
                <div className="h-3 bg-slate-600 rounded animate-pulse"></div>
                <div className="h-3 bg-slate-600 rounded animate-pulse"></div>
                <div className="h-3 bg-slate-600 rounded w-2/3 animate-pulse"></div>
              </div>
            </div>
          ))}
        </div>
        <div className="border-t border-border mt-8 pt-8">
          <div className="h-3 bg-slate-700 rounded w-1/2 mx-auto animate-pulse"></div>
        </div>
      </div>
    </footer>
  );
};

export default SkeletonFooter;
