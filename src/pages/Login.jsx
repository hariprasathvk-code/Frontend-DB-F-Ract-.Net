import { useState } from "react";
import api from "../api/api";
import { useNavigate, Link } from "react-router-dom";
import { TextField, Button, Box, Typography } from "@mui/material";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState(""); // plain password
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      // send plain password in 'passwordHash' field
      const res = await api.post("/auth/login", { email, password });

      localStorage.setItem("token", res.data.token);
      alert("Login successful!");
      navigate("/dashboard");
    } catch (err) {
      console.error(err.response?.data || err);
      alert("Invalid credentials");
    }
  };

  return (
    <Box
      sx={{ width: 300, margin: "auto", mt: 15, display: "flex", flexDirection: "column", gap: 2 }}
    >
      <Typography variant="h5" textAlign="center">Login</Typography>
      <TextField label="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <TextField
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <Button variant="contained" onClick={handleLogin}>Login</Button>
      <Typography textAlign="center">
        No account? <Link to="/register">Register</Link>
      </Typography>
    </Box>
  );
}
