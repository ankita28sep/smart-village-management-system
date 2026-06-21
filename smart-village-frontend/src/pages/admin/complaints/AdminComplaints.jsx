import { useEffect, useState } from "react";
import API from "../../../services/api";

function AdminComplaints() {
  const [complaints, setComplaints] = useState([]);
  const statusOptions = [
    "PENDING",
    "IN_PROGRESS",
    "RESOLVED",
    "REJECTED"
  ];
  const fetchComplaints = async () => {
    try {
      const res = await API.get("/complaints");
      setComplaints(res.data.content);
    } catch (error) {
      console.error(error);
    }
  };
 

  useEffect(() => {
    fetchComplaints();
  }, []);

  const handleStatusChange = async (id, status) => {
    try {
      await API.put(`/complaints/${id}/status?status=${status}`);

      // update UI instantly (better UX)
      setComplaints((prev) =>
        prev.map((c) =>
          c.id === id ? { ...c, status } : c
        )
      );

    } catch (error) {
      console.error(error);
      alert("Failed to update status");
    }
  };

 return (
  <div className="table-container">
    <h2 className="table-title">All Complaints</h2>

    <table>
      <thead>
        <tr>
          <th>Title</th>
          <th>Citizen</th>
          <th>Handled By</th>
          <th>Status</th>
          <th>Change Status</th>
        </tr>
      </thead>

      <tbody>
        {complaints.map((c) => (
          <tr key={c.id}>
            <td>{c.title}</td>

            <td>{c.citizenName}</td>

            <td>
              {c.handledByName ? c.handledByName : "Not Assigned"}
            </td>

            {/* Status with color */}
            <td>
              <span
                style={{
                  color:
                    c.status === "RESOLVED"
                      ? "green"
                      : c.status === "IN_PROGRESS"
                      ? "orange"
                      : c.status === "REJECTED"
                      ? "gray"
                      : "red",
                  fontWeight: "bold"
                }}
              >
                {c.status}
              </span>
            </td>

            {/* Dropdown */}
            <td>
              <select
                value={c.status}
                onChange={(e) =>
                  handleStatusChange(c.id, e.target.value)
                }
              >
                <option value="PENDING">PENDING</option>
                <option value="IN_PROGRESS">IN_PROGRESS</option>
                <option value="RESOLVED">RESOLVED</option>
                <option value="REJECTED">REJECTED</option>
              </select>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
}
export default AdminComplaints;