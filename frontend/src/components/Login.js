import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import '../css/login.css'

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:3000/users/login",
        { email, password },
        { withCredentials: true } 
      );

      alert(res.data.message);
      localStorage.setItem("token", res.data.token);
      navigate("/dashboard"); 
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
  <div className="login-container">
    <h2>Sign In</h2>
    <form onSubmit={handleLogin}>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <button type="submit">Sign In</button>

      <h2>If You Don't have an Account?</h2>
      <button type="button" onClick={() => navigate('/register')}>Signup</button>
    </form>
  </div>
)

}
