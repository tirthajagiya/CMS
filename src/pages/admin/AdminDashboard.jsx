import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import API from "../../api/axios";

function AdminDashboard() {
  const { user } = useAuth();
  const [userCount, setUserCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      try {
        const response = await API.get("/admin/users");
        setUserCount(response.data.length);
      } catch (err) {
        console.error("Failed to load stats", err);
      } finally {
        setLoading(false);
      }
    }
    loadStats();
  }, []);

  return (
    <div>
      <h1 style={{ color: "blue" }}>Admin Dashboard</h1>
      <p><b>Welcome back:</b> {user?.name}</p>
      
      <br />
      <hr />
      
      <h3>Clinic Information</h3>
      <table border="1" cellPadding="10" style={{ width: "100%", backgroundColor: "#f9f9f9" }}>
        <tbody>
          <tr>
            <td><b>Clinic Name</b></td>
            <td>{user?.clinicName || "Clinic Management System"}</td>
          </tr>
          <tr>
            <td><b>Your Role</b></td>
            <td>{user?.role}</td>
          </tr>
        </tbody>
      </table>

      <br />
      <hr />

      <h3>System Stats</h3>
      {loading ? (
        <p><i>Please wait, loading data...</i></p>
      ) : (
        <div style={{ backgroundColor: "lightgray", padding: "20px", width: "300px", border: "2px solid black" }}>
          <h2>Total Users</h2>
          <h1 style={{ color: "red" }}>{userCount}</h1>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
