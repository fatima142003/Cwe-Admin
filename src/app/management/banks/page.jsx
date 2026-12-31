"use client";
import { useForm } from "react-hook-form";
import { useState } from "react";
import banklist from "../../Data/banklist.json";
import "./bank.css";

export default function BanksPage() {
  const [search, setSearch] = useState("");
  const [banks, setBanks] = useState(banklist);
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = (data) => {
    setBanks((currentBanks) => [
      ...currentBanks,
      {
        id: currentBanks.reduce((maxId, bank) => Math.max(maxId, Number(bank.id) || 0), 0) + 1,
        bankName: data.bankName,
        accountNumber: data.accountNumber,
        bsbNumber: data.bsbNumber,
        currency: data.currency,
        location: data.location,
      },
    ]);
    reset();
  };
  return (
    <main className="report-page banks-page">
      <h1>Banks</h1>
       <div className="new Bank card">
        <h3>Create New Bank</h3>
        <form onSubmit={handleSubmit(onSubmit)}>
          <label>Bank Name <span>*</span></label>
          <input
          type="text"
          {...register("bankName",{
            required:"Bank name is Required"
          })}
          >
         </input>
          <label>Account Number<span>*</span></label>
          <input
          type="text"
          {...register("accountNumber",{
            required:"Account Number Is Reqiured"
          })}>
          </input>
          <label>Location<span>*</span></label>
          <input
          type="text"
          {...register("location",{
            required:"Location Is Reqiured"
          })}>
          </input>
          <label>BSB Number<span>*</span></label>
          <input
          type="text"
          {...register("bsbNumber",{
            required:"BSB Number Is Reqiured"
          })}>
          </input>
          <label>Currency<span>*</span></label>
          <select
          {...register("currency",{
            required:"Select Currency it is required"
          })}>
            <option value="">Select currency</option>
            <option value="USD">USD — US Dollar</option>
            <option value="EUR">EUR — Euro</option>
            <option value="GBP">GBP — British Pound</option>
            <option value="INR">INR — Indian Rupee</option>
            <option value="JPY">JPY — Japanese Yen</option>
            <option value="AUD">AUD — Australian Dollar</option>
            <option value="CAD">CAD — Canadian Dollar</option>
            <option value="CHF">CHF — Swiss Franc</option>
            <option value="CNY">CNY — Chinese Yuan</option>
            <option value="NZD">NZD — New Zealand Dollar</option>
          </select>
           <button className="create Bank" type="submit">Create Bank</button>
        </form>
       
      </div>
      <div className="bank listing">
        <div className="listing header">
          <h3>Bank Listing</h3>
          <input
            type="text"
            placeholder="Search by name or account number..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="table Wrapper">
          <table>
            <thead>
              <tr>
                 <th>BANK NAME ↑</th>
                <th>ACCOUNT NUMBER ↑</th>
                <th>BSB NUMBER ↑</th>
                <th>CURRENCY ↑</th>
                <th>LOCATION ↑</th>
                <th>ACTION</th>
              </tr>
            </thead>
            <tbody>
              {banks
                .filter((bank) =>
                  `${bank.bankName} ${bank.accountNumber}`
                    .toLowerCase()
                    .includes(search.toLowerCase())
                )
                .map((bank) => (
                  <tr key={bank.id}>
                    <td>{bank.bankName}</td>
                    <td>{bank.accountNumber}</td>
                    <td>{bank.bsbNumber}</td>
                    <td>{bank.currency}</td>
                    <td>{bank.location}</td>
                    <td>
                      <button
                        className="edit-btn"
                        type="button"
                        onClick={() => alert("Edit " + bank.bankName)}
                      >
                        ✎
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
