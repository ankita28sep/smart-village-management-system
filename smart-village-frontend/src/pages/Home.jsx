import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react"
import API from "../services/api";
import "../styles/home.css";
function Home() {
    const navigate = useNavigate();
    const cardStyle = {
        border: "1px solid #ccc",
        padding: "10px",
        borderRadius: "8px",
        boxShadow: "2px 2px 5px rgba(0,0,0,0.1)",
        backgroundColor: "#f9f9f9"
    };
   const typeColors = {
  ALERT: "#dc3545",
  NOTICE: "#007bff",
  MEETING: "#ffc107",
  SCHEME: "#28a745"
};
    const [schemes, setSchemes] = useState([]);
    useEffect(() => {
        const fetchSchemes = async () => {
            try {
                const response = await API.get("/schemes/active");
                console.log("Schemes:", response.data);

                setSchemes(response.data.content);

            } catch (error) {
                console.error("Error fetching schemes:", error);
            }
        };

        fetchSchemes();
    }, []);

    const [announcements, setAnnouncements] = useState([]);
    useEffect(() => {
        const getAnnouncements = async () => {
            try {
                const response = await API.get("/announcements/active");
                console.log("announcements:", response.data);
                setAnnouncements(response.data.content);

            } catch (error) {
                console.error("Error fetching Announcements:", error);

            }
        }
        getAnnouncements()
    }, []
    );
    const images = [
        "https://img-cdn.publive.online/filters:format(webp)/english-betterindia/media/post_attachments/uploads/2017/06/palnar3.png",
        "https://media.gettyimages.com/id/2257243471/photo/outdoor-portrait-of-indian-teenager-grandson-helping-rural-senior-father-how-to-use-a-laptop.jpg?s=612x612&w=gi&k=20&c=5EnyHmTDZqT_HK3-iWC-EXTzEdcfPeMhQjr2_8oc7iQ=",
        "https://images.picxy.com/cache/2021/3/20/d5fe818c191f5d1ff40fb7eb430a54d4.jpg"
    ];
    const [currentIndex, setCurrentIndex] = useState(0);
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) =>
                prevIndex === images.length - 1 ? 0 : prevIndex + 1
            );
        }, 3000); // 3 seconds

        return () => clearInterval(interval);
    }, []);
   return (
  <div className="home-container">

    <h1 className="title">Smart Village</h1>

    {/* TOP - Schemes */}
    <div className="schemes-row">
      {schemes.map((scheme) => (
        <div
          key={scheme.id}
          className="card scheme-card"
          onClick={() => navigate(`/scheme/${scheme.id}`)}
        >
          {scheme.name}
        </div>
      ))}
    </div>

    {/* MAIN SECTION */}
    <div className="main-section">

      {/* LEFT - Announcements */}
     <div className="left-panel">
  {announcements.map((a) => (
    <div key={a.id} className="card announcement-card">

      {/* TYPE BADGE */}
      <span
        style={{
          backgroundColor: typeColors[a.type] || "gray",
          color: "white",
          padding: "3px 8px",
          borderRadius: "10px",
          fontSize: "12px"
        }}
      >
        {a.type}
      </span>

      {/* TITLE */}
      <h4 style={{ margin: "8px 0" }}>{a.title}</h4>

      {/* CONTENT */}
      <p>{a.content}</p>

      {/* FOOTER */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: "12px",
          marginTop: "10px"
        }}
      >
        <span>By: {a.postedByName}</span>
        <span>
          {new Date(a.postedAt).toLocaleDateString()}
        </span>
      </div>

    </div>
  ))}
</div>

      {/* CENTER - Slider */}
      <div className="center-panel">
        <img
          src={images[currentIndex]}
          alt="village"
          className="slider-image"
        />

        <div className="auth-buttons">
          <button onClick={() => navigate("/login")}>Login</button>
          <button onClick={() => navigate("/register")}>Register</button>
        </div>
      </div>

      {/* RIGHT - Dashboards */}
      <div className="right-panel">
        <button onClick={() => navigate("/citizen")}>Citizen</button>
        <button onClick={() => navigate("/admin")}>Admin</button>
        <button>Officer</button>

        <button onClick={() => navigate("/find-scheme")}>
          Find Scheme
        </button>
      </div>

    </div>
  </div>
);}
export default Home;