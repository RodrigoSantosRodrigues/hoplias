import { createStore, applyMiddleware, compose } from 'redux';
import createSagaMiddleware from 'redux-saga';
import { persistStore, persistReducer } from 'redux-persist';
//import storage from 'redux-persist-indexeddb-storage';
import reducers from './reducers';
import sagas from './sagas';

const memoryStorage = {
  getItem: () => Promise.resolve(null),
  setItem: (_key, value) => Promise.resolve(value),
  removeItem: () => Promise.resolve(),
};

function persistStorage() {
  if (typeof window === 'undefined') return memoryStorage;
  return require('redux-persist/lib/storage').default;
}

export function configureStore() {
  const persistConfig = {
    key: 'root',
    storage: persistStorage(),
    whitelist: [
      'imageProcessReducer',
      'ideogramReducer',
      'editorReducer',
      'settings',
    ],
  };
  
  const persistedReducer = persistReducer(persistConfig, reducers);
  
  const sagaMiddleware = createSagaMiddleware();
  const middlewares = [sagaMiddleware];

  const store = createStore(
    persistedReducer,
    compose(applyMiddleware(...middlewares))
  );

  sagaMiddleware.run(sagas);

  // if (module.hot) {
  //   module.hot.accept('./reducers', () => {
  //     const nextRootReducer = require('./reducers').default;
  //     store.replaceReducer(persistReducer(persistConfig, nextRootReducer));
  //   });
  // }

  const persistor = persistStore(store);

  return { store, persistor };
}
