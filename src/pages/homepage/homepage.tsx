import React from 'react';
import {Flex} from 'antd';

import {OpenProfileDrawer} from '~/features/profile';
import {Finances} from '~/features/finances';
import {Analytics} from '~/features/analytics';

export const Homepage = () => (
    <Flex justify="space-between" style={{width: '100%'}}>
        <Flex style={{maxWidth: '365px', width: '100%'}} flex={1} >
            <Finances />
        </Flex>
        <Flex vertical gap={20} flex={1} style={{padding: '16px 32px'}}>
            <Flex style={{marginLeft: 'auto'}}>
                <OpenProfileDrawer />
            </Flex>
            <Analytics />
        </Flex>
    </Flex>
);
