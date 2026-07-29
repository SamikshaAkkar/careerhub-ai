// Save dummy token
export function saveToken(token) {
  localStorage.setItem("token", token);
}


// Get token
export function getToken() {
  return localStorage.getItem("token");
}


// Remove token
export function removeToken() {
  localStorage.removeItem("token");
}