import { Dialog, DialogTitle, DialogContent, TextField, DialogActions, Button, MenuItem } from "@mui/material";
import { useState, useEffect } from "react";

export default function UserDialog({ open, onClose, onSave, userData }) {
  const [user, setUser] = useState({
    name: "",
    dob: "",
    designation: "",
    email: "",
    passwordHash: "",
    role: "Student" // default to prevent uncontrolled input warning
  });

  useEffect(() => {
    if (userData) {
      setUser({ ...userData, passwordHash: "" }); // clear password when editing
    } else {
      setUser({
        name: "",
        dob: "",
        designation: "",
        email: "",
        passwordHash: "",
        role: "Student"
      });
    }
  }, [userData, open]);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    onSave(user);
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{userData ? "Edit User" : "Add User"}</DialogTitle>
      <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
        <TextField label="Name" name="name" value={user.name} onChange={handleChange} />
        <TextField
          label="DOB"
          type="date"
          name="dob"
          value={user.dob}
          onChange={handleChange}
          InputLabelProps={{ shrink: true }}
        />
        <TextField label="Designation" name="designation" value={user.designation} onChange={handleChange} />
        <TextField label="Email" name="email" value={user.email} onChange={handleChange} />
        {!userData && (
          <TextField
            label="Password"
            type="password"
            name="passwordHash"
            value={user.passwordHash}
            onChange={handleChange}
          />
        )}
        <TextField select label="Role" name="role" value={user.role} onChange={handleChange}>
          <MenuItem value="Teacher">Teacher</MenuItem>
          <MenuItem value="Student">Student</MenuItem>
        </TextField>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSave} variant="contained">
          {userData ? "Update" : "Add"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
