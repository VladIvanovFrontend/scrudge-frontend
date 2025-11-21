import {z} from 'zod';
import {createApi} from '@reduxjs/toolkit/dist/query/react';

import {baseQuery, baseQueryWithZodValidation} from '~/store/services/base-query';
import {TDebt, DebtSchema, IAddDebtPaymentRequest, ICreateDebtRequest} from '~/models/debt.model';
import {EMonths} from '~/entities/selects/months/model/constants';

export enum EDebtsApiTags {
    Summary = 'Summary',
    ByMonth = 'ByMonth',
}

const debtsApi = createApi({
    reducerPath: 'debtsApi',
    baseQuery: baseQueryWithZodValidation(baseQuery()),
    tagTypes: Object.values(EDebtsApiTags),
    endpoints: builder => ({
        getDebtsSummary: builder.query<{ totalDebt: string; paidDebt: string}, {year: number; month: EMonths}>({
            query: params => ({url: 'debts/summary', params}),
            providesTags: [EDebtsApiTags.Summary],
        }),

        getDebtsByMonth: builder.query<TDebt[], {year: number; month: EMonths}>({
            query: params => ({url: 'debts/by-date', params}),
            extraOptions: {schema: z.array(DebtSchema)},
            providesTags: [EDebtsApiTags.ByMonth],
        }),

        createDebt: builder.mutation<void, ICreateDebtRequest>({
            query: body => ({url: 'debts/', method: 'POST', body}),
            invalidatesTags: [EDebtsApiTags.Summary, EDebtsApiTags.ByMonth],
        }),

        editDebt: builder.mutation<void, TDebt>({
            query: body => ({url: `debts/${body.id}`, method: 'PUT', body}),
            invalidatesTags: [EDebtsApiTags.Summary, EDebtsApiTags.ByMonth],
        }),

        addDebtPayment: builder.mutation<void, IAddDebtPaymentRequest>({
            query: body => ({
                url: `debts/${body.id}/payment`,
                method: 'PUT',
                body,
            }),
            invalidatesTags: [EDebtsApiTags.Summary, EDebtsApiTags.ByMonth],
        }),

        deleteDebt: builder.mutation<void, number>({
            query: id => ({url: `debts/${id}`, method: 'DELETE'}),
            invalidatesTags: [EDebtsApiTags.Summary, EDebtsApiTags.ByMonth],
        }),
    }),
});

export const {
    useAddDebtPaymentMutation,
    useEditDebtMutation,
    useCreateDebtMutation,
    useDeleteDebtMutation,
    useGetDebtsSummaryQuery,
    useGetDebtsByMonthQuery,
    reducerPath: debtsApiReducerPath,
    reducer: debtsApiReducer,
    middleware: debtsApiMiddleware,
} = debtsApi;
