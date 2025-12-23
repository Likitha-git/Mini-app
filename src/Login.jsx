import { useState } from "react";

function Login({ setPage, userData }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    let newErrors = { email: "", password: "" };

    if (!form.email) {
      newErrors.email = "Email is required";
    } else if (form.email !== userData.email) {
      newErrors.email = "Email does not match";
      setPage("signup");
      return;
    }

    if (!form.password) {
      newErrors.password = "Password is required";
    } else if (form.password !== userData.password) {
      newErrors.password = "Invalid password";
    }

    setErrors(newErrors);

    if (!newErrors.email && !newErrors.password) {
      setPage("home");
    } 
    };

  return (
    <form onSubmit={handleLogin}>
      <h2>Login</h2>

      <input
        type="text"
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
      />
      {errors.email && <small>{errors.email}</small>}

      <input
        type="password"
        name="password"
        placeholder="Password"
        value={form.password}
        onChange={handleChange}
      />
      {errors.password && <small>{errors.password}</small>}

      <button type="submit" onClick={() => setPage("home")}>Login</button>
      <button type="button" onClick={() => setPage("signup")}>Sign Up</button>

    </form>
  );
}
export default Login;
