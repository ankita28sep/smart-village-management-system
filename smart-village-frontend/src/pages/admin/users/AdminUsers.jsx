import { useEffect, useState } from "react";
import API from "../../../services/api";
import "../../../styles/table.css";

function AdminUsers() {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const res = await API.get("/users");

      if (Array.isArray(res.data)) {
        setUsers(res.data);
      } else {
        setUsers(res.data.content);
      }

    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Block user
  const handleBlock = async (id) => {
    try {
      await API.put(`/users/block/${id}`);
      fetchUsers();
    } catch (err) {
      console.error(err);
    }
  };

  // Activate user
  const handleActivate = async (id) => {
    try {
      await API.put(`/users/activate/${id}`);
      fetchUsers();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="table-container">
      <h2 className="table-title">Manage Users</h2>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Address</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.role}</td>
              <td>{u.address}</td>

              {/* Status */}
              <td>
                <span
                  style={{
                    color: u.active ? "green" : "red",
                    fontWeight: "bold"
                  }}
                >
                  {u.active ? "ACTIVE" : "BLOCKED"}
                </span>
              </td>

              {/* Actions */}
              <td>
                {u.active ? (
                  <button
                    className="table-btn delete-btn"
                    onClick={() => handleBlock(u.id)}
                  >
                    Block
                  </button>
                ) : (
                  <button
                    className="table-btn status-btn"
                    onClick={() => handleActivate(u.id)}
                  >
                    Activate
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminUsers;