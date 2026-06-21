import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
    const navigate = useNavigate();
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            navigate("/");
        }
    }, []);
    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/");
    }
    return (
        <div>
            <h1> Welcome to the Dashboard</h1>
            <button onClick={() => navigate("/complaint/add")}>
                Raise Complaint
            </button>
            <button onClick={() => navigate("/my-complaints")}>
  My Complaints
</button>
            <button onClick={handleLogout}>Logout</button>
        </div>
    )
}
export default Dashboard;