import {ZodSchema} from 'zod';
import {notification} from 'antd';
import {
    BaseQueryFn,
    FetchArgs,
    fetchBaseQuery,
    FetchBaseQueryError,
    FetchBaseQueryMeta,
} from '@reduxjs/toolkit/query/react';

import {TAppState, EHttpCodes} from '../store.type';
import {AuthSliceName} from '../modules/auth/auth.slice.types';

import {authActions} from '~/store/modules/auth/auth.slice';

export type TBaseQuery = BaseQueryFn<string | FetchArgs,
    unknown,
    FetchBaseQueryError,
    { schema?: ZodSchema; ignoredHttpErrorCodes?: EHttpCodes[] },
    FetchBaseQueryMeta>

export const baseQueryWithZodValidation: (baseQuery: TBaseQuery) =>
    TBaseQuery = (baseQuery: TBaseQuery) => async (args, api, extraOptions) => {
        const result = await baseQuery(args, api, extraOptions);

        if (result.error && !extraOptions?.ignoredHttpErrorCodes?.includes(result.error.status as EHttpCodes)) {
            if (result.error.status === EHttpCodes.Unauthorised) {
                api.dispatch(authActions.logout());
                return result;
            }
            // @ts-ignore
            // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
            notification.error({message: 'Произошла непредвиденная ошибка!', description: result.error.data?.message});
        }

        const zodSchema = extraOptions?.schema;

        const {data} = result;

        if (data && zodSchema) {
            zodSchema.parse(data);
        }

        return result;
    };

export const baseQuery = (url: string = '') => fetchBaseQuery({
    baseUrl: `${import.meta.env.VITE_API_URL}/${url}`,
    prepareHeaders: (headers, {getState, endpoint}) => {
        const {token} = (getState() as TAppState)[AuthSliceName];
        if (token && endpoint !== 'refresh') {
            headers.set('Authorization', `Bearer ${token}`);
        }
        return headers;
    },
    credentials: 'include', // This allows server to set cookies
});
