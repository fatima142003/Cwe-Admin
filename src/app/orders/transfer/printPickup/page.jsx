"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import transferData from "../../../Data/transfer.json";
import Orders from "../../../Data/Order.json"
import "./printPickup.css";

export default function PrintPickup() {
  return <Suspense fallback={<main className="pickup-page">Loading pickup list…</main>}><PrintPickupContent /></Suspense>;
}

function PrintPickupContent() {
  const searchParams = useSearchParams();
  const orderNo = searchParams.get("orderNo");
  const order = transferData.find((item) => item.orderNo === orderNo) ?? transferData[0];
  const orderDate = new Date(order.date).toLocaleString("en-AU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
  const handlePrint = () => {
    const originalTitle = document.title;
    document.title = `FX_Pickup_Item_List_${order.orderNo}`;
    const restoreTitle = () => {
      document.title = originalTitle;
      window.removeEventListener("afterprint", restoreTitle);
    };

    window.addEventListener("afterprint", restoreTitle);
    window.print();
  };

  return (
    <main className="pickup-page">
      <div className="pickup-actions">
        <button type="button" onClick={handlePrint}>Print Pickup</button>
        <button type="button" onClick={() => window.history.back()}>Back</button>
      </div>

      <article className="pickup-document">
        <header className="pickup-header">
          <h1><span className="pickup-logo">CW</span> Currency Wise.</h1>
          <strong>FX Pickup Item List</strong>
        </header>

        <section className="pickup-order-meta">
          <div><label>Order No</label><strong>{order.orderNo}</strong></div>
          <div className="pickup-date"><label>Order Date</label><strong>{orderDate}</strong></div>
          <div><label>Customer</label><strong>{order.from}</strong></div>
          <div><label>Prepared By</label><strong>XYZ</strong></div>
          <div><label>Payment Type</label><strong>{Orders[0].payment}</strong></div>
        </section>

        <section className="pickup-route">
          <h2>Pickup Route</h2>
          <div className="pickup-route-grid">
            <div><label>FX Pickup From Customer Location</label><strong>Branch 1</strong></div>
            <div><label>FX Deliver To Vault, Location</label><strong>{transferData[0].to}</strong></div>
            <div><label>FX Pickup By Authorised Person</label><strong>{Orders[0].customer}</strong></div>
          </div>
        </section>

        <section className="pickup-items">
          <h2>FX items to be picked up</h2>
          <table>
            <thead><tr><th>Currency</th><th>Description</th><th>FX Amount</th><th>AUD Value</th></tr></thead>
            <tbody><tr><td colSpan="4" className="pickup-empty">Item details are not available for this transfer.</td></tr></tbody>
          </table>
          <div className="pickup-total"><span>Total FX value (AUD equivalent) · 0 items</span><strong>—</strong></div>
        </section>

        <section className="pickup-settlement">
          <h2>AUD to be picked up with this order — Settlement: —</h2>
          <div className="pickup-settlement-grid">
            <div><label>AUD Deliver To Vault</label><strong>{order.to}</strong></div>
            <div><label>AUD Deliver To Vault Location</label><strong>{Orders[0].vault}</strong></div>
            <div><label>AUD Pickup Authorised Person</label><strong>{Orders[0].customer}</strong></div>
            <div><label>AUD Pickup Customer Location</label><strong>{transferData[0].from}</strong></div>
            <div className="pickup-settlement-amount"><label>AUD Settlement Amount</label><strong>—</strong></div>
          </div>
        </section>

        <section className="pickup-handover">
          <h2>Handover confirmation</h2>
          <div className="pickup-signatures">
            <div>Prepared by (Dealing Desk) · Date</div>
            <div>Handed over by (Customer / Authorised Representative) · Date</div>
            <div>Collected by (CIT Courier) · Company / ID · Date</div>
            <div>Received into vault by (Vault Officer) · Date</div>
          </div>
        </section>
        <footer className="pickup-footer">Page 1</footer>
      </article>
    </main>
  );
}
