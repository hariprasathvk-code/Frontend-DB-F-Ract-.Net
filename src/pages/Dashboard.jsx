import { useEffect, useState } from "react";
import api from "../api/api";
import Navbar from "../components/Navbar";
import UserDialog from "../components/UserDialog";
import { DataGrid } from "@mui/x-data-grid";
import { Box, Button } from "@mui/material";

export default function Dashboard() {
  const [users, setUsers] = useState([]);
  const [role, setRole] = useState(null); // null until JWT decoded
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  // Fetch users and decode JWT
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    console.log("JWT payload:", payload); // Optional: check the keys
    const roleClaimKey = Object.keys(payload).find(k => k.includes("role"));
    const role = payload[roleClaimKey];
    setRole(role);
    console.log("Decoded role:", role); // Optional: verify role
    } catch (err) {
    console.error("Invalid token", err);
    }


    api.get("/users")
      .then(res => setUsers(res.data))
      .catch(err => alert("Unauthorized or error fetching users"));
  }, []);

  // Save or update user
  const handleSaveUser = async (user) => {
    try {
      if (user.id) {
        // Update existing user
        await api.put(`/users/${user.id}`, user);
        setUsers(users.map(u => (u.id === user.id ? user : u)));
      } else {
        // Create new user
        const res = await api.post("/users", user);
        setUsers([...users, res.data]);
      }
      setDialogOpen(false);
    } catch (err) {
      console.error(err);
      alert("Error saving user");
    }
  };

  // Columns for DataGrid
  const columns = [
    { field: "id", headerName: "ID", width: 70 },
    { field: "name", headerName: "Name", width: 150 },
    { field: "email", headerName: "Email", width: 200 },
    { field: "role", headerName: "Role", width: 100 },
    ...(role === "Teacher" ? [{
      field: "actions",
      headerName: "Actions",
      width: 200,
      renderCell: (params) => (
        <>
          <Button
            variant="contained"
            color="primary"
            size="small"
            sx={{ mr: 1 }}
            onClick={() => {
              setSelectedUser(params.row);
              setDialogOpen(true);
            }}
          >
            Edit
          </Button>
          <Button
            variant="contained"
            color="error"
            size="small"
            onClick={async () => {
              if (window.confirm("Are you sure you want to delete this user?")) {
                try {
                  await api.delete(`/users/${params.row.id}`);
                  setUsers(users.filter(u => u.id !== params.row.id));
                } catch (err) {
                  alert("Error deleting user");
                }
              }
            }}
          >
            Delete
          </Button>
        </>
      )
    }] : [])
  ];

  return (
    <Box>
      <Navbar />

      {/* Add User button for Teacher */}
      {role === "Teacher" && (
        <Button
          variant="contained"
          color="primary"
          sx={{ mt: 3, ml: 5 }}
          onClick={() => { setSelectedUser(null); setDialogOpen(true); }}
        >
          Add User
        </Button>
      )}

      {/* Users Table */}
      <Box sx={{ height: 400, width: '80%', margin: 'auto', mt: 3 }}>
        <DataGrid
          rows={users}
          columns={columns}
          pageSize={5}
          rowsPerPageOptions={[5]}
          getRowId={(row) => row.id}
        />
      </Box>

      {/* Add/Edit User Dialog */}
      <UserDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        userData={selectedUser}
        onSave={handleSaveUser}
      />
    </Box>
  );
}
