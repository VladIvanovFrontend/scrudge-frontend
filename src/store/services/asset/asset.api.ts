import {z} from 'zod';
import {createApi} from '@reduxjs/toolkit/dist/query/react';

import {baseQuery, baseQueryWithZodValidation} from '~/store/services/base-query';
import {AssetSchema, IAssetUpdateRequest, TAsset} from '~/models/asset.model';
import {EMonths} from '~/entities/selects/months/model/constants';

export enum EAssetsApiTags {
    ByMonth = 'ByMonth',
}

const assetsApi = createApi({
    reducerPath: 'assetsApi',
    baseQuery: baseQueryWithZodValidation(baseQuery()),
    tagTypes: Object.values(EAssetsApiTags),
    endpoints: builder => ({

        getAssetsByMonth: builder.query<TAsset[], {year: number; month: EMonths}>({
            query: params => ({url: 'assets/by-date', params}),
            extraOptions: {schema: z.array(AssetSchema)},
            providesTags: [EAssetsApiTags.ByMonth],
        }),

        editAsset: builder.mutation<void, IAssetUpdateRequest>({
            query: body => ({url: 'assets/', method: 'PUT', body}),
            invalidatesTags: [EAssetsApiTags.ByMonth],
        }),
    }),
});

export const {
    useEditAssetMutation,
    useGetAssetsByMonthQuery,
    reducerPath: assetsApiReducerPath,
    reducer: assetsApiReducer,
    middleware: assetsApiMiddleware,
} = assetsApi;
