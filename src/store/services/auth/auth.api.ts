import {EHttpCodes} from '~/store/store.type';
import {initialApi} from '~/store/services/initialApi';
import {
    ICheckUserEmailRequest,
    ICheckUserEmailResponse,
    IUserLoginRequest,
    IUserLoginResponse,
    IUserRegistrationResponse,
} from '~/models/user.model';
import {IUserRegistrationRequest} from '~/entities/authorization/model/types';

const api = initialApi.injectEndpoints({
    endpoints: builder => ({
        login: builder.mutation<IUserLoginResponse, IUserLoginRequest>({
            query: body => ({url: '/auth/login', body, method: 'POST'}),
            extraOptions: {
                ignoredHttpErrorCodes: [EHttpCodes.Forbidden],
            },
        }),
        checkEmail: builder.mutation<ICheckUserEmailResponse, ICheckUserEmailRequest>({
            query: body => ({url: '/auth/by-mail', body, method: 'POST'}),
            extraOptions: {
                ignoredHttpErrorCodes: [EHttpCodes.NotFound],
            },
        }),
        registerUser: builder.mutation<IUserRegistrationResponse, IUserRegistrationRequest>({
            query: body => ({url: '/user/register', body, method: 'POST'}),
            extraOptions: {
                ignoredHttpErrorCodes: [EHttpCodes.Forbidden],
            },
        }),
    }),
});

export const {useRegisterUserMutation, useLoginMutation, useCheckEmailMutation} = api;
