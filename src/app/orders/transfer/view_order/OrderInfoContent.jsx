"use client";

import { useSearchParams } from "next/navigation";
import transferData from "../../../Data/transfer.json";
import "./order-info.css";

export default function OrderInfoContent() {
  const searchParams = useSearchParams();
  const orderNo = searchParams.get("orderNo");
  const order = transferData.find((item) => item.orderNo === orderNo) ?? transferData[0];
  const date = new Date(order.date).toLocaleString("en-AU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

  return (
    <div className="order-info-details">
     
      <div><span>Order number</span><strong>{order.orderNo}</strong></div>
      <div><span>Order date</span><strong>{date}</strong></div>
      <div><span>Transfer type</span><strong>{order.type}</strong></div>
      <div><span>Status</span><strong>{order.status}</strong></div>
      <div><span>From</span><strong>{order.from}</strong></div>
      <div><span>To</span><strong>{order.to}</strong></div>
      <div className="order-info-notes"><span>Notes</span><strong>{order.notes || "—"}</strong></div>
    </div>
  );
}
