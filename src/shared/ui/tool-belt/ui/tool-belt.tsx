import React from 'react';
import {ConfigProvider, Flex, Segmented} from 'antd';

import {IToolBeltItem} from '~/shared/ui/tool-belt/model/types';

export interface IToolBeltProps<T extends string> {
    active: T;
    setActive: (item: T) => void;
    items: IToolBeltItem<T>[];
    width: number;
}

export const ToolBelt = <T extends string, >({width, items, active, setActive} : IToolBeltProps<T>) => (
    <ConfigProvider theme={{components: {
        // eslint-disable-next-line @typescript-eslint/naming-convention
        Segmented: {
            trackBg: '#E4E4E7',
            itemColor: '#ffffff',
            itemHoverBg: '#27272a',
            itemHoverColor: '#ffffff',
            itemActiveBg: '#27272a',
            itemSelectedColor: '#27272a',
        },
    }}}
    >
        <Flex className="tool-belt-anchor" justify="center">
            <Segmented
                block
                className="tool-belt"
                style={{width}}
                value={active}
                options={items.map(item => ({label: item.icon, value: item.key}))}
                onChange={value => setActive(value as T)}
            />
        </Flex>
    </ConfigProvider>
);
