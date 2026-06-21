import { useState } from "react";
import API from "../../../services/api";
import { useNavigate } from "react-router-dom";

function AddScheme() {
  const navigate = useNavigate();

  const [scheme, setScheme] = useState({
    name: "",
    description: "",
    startDate: "",
    endDate: "",
    financialYear: "",
    religion: "",
    casteCategory: "",
    annualIncome: "",
    disability: false,
    department: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setScheme({ ...scheme, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/schemes", scheme);
      alert("Scheme Added Successfully");
      navigate("/admin/schemes");
    } catch (error) {
      console.error(error);
      alert("Failed to add scheme");
    }
  };

  return (
   <div className="form-container">
  <div className="form-box">
      <h2>Add Scheme</h2>

      <form onSubmit={handleSubmit}>

        <input name="name" placeholder="Name" onChange={handleChange} /><br /><br />

        <textarea name="description" placeholder="Description" onChange={handleChange} /><br /><br />

        <label>Start Date:</label>
        <input type="date" name="startDate" onChange={handleChange} /><br /><br />

        <label>End Date:</label>
        <input type="date" name="endDate" onChange={handleChange} /><br /><br />

        <input name="financialYear" placeholder="Financial Year" onChange={handleChange} /><br /><br />

        <input name="religion" placeholder="Religion" onChange={handleChange} /><br /><br />

        <input name="casteCategory" placeholder="Caste Category" onChange={handleChange} /><br /><br />

        <input name="annualIncome" placeholder="Annual Income" onChange={handleChange} /><br /><br />

        <label>Disability:</label>
        <select name="disability" onChange={handleChange}>
          <option value="false">No</option>
          <option value="true">Yes</option>
        </select><br /><br />

        <input name="department" placeholder="Department" onChange={handleChange} /><br /><br />

        <button type="submit">Add Scheme</button>

      </form>
    </div>
    </div>
  );
}

export default AddScheme;