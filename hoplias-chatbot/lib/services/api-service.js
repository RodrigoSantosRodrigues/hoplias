import axios from 'axios';
import { hopliasApiHost } from '../constants';

const ApiService = () => {
  const defaultOptions = {
    baseURL: hopliasApiHost,
    headers: {
      'Content-Type': 'application/json',
    },
  };

  const instance = axios.create(defaultOptions);

  // instance.interceptors.request.use(function (config) {
  //   config.headers.Authorization = `Bearer `;
  //   return config;
  // });

  // instance.interceptors.response.use(
  //   function (response) {
  //     return response;
  //   },
  //   function (error) {
  //     if (error?.response?.status === 452) {}
  //     return Promise.reject(error);
  //   }
  // );

  return instance;
};

export default ApiService();
