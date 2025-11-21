import React from 'react';
import {Flex} from 'antd';

import {UserResults} from '~/features/analytics/ui/user-results';
import {UserNetworth} from '~/features/analytics/ui/user-networth';
import {UserInvestmentEfficiency} from '~/features/analytics/ui/user-investment-efficiency';
import {Feedback} from '~/features/analytics/ui/feedback';
import {DebtsAnalytics} from '~/entities/debt/ui/debts-analytics';

export const Analytics = () => (
    <Flex gap={20} wrap="wrap">
        <UserResults />
        <UserNetworth />
        <DebtsAnalytics />
        <UserInvestmentEfficiency />
        <Feedback />
    </Flex>
);
