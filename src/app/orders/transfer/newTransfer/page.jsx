"use client";

import { useState } from "react";
import { Plus, Trash2, X } from "lucide-react";
import { useRouter } from "next/navigation";
import "../transfer.css";

const vaults = [
  "Commender",
  "York St Wholesale",
  "Head Offices",
  "ABC",
  "Commender Vault",
];

const banks = [
  "Hindustan Bank",
  "CBA (USD)",
  "ANZ Bank (AUD)",
  "Westpac Bank (AUD)",
  "NAB Bank (AUD)",
];

const locations = [
  "Sydney (NSW)",
  "Melbourne (NSN)",
  "Perth (WA)",
  "Brisbane (QLD)",
];

const currencyOptions = ["AFN", "AUD", "USD", "EUR", "GBP", "NZD"];

export default function NewTransfer() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("Vault to Vault");
  const [from, setFrom] = useState("");
  const [fromLocation, setFromLocation] = useState("");
  const [to, setTo] = useState("");
  const [toLocation, setToLocation] = useState("");
  const [notes, setNotes] = useState("");
  const [currencies, setCurrencies] = useState([]);

  const isFromBank = activeTab === "Bank to Vault";
  const isToBank = activeTab === "Vault to Bank";
  const sourceOptions = isFromBank ? banks : vaults;
  const destinationOptions = isToBank ? banks : vaults;

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setFrom("");
    setFromLocation("");
    setTo("");
    setToLocation("");
    setCurrencies([]);
  };

  const addCurrency = () => {
    setCurrencies((previous) => [
      ...previous,
      { id: Date.now(), currency: "AFN", amount: "", rate: "1" },
    ]);
  };

  const updateCurrency = (id, field, value) => {
    setCurrencies((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const removeCurrency = (id) => {
    setCurrencies((previous) => previous.filter((item) => item.id !== id));
  };

  const handleSave = () => {
    if (!from || !to) {
      alert("Please select both From and To.");
      return;
    }
    if (from === to) {
      alert("From and To cannot be the same.");
      return;
    }
    if ((!isFromBank && !fromLocation) || (!isToBank && !toLocation)) {
      alert("Please select a location for each vault.");
      return;
    }
    if (!currencies.length || currencies.some((item) => !item.amount || Number(item.amount) <= 0)) {
      alert("Add a currency and enter a valid amount.");
      return;
    }

    const transferData = {
      type: activeTab,
      from,
      fromLocation,
      to,
      toLocation,
      currencies,
      notes,
      status: "Created",
    };

    console.log("New Transfer:", transferData);
    alert("Transfer created successfully!");
  };

  return (
    <main className="transfer-modal-backdrop">
      <section className="transfer-modal" aria-labelledby="transfer-title">
        <header className="transfer-heading">
          <h3 id="transfer-title">Vault Stock Transfer</h3>
          <button className="Close-model" type="button" aria-label="Close" onClick={() => router.back()}>
            <X size={18} />
          </button>
        </header>

        <div className="transfer-modal-content">
          <nav className="transfer-Tabs" aria-label="Transfer type">
            {["Vault to Vault", "Vault to Bank", "Bank to Vault"].map((tab) => (
              <button
                key={tab}
                type="button"
                className={activeTab === tab ? "active-tab" : ""}
                onClick={() => handleTabChange(tab)}
              >
                {tab}
              </button>
            ))}
          </nav>

          <section className="transfer-route-section">
            <p className="transfer-section-label">TRANSFER ROUTE</p>
            <div className="transfer-route-card">
              <div className="transfer-endpoint">
                <span className="endpoint-tag from-tag">FROM</span>
                <div className="transfer-route-fields">
                  <label>
                    {isFromBank ? "Bank" : "Vault"} <b>*</b>
                    <select value={from} onChange={(event) => setFrom(event.target.value)}>
                      <option value="">Select {isFromBank ? "bank" : "vault"}</option>
                      {sourceOptions.map((item) => <option key={item} value={item}>{item}</option>)}
                    </select>
                  </label>
                  {!isFromBank && (
                    <label>
                      Location <b>*</b>
                      <select value={fromLocation} onChange={(event) => setFromLocation(event.target.value)}>
                        <option value="">Select location</option>
                        {locations.map((item) => <option key={item} value={item}>{item}</option>)}
                      </select>
                    </label>
                  )}
                </div>
              </div>

              <span className="route-arrow" aria-hidden="true">→</span>

              <div className="transfer-endpoint">
                <span className="endpoint-tag to-tag">TO</span>
                <div className="transfer-route-fields">
                  <label>
                    {isToBank ? "Bank" : "Vault"} <b>*</b>
                    <select value={to} onChange={(event) => setTo(event.target.value)}>
                      <option value="">Select {isToBank ? "bank" : "vault"}</option>
                      {destinationOptions.map((item) => <option key={item} value={item}>{item}</option>)}
                    </select>
                  </label>
                  {!isToBank && (
                    <label>
                      Location <b>*</b>
                      <select value={toLocation} onChange={(event) => setToLocation(event.target.value)}>
                        <option value="">Select location</option>
                        {locations.map((item) => <option key={item} value={item}>{item}</option>)}
                      </select>
                    </label>
                  )}
                </div>
              </div>
            </div>
          </section>

          <section className="transfer-currencies">
            <div className="currency-section-heading">
              <div>
                <p className="transfer-section-label">CURRENCIES</p>
                <h3>Currencies to Transfer</h3>
              </div>
              <button className="Add Currency-btn" type="button" onClick={addCurrency}>
                <Plus size={16} /> Add Currency
              </button>
            </div>

            {currencies.length === 0 ? (
              <div className="empty-currency">Add a currency to begin this transfer.</div>
            ) : (
              <div className="Currency List">
                <table>
                  <thead>
                    <tr><th>Sr No</th><th>Currency</th><th>Balance</th><th>Amount</th><th>Rate</th><th>Action</th></tr>
                  </thead>
                  <tbody>
                    {currencies.map((item, index) => (
                      <tr key={item.id}>
                        <td><span className="currency-row-number">{index + 1}</span></td>
                        <td>
                          <select value={item.currency} onChange={(event) => updateCurrency(item.id, "currency", event.target.value)} aria-label={`Currency for row ${index + 1}`}>
                            {currencyOptions.map((currency) => <option key={currency} value={currency}>{currency}</option>)}
                          </select>
                        </td>
                        <td className="currency-balance">0.00</td>
                        <td>
                          <input type="number" min="0" placeholder="0.00" value={item.amount} onChange={(event) => updateCurrency(item.id, "amount", event.target.value)} aria-label={`Amount for row ${index + 1}`} />
                        </td>
                        <td>
                          <input type="number" min="0" step="any" value={item.rate} onChange={(event) => updateCurrency(item.id, "rate", event.target.value)} aria-label={`Rate for row ${index + 1}`} />
                        </td>
                        <td>
                          <button className="remove-currency" type="button" onClick={() => removeCurrency(item.id)} aria-label={`Remove row ${index + 1}`}>
                            <Trash2 size={15} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <label className="transfer-notes">
            <span>📝 Notes</span>
            <textarea value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Add any special instructions or context for this transfer..." />
          </label>

          <footer className="transfer-form-footer">
            <button className="transfer-save" type="button" onClick={handleSave}>Save</button>
          </footer>
        </div>
      </section>
    </main>
  );
}
