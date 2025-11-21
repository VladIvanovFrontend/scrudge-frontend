import React from 'react';

import {Paragraph} from './paragraph';

export const ListItem = ({children}: { children: React.ReactNode }) => (
    <Paragraph style={{marginLeft: 24, marginBottom: 8}}>
        - {children}
    </Paragraph>
);
