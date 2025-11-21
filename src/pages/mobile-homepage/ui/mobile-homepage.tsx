import React, {useState} from 'react';

import {ToolBelt} from '~/shared/ui/tool-belt';
import {EMobileHomepageToolBeltItems} from '~/pages/mobile-homepage/model/types';
import {MobileHomePageComponents, MobileHomePageToolBeltItems} from '~/pages/mobile-homepage/model/constants';

export const MobileHomepage = () => {
    const [active, setActive] = useState(EMobileHomepageToolBeltItems.Finances);

    return (
        <>
            {MobileHomePageComponents[active]}
            <ToolBelt active={active} setActive={setActive} items={MobileHomePageToolBeltItems} width={224} />
        </>
    );
};
