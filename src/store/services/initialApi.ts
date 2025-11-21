import {createApi} from '@reduxjs/toolkit/dist/query/react';

import {baseQuery, baseQueryWithZodValidation} from '~/store/services/base-query';

export const initialApi = createApi({
    reducerPath: 'base-api',
    baseQuery: baseQueryWithZodValidation(baseQuery()),
    endpoints: () => ({}),
});
