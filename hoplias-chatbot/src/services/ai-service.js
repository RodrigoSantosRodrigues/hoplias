import axios from 'axios';

const AiService = () => {
  const defaultOptions = {
    baseURL: process.env.REACT_APP_AI_SERVICE,
    headers: {
      'Content-Type': 'application/json',
    },
  };

  const instance = axios.create(defaultOptions);

  instance.interceptors.request.use(function (config) {
    // const user = localStorage.getItem('data_user')
    // ? JSON.parse(localStorage.getItem('data_user'))
    // : null;
    config.headers.Authorization = `Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9`;
    // config.headers.Authorization = `Bearer ${
    //   user?.token ? user.token : 'Bearer '
    // }`;
    return config;
  });

  instance.interceptors.response.use(
    function (response) {
      return response;
    },
    function (error) {
      if (error?.response?.status === 452) {
        // localStorage.clear();
        // window.location.href = '/user/login';
      }
      return Promise.reject(error);
    }
  );

  return instance;
};

export default AiService();
