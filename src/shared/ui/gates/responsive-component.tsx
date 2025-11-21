import {useMediaQuery} from 'usehooks-ts';
import React from 'react';

import {MOBILE_SCREEN_MEDIA_QUERY} from '~/shared/constants/screen.constants';

export interface IResponsiveComponentProps {
    children: React.ReactNode;
}

export const LargeScreenComponent = ({children}: IResponsiveComponentProps) => {
    const isMobile = useMediaQuery(MOBILE_SCREEN_MEDIA_QUERY);

    if (!isMobile) {
        return children;
    }

    return null;
};

export const SmallScreenComponent = ({children}: IResponsiveComponentProps) => {
    const isMobile = useMediaQuery(MOBILE_SCREEN_MEDIA_QUERY);

    if (isMobile) {
        return children;
    }

    return null;
};

export const Responsive = {
    // eslint-disable-next-line @typescript-eslint/naming-convention
    SmallScreen: SmallScreenComponent,
    // eslint-disable-next-line @typescript-eslint/naming-convention
    LargeScreen: LargeScreenComponent,
};
