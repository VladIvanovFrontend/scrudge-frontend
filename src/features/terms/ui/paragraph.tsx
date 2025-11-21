import React from 'react';
import {Typography} from 'antd';

export const Paragraph = ({children, ...props}: React.ComponentProps<typeof Typography.Paragraph>) => (
    <Typography.Paragraph style={{fontSize: '16px', marginBottom: 16}} {...props}>
        {children}
    </Typography.Paragraph>
);
