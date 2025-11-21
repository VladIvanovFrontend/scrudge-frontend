import {useDispatch, useSelector} from 'react-redux';
import {AnyAction, Dispatch} from '@reduxjs/toolkit';

import type {TypedUseSelectorHook} from 'react-redux';

import {TAppDispatch, TAppState} from '~/store/store.type';

export const useAppDispatch = (): Dispatch<AnyAction> => useDispatch<TAppDispatch>();

export const useAppSelector: TypedUseSelectorHook<TAppState> = useSelector;
