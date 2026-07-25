/*We created a reusable component that displays one company. */

function CompanyCard({
  name,
  email,
  phone,
  website
}) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "10px",
        padding: "20px",
        width: "300px",
        margin: "10px",
        boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
      }}
    >
      <h2>{name}</h2>

      <p>
        <strong>Email:</strong> {email}
      </p>

      <p>
        <strong>Phone:</strong> {phone}
      </p>

      <p>
        <strong>Website:</strong> {website}
      </p>
    </div>
  );
}

export default CompanyCard;