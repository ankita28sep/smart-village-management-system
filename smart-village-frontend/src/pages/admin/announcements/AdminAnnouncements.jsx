import { useEffect, useState } from "react";
import API from "../../../services/api";
import { useNavigate } from "react-router-dom";
function AdminAnnouncements() {
  const [announcements, setAnnouncements] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const fetchAnnouncements = async () => {
    try {
      const response = await API.get("/announcements");
      setAnnouncements(response.data.content); // pagination fix
    } catch (error) {
      console.error(error);
    }
  };
  const handleDelete = async (id) => {
    try {
      await API.delete(`/announcements/${id}`);
      alert("Deleted successfully");

      fetchAnnouncements(); // refresh list
    } catch (error) {
      console.error(error);
      alert("Delete failed");
    }
  };

return (
  <div className="table-container">
    <h2 className="table-title">Manage Announcements</h2>

    {/* Add Button */}
    <div style={{ marginBottom: "15px" }}>
      <button onClick={() => navigate("/admin/announcements/add")}>
        + Add Announcement
      </button>
    </div>

    <table>
      <thead>
        <tr>
          <th>Title</th>
          <th>Content</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {announcements.map((item) => (
          <tr key={item.id}>
            <td>{item.title}</td>

            <td>{item.content}</td>

            <td>
              <button
                className="table-btn delete-btn"
                onClick={() => handleDelete(item.id)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
}

export default AdminAnnouncements;