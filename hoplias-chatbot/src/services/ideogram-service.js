import apiService from './api-service';
import { getSelectedAccount } from '../helpers/Utils';

async function create(data) {
  const config = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('api-token')}`,
    },
  };

  const res = await apiService.post(
    '/analyze-chromosome/ideogram//ideogram',
    {
      chromosomes: {
        data
      },
      properties: {
        id: null
      }
    }, 
    config
  );
  return res;
}

async function getById(id) {
  const config = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('api-token')}`,
    },
  };

  const res = await apiService.get(`/ideogram/${id}`, config);
  return res;
}

async function getBySearch(
  selectedPageSize,
  selectedOrderOption,
  currentPage,
  search,
  startDate,
  endDate,
  selectedOptionsCity,
  selectedOptionsStatus
) {
  const config = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('api-token')}`,
    },
  };

  const selectedAccount = getSelectedAccount() || { type: 'default' };
  const teamIdQuery = selectedAccount.type === 'team' ? `&team_id=${selectedAccount.id}` : '';

  const res = apiService.get(
    `ideogram/search?&page_size=${selectedPageSize}&page=${currentPage}&order_by=${selectedOrderOption}&search=${search}&start_date=${startDate}&end_date=${endDate}&city=${selectedOptionsCity}&status=${selectedOptionsStatus}&team_id=${teamIdQuery}`,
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

  const res = await apiService.put(`/ideogram/${id}`, data, config);
  return res;
}

async function deleteideogram(id) {
  const config = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('api-token')}`,
    },
  };

  const res = await apiService.delete(`/ideogram/${id}`, config);
  return res;
}

async function deleteSequentially(activities, callback) {
  for (const ideogram of activities) {
    await deleteideogram(ideogram.id);
  }

  if (callback) {
    callback();
  }
}

export { create, update, getBySearch, getById, deleteSequentially };
