import { useState, useRef } from "react";

function Signup({ setPage, setUserData }) {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({
    username: "",
    email: "",
    password: "",
  });

  const usernameRef = useRef(null);
  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSignup = (e) => {
    e.preventDefault();

    let newErrors = { username: "", email: "", password: "" };

    if (!form.username) {
      newErrors.username = "Username is required";
      usernameRef.current.focus();
    } else if (!form.email) {
      newErrors.email = "Email is required";
      emailRef.current.focus();
    } else if (!form.password) {
      newErrors.password = "Password is required";
      passwordRef.current.focus();
    } else if (form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
      passwordRef.current.focus();
    }

    setErrors(newErrors);

    if (!newErrors.username && !newErrors.email && !newErrors.password) {
      setUserData(form);
      setForm({ username: "", email: "", password: "" });
      setPage("login");
    }
  };

  return (
    <form onSubmit={handleSignup}>
      <h2>Signup</h2>

      <input
        ref={usernameRef}
        type="text"
        name="username"
        placeholder="Username"
        value={form.username}
        onChange={handleChange}
      />
      {errors.username && <small>{errors.username}</small>}

      <input
        ref={emailRef}
        type="text"
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
      />
      {errors.email && <small>{errors.email}</small>}

      <input
        ref={passwordRef}
        type="password"
        name="password"
        placeholder="Password"
        value={form.password}
        onChange={handleChange}
      />
      {errors.password && <small>{errors.password}</small>}

      <button type="submit">Signup</button>
    </form>
  );
}

export default Signup;
