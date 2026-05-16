import { useState } from "react";

function Booking() {
  const [form, setForm] = useState({ name: "", phone: "", car: "", date: "" });
  const [msg, setMsg] = useState("");

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    setMsg(`Booking confirmed for ${form.name}! We will contact you on ${form.phone}.`);
    setForm({ name: "", phone: "", car: "", date: "" });
  };

  return (
    <div className="page">
      <h2>Book a Test Drive</h2>
      <div className="card" style={{ maxWidth: 400 }}>
        <form onSubmit={submit}>
          <label>Your Name</label>
          <input name="name" value={form.name} onChange={handle} required />
          <label>Phone Number</label>
          <input name="phone" value={form.phone} onChange={handle} required />
          <label>Select Car</label>
          <select name="car" value={form.car} onChange={handle} required>
            <option value="">-- Choose --</option>
            <option>Sedan X1</option>
            <option>SUV Pro</option>
          </select>
          <label>Preferred Date</label>
          <input type="date" name="date" value={form.date} onChange={handle} required />
          <button type="submit">Book Now</button>
        </form>
        {msg && <p className="msg">{msg}</p>}
      </div>
    </div>
  );
}

export default Booking;
