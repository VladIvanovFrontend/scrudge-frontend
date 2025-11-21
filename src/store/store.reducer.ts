import {combineReducers} from '@reduxjs/toolkit';

import {AuthSliceName} from './modules/auth/auth.slice.types';
import {authReducer} from './modules/auth/auth.slice';

import {initialApi} from '~/store/services/initialApi';
import {debtsApiReducer, debtsApiReducerPath} from '~/store/services/debts/debts.api';
import {assetsApiReducer, assetsApiReducerPath} from '~/store/services/asset/asset.api';
import {streamsApiReducer, streamsApiReducerPath} from '~/store/services/streams/streams.api';

export const staticReducer = {
    [AuthSliceName]: authReducer,
    [initialApi.reducerPath]: initialApi.reducer,
    [debtsApiReducerPath]: debtsApiReducer,
    [assetsApiReducerPath]: assetsApiReducer,
    [streamsApiReducerPath]: streamsApiReducer,
};

export const storeReducer = combineReducers(staticReducer);
