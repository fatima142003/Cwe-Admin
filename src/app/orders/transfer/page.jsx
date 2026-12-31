"use client";
import { useState } from "react";
import { Plus } from "lucide-react";
import transferData from "../../Data/transfer.json";
import { useRouter } from "next/navigation";
import "./transfer.css";


export default function TransferOrdersPage() {
  const router=useRouter();
  


  const[orders,setOrders]=useState(transferData)
  const[search,setSearch]=useState("");
  const[type,setType]=useState("");
  const[vaultfrom,setVaultFrom]=useState("");
const[vaultTo,setvaultTo]=useState("");
  const[status,setStatus]=useState("");


  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [openAction, setOpenAction] = useState(null);

  const filteredOrders = orders.filter((order) => {
    const orderDate = new Date(order.date);

    const matchesSearch = order.orderNo
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesType =
      !type || order.type === type;

    const matchesFrom =
      !vaultfrom || order.from === vaultfrom;

    const matchesTo =
      !vaultTo || order.to === vaultTo;

    const matchesStatus =
      !status || order.status === status;

    return (
      matchesSearch &&
      matchesType &&
      matchesFrom &&
      matchesTo &&
      matchesStatus
    );
  });

  const totalPages = Math.ceil(
    filteredOrders.length / itemsPerPage
  );

  const startIndex = (currentPage - 1) * itemsPerPage;

  const currentOrders = filteredOrders.slice(
    startIndex,
    startIndex + itemsPerPage
  );




const handleStatusChange = (id, newStatus) => {
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.id === id
          ? { ...order, status: newStatus }
          : order
      )
    );
  };

   const clearFilters = () => {
    setSearch("");
    setType("");
    setVaultFrom("");
    setvaultTo("");
    setStatus("");
    setCurrentPage(1);
  };



  const types = [...new Set(orders.map((o) => o.type))];
  const fromLocations = [...new Set(orders.map((o) => o.from))];
  const toLocations = [...new Set(orders.map((o) => o.to))];

  





  return (
    <main className="report-page transfer-orders">
      <div className="Page-header">
          <h3>Transfer Order</h3>
          <button type="button" onClick={() => router.push("/orders/transfer/newTransfer")}>
            <Plus size={11}/>
            New Transfer</button>
      </div>

      <section className="Filter Section transfer-filters">
        <input
          type="text"
        placeholder="Search Order Number"
        value={search}
          onChange={(e) => setSearch(e.target.value)}
        >
        </input>

      <input type="date" className="date-input" aria-label="Filter by date" />

              <select
          value={type}
          onChange={(e) => {
            setType(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="">Type</option>
          {types.map((type) => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
        
        <select
        value={vaultfrom}
        onChange={(e) => {
          setVaultFrom(e.target.value);
          setCurrentPage(1);
        }}>
          <option value="">From</option>
          {fromLocations.map((from) => (
            <option key={from} value={from}>{from}</option>
          ))}

        </select>

       <select
          value={vaultTo}
          onChange={(e) => {
            setvaultTo(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="">To</option>
          {toLocations.map((location) => (
            <option key={location} value={location}>
              {location}
            </option>
          ))}
        </select>

        <select
        value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="">Status</option>
          <option>Created </option>
          <option>Cancelled</option>
          <option>Completed</option>

        </select>

           <button className="clear-btn" onClick={clearFilters}>
            
          Clear Filters
        </button>
      </section>
         
         <div className="Transfer-order Table">
          <table>
            <thead>
              <tr>
                <th>Action</th>
                <th>Date</th>
                <th>Order_no</th>
                <th>Type</th>
                <th>From</th>
                <th>To</th>
                <th>Notes</th>
                <th>Status</th>
              </tr>
            </thead>
             <tbody>
            {currentOrders.length > 0 ? (
              currentOrders.map((order) => (
                <tr key={order.id}>

                  {/* Action */}
                  <td className="action-cell">
                   <button
                     type="button"
                     aria-label={`View order ${order.orderNo}`}
                     onClick={() =>
                       router.push(
                         `/orders/transfer/view_order?orderNo=${encodeURIComponent(order.orderNo)}`
                       )
                     }
                   >
                     ...
                   </button>
                  </td>

                  <td>{new Date(order.date).toLocaleDateString("en-AU")}</td>

                  <td>{order.orderNo}</td>

                  <td>
                    <span className={`type-badge ${
                      order.type === "BANK → VAULT"
                        ? "bank-type"
                        : order.type === "VAULT → BANK"
                        ? "vault-bank-type"
                        : "vault-type"
                    }`}>
                      {order.type}
                    </span>
                  </td>

                  <td>{order.from}</td>

                  <td>{order.to}</td>

                  <td>{order.notes}</td>

                
                  <td>
                    {order.status === "COMPLETED" ? (
                      <span className="completed-badge">
                        COMPLETED
                      </span>
                    ) : (
                      <select
                        className="status-select"
                        value={order.status}
                        onChange={(e) =>
                          handleStatusChange(
                            order.id,
                            e.target.value
                          )
                        }
                      >
                        <option value="Created">Created</option>
                        <option value="COMPLETED">Completed</option>
                      </select>
                    )}
                  </td>

                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="no-data">
                  No transfer orders found
                </td>
              </tr>
            )}
          </tbody>

          </table>
       
         </div>
         <div
         className="pagenination">
            <select
            value={itemsPerPage}
            onChange={(e) => {
              setItemsPerPage(Number(e.target.value));
              setCurrentPage(1);
            }}
          >
            <option value="10">10</option>
            <option value="20">20</option>
            <option value="50">50</option>
          </select>

          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
          >
            Previous
          </button>

          <span>
            Page {currentPage} of {Math.max(totalPages, 1)}
          </span>

          <button
            disabled={currentPage >= totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
          >
            Next
          </button>

         </div>
 
        
            
      


    </main>
  );
}
