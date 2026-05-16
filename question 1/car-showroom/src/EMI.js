import { useState } from "react";

function EMI() {
  const [price, setPrice] = useState("");
  const [down, setDown] = useState("");
  const [rate, setRate] = useState("");
  const [months, setMonths] = useState("");
  const [emi, setEmi] = useState(null);

  const calculate = (e) => {
    e.preventDefault();
    const principal = parseFloat(price) - parseFloat(down);
    const r = parseFloat(rate) / 12 / 100;
    const n = parseInt(months);
    const result = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    setEmi(result.toFixed(2));
  };

  return (
    <div className="page">
      <h2>EMI Calculator</h2>
      <div className="card" style={{ maxWidth: 400 }}>
        <form onSubmit={calculate}>
          <label>Car Price (Rs.)</label>
          <input type="number" value={price} onChange={e => setPrice(e.target.value)} required />
          <label>Down Payment (Rs.)</label>
          <input type="number" value={down} onChange={e => setDown(e.target.value)} required />
          <label>Annual Interest Rate (%)</label>
          <input type="number" step="0.1" value={rate} onChange={e => setRate(e.target.value)} required />
          <label>Loan Tenure (months)</label>
          <input type="number" value={months} onChange={e => setMonths(e.target.value)} required />
          <button type="submit">Calculate EMI</button>
        </form>
        {emi && (
          <div className="emi-result">
            <p>Monthly EMI: <strong>Rs. {emi}</strong></p>
            <p>Total Amount: <strong>Rs. {(emi * months).toFixed(2)}</strong></p>
            <p>Total Interest: <strong>Rs. {((emi * months) - (price - down)).toFixed(2)}</strong></p>
          </div>
        )}
      </div>
    </div>
  );
}

export default EMI;
