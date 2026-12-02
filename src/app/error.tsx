"use client";

import { useEffect } from "react";
import Link from "next/link";
import { buttonClass } from "@/components/ui/Button";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-5 py-24 text-center">
      <h1 className="text-3xl font-extrabold sm:text-4xl">Something went wrong.</h1>
      <p className="mt-4 text-lg text-subtle">An unexpected error occurred while loading this page. Please try again.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <button type="button" onClick={reset} className={buttonClass("primary", "lg")}>
          Try again
        </button>
        <Link href="/" className={buttonClass("outline", "lg")}>
          Back to home
        </Link>
      </div>
    </section>
  );
}
