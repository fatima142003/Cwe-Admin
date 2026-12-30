"use client";

import { Suspense, useState } from "react";
import transferData from "../../../Data/transfer.json";
import Orders from "../../../Data/Order.json";
import { User, Banknote, CalendarCheck, ArrowRight, Truck,MapPin,PackageCheck} from "lucide-react";
import "./view.css";
import { useRouter, useSearchParams } from "next/navigation";


export default function ViewOrder(){
    return <Suspense fallback={<main className="view-order-page">Loading order…</main>}><ViewOrderContent /></Suspense>;
}

function ViewOrderContent(){
    const searchParams = useSearchParams();
    const orderNo = searchParams.get("orderNo");
    const order = transferData.find((item) => item.orderNo === orderNo) ?? transferData[0];
    const [note, setNote] = useState(order.notes ?? "");
    const isCompleted = order.status.toUpperCase() === "COMPLETED";
    const lifecycle = [
        { title: "Order received", location: order.from, detail: "Transfer created at source vault" },
        { title: "Packed for dispatch", location: order.from, detail: "Prepared for dispatch" },
        { title: "In transit", location: "Carrier not assigned", detail: "Transfer leaves the source vault" },
        { title: "Delivered", location: order.to, detail: "Received at destination vault" },
    ];
    const receiptLifecycle = [
        { title: "Awaiting receipt", location: order.to, detail: "Transfer expected at destination" },
        { title: "Received at vault", location: order.to, detail: "Transfer arrived at destination" },
        { title: "Being checked", location: order.to, detail: "Contents checked at destination" },
        { title: "Completed", location: order.to, detail: "Vault transfer completed" },
    ];
    const router=useRouter();

    return(
        <main className="view-order-page">
            <div className="view-order-header">
                <h3>Order {order.orderNo}</h3>
                <span className="view-order-status">{order.status}</span>
            </div>

            <div className="view-order-actions">
                <button type="button"
                 onClick={() => router.push(`/orders/transfer/printPickup?orderNo=${encodeURIComponent(order.orderNo)}`)}>Print PickUp</button>
                <button type="button">Print Delivery</button>
                <button type="button" onClick={() => router.push(`/orders/transfer/view_order/order-info?orderNo=${encodeURIComponent(order.orderNo)}`)}>Order Info</button>
            </div>
            <h4 className="order-info-title">Order Info</h4>

        <section className="order-info">
            <div className="order-info-item">
                <span>Cash Collected</span>
                <h2>{Orders[0].amount}</h2>
            </div>
            <div className="order-info-item">
                <span><User size={18}/>Customer</span>
                <strong>{order.from}</strong>
                <span> Branch 1</span>
            </div>
            <div className="order-info-item">
                <span><Banknote size={18}/>Payment Type</span>
                <h2>{Orders[0].payment}</h2>
            </div>
            <div className="order-info-item">
                <span><CalendarCheck size={18}/>Order Date</span>
                <span>{Orders[0].date}</span>
            </div>
        </section>
        <section className="fx-route-grid">
            <article className="fx-route-card">
                <header>
                    <strong>We buy FX</strong>
                    <span>Comes to us</span>
                    <b>USD 100.00</b>
                </header>
                <div className="fx-route-flow">
                    <div>
                        <span><User size={18}/>From buy customer</span>
                        <strong>{Orders[0].customer}</strong>
                        <small>Branch 1</small>
                    </div>
                    <ArrowRight size={18}/>
                    <div>
                        <span><Truck size={18}/>Carried by</span>
                        <strong>Not assigned</strong>
                        <small>Authorized</small>
                    </div>
                    <ArrowRight size={18}/>
                    <div>
                        <span><Banknote size={18}/>To buy vault</span>
                        <strong>TMEX</strong>
                        <small>{Orders[0].vault}</small>
                    </div>
                </div>
            </article>

            <article className="fx-route-card">
                <header>
                    <strong>We sell FX</strong>
                    <span>Goes to customer</span>
                    <b>EUR 100.00</b>
                </header>
                <div className="fx-route-flow">
                    <div>
                        <span><Banknote size={18}/>From sell vault</span>
                        <strong>TMEX</strong>
                        <small>{Orders[0].vault}</small>
                    </div>
                    <ArrowRight size={18}/>
                    <div>
                        <span><Truck size={18}/>Carried by</span>
                        <strong>Not assigned</strong>
                        <small>Authorized</small>
                    </div>
                    <ArrowRight size={18}/>
                    <div>
                        <span><User size={18}/>To sell customer</span>
                        <strong>{order.from}</strong>
                        <small>Branch 1</small>
                    </div>
                </div>
            </article>
        </section>
      <section>
        <div className="Collection card-heading">
            <strong>We Get AUD</strong>
            <span>Comes Back To Us</span>
            <b>AUD</b>
            </div>
            <div className="Collection Card Content">
                <div>
                    <strong><MapPin size={20}/>From AUD Pickup Location</strong>
                    <span>Branch 1</span>
                </div>
                <b><ArrowRight size={25}/></b>
                <div>
                    <span><Truck size={20}/>Carried By</span>
                <strong>Not Assigned</strong>
                <small>Authorized</small>  

                </div>
                <b><ArrowRight size={25}/></b>

                <div>
                     <span><PackageCheck size={20}/>Dropped to storage</span>
                <strong>{order.from}</strong>
                <small>Bag<strong>BAG-000123</strong></small>  

                </div>
                 </div>
                 <div className="Settlement vault">
                   ▣ AUD settlement vault &nbsp; <b>TMEX</b>
                   &nbsp; {order.to}

                 </div>
      </section>
        <section className="Notes">
            <div className="Notes-Card">
                <h3>Notes</h3>
                 <textarea
                 placeholder="This is a Note."
                 value={note}
                onChange={(e) => setNote(e.target.value)}
                  />

            </div>
        </section>
        <section className="vault-order-lifecycle">
            <h2>Vault Order Life Cycle</h2>
            {[
                { title: "Vault transfer (Delivery)", steps: lifecycle },
                { title: "Destination vault receipt", steps: receiptLifecycle },
            ].map((flow) => (
                <article
                    className={`vault-order-lifecycle-card ${isCompleted ? "is-completed" : "is-in-progress"}`}
                    key={flow.title}
                >
                    <header>
                        <div>
                            <h3>{flow.title}</h3>
                            <span>· {order.type}</span>
                        </div>
                        <p>{isCompleted ? "4/4 Completed" : "0/4 Pending"}</p>
                    </header>
                    <ol>
                        {flow.steps.map((step, index) => {
                            const complete = isCompleted;
                            return (
                                <li className={complete ? "is-complete" : "is-pending"} key={step.title}>
                                    <h4>{step.title}</h4>
                                    <div className="vault-lifecycle-detail">
                                        <strong>{step.location}</strong>
                                        <small>{step.detail}</small>
                                    </div>
                                </li>
                            );
                        })}
                    </ol>
                </article>
            ))}
        </section>
        </main>
    )



}
