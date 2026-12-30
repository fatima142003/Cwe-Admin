"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import OrderInfoContent from "../OrderInfoContent";

export default function OrderInfoPage() {
  return <Suspense fallback={<main className="order-info-page">Loading order information…</main>}><OrderInfoPageContent /></Suspense>;
}

function OrderInfoPageContent() {
  const searchParams = useSearchParams();
  const orderNo = searchParams.get("orderNo");
  const backHref = orderNo
    ? `/orders/transfer/view_order?orderNo=${encodeURIComponent(orderNo)}`
    : "/orders/transfer";

  return (
    <main className="order-info-page">
      <Link className="order-info-back" href={backHref}>← Back to order</Link>
      <section className="order-info-card">
        <h1>Order Info</h1>
        <Suspense fallback={<p>Loading order information…</p>}><OrderInfoContent /></Suspense>
      </section>
    </main>
  );
}
