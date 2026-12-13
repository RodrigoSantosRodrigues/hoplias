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

  const res = await apiService.post('/specie', payload, config);
  return res;
}

async function get() {
  const config = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('api-token')}`,
    },
  };

  const res = await apiService.get(`/specie`, config);
  return res;
}

async function getFilterspecies(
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

  const res = await apiService.get(
    `/specie/search?page_size=${selectedPageSize}&size=${currentPage}&order_by=${selectedOrderOption.column}&search=${search}&team_id=${teamIdQuery}`,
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

  const res = await apiService.put(`/specie/${id}`, payload, config);
  return res;
}

async function getById(id) {
  const config = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('api-token')}`,
    },
  };

  const res = await apiService.get(`/specie/${id}`, config);
  return res;
}

async function importMult(file) {
  const formData = new FormData();
  formData.append('file', file);

  const config = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('api-token')}`,
      'Content-Type': 'multipart/form-data',
    },
  };

  const res = await apiService.post(
    '/specie/import-species',
    formData,
    config
  );
  return res;
}

async function deletespecie(id) {
  const config = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('api-token')}`,
    },
  };

  const res = await apiService.delete(`/specie/${id}`, config);
  return res;
}

async function deleteSequentially(species, callback) {
  for (const specie of species) {
    await deletespecie(specie.id);
  }

  if (callback) {
    callback();
  }
}

export { get, getById, getFilterspecies, importMult, create, update, deletespecie, deleteSequentially };
