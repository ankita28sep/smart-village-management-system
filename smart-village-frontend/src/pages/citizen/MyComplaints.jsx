import { useEffect, useState } from "react";
import API from "../../services/api";

function MyComplaints() {
    const [complaints, setComplaints] = useState([]);

    const fetchMyComplaints = async () => {
        try {
            const res = await API.get("/complaints/my");
            setComplaints(res.data.content); // or res.data.content
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchMyComplaints();
    }, []);

return (
  <div className="form-container">
    <div style={{ width: "500px" }}>
      <h2 style={{ textAlign: "center" }}>My Complaints</h2>

      {complaints.length === 0 ? (
        <p>No complaints found</p>
      ) : (
        complaints.map((c) => (
          <div
            key={c.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "15px",
              marginBottom: "15px",
              background: "#f9f9f9",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
            }}
          >
            <h3>{c.title}</h3>

            <p>{c.description}</p>

            <p><strong>Citizen:</strong> {c.citizenName}</p>

            <p>
              <strong>Handled By:</strong>{" "}
              {c.handledByName ? c.handledByName : "Not Assigned"}
            </p>

            <p
              style={{
                fontWeight: "bold",
                color:
                  c.status === "RESOLVED"
                    ? "green"
                    : c.status === "IN_PROGRESS"
                    ? "orange"
                    : c.status === "REJECTED"
                    ? "gray"
                    : "red"
              }}
            >
              {c.status}
            </p>
          </div>
        ))
      )}
    </div>
  </div>
);
}

export default MyComplaints;