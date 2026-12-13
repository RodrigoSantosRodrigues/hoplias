import { combineReducers } from 'redux';
import settings from './settings/reducer';
import menu from './menu/reducer';
import authUser from './auth/reducer';
import todoApp from './todo/reducer';

import authReducer from './editor/auth';
import editorReducer from './editor/editor'
import imageProcessReducer from './editor/imageProcess';
import ideogramReducer from './editor/ideogram';

const reducers = combineReducers({
  menu,
  settings,
  todoApp,
  authUser,
  authReducer,
  editorReducer,
  ideogramReducer,
  imageProcessReducer,
});

export default reducers;
