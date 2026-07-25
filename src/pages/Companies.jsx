import useFetch from "../hooks/useFetch";

function Companies() {
  const {
    data: companies,
    loading,
    error,
  } = useFetch(
    "https://jsonplaceholder.typicode.com/users"
  );

  if (loading) {
    return <h2>Loading Companies...</h2>;
  }

  if (error) {
    return <h2>Error: {error}</h2>;
  }

  return (
    <div>
      <h1>Companies</h1>

      {companies.map((company) => (
        <div key={company.id}>
          <h2>{company.company.name}</h2>
          <p>{company.email}</p>
          <p>{company.phone}</p>
          <p>{company.website}</p>
        </div>
      ))}
    </div>
  );
}

export default Companies;













/*import { useEffect, useState } from "react";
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
  }}*/