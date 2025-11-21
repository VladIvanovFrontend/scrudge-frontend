import React from 'react';
import {Button, Flex, Typography} from 'antd';

import {AnalyticsCard} from '~/shared/ui/analytics-card';

export const Feedback = () => (
    <AnalyticsCard maxWidth={448}>
        <Flex vertical align="start" flex={1} justify="space-between">
            <Typography.Title level={5}>
                Поучаствовать в развитии продукта
            </Typography.Title>
            <Typography.Text style={{marginTop: 16, marginBottom: 16}}>
                Будем благодарны обратной связи :) <br /> Ответим на вопросы и обсудим предложения
            </Typography.Text>
            <Button block type="default" href="https://t.me/+QeiA0Dvfd5owYzNi" target="_blank">
                Связаться с командой
            </Button>
        </Flex>
    </AnalyticsCard>
);
