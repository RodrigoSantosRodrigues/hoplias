/**
 * Types
 */
export const types = {
  UPDATE_TEXT: 'UPDATE_TEXT',
  LOAD_IDEOGRAM: 'LOAD_IDEOGRAM',
  RESET: 'RESET'
};

/**
 * Reducers
 */
const INITIAL_STATE = {
  text: null,
  text_converted: null,
  load_ideogram: false,
};

/**
 * Actions
 */
export default (state = INITIAL_STATE, action) => {
  switch (action.type) {
    case types.UPDATE_TEXT:
      return { ...state, text: action.payload.text, text_converted: action.payload.text_converted };
    case types.LOAD_IDEOGRAM:
      return { ...state, load_ideogram: action.load_ideogram };
    case types.RESET:
      return { ...INITIAL_STATE };
    default:
      return { ...state };
  }
};
