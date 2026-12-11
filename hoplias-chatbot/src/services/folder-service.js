import apiService from './api-service';
import { getSelectedAccount } from '../helpers/Utils';

async function create(data) {
  const config = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('api-token')}`,
    },
  };

  const selectedAccount = getSelectedAccount();
  const payload = selectedAccount.type === 'team' ? { ...data, team_id: selectedAccount.id } : data;

  const res = await apiService.post('/folder', payload, config);
  return res;
}

async function get(id) {
  const config = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('api-token')}`,
    },
  };

  const res = await apiService.get(`/folder/${id}`, config);
  return res;
}

async function getBySearch(
  selectedPageSize,
  selectedOrderOption,
  currentPage,
  search
) {
  const config = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('api-token')}`,
    },
  };

  const selectedAccount = getSelectedAccount();
  const teamIdQuery = selectedAccount.type === 'team' ? `&team_id=${selectedAccount.id}` : '';

  const res = apiService.get(
    `/folder/search?&page_size=${selectedPageSize}&page=${currentPage}&order_by=${selectedOrderOption.column}&search=${search}&team_id=${teamIdQuery}`,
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

  const selectedAccount = getSelectedAccount();
  const payload = selectedAccount.type === 'team' ? { ...data, team_id: selectedAccount.id } : data;
 
  const res = await apiService.put(`/folder/${id}`, payload, config);
  return res;
}

async function deletefolder(id) {
  const config = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('api-token')}`,
    },
  };

  const res = await apiService.delete(`/folder/${id}`, config);
  return res;
}

async function deleteSequentially(folders, callback) {
  for (const folder of folders) {
    await deletefolder(folder.id);
  }

  if (callback) {
    callback();
  }
}

export { create, get, getBySearch, update, deleteSequentially };
