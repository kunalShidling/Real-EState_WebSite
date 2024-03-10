import {combineReducers, configureStore} from '@reduxjs/toolkit';
import userReducer from './user/userSlice.js';
import {persistStore, persistReducer} from 'redux-persist'
import storage from 'redux-persist/lib/storage';


const combineReducer = combineReducers({
    user:userReducer,
})

const persistConfig = {
	key:'root',
	storage,
	version:1.0
}

const persistedReducer = persistReducer(persistConfig,combineReducer)

export const store = configureStore({
	reducer: persistedReducer,
	middleware: (getDefaultMiddleware) =>getDefaultMiddleware({
		serializableCheck:false,
	})
})


export const persistor = persistStore(store);