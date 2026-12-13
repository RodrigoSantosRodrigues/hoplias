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

  const res = await apiService.post('/team', payload, config);
  return res;
}

async function get(id) {
  const config = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('api-token')}`,
    },
  };

  const res = await apiService.get(`/team/${id}`, config);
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
    `team/search?&page_size=${selectedPageSize}&page=${currentPage}&order_by=${selectedOrderOption.column}&search=${search}&team_id=${teamIdQuery}`,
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

  const res = await apiService.put(`/team/${id}`, payload, config);
  return res;
}

async function exitTeam(id) {
  const config = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('api-token')}`,
    },
  };

  const res = await apiService.put(`/team/exit/${id}`, {}, config);
  return res;
}

async function removeFromTeam(id, guest_user_id) {
  const config = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('api-token')}`,
    },
  };

  const res = await apiService.put(`/team/remove-from-team/${id}/${guest_user_id}`, {}, config);
  return res;
}

async function deleteTeam(id) {
  const config = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('api-token')}`,
    },
  };

  const res = await apiService.delete(`/team/${id}`, config);
  return res;
}

async function deleteSequentially(teams, callback) {
  for (const team of teams) {
    await deleteTeam(team.id);
  }

  if (callback) {
    callback();
  }
}



async function createInvitation(data) {
  const config = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('api-token')}`,
    },
  };

  const selectedAccount = getSelectedAccount();
  const payload = selectedAccount.type === 'team' ? { ...data, team_id: selectedAccount.id } : data;

  const res = await apiService.post('/invitation', payload, config);
  return res;
}

async function getBySearchInvitations(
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
    `invitation/search?&page_size=${selectedPageSize}&page=${currentPage}&order_by=${selectedOrderOption.column}&search=${search}${teamIdQuery}`,
    config
  );
  return res;
}

async function updateInvitation(id, data) {
  const config = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('api-token')}`,
    },
  };

  const selectedAccount = getSelectedAccount();
  const payload = selectedAccount.type === 'team' ? { ...data, team_id: selectedAccount.id } : data;

  const res = await apiService.put(`/invitation/${id}`, payload, config);
  return res;
}

async function acceptInvitation(id) {
  const config = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('api-token')}`,
    },
  };

  const res = await apiService.put(`/invitation/accept-invitation/${id}`, {}, config);
  return res;
}

export { 
  create, 
  createInvitation, 
  get, 
  getBySearch,
  getBySearchInvitations,
  update, 
  acceptInvitation, 
  updateInvitation, 
  deleteSequentially, 
  exitTeam, 
  removeFromTeam 
};
