import { useState } from "react";
import API from "../../services/api";
import "../../styles/form.css";
function AddComplaint() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/complaints", form);
      alert("Complaint submitted");
    } catch (error) {
      console.error(error);
      alert("Failed");
    }
  };

 return (
  <div className="form-container">
    <div className="form-box">
      <h2>Submit Complaint</h2>

      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Title" onChange={handleChange} />

        <textarea name="description" placeholder="Description" onChange={handleChange}></textarea>

        <button type="submit">Submit</button>
      </form>
    </div>
  </div>
);
}
export default AddComplaint;