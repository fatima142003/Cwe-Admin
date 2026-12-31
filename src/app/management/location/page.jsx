"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight, MapPin, Plus, X } from "lucide-react";
import locationData from "../../Data/location.json";
import "./location.css";

const emptyLocation = {
  city: "",
  state: "",
  code: "",
  Country: "Australia",
  Type: "Vault",
  status: "Active",
};

const getLocationSortValue = (location, key) => String(location[key] ?? location[key.toLowerCase()] ?? "");

export default function LocationPage() {
  const [locations, setLocations] = useState(locationData);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [form, setForm] = useState(emptyLocation);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [sort, setSort] = useState({ key: "city", direction: "asc" });
  const totalPages = Math.max(1, Math.ceil(locations.length / pageSize));
  const columns = [
    { key: "city", label: "City" },
    { key: "state", label: "State" },
    { key: "code", label: "Code" },
    { key: "Country", label: "Country" },
    { key: "Type", label: "Type" },
    { key: "status", label: "Status" },
  ];
  const sortedLocations = [...locations].sort((first, second) => {
    const firstValue = getLocationSortValue(first, sort.key);
    const secondValue = getLocationSortValue(second, sort.key);
    const result = firstValue.localeCompare(secondValue, undefined, { sensitivity: "base", numeric: true });
    return sort.direction === "asc" ? result : -result;
  });
  const visibleLocations = sortedLocations.slice((page - 1) * pageSize, page * pageSize);

  const sortBy = (key) => {
    setSort((current) => ({
      key,
      direction: current.key === key && current.direction === "asc" ? "desc" : "asc",
    }));
    setPage(1);
  };

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const addLocation = (event) => {
    event.preventDefault();
    const nextLocation = {
      ...form,
      city: form.city.trim(),
      state: form.state.trim(),
      code: form.code.trim(),
      Country: form.Country.trim(),
      Type: form.Type.trim(),
    };

    const nextLocations = [...locations, nextLocation];
    const orderedLocations = [...nextLocations].sort((first, second) => {
      const result = getLocationSortValue(first, sort.key).localeCompare(
        getLocationSortValue(second, sort.key),
        undefined,
        { sensitivity: "base", numeric: true },
      );
      return sort.direction === "asc" ? result : -result;
    });
    setLocations(nextLocations);
    setPage(Math.floor(orderedLocations.indexOf(nextLocation) / pageSize) + 1);
    setForm(emptyLocation);
    setIsFormOpen(false);
  };

  const closeForm = () => {
    setForm(emptyLocation);
    setIsFormOpen(false);
  };

  return (
    <main className="report-page location-page">
      <header className="location-page-header">
        <div>
          
          <h1>Locations</h1>
         
        </div>
        <button className="location-add-button" type="button" onClick={() => setIsFormOpen(true)}>
          <Plus size={17} /> New Location
        </button>
      </header>

      <section className="location-table-card" aria-label="Locations">
        <div className="location-table-heading">
          <div className="location-table-title"><MapPin size={17} /><h2>All locations</h2></div>
          <span>{locations.length} locations</span>
        </div>
        <div className="location-table-scroll">
          <table>
            <thead>
              <tr>{columns.map(({ key, label }) => {
                const active = sort.key === key;
                const SortIcon = active ? (sort.direction === "asc" ? ArrowUp : ArrowDown) : ArrowUpDown;
                return (
                  <th key={key} aria-sort={active ? (sort.direction === "asc" ? "ascending" : "descending") : "none"}>
                    <button className={`location-sort-button ${active ? "is-active" : ""}`} type="button" onClick={() => sortBy(key)}>
                      {label}<SortIcon size={13} aria-hidden="true" />
                    </button>
                  </th>
                );
              })}</tr>
            </thead>
            <tbody>
              {visibleLocations.map((location, index) => (
                <tr key={`${location.code}-${location.city}-${index}`}>
                  <td className="location-city">{location.city}</td>
                  <td>{location.state}</td>
                  <td><span className="location-code">{location.code}</span></td>
                  <td>{location.Country ?? location.country}</td>
                  <td>{location.Type ?? location.type}</td>
                  <td><span className={`location-status ${location.status.toLowerCase()}`}>{location.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <footer className="location-pagination">
          <label className="location-page-size">Rows per page
            <select value={pageSize} onChange={(event) => {
              setPageSize(Number(event.target.value));
              setPage(1);
            }}>
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
            </select>
          </label>
          <span className="location-page-count">Page {page} of {totalPages}</span>
          <div className="location-page-controls">
            <button type="button" aria-label="Previous page" disabled={page <= 1} onClick={() => setPage((current) => Math.max(1, current - 1))}>
              <ChevronLeft size={16} /> Previous
            </button>
            <button type="button" aria-label="Next page" disabled={page >= totalPages} onClick={() => setPage((current) => Math.min(totalPages, current + 1))}>
              Next <ChevronRight size={16} />
            </button>
          </div>
        </footer>
      </section>

      {isFormOpen && (
        <div className="location-modal-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) closeForm();
        }}>
          <section className="location-modal" role="dialog" aria-modal="true" aria-labelledby="location-form-title">
            <header className="location-modal-header">
              <div><span className="location-modal-icon"><MapPin size={18} /></span><div><h2 id="location-form-title">New location</h2><p>Enter the location details below.</p></div></div>
              <button type="button" className="location-modal-close" aria-label="Close form" onClick={closeForm}><X size={18} /></button>
            </header>
            <form onSubmit={addLocation}>
              <div className="location-form-grid">
                <label>City<input name="city" value={form.city} onChange={updateField} placeholder="Enter city" required /></label>
                <label>State<input name="state" value={form.state} onChange={updateField} placeholder="Enter state" required /></label>
                <label>Code<input name="code" value={form.code} onChange={updateField} placeholder="Enter location code" required /></label>
                <label>Country<input name="Country" value={form.Country} onChange={updateField} required /></label>
                <label>Type<input name="Type" value={form.Type} onChange={updateField} required /></label>
                <label>Status<select name="status" value={form.status} onChange={updateField}><option value="Active">Active</option><option value="Inactive">Inactive</option></select></label>
              </div>
              <footer className="location-form-actions">
                <button type="button" className="location-cancel-button" onClick={closeForm}>Cancel</button>
                <button type="submit" className="location-save-button"><Plus size={16} /> Add Location</button>
              </footer>
            </form>
          </section>
        </div>
      )}
    </main>
  );
}
