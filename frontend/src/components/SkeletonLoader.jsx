import React from 'react';

export const ProductSkeleton = () => (
  <div className="bg-white rounded-2xl border border-slate-200/80 p-4 animate-pulse flex flex-col justify-between h-[380px]">
    <div className="w-full h-48 bg-slate-200 rounded-xl mb-4" />
    <div className="space-y-2 flex-1">
      <div className="h-4 bg-slate-200 rounded w-1/3" />
      <div className="h-5 bg-slate-200 rounded w-4/5" />
      <div className="h-4 bg-slate-200 rounded w-1/2" />
    </div>
    <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
      <div className="space-y-1">
        <div className="h-3 bg-slate-200 rounded w-12" />
        <div className="h-6 bg-slate-200 rounded w-20" />
      </div>
      <div className="h-9 w-20 bg-slate-200 rounded-xl" />
    </div>
  </div>
);

export const TableSkeleton = ({ rows = 5 }) => (
  <div className="w-full bg-white rounded-2xl border border-slate-200/80 p-4 space-y-4 animate-pulse">
    <div className="h-8 bg-slate-100 rounded-lg w-1/4" />
    {Array.from({ length: rows }).map((_, i) => (
      <div key={i} className="flex items-center justify-between py-2 border-b border-slate-100">
        <div className="h-5 bg-slate-200 rounded w-1/5" />
        <div className="h-5 bg-slate-100 rounded w-1/4" />
        <div className="h-5 bg-slate-100 rounded w-1/6" />
        <div className="h-5 bg-slate-200 rounded w-1/8" />
      </div>
    ))}
  </div>
);
