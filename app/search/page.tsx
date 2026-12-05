import type { Metadata } from "next";
import { Suspense } from "react";
import SearchPageContent from "./search-page-content";

export const metadata: Metadata = {
  title: "Search the Text",
  description: "Search Dalailul Khairat and jump directly to a passage.",
};

export default function SearchPage() {
  return (
    <Suspense fallback={<SearchFallback />}>
      <SearchPageContent />
    </Suspense>
  );
}

function SearchFallback() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-5 sm:py-12">
      <p className="text-[10px] font-black uppercase tracking-[.18em] text-primary-dark">Find a passage</p>
      <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-foreground">Search the text</h1>
      <div className="mt-6 rounded-[18px] border border-line bg-surface p-5 text-sm text-text-secondary">Preparing search…</div>
    </div>
  );
}
