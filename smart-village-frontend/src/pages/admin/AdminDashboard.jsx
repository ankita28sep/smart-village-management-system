
import { useNavigate } from "react-router-dom";
import "../../styles/dashboard.css";
function AdminDashboard() {
    const navigate = useNavigate();
     const cards = [
            { title: "Manage Users", path: "/admin/users" },
            { title: "Manage Schemes", path: "/admin/schemes" },
            { title: "Manage Announcements", path: "/admin/announcements" },
            { title: "Manage Complaints", path: "/admin/complaints" },
           
        
        ];
    const handleAdminClick = () => {
        const token = localStorage.getItem("token");
        const role = localStorage.getItem("role");
       
        if (!token) {
            // not logged in
            navigate("/login");
            return;
        }

        if (role !== "ADMIN") {
            alert("Access denied: Admin only");
            return;
        }

        // valid admin
        navigate("/admin");
    };

    return (
       <div className="dashboard-container">
  <h1>Admin Dashboard</h1>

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
export default AdminDashboard;