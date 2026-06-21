import { useState } from "react";
import API from "../../../services/api";
import { useNavigate } from "react-router-dom";

function AddAnnouncement() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [type, setType] = useState("NOTICE");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await API.post("/announcements/post", {
        title,
        content,
        type
      });

      console.log("created:", response.data);
      alert("Announcement created");

      navigate("/admin/announcements");

    } catch (error) {
      console.error(error);
      alert("Failed to create announcement");
    }
  };

 return (
  <div className="form-container">
    <div className="form-box">
      <h2>Add Announcement</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="ALERT">ALERT</option>
          <option value="NOTICE">NOTICE</option>
          <option value="MEETING">MEETING</option>
          <option value="SCHEME">SCHEME</option>
        </select>

        <button type="submit">Post Announcement</button>
      </form>
    </div>
  </div>
);
}

export default AddAnnouncement;