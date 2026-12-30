"use client";

import { Suspense, useEffect } from "react";
import { useRouter } from "next/navigation";
import OrderInfoContent from "../../OrderInfoContent";

export default function OrderInfoModal() {
  const router = useRouter();

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") router.back();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [router]);

  return (
    <div className="order-info-modal-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) router.back();
    }}>
      <section className="order-info-modal" role="dialog" aria-modal="true" aria-labelledby="order-info-modal-title">
        <button className="order-info-close" type="button" aria-label="Close order information" onClick={() => router.back()}>×</button>
        <h1 id="order-info-modal-title">Order Info</h1>
        <Suspense fallback={<p>Loading order information…</p>}><OrderInfoContent /></Suspense>
      </section>
    </div>
  );
}
