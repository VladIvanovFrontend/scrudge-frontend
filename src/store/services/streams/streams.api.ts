import {z} from 'zod';
import {createApi} from '@reduxjs/toolkit/dist/query/react';

import {baseQuery, baseQueryWithZodValidation} from '~/store/services/base-query';
import {IStreamsUpdateRequest, StreamSchema, TStream} from '~/models/streams.model';
import {EMonths} from '~/entities/selects/months/model/constants';

export enum EStreamsApiTags {
    ByMonth = 'ByMonth',
}

const streamsApi = createApi({
    reducerPath: 'streamsApi',
    baseQuery: baseQueryWithZodValidation(baseQuery()),
    tagTypes: Object.values(EStreamsApiTags),
    endpoints: builder => ({

        getStreamsByMonth: builder.query<TStream[], {year: number; month?: EMonths}>({
            query: params => ({url: 'flows/by-date', params}),
            extraOptions: {schema: z.array(StreamSchema)},
            providesTags: [EStreamsApiTags.ByMonth],
        }),

        editStreams: builder.mutation<void, IStreamsUpdateRequest>({
            query: body => ({url: 'flows/', method: 'PUT', body}),
            invalidatesTags: [EStreamsApiTags.ByMonth],
        }),
    }),
});

export const {
    useEditStreamsMutation,
    useGetStreamsByMonthQuery,
    reducerPath: streamsApiReducerPath,
    reducer: streamsApiReducer,
    middleware: streamsApiMiddleware,
} = streamsApi;
