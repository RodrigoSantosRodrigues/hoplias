/**
 * Types
 */
export const types = {
    IDEOGRAM_DATA: 'IDEOGRAM_DATA',
    RESET: 'RESET'
};
    
/**
 * Reducers
 */
const INITIAL_STATE = {
    ideogram_data: null
};

/**
 * Actions
 */
export default (state = INITIAL_STATE, action) => {
    switch (action.type) {
        case types.IDEOGRAM_DATA:
            return { ...state, ideogram_data: action.ideogram_data };
        case types.RESET:
            return { ...INITIAL_STATE };
        default:
            return { ...state };
    }
};
