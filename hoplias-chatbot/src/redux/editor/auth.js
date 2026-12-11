/**
 * Types
 */
export const types = {
  UPDATE_TOKEN: 'UPDATE_TOKEN',
  UPDATE_DATA_USER: 'UPDATE_DATA_USER',
  UPDATE_LAST_PAGE_NAVIGATION: 'UPDATE_LAST_PAGE_NAVIGATION',
};

/**
 * Reducers
 */
const INITIAL_STATE = {
  token: null,
  data: null,
  lastPageNavigation: null,
};

/**
 * Actions
 */
export default (state = INITIAL_STATE, action) => {
  switch (action.type) {
    case types.UPDATE_TOKEN:
      return { ...state, token: action.token };
    case types.UPDATE_DATA_USER:
      return { ...state, data: action.data };
    case types.UPDATE_LAST_PAGE_NAVIGATION:
      return { ...state, lastPageNavigation: action.lastPageNavigation };

    default:
      return { ...state };
  }
};
