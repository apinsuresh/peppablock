import React from "react";

export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-6 lg:px-8">
      <div className="h-8 w-48 animate-pulse rounded-lg bg-brand-light-grey" />
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
        {[1, 2, 3, 4].map((item) => (
          <div key={item} className="space-y-3">
            <div className="aspect-square w-full animate-pulse rounded-xl bg-brand-light-grey" />
            <div className="h-4 w-3/4 animate-pulse rounded bg-brand-light-grey" />
            <div className="h-4 w-1/3 animate-pulse rounded bg-brand-light-grey" />
          </div>
        ))}
      </div>
    </div>
  );
}
