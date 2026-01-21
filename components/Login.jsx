import { useState } from "react";
import axios from 'axios';
import { useNavigate } from "react-router-dom";

function Login() {
  const nav = useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: "",
    role: ""
  });

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      const result = await axios.post('http://localhost:2022/api/user/login',form,
        { withCredentials: true }
      );

      const role = result.data.role; 
      console.log(result.data);
      localStorage.setItem("role", role);
      localStorage.setItem("email", result.data.email);

      if (role === 'admin') nav("/admin");
      else if (role === 'hr') nav("/hr");
      else if (role === 'it') nav("/it");
      else if (role === 'driver') nav("/driver");
      else nav("/");
    } catch (err) {
      console.error(err);
      alert("Login failed:");
    }
  };

  return (
    <>
      <h1>Welcome to Login Page</h1>
      <p>Email: {form.email}</p>
      <p>Password: {form.password}</p>
      <form onSubmit={submit}>
        <input onChange={change} type="email" name="email" placeholder="Enter email..." required /><br />
        <input onChange={change} type="password" name="password" placeholder="Enter password..." required /><br />

        <label>Select Role:</label>
        <select name="role" value={form.role} onChange={change} required>
          <option value="">Select role</option>
          <option value="admin">Admin</option>
          <option value="hr">HR</option>
          <option value="it">IT</option>
          <option value="driver">Driver</option>
        </select><br />

        <button type="submit">Login</button>
      </form>
    </>
  );
}

export default Login;
