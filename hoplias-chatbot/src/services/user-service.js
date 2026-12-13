import apiService from './api-service';
function authConfig() {
  if (typeof window === 'undefined') return {};
  return {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('api-token') || ''}`,
    },
  };
}

async function login(data) {
  const res = await apiService.post('/user/auth', data);
  return res;
}

async function loginGoogle(data) {
  const res = await apiService.post('/user/auth-google', data);
  return res;
}

async function register(data) {
  const res = await apiService.post('/user', data, authConfig());
  return res;
}

async function updateMe(id, data) {
  const res = await apiService.put(`/user/me`, data, authConfig());
  return res;
}

async function deleteMe(id) {
  const res = await apiService.delete(`/user/me`, authConfig());
  return res;
}

async function arquiveMe(id) {
  const res = await apiService.delete(`/user/archive-user/me`, authConfig());
  return res;
}

async function getMe() {
  const res = await apiService.get('/user/me', authConfig());
  return res;
}

async function recoverEmail(data) {
  const res = await apiService.post('/user/recover-password', data, authConfig());
  return res;
}

async function recoverValidateCode(data) {
  const res = await apiService.post('/user/validate-code', data, authConfig());
  return res;
}

async function recoverPassword(data) {
  const res = await apiService.post('/user/update-password', data, authConfig());
  return res;
}

export {
  getMe,
  login,
  loginGoogle,
  recoverEmail,
  recoverPassword,
  deleteMe,
  recoverValidateCode,
  updateMe,
  register,
  arquiveMe,
};
