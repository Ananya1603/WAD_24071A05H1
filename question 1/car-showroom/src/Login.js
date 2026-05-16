import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === "user@cars.com" && pass === "1234") {
      setMsg("Login successful! Redirecting...");
      setTimeout(() => navigate("/models"), 1000);
    } else {
      setMsg("Invalid credentials. Try user@cars.com / 1234");
    }
  };

  return (
    <div className="page">
      <h2>Login</h2>
      <div className="card" style={{ maxWidth: 360 }}>
        <form onSubmit={handleLogin}>
          <label>Email</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
          <label>Password</label>
          <input type="password" value={pass} onChange={e => setPass(e.target.value)} required />
          <button type="submit">Login</button>
        </form>
        {msg && <p className={msg.includes("success") ? "msg" : "err"}>{msg}</p>}
      </div>
    </div>
  );
}

export default Login;
