import { useState } from "react";
import api from "../api/api";
import { TextField, Button, Box, Typography, MenuItem } from "@mui/material";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    dob: "",
    designation: "",
    email: "",
    password: "", // use plain password for readability
    role: ""
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // send plain password in PasswordHash field (backend will hash it)
      const payload = {
        name: form.name,
        dob: form.dob,
        designation: form.designation,
        email: form.email,
        passwordHash: form.password, // backend expects PasswordHash
        role: form.role
      };

      await api.post("/auth/register", payload);
      alert("Registered successfully!");
      navigate("/");
    } catch (err) {
      console.error(err.response?.data || err);
      alert("Error registering user");
    }
  };

  return (
    <Box
      sx={{
        width: 300,
        margin: "auto",
        mt: 10,
        display: "flex",
        flexDirection: "column",
        gap: 2
      }}
    >
      <Typography variant="h5" textAlign="center">
        Register
      </Typography>
      <TextField label="Name" name="name" onChange={handleChange} />
      <TextField
        label="DOB"
        type="date"
        name="dob"
        InputLabelProps={{ shrink: true }}
        onChange={handleChange}
      />
      <TextField label="Designation" name="designation" onChange={handleChange} />
      <TextField label="Email" name="email" onChange={handleChange} />
      <TextField
        label="Password"
        type="password"
        name="password"
        onChange={handleChange}
      />
      <TextField select label="Role" name="role" onChange={handleChange}>
        <MenuItem value="Teacher">Teacher</MenuItem>
        <MenuItem value="Student">Student</MenuItem>
      </TextField>
      <Button variant="contained" onClick={handleSubmit}>
        Register
      </Button>
      <Typography textAlign="center">
        Already have an account? <Link to="/">Login</Link>
      </Typography>
    </Box>
  );
}
