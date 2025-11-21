import React from 'react';

import './loading-wrapper.less';

export interface ILoadingWrapperProps {
    children: React.ReactNode;
    width?: number;
}
export const LoadingWrapper = ({width, children}: ILoadingWrapperProps) => (
    <div
        className="loading-wrapper"
        style={{width}}
    >
        {children}
    </div>
);
