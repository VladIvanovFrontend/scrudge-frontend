import {Flex} from 'antd';

import {IToolBeltItem} from '~/shared/ui/tool-belt/model/types';
import {EMobileHomepageToolBeltItems} from '~/pages/mobile-homepage/model/types';
import {ProfileContent} from '~/features/profile/ui/profile-content';
import {Finances} from '~/features/finances';
import {Analytics} from '~/features/analytics';
import ProfileIcon from '~/assets/icons/profile.svg?react';
import FinancesIcon from '~/assets/icons/coins-swap.svg?react';
import AnalyticsIcon from '~/assets/icons/analytics.svg?react';

export const MobileHomePageToolBeltItems: IToolBeltItem<EMobileHomepageToolBeltItems>[] = [
    {
        key: EMobileHomepageToolBeltItems.Finances,
        icon: <FinancesIcon />,
    },
    {
        key: EMobileHomepageToolBeltItems.Analytics,
        icon: <AnalyticsIcon />,
    },
    {
        key: EMobileHomepageToolBeltItems.Profile,
        icon: <ProfileIcon />,
    },
];

export const MobileHomePageComponents = {
    [EMobileHomepageToolBeltItems.Finances]: <Finances />,
    [EMobileHomepageToolBeltItems.Analytics]:
    <Flex style={{padding: '8px', marginBottom: '80px'}}>
        <Analytics />
    </Flex>,
    [EMobileHomepageToolBeltItems.Profile]:
    <Flex style={{padding: '8px', height: '100dvh'}} flex={1}>
        <ProfileContent />
    </Flex>,
};
