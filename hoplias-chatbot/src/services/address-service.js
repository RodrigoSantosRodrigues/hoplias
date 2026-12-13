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

  const res = await apiService.post('/address', payload, config);
  return res;
}

async function getByspecie(specieId) {
  const config = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('api-token')}`,
    },
  };

  const selectedAccount = getSelectedAccount();
  const teamIdQuery = selectedAccount.type === 'team' ? `&team_id=${selectedAccount.id}` : '';

  const res = await apiService.get(`address/by-specie/${specieId}&team_id=${teamIdQuery}`, config);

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

  const res = await apiService.put(`/address/${id}`, payload, config);
  return res;
}

async function getById(id) {
  const config = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('api-token')}`,
    },
  };

  const res = await apiService.get(`/address/${id}`, config);
  return res;
}

async function getAll(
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
    `/address/query?page_size=${selectedPageSize}&page=${currentPage}&order_by=${selectedOrderOption.column}&search=${search}&team_id=${teamIdQuery}`,
    config
  );
  return res;
}

async function getBySearch(query) {
  const config = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('api-token')}`,
    },
  };

  const selectedAccount = getSelectedAccount();
  const teamIdQuery = selectedAccount.type === 'team' ? `&team_id=${selectedAccount.id}` : '';

  const res = await apiService.get(`/address/search?search=${query}${teamIdQuery}`, config);
  return res;
}

async function createGroup(data) {
  const config = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('api-token')}`,
    },
  };

  const selectedAccount = getSelectedAccount();
  const payload = selectedAccount.type === 'team' ? { ...data, team_id: selectedAccount.id } : data;

  const res = await apiService.post('/address/group', payload, config);
  return res;
}

async function deleteAddress(id) {
  const config = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('api-token')}`,
    },
  };

  const res = await apiService.delete(`/address/${id}`, config);
  return res;
}

async function deleteSequentially(addresses, callback) {
  for (const address of addresses) {
    await deleteAddress(address.id);
  }

  if (callback) {
    callback();
  }
}

export {
  create,
  createGroup,
  getAll,
  getByspecie,
  getById,
  getBySearch,
  update,
  deleteSequentially,
};
