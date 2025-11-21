import React from 'react';
import {Flex, Typography} from 'antd';

import {DesignToken} from '~/styles/design-token';

export const ResultsTooltip = () => (
    <Flex vertical style={{padding: 16}} gap={20}>
        <Typography>
            <Typography.Text style={{color: DesignToken.tooltipText, display: 'block'}}>Результаты</Typography.Text>
            Насколько изменилась сумма доходов относительно прошлого года
        </Typography>
        <Typography>
            <Typography.Text style={{color: DesignToken.tooltipText, display: 'block'}}>Пример</Typography.Text>
            В прошлом году заработано 1 000 ₽ В этом уже 1 500 ₽
        </Typography>
        <Typography>
            <Typography.Text style={{color: DesignToken.tooltipText}}>Результат</Typography.Text>
            <Typography.Text type="success"> +500р</Typography.Text> 50%
        </Typography>
    </Flex>
);
