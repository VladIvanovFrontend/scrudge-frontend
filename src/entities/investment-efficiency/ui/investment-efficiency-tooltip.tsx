import React from 'react';
import {Flex, Typography} from 'antd';

import {DesignToken} from '~/styles/design-token';

export const InvestmentEfficiencyTooltip = () => (
    <Flex vertical style={{padding: 16}} gap={20}>
        <Typography.Text style={{color: DesignToken.tooltipText}}>
            Эффективность вложений
        </Typography.Text>
        <Typography.Text>
            У купленной валюты, акций, имущества и т.п. цена меняется со временем
        </Typography.Text>
        <Typography.Text>
            Например, в этом году вы вложили в акции 1 000 ₽, а стоимость вашего портфеля акций увеличилась на 1 100 ₽
        </Typography.Text>
        <Typography.Text style={{color: DesignToken.tooltipText}}>
            100/1000 = 110% или <Typography.Text style={{color: DesignToken.emphasis}}> 110 баллов</Typography.Text>
        </Typography.Text>
        <Typography.Text>
            Мы рекомендуем смотреть на этот показатель за самый большой доступный период и не обращать внимания на
            временные колебания
        </Typography.Text>
    </Flex>
);
