
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  X,
  Plus,
  Trash2,
  ChevronDown,
  ChevronUp,
  Package,
  Save,
} from "lucide-react";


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
      <style jsx global>{`
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, Helvetica, sans-serif;
  background: #f2f2f2;
  color: #344054;
}

button,
input,
select,
textarea {
  font-family: inherit;
}

/* TOP HEADER */

.create-topbar {
  height: 38px;
  background: #111111;
  color: white;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 15px;
}

.topbar-title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 12px;
  font-weight: 600;
}

.topbar-logo {
  width: 24px;
  height: 24px;
  background: #333333;
  border-radius: 7px;
  display: grid;
  place-items: center;
  font-size: 13px;
}

.close-btn {
  background: transparent;
  border: none;
  color: #cccccc;
  cursor: pointer;
}

/* MAIN */

.create-order-wrapper {
  min-height: 100vh;
  background-color: #f2f2f2;
}

.create-order-main {
  padding: 30px 13px;
}

.create-card {
  background: white;
  border: 1px solid #e4e7ec;
  border-radius: 15px;
  padding: 18px 19px;
  box-shadow: 0 3px 12px #00000008;
}

/* TITLE */

.create-title-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 17px;
}

.create-title-row h3 {
  font-size: 14px;
  margin: 0;
  font-weight: 700;
}

.settlement-badge {
  background: #e5f7eb;
  color: #16703a;
  border: 1px solid #b3e8c2;
  border-radius: 25px;
  padding: 7px 12px;
  font-size: 10px;
  font-weight: 600;
}

/* RADIO BUTTONS */

.radio-sections {
  display: flex;
  gap: 25px;
  margin-bottom: 25px;
}

.radio-group {
  width: 190px;
  border-right: 1px solid #eeeeee;
  padding-right: 20px;
}

.radio-group label {
  display: block;
  font-size: 10px;
  font-weight: 600;
  margin-bottom: 12px;
  color: #505965;
}

.radio-group label span,
.customer-field label span,
.form-field label span {
  color: #ed2929;
}

.radio-options {
  display: flex;
  gap: 17px;
}

.radio-options label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 400;
  color: #344054;
  margin: 0;
}

.radio-options input {
  accent-color: #242424;
  width: 16px;
  height: 16px;
}

/* CUSTOMER */

.customer-field {
  margin-bottom: 25px;
}

.customer-field label,
.section-label {
  display: block;
  font-size: 10px;
  font-weight: 600;
  margin-bottom: 18px;
  color: #505965;
}

.customer-field select {
  width: 100%;
  height: 36px;
  border: 1px solid #d2d8df;
  border-radius: 10px;
  padding: 0 12px;
  color: #98a2b3;
  background: white;
  font-size: 12px;
}

/* CURRENCY TABLE */

.currency-section {
  margin-bottom: 12px;
}

.section-label {
  margin-bottom: 18px;
}

.currency-table-wrapper {
  overflow-x: auto;
  border: 1px solid #e7e9ed;
  border-radius: 13px;
}

.currency-table {
  width: 100%;
  min-width: 850px;
  border-collapse: collapse;
  table-layout: auto;
}

.currency-table th {
  height: 37px;
  padding: 8px;
  text-align: left;
  font-size: 10px;
  color: #667085;
  letter-spacing: 0.4px;
  border-bottom: 1px solid #e5e7eb;
}

.currency-table td {
  padding: 9px 7px;
  height: 55px;
}

.currency-table input,
.currency-table select {
  width: 100%;
  height: 31px;
  border: 1px solid #cfd5df;
  border-radius: 6px;
  background: white;
  padding: 0 8px;
  color: #344054;
  font-size: 11px;
  min-width: 75px;
}

.currency-table td:first-child select {
  border-radius: 20px;
}

.currency-table .buy-sell-select {
  background: #ffebea;
  color: #d32f24;
  border: none;
  font-weight: 600;
  border-radius: 20px;
  min-width: 65px;
}

.aud-value {
  color: red;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
}

.delete-line-btn {
  height: 29px;
  width: 29px;
  border: none;
  background: #fff0ef;
  color: #f04438;
  border-radius: 6px;
  cursor: pointer;
}

.delete-line-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

/* ADD CURRENCY */

.add-currency-btn {
  margin-top: 10px;
  width: 100%;
  height: 33px;
  border: 1px dashed #d4d8df;
  border-radius: 9px;
  background: white;
  color: #62666d;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 7px;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
}

.add-currency-btn:hover {
  background: #fafafa;
  border-color: #83194f;
}

/* CHARGES */

.charges-section {
  margin-top: 12px;
  padding: 14px 20px 0;
  border: 1px solid #e8ebef;
  background: #fafbfc;
  border-radius: 14px;
}

.charge-row {
  min-height: 41px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.charge-row label {
  font-size: 11px;
  color: #515965;
}

.charge-row input {
  width: 108px;
  height: 31px;
  padding: 0 8px;
  border: 1px solid #d9dee6;
  border-radius: 7px;
  background: white;
}

.total-row {
  border-top: 1px solid #e7e9ed;
  margin-top: 10px;
  padding: 12px 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.total-row h3 {
  font-size: 15px;
  margin: 0;
}

.total-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.total-right strong {
  color: #16843c;
  font-size: 16px;
}

.collect-badge {
  background: #16843c;
  color: white;
  font-size: 9px;
  padding: 6px 11px;
  border-radius: 20px;
  font-weight: 700;
}

/* ANALYSIS */

.analysis-row {
  display: flex;
  justify-content: flex-end;
  margin: 13px 0;
}

.analysis-btn {
  background: #111111;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 25px;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
}

.analysis-panel {
  background: #f8fafc;
  border: 1px solid #e5e7eb;
  padding: 12px 18px;
  border-radius: 8px;
  margin-bottom: 13px;
  font-size: 11px;
}

.analysis-panel h4 {
  margin: 0 0 8px;
}

/* PICKUP DETAILS */

.pickup-section {
  border: 1px solid #e1e4e9;
  border-radius: 13px;
  overflow: hidden;
  margin-top: 12px;
}

.pickup-heading {
  background: #f2f2f3;
  min-height: 34px;
  padding: 8px 13px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
}

.pickup-heading > div {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 11px;
  color: #222;
}

.buy-tag {
  background: #e1f7e7;
  color: #159447;
  border-radius: 20px;
  padding: 4px 9px;
  font-size: 9px;
  font-weight: 700;
}

.pickup-content {
  padding: 13px;
}

.pickup-description {
  font-size: 10px;
  color: #737780;
  margin: 0 0 13px;
}

.pickup-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 19px 13px;
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.form-field.full {
  grid-column: span 2;
}

.form-field label {
  font-size: 10px;
  font-weight: 600;
  color: #555d67;
}

.form-field label small {
  display: inline-block;
  margin-left: 6px;
  background: #f1f2f4;
  border: 1px solid #e0e2e6;
  border-radius: 10px;
  padding: 2px 6px;
  font-size: 9px;
  color: #777;
  font-weight: 400;
}

.form-field select {
  width: 100%;
  height: 35px;
  padding: 0 11px;
  border: 1px solid #d0d6df;
  border-radius: 9px;
  background: white;
  color: #a0a9b5;
  font-size: 11px;
}

.form-field select:focus,
.customer-field select:focus {
  outline: none;
  border-color: #83194f;
}

/* AUD PICKUP */

.aud-pickup-box {
  border: 1px dashed #d9dce2;
  border-radius: 12px;
  padding: 12px;
  margin-top: 18px;
  background: #fcfcfd;
}

.aud-pickup-title {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-bottom: 12px;
}

.aud-pickup-title strong {
  font-size: 10px;
}

.aud-pickup-title span {
  background: #e2f7e8;
  color: #168a42;
  border-radius: 12px;
  padding: 4px 8px;
  font-size: 9px;
  font-weight: 600;
}

/* NOTES */

.notes-section {
  border: 1px solid #e5e7eb;
  border-radius: 13px;
  margin-top: 12px;
  background: #f9fafb;
  overflow: hidden;
}

.notes-heading {
  height: 34px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 13px;
  font-size: 11px;
  color: #252b32;
}

.notes-section textarea {
  width: 100%;
  min-height: 72px;
  padding: 11px;
  border: 1px solid #d0d5dd;
  border-radius: 7px;
  background: white;
  font-size: 12px;
  resize: vertical;
  outline: none;
}

.notes-section textarea:focus {
  border-color: #83194f;
}

/* FOOTER */

.create-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding-top: 18px;
}

.cancel-order-btn,
.submit-order-btn {
  height: 36px;
  padding: 0 17px;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
}

.cancel-order-btn {
  border: 1px solid #d0d5dd;
  background: white;
  color: #475467;
}

.submit-order-btn {
  display: flex;
  align-items: center;
  gap: 7px;
  border: 1px solid #83194f;
  background: #83194f;
  color: white;
}

/* RESPONSIVE */

@media (max-width: 900px) {
  .currency-table-wrapper {
    overflow-x: auto;
  }

  .create-card {
    padding: 15px;
  }
}

@media (max-width: 600px) {
  .create-order-main {
    padding: 12px 7px;
  }

  .create-title-row {
    align-items: flex-start;
    flex-direction: column;
    gap: 12px;
  }

  .radio-sections {
    flex-wrap: wrap;
    gap: 20px;
  }

  .pickup-grid {
    grid-template-columns: 1fr;
  }

  .form-field.full {
    grid-column: span 1;
  }

  .total-row {
    align-items: flex-start;
    flex-direction: column;
    gap: 12px;
  }

  .total-right {
    flex-wrap: wrap;
  }

  .charges-section {
    padding: 12px;
  }
}
      `}</style>
    </div>
  );
}
