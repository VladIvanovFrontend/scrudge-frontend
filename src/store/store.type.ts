import {Store} from '@reduxjs/toolkit';

import {storeReducer} from './store.reducer';
import {store} from './store';

export type TAppState<T = unknown> = ReturnType<typeof storeReducer> & Record<string, T>;
export type TAppDispatch = typeof store.dispatch;

export type TAppStore = Store;

export enum EHttpCodes {
    BadRequest = 400,
    NotFound = 404,
    Unauthorised = 401,
    Forbidden = 403,
}
