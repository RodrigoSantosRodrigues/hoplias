import apiService from './api-service';
import { hopliasApiKey } from '../constants';

async function requestHopliasApiServiceToken(data) {
  try {
    const config = {
      headers: {
        'api-token-key': hopliasApiKey,
      },
    };
  
    const res = await apiService.post('/user/auth-chatbot', data, config);
    return res;
  } catch (error) {
    console.log(error);
    return false;
  }
}

export {
  requestHopliasApiServiceToken
};
