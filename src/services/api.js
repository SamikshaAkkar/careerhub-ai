export async function getCompanies() {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/users"
  );

  return response.json();
}

/*This function sends a request to the API and returns the data.*/