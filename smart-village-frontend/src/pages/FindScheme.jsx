import { useState } from "react";
import API from "../services/api";

function FindScheme() {
    const [form, setForm] = useState({
        annualIncome: "",
        casteCategory: "",
        religion: "",
        disability: false
    });

    const [result, setResult] = useState([]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setForm({
            ...form,
            [name]: type === "checkbox" ? checked : value
        });
    };

    const handleSubmit = async () => {
        try {
            const response = await API.post("/schemes/eligibility", form);
            console.log("Eligible schemes:", response.data);

            setResult(response.data.content);

        } catch (error) {
            console.error(error);
        }
    };

return (
  <div className="form-container">
    <div className="form-box">
      <h2>Find Eligible Scheme</h2>

      <input
        type="number"
        name="annualIncome"
        placeholder="Annual Income"
        onChange={handleChange}
      />

      <input
        type="text"
        name="casteCategory"
        placeholder="Caste Category"
        onChange={handleChange}
      />

      <input
        type="text"
        name="religion"
        placeholder="Religion"
        onChange={handleChange}
      />

      <label style={{ marginBottom: "10px" }}>
        Disability:
        <input
          type="checkbox"
          name="disability"
          onChange={handleChange}
          style={{ marginLeft: "10px" }}
        />
      </label>

      <button onClick={handleSubmit}>Find Schemes</button>

      <hr style={{ margin: "20px 0" }} />

      {/* RESULTS */}
      {result.length === 0 ? (
        <p>No schemes found</p>
      ) : (
        result.map((scheme) => (
          <div
            key={scheme.id}
            style={{
              border: "1px solid #ddd",
              padding: "10px",
              marginBottom: "10px",
              borderRadius: "8px",
              cursor: "pointer",
              background: "#f9f9f9"
            }}
            onClick={() => navigate(`/scheme/${scheme.id}`)}
          >
            {scheme.name}
          </div>
        ))
      )}
    </div>
  </div>
);
}

export default FindScheme;