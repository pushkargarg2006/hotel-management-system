// Authentication Service
class AuthService {
  login(username, password, role) {
    const credentials = btoa(`${username}:${password}`);
    const user = { username, credentials, role };
    localStorage.setItem('user', JSON.stringify(user));
    return user;
  }

  logout() {
    localStorage.removeItem('user');
  }

  getCurrentUser() {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }

  isAuthenticated() {
    return this.getCurrentUser() !== null;
  }

  isAdmin() {
    const user = this.getCurrentUser();
    return user && user.role === 'ADMIN';
  }

  getAuthHeader() {
    const user = this.getCurrentUser();
    if (user && user.credentials) {
      return { Authorization: `Basic ${user.credentials}` };
    }
    return {};
  }
}

export default new AuthService();

