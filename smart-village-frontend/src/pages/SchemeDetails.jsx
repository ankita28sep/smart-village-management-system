import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
function SchemeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [scheme, setScheme] = useState(null);

  useEffect(() => {
    const getSchemeDetails = async () => {
      try {
        const response = await API.get(`/schemes/${id}`);
        console.log("schemeDetails:", response.data);

        setScheme(response.data);

      } catch (error) {
        console.error("Error fetching scheme:", error);
      }
    };

    getSchemeDetails();
  }, [id]);

  return (
    <div style={{ padding: "20px" }}>
      {!scheme ? (
        <p>Loading...</p>
      ) : (
        <div
          style={{
            border: "1px solid #ccc",
            borderRadius: "10px",
            padding: "20px",
            maxWidth: "600px",
            margin: "auto",
            boxShadow: "2px 2px 10px rgba(0,0,0,0.1)"
          }}
        >
          {/* Header */}
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <h2>{scheme.name}</h2>

            <span
              style={{
                padding: "5px 10px",
                borderRadius: "20px",
                color: "white",
                backgroundColor: scheme.active ? "green" : "orange"
              }}
            >
              {scheme.active ? "Active" : "Inactive"}
            </span>
          </div>

          <hr />

          {/* Description */}
          <p>{scheme.description}</p>

          {/* Basic Info */}
          <p><strong>Start Date:</strong> {scheme.startDate}</p>
          <p><strong>End Date:</strong> {scheme.endDate}</p>
          <p><strong>Department:</strong> {scheme.department}</p>
          <p><strong>Posted By:</strong> {scheme.postedBy}</p>

          <hr />

          {/* Eligibility */}
          <h3>Eligibility</h3>

          <p><strong>Financial Year:</strong> {scheme.financialYear}</p>
          <p><strong>Religion:</strong> {scheme.religion}</p>
          <p><strong>Caste Category:</strong> {scheme.casteCategory}</p>
          <p><strong>Annual Income:</strong> ₹{scheme.annualIncome}</p>
          <p><strong>Disability:</strong> {scheme.disability ? "Yes" : "No"}</p>
          <button onClick={() => navigate(`/apply/${id}`)}>
            Apply
          </button>

        </div>
      )}

    </div>
  );
}

export default SchemeDetails;