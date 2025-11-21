import React from 'react';
import cn from 'classnames';
import {Card, CardProps, Skeleton} from 'antd';

export interface IDashboardCardProps extends CardProps {
    maxWidth: number;
    isLoading?: boolean;
}

export const AnalyticsCard = ({
    maxWidth,
    style,
    className,
    isLoading,
    children,
    ...props
}: React.PropsWithChildren<IDashboardCardProps>) => (
    <Card
        {...props}
        style={{
            maxWidth,
            height: 'fit-content',
            width: '100%',
            ...style,
        }}
        className={cn('analytics-card', className)}
    >
        {isLoading ? <Skeleton active paragraph={{rows: 6}} /> : children}
    </Card>
);
