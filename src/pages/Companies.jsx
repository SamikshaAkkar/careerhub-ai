import { useEffect, useState } from "react";
import CompanyCard from "../components/CompanyCard";
import { getCompanies } from "../services/api";

function Companies() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCompanies() {
      try {
        const data = await getCompanies();

        setCompanies(data);
      } catch (error) {
        console.error("Error fetching companies:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchCompanies();
  }, []);

  if (loading) {
    return <h2>Loading Companies...</h2>;
  }

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>
        Companies
      </h1>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "20px",
          padding: "20px",
        }}
      >
        {companies.map((company) => (
          <CompanyCard
            key={company.id}
            name={company.name}
            email={company.email}
            phone={company.phone}
            website={company.website}
          />
        ))}
      </div>
    </div>
  );
}

export default Companies;