import React from 'react';
import {Flex, Typography} from 'antd';

import {DesignToken} from '~/styles/design-token';

export const NetworthTooltip = () => (
    <Flex vertical style={{padding: 16}} gap={20}>
        <Typography.Text style={{color: DesignToken.tooltipText}}>
            Networth{' '}
            <Typography.Text>
                - Это Ваш капитал
            </Typography.Text>
        </Typography.Text>
        <Typography.Text style={{color: DesignToken.tooltipText}}>
            Как он считается?<br />
            <Typography.Text>
                Складывается стоимость ваших активов (акции, валюта, облигации, недвижимость),
                пассивов (имущество: машина, личная квартира, техника) и из них вычитаются долги
            </Typography.Text>
        </Typography.Text>
        <Typography.Text>
            Мы сравниваем эти показатели по годам
        </Typography.Text>
    </Flex>
);
