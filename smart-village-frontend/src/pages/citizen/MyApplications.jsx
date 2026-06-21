import { useEffect, useState } from "react";
import API from "../../services/api";

function MyApplications() {
  const [applications, setApplications] = useState([]);

  const fetchApplications = async () => {
    try {
      const res = await API.get("/applications/my");

      console.log("applications:", res.data);

      // handle pageable or normal list
      if (Array.isArray(res.data)) {
        setApplications(res.data);
      } else {
        setApplications(res.data.content);
      }

    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

 return (
  <div className="form-container">
    <div style={{ width: "500px" }}>
      <h2 style={{ textAlign: "center" }}>My Applications</h2>

      {applications.length === 0 ? (
        <p>No applications found</p>
      ) : (
        applications.map((app) => (
          <div
            key={app.id}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              marginBottom: "15px",
              borderRadius: "10px",
              background: "#f9f9f9",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
            }}
          >
            <h3>{app.schemeName}</h3>

            <p>
              <strong>Status: </strong>
              <span
                style={{
                  fontWeight: "bold",
                  color:
                    app.status === "APPROVED"
                      ? "green"
                      : app.status === "REJECTED"
                      ? "gray"
                      : "orange"
                }}
              >
                {app.status}
              </span>
            </p>
          </div>
        ))
      )}
    </div>
  </div>
);
}

export default MyApplications;