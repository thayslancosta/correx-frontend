const DEMO_USER = {
  nome: 'Professora Demo',
  email: 'professora@escola.com',
};

const authService = {
  async login(email) {
    const user = { ...DEMO_USER, email: email || DEMO_USER.email };
    localStorage.setItem('token', 'correx-demo-token');
    localStorage.setItem('user', JSON.stringify(user));
    return { token: 'correx-demo-token', ...user };
  },

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  getToken() {
    return localStorage.getItem('token');
  },

  getUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : DEMO_USER;
  },

  isAuthenticated() {
    return true;
  },
};

export const { login, logout, getToken, getUser, isAuthenticated } = authService;
export default authService;
