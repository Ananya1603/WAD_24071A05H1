import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [msg, setMsg] = useState("");

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    setMsg("Thank you! We will get back to you soon.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="page">
      <h2>Contact Us</h2>
      <div className="card" style={{ maxWidth: 420 }}>
        <p>Address: 123 Car Street, Auto Nagar, Hyderabad - 500001</p>
        <p>Phone: +91 98765 43210</p>
        <p>Email: info@carshowroom.com</p>
        <br />
        <form onSubmit={submit}>
          <label>Name</label>
          <input name="name" value={form.name} onChange={handle} required />
          <label>Email</label>
          <input type="email" name="email" value={form.email} onChange={handle} required />
          <label>Message</label>
          <textarea name="message" rows="4" value={form.message} onChange={handle} required />
          <button type="submit">Send Message</button>
        </form>
        {msg && <p className="msg">{msg}</p>}
      </div>
    </div>
  );
}

export default Contact;
