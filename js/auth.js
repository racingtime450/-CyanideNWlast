function getUser() {
  try {
    return JSON.parse(localStorage.getItem('cnw_user') || 'null');
  } catch {
    return null;
  }
}

function setUser(user) {
  localStorage.setItem('cnw_user', JSON.stringify(user));
}

function logout() {
  localStorage.removeItem('cnw_user');
  location.href = '/';
}
