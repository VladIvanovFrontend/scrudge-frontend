import React, {useState} from 'react';
import {Flex, Segmented} from 'antd';

import {EModules, FinancesComponentByModule} from '~/features/finances/model/constants';

export const Finances = () => {
    const [module, setModule] = useState(EModules.ASSETS);

    // eslint-disable-next-line @typescript-eslint/naming-convention
    const Component = FinancesComponentByModule[module];

    return (
        <Flex gap={20} vertical className="finances">
            <Segmented
                value={module}
                size="large"
                onChange={value => setModule(value as EModules)}
                options={[
                    {label: 'Потоки', value: EModules.STREAMS},
                    {label: 'Активы', value: EModules.ASSETS},
                    {label: 'Долги', value: EModules.DEBTS},
                ]}
                block
            />
            <Flex vertical style={{overflowY: 'auto'}}>
                <Component />
            </Flex>
        </Flex>
    );
};
