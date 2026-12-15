"use client";
import { useState } from "react";
import Link from "next/link";
import { RefreshCcw,ArrowUp,ArrowDown} from "lucide-react";
import ordersData from "../../Data/Order.json";
import "./wholesale.css";

const tabs=[
    "All",
    "Draft",
    "pending",
    "Pending Settlement",
    "Completed",
    "Resolve with Claim",
    "Cancelled"
];



export default function WholesaleOrdersPage() {
    const [activeTab, setActiveTab] = useState("All");
    const [search, setSearch] = useState("");
    const [vault, setVault] = useState("");
    const[orderType,setOrderType]=useState("");
    const[payment,setPayment]=useState("");
    const[customer,setCustomer]=useState("");
     const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
    const [orders, setOrders] = useState(ordersData);

  const filterOrders = orders.filter((order) => {
     return (
      order.id.toLowerCase().includes(search.toLowerCase()) &&
          (vault === "" || order.vault === vault) &&
      (orderType === "" || order.type === orderType) &&
      (payment === "" || order.payment === payment) &&
      (customer === "" || order.customer === customer) &&
      (activeTab === "All" || order.status.toLowerCase() === activeTab.toLowerCase())
     );
  }
);
  const totalPages = Math.max(1, Math.ceil(filterOrders.length / pageSize));
  const currentOrders = filterOrders.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

 const  clearFilters = ()=>{
    setSearch("");
    setVault("");
    setOrderType("");
    setPayment("");
    setCustomer("");
    setPage(1);
  };
 

  return (
    <main className="report-page wholesale-orders">
      <h1>Wholesale Orders</h1>
      <div className="page-header">
        <button className="Dashboard">Dealing DashBoard</button>
        <button className="Allocation">Realised Order Allocation</button>
        <button> <Link href="/orders/wholesale/create" className="Create Orders">
          Create Orders
        </Link>
        </button>
      </div>


   <section className="filter-section">
          <input
            type="text"
            placeholder="Search Order No"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
         

    <select className="vault" value={vault} onChange={(e)=> { setVault(e.target.value); setPage(1); }}>
        <option value="">Select Vaults</option>
        <option>HeadOffice</option>
        <option>Commender</option>
     <option>ABC</option>
     <option>Commander Vault</option>
    </select>
    
    <select className="Order" value={orderType} onChange={(e) => { setOrderType(e.target.value); setPage(1); }}>
        <option value="">Order Type</option>
        <option>Buy</option>
        <option>Sell</option>
        <option>Buy & Sell</option>

    </select>
    <select className="Payments" value={payment} onChange={(e) => { setPayment(e.target.value); setPage(1); }}>
        <option value="">PaymentType</option>
        <option>Cash</option>
        <option>Bank</option>
    </select>

     <select value={customer} onChange={(e) => { setCustomer(e.target.value); setPage(1); }}>
            <option value="">Filter by Customer</option>
            {[...new Set(orders.map((o) => o.customer))].map((name) => (
              <option key={name} value={name}>{name}</option>
            ))}
          </select>

      <input type="date" className="date-input" />

      <button className="clear-btn" onClick={clearFilters}>
            Clear Filters
          </button>
       
        <button className="refresh-btn" onClick={() => {
            setOrders([...ordersData]);
            clearFilters();
          }}>
            <RefreshCcw size={13} /> Refresh
          </button>
         </section>

        <section className="Tab Selection">
                {tabs.map((tab) => (
          <button
            key={tab}
            className={
              activeTab === tab
                ? "tab active-tab"
                : "tab"
            }
            onClick={() => {
              setActiveTab(tab);
              setPage(1);
            }}
          >
            {tab}
          </button>
        ))}

        </section>
        <section className="Order-Table">
            <div className="Table Scroll">
                <table>
                    <thead>
                       <tr>
                           <th>Actions</th>
                           <th>Order_No<ArrowUp size={11}/></th>
                           <th>Order Type<ArrowUp size={11}/></th>
                           <th>Customer/Supplier<ArrowUp size={11}/></th>
                           <th>Vault(Location)<ArrowUp size={11}/></th>
                           <th>Payment<ArrowUp size={11}/></th>
                           <th>Status<ArrowUp size={11}/></th>
                           <th>AML<ArrowUp size={11}/></th>
                           <th><ArrowUp size={11}/>Settlement</th>
                           <th>Notes<ArrowUp size={11}/></th>
                           <th>Dates<ArrowUp size={11}/></th>
                       </tr>
                    </thead>
                    <tbody>
                        {currentOrders.length > 0 ? (
                          currentOrders.map((order) => (
                            <tr key={order.id}>
                              <td>...</td>
                              <td>{order.id}</td>
                              <td>{order.type}</td>
                              <td>{order.customer}</td>
                              <td>{order.vault}</td>
                              <td>{order.payment}</td>
                              <td>
                                <select>
                                    <option>Draft</option>
                                    <option>Release</option>
                                    <option>Cancelled</option>
                                </select>
                               
                              </td>
                              <td>{order.aml}</td>
                              <td>{order.amount}</td>
                              <td>{order.notes}</td>
                              <td>{order.date}</td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan={11}>No orders found.</td>
                          </tr>
                        )}
                    </tbody>
                </table>
            </div>
            <div className="Pagination">
                    <select
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setPage(1);
            }}
          >
          <option value="10">10</option>
          <option value="20">20</option>
          <option value="30">30</option>
           </select>
            </div>
        </section>
         <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            Previous
          </button>

          <span>Page {page} of {totalPages} ({filterOrders.length} orders)</span>

          <button
            disabled={page >= totalPages}
            onClick={() => setPage(page + 1)}
          >
            Next
          </button>

    
      
    </main>
  );
}
