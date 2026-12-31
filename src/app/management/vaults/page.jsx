"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import stockData from "../../Data/Stock.json";
import tableStockData from "../../Data/table-stock.json";
import WholesaleOrdersPage from "../../orders/wholesale/page";
import "./vault.css";


export default function Vault() {

  const [activeTab, setActiveTab] = useState("Vault List");
  const [showForm, setShowForm] = useState(false);
  const [selectedVault, setSelectedVault] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedStorage, setSelectedStorage] = useState("");
  const [selectedCurrency, setSelectedCurrency] = useState("");
  const [auditStartDate, setAuditStartDate] = useState("");
  const [auditEndDate, setAuditEndDate] = useState("");
  const [auditSearch, setAuditSearch] = useState("");
  const [auditLogs, setAuditLogs] = useState([]);

  const vaultOptions = [...new Set(stockData.map((stock) => stock.vault))];
  const locationOptions = [...new Set(
    stockData
      .filter((stock) => stock.vault === selectedVault)
      .map((stock) => stock.location)
  )];
  const storageOptions = [...new Set(
    stockData
      .filter((stock) => stock.vault === selectedVault && stock.location === selectedLocation)
      .map((stock) => stock.storage)
  )];
  const currencyOptions = [...new Set(
    stockData
      .filter((stock) =>
        stock.vault === selectedVault &&
        stock.location === selectedLocation &&
        stock.storage === selectedStorage
      )
      .map((stock) => stock.currency)
  )];
  const filteredStockData = tableStockData.filter((stock) =>
    (!selectedVault || stock.vault === selectedVault) &&
    (!selectedLocation || stock.location === selectedLocation) &&
    (!selectedStorage || stock.storage === selectedStorage) &&
    (!selectedCurrency || stock.currency === selectedCurrency)
  );
  const filteredAuditLogs = auditLogs
    .filter((log) => {
      const logDate = log.timestamp.slice(0, 10);
      const searchText = `${log.vault} ${log.location} ${log.code} ${log.transactionType} ${log.direction} ${log.createdBy}`.toLowerCase();
      return (
        (!auditStartDate || logDate >= auditStartDate) &&
        (!auditEndDate || logDate <= auditEndDate) &&
        searchText.includes(auditSearch.trim().toLowerCase())
      );
    })
    .sort((first, second) => second.sequence - first.sequence);

  const [vaults, setVaults] = useState([
    {
      id: 1,
      title: "Headoffice",
      code: "HQ",
      partner: "Retail System",
      type: "Retail",
      location: "HeadOffice",
      storage: ["Headoffice Storage"],
      defaultVault: "Default",
      status: "ACTIVE",
      created: "08/12/2026",
    },
    {
      id: 2,
      title: "TMEX",
      code: "CM",
      partner: "York St CWE",
      type: "Wholesale",
      location: "Melbourne",
      storage: ["TMEX Melbourne Storage"],
      defaultVault: "-",
      status: "ACTIVE",
      created: "02/12/2026",
    },
    {
      id: 3,
      title: "York St Wholesale",
      code: "YS",
      partner: "York St CWE",
      type: "Wholesale",
      location: "Sydney, Perth",
      storage: ["York St, Sydney Storage", "York St, Perth Storage"],
      defaultVault: "-",
      status: "ACTIVE",
      created: "01/12/2026",
    },
    {
      id: 4,
      title: "Currencywise Vault",
      code: "CW",
      partner: "Retail System",
      type: "Retail",
      location: "Perth, Melbourne",
      storage: ["CWV Perth Storage"],
      defaultVault: "-",
      status: "ACTIVE",
      created: "29/11/2026",
    },
    {
      id: 5,
      title: "Commander Vault",
      code: "CV",
      partner: "Commander",
      type: "Wholesale",
      location: "Sydney, Melbourne",
      storage: ["Commander Sydney Storage"],
      defaultVault: "Default",
      status: "ACTIVE",
      created: "31/10/2026",
    },
  ]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      status: "ACTIVE",
      type: "Wholesale",
    },
  });

  // Create new vault
  const onSubmit = (data) => {
    const now = new Date();
    setVaults((prev) => [
      ...prev,
      {
        id: prev.reduce((maxId, vault) => Math.max(maxId, Number(vault.id) || 0), 0) + 1,
        title: data.title,
        code: data.code,
        partner: data.partner,
        type: data.type,
        location: data.location,
        storage: [data.storage],
        defaultVault: data.defaultVault ? "Default" : "-",
        status: data.status,
        created: new Date().toLocaleDateString("en-GB"),
      },
    ]);
    setAuditLogs((prev) => [
      ...prev,
      {
        sequence: prev.length + 1,
        timestamp: now.toISOString(),
        displayDate: now.toLocaleString(),
        action: "Vault Created",
        vault: data.title,
        location: data.location,
        code: data.code,
        amount: "—",
        transactionType: "Vault Created",
        direction: "—",
        createdBy: "—",
      },
    ]);

    reset();
    setShowForm(false);
  };

  const tabs = [
    "Vault List",
    "Stock Management",
    "Wholesale Orders",
    "Audit Logs",
  ];

  return (
    <div className="vault-page">

      {/* Header */}
      <div className="vault-header">
        <h2>Vault Management System</h2>

        <button
          className="new-vault-btn"
          onClick={() => setShowForm(true)}
        >
          + New Vault
        </button>
      </div>

      {/* Tabs */}
      <div className="vault-tabs">

        {tabs.map((tab) => (
          <button
            key={tab}
            className={activeTab === tab ? "active-tab" : ""}
            onClick={() => {
              setActiveTab(tab);
              setShowForm(false);
            }}
          >
            {tab}
          </button>
        ))}

      </div>

      {/* New Vault Form */}
      {showForm && (

        <div className="vault-form-container">

          <div className="form-heading">
            <h3>Create New Vault</h3>

            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                reset();
              }}
            >
              ✕
            </button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)}>

            <div className="vault-form-grid">

              <div className="vault-group">
                <label>Vault Title *</label>
                <input
                  {...register("title", {
                    required: "Vault title is required",
                  })}
                  placeholder="Enter vault title"
                />
                <small>{errors.title?.message}</small>
              </div>

              <div className="vault-group">
                <label>Vault Code *</label>
                <input
                  {...register("code", {
                    required: "Vault code is required",
                  })}
                  placeholder="Enter vault code"
                />
                <small>{errors.code?.message}</small>
              </div>

              <div className="vault-group">
                <label>Assigned Partner *</label>
                <select
                  {...register("partner", {
                    required: "Select partner",
                  })}
                >
                  <option value="">Select Partner</option>
                  <option value="Retail System">Retail System</option>
                  <option value="York St CWE">York St CWE</option>
                  <option value="Commander">Commander</option>
                </select>
                <small>{errors.partner?.message}</small>
              </div>

              <div className="vault-group">
                <label>Vault Type *</label>
                <select
                  {...register("type", {
                    required: "Select vault type",
                  })}
                >
                  <option value="Wholesale">Wholesale</option>
                  <option value="Retail">Retail</option>
                </select>
              </div>

              <div className="vault-group">
                <label>Location *</label>
                <select
                  {...register("location", {
                    required: "Select location",
                  })}
                >
                  <option value="">Select Location</option>
                  <option value="Sydney">Sydney</option>
                  <option value="Melbourne">Melbourne</option>
                  <option value="Perth">Perth</option>
                  <option value="Brisbane">Brisbane</option>
                  <option value="HeadOffice">HeadOffice</option>
                </select>
                <small>{errors.location?.message}</small>
              </div>

              <div className="vault-group">
                <label>Storage *</label>
                <input
                  {...register("storage", {
                    required: "Storage is required",
                  })}
                  placeholder="Enter storage name"
                />
                <small>{errors.storage?.message}</small>
              </div>

              <div className="vault-group">
                <label>Status</label>
                <select {...register("status")}>
                  <option value="ACTIVE">ACTIVE</option>
                  <option value="INACTIVE">INACTIVE</option>
                </select>
              </div>

              <div className="vault-group checkbox-group">
                <label>
                  <input
                    type="checkbox"
                    {...register("defaultVault")}
                  />
                  Set as Default Vault
                </label>
              </div>

            </div>

            <div className="form-actions">
              <button
                type="button"
                className="cancel-btn"
                onClick={() => {
                  setShowForm(false);
                  reset();
                }}
              >
                Cancel
              </button>

              <button type="submit" className="save-btn">
                Create Vault
              </button>
            </div>

          </form>

        </div>
      )}

      {/* Vault List */}
      {activeTab === "Vault List" && !showForm && (

        <div className="vault-table-container">

          <div className="table-scroll">

            <table className="vault-table">

              <thead>
                <tr>
                  <th>TITLE ↑</th>
                  <th>ASSIGNED PARTNER ↑</th>
                  <th>VAULT TYPE ↑</th>
                  <th>LOCATION ↑</th>
                  <th>STORAGE ↑</th>
                  <th>DEFAULT VAULT ↑</th>
                  <th>STATUS ↑</th>
                  <th>CREATED ↑</th>
                </tr>
              </thead>

              <tbody>

                {vaults.map((vault) => (

                  <tr key={vault.id}>

                    <td>
                      {vault.title}
                      <span className="vault-code">
                        {vault.code}
                      </span>
                    </td>

                    <td>{vault.partner}</td>

                    <td>{vault.type}</td>

                    <td>{vault.location}</td>

                    <td>
                      <div className="storage-list">
                        {vault.storage.map((item, index) => (
                          <span key={index}>{item}</span>
                        ))}
                      </div>
                    </td>

                    <td>
                      {vault.defaultVault === "Default" ? (
                        <span className="default-badge">Default</span>
                      ) : "-"}
                    </td>

                    <td>
                      <span className="status-badge">
                        {vault.status}
                      </span>
                    </td>

                    <td>{vault.created}</td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

          <div className="pagination">
            <span>Rows: {vaults.length}</span>
            <span>Page 1 of 1</span>
          </div>

        </div>

      )}

      
      {activeTab === "Stock Management" && !showForm && (
        <section className="stock-management-tab">
          <header className="stock-management-header">
            <h3>Stock Management</h3>
            <p>View physical currency inventory across all vaults.</p>
          </header>
          <div className="stock-managment-tab-selection">
            <select
              value={selectedVault}
              onChange={(event) => {
                setSelectedVault(event.target.value);
                setSelectedLocation("");
                setSelectedStorage("");
                setSelectedCurrency("");
              }}
            >
              <option value="">Select Vault</option>
              {vaultOptions.map((vault) => (
                <option key={vault} value={vault}>{vault}</option>
              ))}
            </select>

            <select
              value={selectedLocation}
              onChange={(event) => {
                setSelectedLocation(event.target.value);
                setSelectedStorage("");
                setSelectedCurrency("");
              }}
              disabled={!selectedVault}
            >
              <option value="">Select Location</option>
              {locationOptions.map((location) => (
                <option key={location} value={location}>{location}</option>
              ))}
            </select>

            <select
              value={selectedStorage}
              onChange={(event) => {
                setSelectedStorage(event.target.value);
                setSelectedCurrency("");
              }}
              disabled={!selectedLocation}
            >
              <option value="">Select Storage</option>
              {storageOptions.map((storage) => (
                <option key={storage} value={storage}>{storage}</option>
              ))}
            </select>

            <select
              value={selectedCurrency}
              onChange={(event) => setSelectedCurrency(event.target.value)}
              disabled={!selectedStorage}
            >
              <option value="">Select Currency</option>
              {currencyOptions.map((currency) => (
                <option key={currency} value={currency}>{currency}</option>
              ))}
            </select>
          </div>
          <div className="Current-stock-Level">
            <h3>Current Stock Levels</h3>
            <p>{filteredStockData.length} stock records</p>
            <table>
              <thead>
                <tr>
                  <th>Vault</th>
                  <th>Location</th>
                  <th>Storage</th>
                  <th>Currency</th>
                  <th>Denomination</th>
                  <th>Status</th>
                  <th>Opening Stock</th>
                  <th>Stock In</th>
                  <th>Stock Out</th>
                  <th>Current Stock</th>
                </tr>
              </thead>
              <tbody>
                {filteredStockData.length > 0 ? (
                  filteredStockData.map((stock) => (
                    <tr key={stock.id}>
                      <td>{stock.vault}</td>
                      <td>{stock.location}</td>
                      <td>{stock.storage}</td>
                      <td>{stock.currency}</td>
                      <td>{stock.denomination}</td>
                      <td>{stock.status}</td>
                      <td>{Number(stock.openingStock).toFixed(2)}</td>
                      <td>{stock.stockIn > 0 ? `+${Number(stock.stockIn).toFixed(2)}` : "0.00"}</td>
                      <td>{stock.stockOut > 0 ? `-${Number(stock.stockOut).toFixed(2)}` : "0.00"}</td>
                      <td>{Number(stock.currentStock).toFixed(2)}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="10">No stock records match these filters.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {activeTab === "Wholesale Orders" && !showForm && <WholesaleOrdersPage />}
      {activeTab ==="Audit Logs" && !showForm && (
        <section className="audit-logs-tab">
          <header className="audit-tab-header">
            <h3>Audit Logs</h3>
            <p>Review vault activity in sequence and filter by date or search.</p>
          </header>
          <div className="Filter-tab">
            <h4>Filter</h4>
            <button
              className="clear-filter"
              type="button"
              onClick={() => {
                setAuditStartDate("");
                setAuditEndDate("");
                setAuditSearch("");
              }}
            >
              Clear Filter
            </button>
            <label htmlFor="audit-start-date">Date Range</label>
            <input
              id="audit-start-date"
              type="date"
              aria-label="Start date"
              value={auditStartDate}
              onChange={(event) => setAuditStartDate(event.target.value)}
            />
            <input
              id="audit-end-date"
              type="date"
              aria-label="End date"
              value={auditEndDate}
              min={auditStartDate || undefined}
              onChange={(event) => setAuditEndDate(event.target.value)}
            />
            <label htmlFor="audit-search">Search</label>
            <input
              id="audit-search"
              type="search"
              placeholder="Search action, vault, or details"
              value={auditSearch}
              onChange={(event) => setAuditSearch(event.target.value)}
            />
          </div>
          <div className="audit-log-table-wrapper">
            <table className="audit-log-table">
              <thead>
                <tr>
                  <th>Vault</th>
                  <th>Location</th>
                  <th>Code</th>
                  <th>Amount</th>
                  <th>Transaction Type</th>
                  <th>Direction</th>
                  <th>Created At</th>
                  <th>Created By</th>
                </tr>
              </thead>
              <tbody>
                {filteredAuditLogs.length ? (
                  filteredAuditLogs.map((log) => (
                    <tr key={log.sequence}>
                      <td>{log.vault}</td>
                      <td>{log.location}</td>
                      <td>{log.code}</td>
                      <td>{log.amount}</td>
                      <td>{log.transactionType}</td>
                      <td>{log.direction}</td>
                      <td>{log.displayDate}</td>
                      <td>{log.createdBy}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="8">
                      {auditLogs.length ? "No audit logs match these filters." : "No audit activity yet."}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
