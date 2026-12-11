import apiService from './api-service';
import { getSelectedAccount } from '../helpers/Utils';

async function createTag(data) {
  const config = {
    headers: {
        Authorization: `Bearer ${localStorage.getItem('api-token')}`,
    },
};

  const selectedAccount = getSelectedAccount();
  const payload = selectedAccount.type === 'team' ? { ...data, team_id: selectedAccount.id } : data;

  const res = await apiService.post('/tools-ai/category-sugestion', payload, config);
  return res;
}

export default createTag;
