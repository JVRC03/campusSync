import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ frontend validation
    if (!/^[a-zA-Z0-9._%+-]+@vrsec\.ac\.in$/.test(email)) {
      alert("Only @vrsec.ac.in emails are allowed");
      return;
    }

    axios.post("http://localhost:3001/register", {
      name,
      email,
      password
    })
    .then((res) => {
      if (res.data.status === "success") {
        alert("Signup successful");
        navigate("/login");
      } else {
        alert(res.data.status);  // ✅ shows error (duplicate etc.)
      }
    })
    .catch(err => console.log(err));
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <form onSubmit={handleSubmit} className="p-4 border rounded" style={{ width: "300px" }}>
        
        <h3 className="text-center mb-3">Signup</h3>

        <input
          type="text"
          placeholder="Enter name"
          className="form-control mb-3"
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Enter email"
          className="form-control mb-3"
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter password"
          className="form-control mb-3"
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button className="btn btn-primary w-100 mb-2">Signup</button>

        <p className="text-center">Already have an account?</p>

        <Link to="/login" className="btn btn-outline-secondary w-100">
          Login
        </Link>

      </form>
    </div>
  );
}

export default Signup;