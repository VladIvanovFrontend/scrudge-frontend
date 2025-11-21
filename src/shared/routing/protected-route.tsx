import {Navigate} from 'react-router-dom';
import React from 'react';

import {authSelectors} from '~/store/modules/auth/auth.slice';
import {useAppSelector} from '~/shared/hooks/store.hook';
import {EAppUrls} from '~/shared/constants/urls/urls.constants';

export interface IProtectedRouteProps {
    component: React.ReactNode;
}

// eslint-disable-next-line @typescript-eslint/naming-convention
export const ProtectedRoute = ({component: Component}: IProtectedRouteProps) => {
    const token = useAppSelector(authSelectors.selectAuthToken);
    return token ? Component : <Navigate to={EAppUrls.Login} />;
};
