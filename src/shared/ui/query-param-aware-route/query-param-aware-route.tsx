import {useParams} from 'react-router-dom';
import React from 'react';

export interface IQueryParamAwareRouteProps {
    checkAccess: (params: Record<string, any>) => boolean;
    fallback: React.ReactNode;
    children: React.ReactNode;
}

export const QueryParamAwareRoute = ({checkAccess, fallback, children}: IQueryParamAwareRouteProps) => {
    const queryParams = useParams();

    if (!checkAccess(queryParams)) {
        return fallback;
    }

    return children;
};
