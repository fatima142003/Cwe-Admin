"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  CalendarDays,
  Info,
  MapPin,
  PackageCheck,
  Printer,
  ShieldCheck,
  Truck,
  UserRound,
  WalletCards,
} from "lucide-react";
import transferData from "../../../Data/transfer.json";
import Orders from "../../../Data/Order.json";
import "./view.css";

export default function ViewOrder() {
  return (
    <Suspense fallback={<main className="view-order-page">Loading order…</main>}>
      <ViewOrderContent />
    </Suspense>
  );
}

function ViewOrderContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const orderNo = searchParams.get("orderNo");
  const order = transferData.find((item) => item.orderNo === orderNo) ?? transferData[0];
  const [note, setNote] = useState(order.notes ?? "");
  const isCompleted = order.status.toUpperCase() === "COMPLETED";
  const orderSummary = Orders[0];
  const orderDate = new Date(order.date).toLocaleString("en-AU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  const renderRouteNode = (icon, label, title, detail, tone = "blue", extra) => {
    const Icon = icon;
    return (
      <div className="transfer-route-node">
        <span className="transfer-route-label"><Icon className={`route-icon tone-${tone}`} size={16} strokeWidth={1.9} aria-hidden="true" />{label}</span>
        <strong>{title}</strong>
        {detail && <small>{detail}</small>}
        {extra && <small>{extra}</small>}
      </div>
    );
  };

  return (
    <main className="view-order-page">
      <header className="view-order-topbar">
        <div className="view-order-heading">
          <button className="view-order-back" type="button" onClick={() => router.push("/orders/transfer")}>
            <ArrowLeft size={16} /> Back
          </button>
          <h1>Order #{order.orderNo}</h1>
          <span className={`view-order-status ${isCompleted ? "is-completed" : "is-pending"}`}>
            {isCompleted ? <ShieldCheck size={14} /> : <Info size={14} />}
            {order.status}
          </span>
        </div>
        <div className="view-order-actions">
          <button className="action-pickup" type="button" onClick={() => router.push(`/orders/transfer/printPickup?orderNo=${encodeURIComponent(order.orderNo)}`)}>
            <Printer size={15} /> Print PickUp
          </button>
          <button className="action-delivery" type="button">
            <Truck size={15} /> Print Delivery
          </button>
          <button className="action-info" type="button" onClick={() => window.location.assign(`/orders/transfer/view_order/order-info?orderNo=${encodeURIComponent(order.orderNo)}`)}>
            <Info size={15} /> Order Info
          </button>
        </div>
      </header>

      <section className="order-summary-card" aria-labelledby="order-summary-title">
        <h2 id="order-summary-title" className="sr-only">Order summary</h2>
        <div className="summary-amount">
          <span className="summary-icon"><WalletCards size={19} /></span>
          <div>
            <span className="summary-label">Cash collected</span>
            <strong>{orderSummary.amount}</strong>
          </div>
        </div>
        <div className="summary-item">
          <span className="summary-icon summary-icon-purple"><UserRound size={18} /></span>
          <div><span className="summary-label">Customer</span><strong>{orderSummary.customer || order.from}</strong><small>{order.from}</small></div>
        </div>
        <div className="summary-item">
          <span className="summary-icon summary-icon-blue"><Banknote size={18} /></span>
          <div><span className="summary-label">Payment type</span><strong>{orderSummary.payment}</strong></div>
        </div>
        <div className="summary-item">
          <span className="summary-icon summary-icon-slate"><CalendarDays size={18} /></span>
          <div><span className="summary-label">Order date</span><strong>{orderDate}</strong></div>
        </div>
      </section>

      <section className="fx-route-grid" aria-label="Foreign exchange routes">
        <article className="fx-route-card">
          <header className="route-card-header route-header-dark">
            <div><strong>We buy FX</strong><span>Comes to us</span></div>
            <b>USD 100.00</b>
          </header>
          <div className="fx-route-flow">
            {renderRouteNode(UserRound, "From buy customer", orderSummary.customer, "Branch 1", "violet")}
            <ArrowRight className="route-arrow" size={17} strokeWidth={2} />
            {renderRouteNode(Truck, "Carried by", "Not assigned", "Authorized", "teal")}
            <ArrowRight className="route-arrow" size={17} strokeWidth={2} />
            {renderRouteNode(Banknote, "To buy vault", "TMEX", orderSummary.vault, "blue")}
          </div>
        </article>

        <article className="fx-route-card">
          <header className="route-card-header route-header-dark">
            <div><strong>We sell FX</strong><span>Goes to customer</span></div>
            <b>EUR 100.00</b>
          </header>
          <div className="fx-route-flow">
            {renderRouteNode(Banknote, "From sell vault", "TMEX", orderSummary.vault, "blue")}
            <ArrowRight className="route-arrow" size={17} strokeWidth={2} />
            {renderRouteNode(Truck, "Carried by", "Not assigned", "Authorized", "teal")}
            <ArrowRight className="route-arrow" size={17} strokeWidth={2} />
            {renderRouteNode(UserRound, "To sell customer", order.from, "Branch 1", "violet")}
          </div>
        </article>
      </section>

      <section className="collection-card" aria-label="AUD collection route">
        <header className="route-card-header route-header-primary">
          <div><strong>We get AUD</strong><span>Comes back to us</span></div>
          <b>AUD</b>
        </header>
        <div className="collection-route-flow">
          {renderRouteNode(MapPin, "From AUD pickup location", "Branch 1", undefined, "violet")}
          <ArrowRight className="route-arrow collection-arrow" size={20} strokeWidth={2} />
          {renderRouteNode(Truck, "Carried by", "Not assigned", "Authorized", "teal")}
          <ArrowRight className="route-arrow collection-arrow" size={20} strokeWidth={2} />
          {renderRouteNode(PackageCheck, "Dropped to storage", order.from, "Bag BAG-000123", "amber")}
        </div>
        <div className="settlement-vault">
          <Banknote size={15} /> <span>AUD settlement vault</span><strong>TMEX</strong><span>{order.to}</span>
        </div>
      </section>

      <section className="view-order-notes">
        <label htmlFor="transfer-order-note">Notes</label>
        <textarea id="transfer-order-note" placeholder="Add a note to this transfer" value={note} onChange={(event) => setNote(event.target.value)} />
      </section>

      <section className="vault-order-lifecycle" aria-labelledby="lifecycle-title">
        <div className="lifecycle-heading-row">
          <div className="lifecycle-tabs">
            <h2 id="lifecycle-title"><PackageCheck size={16} /> Life cycle</h2>
          </div>
          <span className={`view-order-status ${isCompleted ? "is-completed" : "is-pending"}`}>{order.status}</span>
        </div>
        <article className="lifecycle-panel">
          <header className="lifecycle-panel-header">
            <div className="lifecycle-panel-title"><h3>{order.type}</h3></div>
            <time dateTime={order.date}>{orderDate}</time>
          </header>
          <ol className={`order-lifecycle-timeline ${isCompleted ? "is-completed" : "is-pending"}`}>
            <li className="is-done">
              <span className="order-lifecycle-marker">1</span>
              <span className="order-lifecycle-label">From</span>
              <div className="order-lifecycle-detail"><MapPin size={16} /><strong>{order.from}</strong><small>{orderDate}</small></div>
            </li>
            <li className={isCompleted ? "is-done" : "is-current"}>
              <span className="order-lifecycle-marker">2</span>
              <span className="order-lifecycle-label">To</span>
              <div className="order-lifecycle-detail"><MapPin size={16} /><strong>{order.to}</strong><small>{order.status}</small></div>
            </li>
          </ol>
        </article>
      </section>
    </main>
  );
}
