import React from "react";

const SkeletonCard = () => {
  return (
    <div className="rounded-lg border border-border bg-muted/70 text-foreground shadow-xl shadow-black/10 overflow-hidden">
      <div className="h-44 bg-slate-700 animate-pulse"></div>
      <div className="p-6">
        <div className="h-6 bg-slate-600 rounded w-3/4 mb-3 animate-pulse"></div>
        <div className="h-4 bg-slate-600 rounded w-1/2 mb-2 animate-pulse"></div>
        <div className="h-3 bg-slate-600 rounded w-5/6 mt-2 animate-pulse"></div>
      </div>
    </div>
  );
};

export default SkeletonCard;
