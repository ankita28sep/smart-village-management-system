import { useEffect, useState } from "react";
import API from "../../../services/api";
import { useNavigate } from "react-router-dom";
import "../../../styles/table.css";

function AdminSchemes() {
  const [schemes, setSchemes] = useState([]);
  const navigate = useNavigate();

  // Fetch schemes
  const fetchSchemes = async () => {
    try {
      const response = await API.get("/schemes");

      if (Array.isArray(response.data)) {
        setSchemes(response.data);
      } else {
        setSchemes(response.data.content);
      }

    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchSchemes();
  }, []);

  // Delete scheme
  const handleDelete = async (id) => {
    try {
      await API.delete(`/schemes/${id}`);
      alert("Scheme deleted");
      fetchSchemes();
    } catch (error) {
      console.error(error);
    }
  };

  // Deactivate scheme
  const handleDeactivate = async (id) => {
    try {
      await API.put(`/schemes/${id}/deactivate`);
      alert("Scheme deactivated");
      fetchSchemes();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="table-container">
      <h2 className="table-title">Manage Schemes</h2>

      {/* Add Scheme Button */}
      <div style={{ marginBottom: "15px" }}>
        <button onClick={() => navigate("/admin/schemes/add")}>
          + Add Scheme
        </button>
      </div>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {schemes.map((s) => (
            <tr key={s.id}>
              {/* Clickable name */}
              <td
                style={{ cursor: "pointer", color: "#007bff" }}
                onClick={() => navigate(`/scheme/${s.id}`)}
              >
                {s.name}
              </td>

              {/* Status */}
              <td>
                <span style={{ color: s.active ? "green" : "red", fontWeight: "bold" }}>
                  {s.active ? "ACTIVE" : "INACTIVE"}
                </span>
              </td>

              {/* Actions */}
              <td>
                {/* Delete */}
                <button
                  className="table-btn delete-btn"
                  onClick={() => handleDelete(s.id)}
                >
                  Delete
                </button>

                {/* Deactivate only if active */}
                {s.active && (
                  <button
                    className="table-btn status-btn"
                    onClick={() => handleDeactivate(s.id)}
                  >
                    Deactivate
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

export default AdminSchemes;