import { roles } from '../helpers/Roles';
import { rules } from '../helpers/Rules';
import {
  setCurrentRadius,
  setCurrentToken,
  setCurrentUser,
  setSelectedAccount,
  getCurrentUser,
  getSelectedAccount,
} from '../helpers/Utils';
import { radius } from '../constants/defaultValues';

export function persistLogin(payload) {
  const name = payload?.data?.name || '';
  setCurrentToken(payload.token);
  setCurrentUser(payload);
  setSelectedAccount({
    type: 'default',
    id: payload?.data?.id,
    name: name.split(' ').slice(0, 2).join(' '),
    roles,
    rules,
  });
  setCurrentRadius(radius);
}

export function readUser() {
  return getCurrentUser();
}

export function readAccount() {
  return getSelectedAccount();
}

export function bearerToken() {
  const user = getCurrentUser();
  return user && user.token ? user.token : '';
}

export function clearSession() {
  setCurrentUser(null);
  setCurrentToken(null);
  if (typeof window !== 'undefined') {
    localStorage.removeItem('selected_account');
  }
}
