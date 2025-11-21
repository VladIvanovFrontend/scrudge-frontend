import {createSlice, PayloadAction} from '@reduxjs/toolkit';

import {AuthSliceName, IAuthSliceState, ISetUserPayload} from './auth.slice.types';

import {TAppState} from '~/store/store.type';

const persistedToken = localStorage.getItem('token');
const persistedEmail = localStorage.getItem('email');

const authSlice = createSlice({
    name: AuthSliceName,
    initialState: {
        token: persistedToken ? JSON.parse(persistedToken) as string : null,
        email: persistedEmail ? JSON.parse(persistedEmail) as string : null,
    } as IAuthSliceState,
    reducers: {
        setUser(state, action: PayloadAction<ISetUserPayload>) {
            localStorage.setItem('token', JSON.stringify(action.payload.token));
            localStorage.setItem('email', JSON.stringify(action.payload.email));
            state.token = action.payload.token;
            state.email = action.payload.email;
        },
        logout(state) {
            localStorage.removeItem('token');
            localStorage.removeItem('email');
            state.token = null;
            state.email = null;
        },
    },
});
const getSliceState = (state: TAppState) => state[AuthSliceName];
export const authSelectors = {
    selectAuthToken: (state: TAppState) => getSliceState(state).token,
    selectAuthEmail: (state: TAppState) => getSliceState(state).email,
};

export const {
    reducer: authReducer,
    actions: authActions,
} = authSlice;
