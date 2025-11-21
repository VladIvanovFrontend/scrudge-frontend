import React from 'react';

import {Responsive} from '~/shared/ui/gates/responsive-component';
import {MobileHomepage} from '~/pages/mobile-homepage';
import {Homepage} from '~/pages/homepage';
import {Onboard} from '~/entities/tour/ui/Onboard';

const ResponsiveHomepage = () => (
    <>
        <Onboard />
        <Responsive.LargeScreen >
            <Homepage />
        </Responsive.LargeScreen>
        <Responsive.SmallScreen>
            <MobileHomepage />
        </Responsive.SmallScreen>
    </>
);

// eslint-disable-next-line import/no-default-export
export default ResponsiveHomepage;
