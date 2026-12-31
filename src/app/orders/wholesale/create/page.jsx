
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import {
  X,
  Plus,
  Trash2,
  ChevronDown,
  ChevronUp,
  Package,
  Save,
} from "lucide-react";
import "./create-order.css";



export default function CreateOrder() {
  const router = useRouter();

  const [orderBy, setOrderBy] = useState("Customer");
  const [paymentType, setPaymentType] = useState("Cash");
  const [customer, setCustomer] = useState("");

  const [currencyLines, setCurrencyLines] = useState([
    {
      id: 1,
      currency: "",
      type: "Buy",
      fxAmount: "",
      denomination: "Any",
      rate: "",
      marketRate: "",
    },
  ]);

  const [audCharge, setAudCharge] = useState("");
  const [fxCharge, setFxCharge] = useState("");

  const [pickupOpen, setPickupOpen] = useState(true);
  const [notes, setNotes] = useState("");

  const [pickupData, setPickupData] = useState({
    customerLocation: "",
    pickupCIT: "",
    pickupPerson: "",
    deliverVault: "",
    vaultLocation: "",
    audPickupCIT: "",
    audPickupPerson: "",
    audCustomerLocation: "",
  });

  const [showAnalysis, setShowAnalysis] = useState(false);
  
  const{
    required,
    

  }=useForm();



  // Update currency line

  const updateCurrencyLine = (id, field, value) => {
    setCurrencyLines((prev) =>
      prev.map((line) =>
        line.id === id
          ? { ...line, [field]: value }
          : line
      )
    );
  };

  // Add currency row

  const addCurrencyLine = () => {
    setCurrencyLines((prev) => [
      ...prev,
      {
        id: Date.now(),
        currency: "",
        type: "Buy",
        fxAmount: "",
        denomination: "Any",
        rate: "",
        marketRate: "",
      },
    ]);
  };

  // Delete currency row

  const deleteCurrencyLine = (id) => {
    setCurrencyLines((prev) =>
      prev.filter((line) => line.id !== id)
    );
  };

  // Calculate AUD value

  const calculateAUD = (line) => {
    const amount = Number(line.fxAmount) || 0;
    const rate = Number(line.rate) || 0;

    return amount * rate;
  };

  const currencyTotal = currencyLines.reduce(
    (total, line) => total + calculateAUD(line),
    0
  );

  const orderTotal =
    currencyTotal +
    (Number(audCharge) || 0) +
    (Number(fxCharge) || 0);

  const formatAUD = (value) =>
    value.toLocaleString("en-AU", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  // Update pickup fields

  const updatePickup = (e) => {
    setPickupData({
      ...pickupData,
      [e.target.name]: e.target.value,
    });
  };

  // Submit order

  const handleSubmit = (e) => {
    e.preventDefault();

    const newOrder = {
      id: `YS-${Date.now().toString().slice(-4)}`,
      orderBy,
      paymentType,
      customer,
      currencyLines,
      audCharge,
      fxCharge,
      total: orderTotal,
      pickupData,
      notes,
      status: "Draft",
      createdAt: new Date().toISOString(),
    };

    const existingOrders = JSON.parse(
      localStorage.getItem("wholesaleOrders") || "[]"
    );

    localStorage.setItem(
      "wholesaleOrders",
      JSON.stringify([...existingOrders, newOrder])
    );

    alert("Order created successfully!");

    router.push("/orders/wholesale");
  };

  return (
    <div className="create-order-wrapper">

    

      {/* MAIN FORM */}

      <main className="create-order-main">

        <form onSubmit={handleSubmit}>

          <div className="create-card">

            {/* FORM TITLE */}

            <div className="create-title-row">
              <h3>Create New Order</h3>

              <span className="settlement-badge">
                ◎ AUD Settlement: Receivable
              </span>
            </div>

            {/* ORDER BY AND PAYMENT */}

            <div className="radio-sections">

              <div className="radio-group">
                <label>Order By <span>*</span></label>

                <div className="radio-options">
                  {["Customer", "Supplier"].map((item) => (
                    <label key={item}>
                      <input
                        type="radio"
                        name="orderBy"
                        value={item}
                        checked={orderBy === item}
                        onChange={(e) => setOrderBy(e.target.value)}
                      />
                      {item}
                    </label>
                  ))}
                </div>
              </div>

              <div className="radio-group">
                <label>Payment Type <span>*</span></label>

                <div className="radio-options">
                  {["Cash", "Bank"].map((item) => (
                    <label key={item}>
                      <input
                        type="radio"
                        name="paymentType"
                        value={item}
                        checked={paymentType === item}
                        onChange={(e) => setPaymentType(e.target.value)}
                      />
                      {item}
                    </label>
                  ))}
                </div>
              </div>

            </div>

            {/* CUSTOMER */}

            <div className="customer-field">
              <label>
                Select {orderBy} <span>*</span>
              </label>

              <select
                value={customer}
                onChange={(e) => setCustomer(e.target.value)}
                required
              >
                <option value="">— select —</option>
                <option value="Australian Exchange Pty Ltd">
                  Australian Exchange Pty Ltd
                </option>
                <option value="Business Customer AAAAA">
                  Business Customer AAAAA
                </option>
                <option value="Shelley Charles">
                  Shelley Charles
                </option>
                <option value="Global Currency Exchange">
                  Global Currency Exchange
                </option>
              </select>
            </div>

            {/* CURRENCY SECTION */}

            <div className="currency-section">

              <label className="section-label">Currencies</label>

              <div className="currency-table-wrapper">

                <table className="currency-table">

                  <thead>
                    <tr>
                      <th>CURRENCY</th>
                      <th>WE</th>
                      <th>FX AMOUNT</th>
                      <th>DENOMINATION</th>
                      <th>RATE</th>
                      <th>MKT RATE</th>
                      <th>AUD VALUE</th>
                      <th>ACTION</th>
                    </tr>
                  </thead>

                  <tbody>
                    {currencyLines.map((line) => (
                      <tr key={line.id}>

                        <td>
                          <select
                            value={line.currency}
                            onChange={(e) =>
                              updateCurrencyLine(
                                line.id,
                                "currency",
                                e.target.value
                              )
                            }
                            required
                          >
                            <option value="">Select...</option>
                            <option value="USD">USD</option>
                            <option value="EUR">EUR</option>
                            <option value="GBP">GBP</option>
                            <option value="NZD">NZD</option>
                            <option value="INR">INR</option>
                            <option value="JPY">JPY</option>
                            <option value="SGD">SGD</option>
                          </select>
                        </td>

                        <td>
                          <select
                            className="buy-sell-select"
                            value={line.type}
                            onChange={(e) =>
                              updateCurrencyLine(
                                line.id,
                                "type",
                                e.target.value
                              )
                            }
                          >
                            <option value="Buy">Buy</option>
                            <option value="Sell">Sell</option>
                          </select>
                        </td>

                        <td>
                          <input
                            type="number"
                            min="0"
                            step="0.01"
                            placeholder=""
                            value={line.fxAmount}
                            onChange={(e) =>
                              updateCurrencyLine(
                                line.id,
                                "fxAmount",
                                e.target.value
                              )
                            }
                            required
                          />
                        </td>

                        <td>
                          <select
                            value={line.denomination}
                            onChange={(e) =>
                              updateCurrencyLine(
                                line.id,
                                "denomination",
                                e.target.value
                              )
                            }
                          >
                            <option>Any</option>
                            <option>5</option>
                            <option>10</option>
                            <option>20</option>
                            <option>50</option>
                            <option>100</option>
                          </select>
                        </td>

                        <td>
                          <input
                            type="number"
                            min="0"
                            step="0.000001"
                            value={line.rate}
                            onChange={(e) =>
                              updateCurrencyLine(
                                line.id,
                                "rate",
                                e.target.value
                              )
                            }
                          />
                        </td>

                        <td>
                          <input
                            type="number"
                            min="0"
                            step="0.000001"
                            placeholder="-"
                            value={line.marketRate}
                            onChange={(e) =>
                              updateCurrencyLine(
                                line.id,
                                "marketRate",
                                e.target.value
                              )
                            }
                          />
                        </td>

                        <td className="aud-value">
                          {formatAUD(calculateAUD(line))}
                        </td>

                        <td>
                          <button
                            type="button"
                            className="delete-line-btn"
                            onClick={() => deleteCurrencyLine(line.id)}
                            disabled={currencyLines.length === 1}
                          >
                            <Trash2 size={15} />
                          </button>
                        </td>

                      </tr>
                    ))}
                  </tbody>

                </table>

              </div>

              {/* ADD CURRENCY */}

              <button
                type="button"
                className="add-currency-btn"
                onClick={addCurrencyLine}
              >
                <Plus size={17} />
                Add currency line
              </button>

            </div>

            {/* CHARGES AND TOTAL */}

            <div className="charges-section">

              <div className="charge-row">
                <label>AUD Delivery Charge</label>

                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={audCharge}
                  onChange={(e) => setAudCharge(e.target.value)}
                />
              </div>

              <div className="charge-row">
                <label>FX Delivery Charge</label>

                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={fxCharge}
                  onChange={(e) => setFxCharge(e.target.value)}
                />
              </div>

              <div className="total-row">
                <h3>Order Total</h3>

                <div className="total-right">
                  <strong>${formatAUD(orderTotal)}</strong>

                  <span className="collect-badge">
                    COLLECT AUD FROM CUSTOMER
                  </span>
                </div>
              </div>

            </div>

            {/* ANALYSIS */}

            <div className="analysis-row">
              <button
                type="button"
                className="analysis-btn"
                onClick={() => setShowAnalysis(!showAnalysis)}
              >
                Analysis
              </button>
            </div>

            {showAnalysis && (
              <div className="analysis-panel">
                <h4>Order Analysis</h4>
                <p>Currency Lines: {currencyLines.length}</p>
                <p>Currency Value: ${formatAUD(currencyTotal)}</p>
                <p>Delivery Charges: ${formatAUD(
                  (Number(audCharge) || 0) +
                  (Number(fxCharge) || 0)
                )}</p>
                <p>Total: ${formatAUD(orderTotal)}</p>
              </div>
            )}

            {/* PICKUP DETAILS */}

            <section className="pickup-section">

              <div
                className="pickup-heading"
                onClick={() => setPickupOpen(!pickupOpen)}
              >
                <div>
                  <Package size={15} />
                  <strong>Pickup Details</strong>
                  <span className="buy-tag">BUY</span>
                </div>

                {pickupOpen ? (
                  <ChevronUp size={15} />
                ) : (
                  <ChevronDown size={15} />
                )}
              </div>

              {pickupOpen && (
                <div className="pickup-content">

                  <p className="pickup-description">
                    Applies because this order includes one or more Buy
                    lines — FX is picked up from the customer.
                  </p>

                  <div className="pickup-grid">

                    <div className="form-field full">
                      <label>FX Pickup From Customer Location <span>*</span></label>
                      <select
                        name="customerLocation"
                        value={pickupData.customerLocation}
                        onChange={updatePickup}
                        required
                      >
                        <option value="">— select —</option>
                        <option>Customer Office</option>
                        <option>Customer Home</option>
                        <option>Other Location</option>
                      </select>
                    </div>

                    <div className="form-field">
                      <label>FX Pickup By CIT</label>
                      <select
                        name="pickupCIT"
                        value={pickupData.pickupCIT}
                        onChange={updatePickup}
                      >
                        <option value="">— select —</option>
                        <option>CIT Team 1</option>
                        <option>CIT Team 2</option>
                      </select>
                    </div>

                    <div className="form-field">
                      <label>FX Pickup By Authorised Person</label>
                      <select
                        name="pickupPerson"
                        value={pickupData.pickupPerson}
                        onChange={updatePickup}
                      >
                        <option value="">— select —</option>
                        <option>John Smith</option>
                        <option>David Wilson</option>
                      </select>
                    </div>

                    <div className="form-field">
                      <label>FX Deliver To Vault <span>*</span></label>
                      <select
                        name="deliverVault"
                        value={pickupData.deliverVault}
                        onChange={updatePickup}
                        required
                      >
                        <option value="">— select —</option>
                        <option>Commander Vault</option>
                        <option>York St Wholesale</option>
                      </select>
                    </div>

                    <div className="form-field">
                      <label>FX Deliver To Vault Location <span>*</span></label>
                      <select
                        name="vaultLocation"
                        value={pickupData.vaultLocation}
                        onChange={updatePickup}
                        required
                      >
                        <option value="">— select —</option>
                        <option>Melbourne</option>
                        <option>Sydney</option>
                      </select>
                    </div>

                  </div>

                  {/* AUD PICKUP */}

                  <div className="aud-pickup-box">

                    <div className="aud-pickup-title">
                      <strong>◎ AUD Pickup Fields</strong>
                      <span>Active — AUD Receivable</span>
                    </div>

                    <div className="pickup-grid">

                      <div className="form-field">
                        <label>AUD Pickup By CIT</label>
                        <select
                          name="audPickupCIT"
                          value={pickupData.audPickupCIT}
                          onChange={updatePickup}
                        >
                          <option value="">— select —</option>
                          <option>CIT Team 1</option>
                          <option>CIT Team 2</option>
                        </select>
                      </div>

                      <div className="form-field">
                        <label>AUD Pickup From Authorised Person</label>
                        <select
                          name="audPickupPerson"
                          value={pickupData.audPickupPerson}
                          onChange={updatePickup}
                        >
                          <option value="">— select —</option>
                          <option>John Smith</option>
                          <option>David Wilson</option>
                        </select>
                      </div>

                      <div className="form-field full">
                        <label>
                          AUD Pickup From Customer Location
                          <small>Optional</small>
                        </label>
                        <select
                          name="audCustomerLocation"
                          value={pickupData.audCustomerLocation}
                          onChange={updatePickup}
                        >
                          <option value="">— select —</option>
                          <option>Customer Office</option>
                          <option>Customer Home</option>
                        </select>
                      </div>

                    </div>

                  </div>

                </div>
              )}

            </section>

            {/* NOTES */}

            <section className="notes-section">

              <div className="notes-heading">
                <span>📝</span>
                <strong>Notes</strong>
              </div>

              <textarea
                rows="4"
                placeholder="Add any special instructions or context for this order..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />

            </section>

            {/* FOOTER BUTTONS */}

            <div className="create-footer">
              <button
                type="button"
                className="cancel-order-btn"
                onClick={() => router.push("/orders/wholesale")}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="submit-order-btn"
              >
                <Save size={15} />
                Create Order
              </button>
            </div>

          </div>

        </form>

      </main>
    </div>
  );
}
