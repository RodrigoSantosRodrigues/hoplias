import { update } from "lodash";

/**
 * Types
 */
export const types = {
    FROM_HOME: 'FROM_HOME',
    WORK_AREA: 'WORK_AREA',
    STARTED_PROCESS: 'STARTED_PROCESS',
    RESTART_PROCESS: 'RESTART_PROCESS',
    IMAGE_METAFASE: 'IMAGE_METAFASE',
    ACTIVE_FIRST_STEP: 'ACTIVE_FIRST_STEP',
    ACTIVE_SECOND_STEP: 'ACTIVE_SECOND_STEP',
    CONTINUE_SECOND_STEP: 'CONTINUE_SECOND_STEP',
    ACTIVE_PRE_THIRD_STEP: 'ACTIVE_PRE_THIRD_STEP',
    ACTIVE_THIRD_STEP: 'ACTIVE_THIRD_STEP',
    CONTINUE_THIRD_STEP: 'CONTINUE_THIRD_STEP',
    UPDATE_FIELD_OF_VIEW: 'UPDATE_FIELD_OF_VIEW',
    UPDATE_IMAGE_RESOLUTION: 'UPDATE_IMAGE_RESOLUTION',
    UPDATE_NAME: 'UPDATE_NAME',
    UPDATE_DESCRIPTION: 'UPDATE_DESCRIPTION',
    UPDATE_TAGS: 'UPDATE_TAGS',
    UPDATE_SPECIE_ID: 'UPDATE_SPECIE_ID',
    UPDATE_FOLDER_ID: 'UPDATE_FOLDER_ID',
    UPDATE_ADDRESS_ID: 'UPDATE_ADDRESS_ID',
    UPDATE_SPECIE_TYPE: 'UPDATE_SPECIE_TYPE',
    UPDATE_ORDENATION_TYPE: 'UPDATE_ORDENATION_TYPE',
    UPDATE_CANVA_TIME: 'UPDATE_CANVA_TIME',
    RESET: 'RESET'
};

/**
 * Reducers
 */
const INITIAL_STATE = {
    fromHome: null,
    workArea: null,
    activeFirstStep: false, // segmentation
    activeSecondStep: false, // identification
    continueSecondStep: false, // continue modal centromore
    activePreThirdStep: false, // pre classification
    activeThirdStep: false, // classification
    continueThirdStep: false, // continue final process
    startedProcess: false,
    fieldOfView: null,
    imageResolution: null,
    restartProcess: false,
    imageMetafase: null,
    name: null,
    description: null,
    tags: [],
    specieId: null,
    folderId: null,
    addressId: null,
    specieType: null,
    ordenationType: null,
    updateCanvaTime: 0,
};

/**
 * Actions
 */
export default (state = INITIAL_STATE, action) => {
    switch (action.type) {
        case types.ACTIVE_FIRST_STEP:
            return { ...state, activeFirstStep: action.activeFirstStep };

        case types.ACTIVE_SECOND_STEP:
            return { ...state, activeSecondStep: action.activeSecondStep };

        case types.CONTINUE_SECOND_STEP:
            return { ...state, continueSecondStep: action.continueSecondStep };

        case types.CONTINUE_THIRD_STEP:
            return { ...state, continueThirdStep: action.continueThirdStep };

        case types.ACTIVE_PRE_THIRD_STEP:
            return { ...state, activePreThirdStep: action.activePreThirdStep };

        case types.ACTIVE_THIRD_STEP:
            return { ...state, activeThirdStep: action.activeThirdStep };

        case types.IMAGE_METAFASE:
            return { ...state, imageMetafase: action.imageMetafase };

        case types.WORK_AREA:
            return { ...state, workArea: action.workArea };
    
        case types.STARTED_PROCESS:
            return { ...state, restartProcess: false, startedProcess: action.startedProcess };

        case types.RESTART_PROCESS:
            return { ...state, restartProcess: action.restartProcess };

        case types.UPDATE_FIELD_OF_VIEW:
            return { ...state, fieldOfView: action.fieldOfView };

        case types.UPDATE_IMAGE_RESOLUTION:
            return { ...state, imageResolution: action.imageResolution };

        case types.UPDATE_NAME:
            return { ...state, name: action.name };

        case types.UPDATE_DESCRIPTION:
            return { ...state, description: action.description };

        case types.UPDATE_TAGS:
            return { ...state, tags: action.tags };
            
        case types.UPDATE_SPECIE_ID:
            return { ...state, specieId: action.specieId };

        case types.UPDATE_FOLDER_ID:
            return { ...state, folderId: action.folderId };
            
        case types.UPDATE_ADDRESS_ID:
            return { ...state, addressId: action.addressId };

        case types.UPDATE_SPECIE_TYPE:
            return { ...state, specieType: action.specieType };

        case types.UPDATE_ORDENATION_TYPE:
            return { ...state, ordenationType: action.ordenationType };

        case types.UPDATE_CANVA_TIME:
            return { ...state, updateCanvaTime: action.updateCanvaTime };
    
        case types.FROM_HOME:
            return { ...state, fromHome: action.fromHome };

        case types.RESET:
            return { ...INITIAL_STATE };

        default:
            return { ...state };
    }
};
