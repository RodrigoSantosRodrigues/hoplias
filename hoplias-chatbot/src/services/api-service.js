import axios from 'axios';

const ApiService = () => {
  const defaultOptions = {
    baseURL: process.env.NEXT_PUBLIC_API_SERVICE || process.env.REACT_APP_API_SERVICE || 'http://localhost:8005/api/v1',
    headers: {
      'Content-Type': 'application/json',
    },
  };

  const instance = axios.create(defaultOptions);

  instance.interceptors.request.use(function (config) {
    const user = localStorage.getItem('data_user')
      ? JSON.parse(localStorage.getItem('data_user'))
      : null;
    config.headers.Authorization = `Bearer ${
      user?.token ? user.token : 'Bearer '
    }`;
    return config;
  });

  instance.interceptors.response.use(
    function (response) {
      return response;
    },
    function (error) {
      if (error?.response?.status === 452) {
        localStorage.clear();
        window.location.href = '/user/login';
      }
      return Promise.reject(error);
    }
  );

  return instance;
};

export default ApiService();
