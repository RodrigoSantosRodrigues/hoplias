import apiService from './api-service';
import { getSelectedAccount } from '../helpers/Utils';

async function create(data) {
  const config = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('api-token')}`,
    },
  };

  const res = await apiService.post('/kariotype', data, config);
  return res;
}

async function convertImage(data) {
  const config = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('api-token')}`,
    },
  };

  const res = await apiService.post(
    '/analyze-chromosome/segmentation/convert-image',
    {
      chromosomes: {
          src: data
      },
      properties: {}
    },
    config,
  );
  return res;
}

async function getById(id, page=1, filter_type='') {
  const config = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('api-token')}`,
    },
  };

  const res = await apiService.get(`/kariotype/${id}?page=${page}&filter_type=${filter_type}`, config);
  return res;
}

async function getBySearch(
  selectedPageSize,
  selectedOrderOption,
  currentPage=1,
  search='',
  startDate='',
  endDate='',
  selectedOptionsCity='',
  selectedOptionsStatus=''
) {
  const config = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('api-token')}`,
    },
  };

  const selectedAccount = getSelectedAccount() || { type: 'default' };
  const teamIdQuery = selectedAccount.type === 'team' ? `&team_id=${selectedAccount.id}` : '';

  const res = apiService.get(
    `kariotype/search?&page_size=${selectedPageSize}&page=${currentPage}&order_by=${selectedOrderOption.column}&search=${search}&start_date=${startDate}&end_date=${endDate}&city=${selectedOptionsCity}&status=${selectedOptionsStatus}&team_id=${teamIdQuery}`,
    config
  );
  return res;
}

async function update(id, data) {
  const config = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('api-token')}`,
    },
  };

  const res = await apiService.put(`/kariotype/${id}`, data, config);
  return res;
}

async function deletekariotype(id) {
  const config = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('api-token')}`,
    },
  };

  const res = await apiService.delete(`/kariotype/${id}`, config);
  return res;
}

async function deletekariotypesSequentially(kariotypes, callback) {
  for (const kariotype of kariotypes) {
    await deletekariotype(kariotype.id);
  }

  if (callback) {
    callback();
  }
}

export { create, convertImage, update, getBySearch, getById, deletekariotypesSequentially };
