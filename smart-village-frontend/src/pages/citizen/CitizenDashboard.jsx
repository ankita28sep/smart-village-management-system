import { useNavigate } from "react-router-dom";

import "../../styles/dashboard.css";
function CitizenDashboard() {
  const navigate = useNavigate();

  const cards = [
    { title: "View Schemes", path: "/" },
    { title: "Find Scheme", path: "/find-scheme" },
    { title: "My Applications", path: "/my-applications" },
    { title: "Raise Complaint", path: "/complaint/add" },
    { title: "My Complaints", path: "/my-complaints" }
  ];

  return (
    <div className="dashboard-container">
      <h1>Citizen Dashboard</h1>

      <div className="dashboard-grid">
        {cards.map((card, index) => (
          <div
            key={index}
            className="dashboard-card"
            onClick={() => navigate(card.path)}
          >
            {card.title}
          </div>
        ))}
      </div>
    </div>
  );
}

export default CitizenDashboard;