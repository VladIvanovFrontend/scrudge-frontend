import React from 'react';
import {Flex, Typography} from 'antd';

import {DesignToken} from '~/styles/design-token';

export const DebtsTooltip = () => (
    <Flex vertical style={{padding: 16}} gap={20}>
        <Typography>
            <Typography.Text style={{color: DesignToken.tooltipText, display: 'block'}}>
                Стоимость долгов
            </Typography.Text>
            В долгах с процентами (например, кредит), заложено вознаграждение кредитора.
            Вы могли заметить, что долг меняется на меньшую сумму, чем вы внесли.
        </Typography>
        <Typography>
            <Typography.Text style={{display: 'block'}}>
                Если вы были должны 1 000 ₽, внесли 100 ₽ и остались должны 990 ₽, то тут вы увидите
            </Typography.Text>
        </Typography>
        <Typography>
            <Typography>
                Стоимость долга
                <Typography.Text style={{color: DesignToken.tooltipText}}> 90р</Typography.Text>
            </Typography>
            <Typography>
                Выплачено
                <Typography.Text type="success"> 100р</Typography.Text>
            </Typography>
            <Typography>Долг уменьшился на 10р</Typography>
        </Typography>
    </Flex>
);
