import { useState } from "react";
import API from "../../services/api";
import { useParams, useNavigate } from "react-router-dom";
import "../../styles/form.css";
function ApplyScheme() {
    const { id } = useParams(); // schemeId
    const navigate = useNavigate();

    const [form, setForm] = useState({
        schemeId: id,
        fullName: "",
        dob: "",
        address: "",
        mobile: "",
        aadharNo: "",
        financialYear: "",
        annualIncome: "",
        religion: "",
        caste: "",
        department: "",
        disability: false,
        aadharDocPath: "",
        incomeCertPath: "",
        bankPassbookPath: "",
        photoPath: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await API.post("/applications/apply", form);
            alert("Application submitted");
            navigate("/");
        } catch (error) {
            console.error(error);
            alert("Failed");
        }
    };

    return (
      <div className="form-container">
  <div className="form-box">
    <h2>Apply for Scheme</h2>

    <form onSubmit={handleSubmit}>
        <h4>Personal Info</h4>
                <input name="fullName" placeholder="Full Name" onChange={handleChange} /><br /><br />

                <label>DOB:</label>
                <input type="date" name="dob" onChange={handleChange} /><br /><br />

                <input name="address" placeholder="Address" onChange={handleChange} /><br /><br />

                <input name="mobile" placeholder="Mobile" onChange={handleChange} /><br /><br />
<h4>Eligibility</h4>
                <input name="aadharNo" placeholder="Aadhar" onChange={handleChange} /><br /><br />
                <input name="financialYear" placeholder="Financial Year" onChange={handleChange} /><br /><br />

                <input name="annualIncome" placeholder="Annual Income" onChange={handleChange} /><br /><br />

                <input name="religion" placeholder="Religion" onChange={handleChange} /><br /><br />

                <input name="caste" placeholder="Caste" onChange={handleChange} /><br /><br />

                <input name="department" placeholder="Department" onChange={handleChange} /><br /><br />

                <select name="disability" onChange={handleChange}>
                    <option value="false">No</option>
                    <option value="true">Yes</option>
                </select><br /><br />
                <h4>Documents</h4>
                <input name="aadharDocPath" placeholder="Aadhar Doc Path" onChange={handleChange} /><br /><br />

                <input name="incomeCertPath" placeholder="Income Certificate" onChange={handleChange} /><br /><br />

                <input name="bankPassbookPath" placeholder="Bank Passbook" onChange={handleChange} /><br /><br />

                <input name="photoPath" placeholder="Photo Path" onChange={handleChange} /><br /><br />
                 <button type="submit">Apply</button>
    </form>
  </div>
</div>
    );
}

export default ApplyScheme;
