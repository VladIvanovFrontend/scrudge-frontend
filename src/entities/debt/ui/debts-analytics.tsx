import React from 'react';
import BigDecimal from 'js-big-decimal';
import dayjs from 'dayjs';
import {Flex, Tooltip, Typography} from 'antd';

import {DesignToken} from '~/styles/design-token';
import {useGetDebtsSummaryQuery} from '~/store/services/debts/debts.api';
import {IconButton} from '~/shared/ui/icon-button/icon-button';
import {AnalyticsCard} from '~/shared/ui/analytics-card';
import {EMonths} from '~/entities/selects/months/model/constants';
import {DebtsTooltip} from '~/entities/debt/ui/debts-analytics-tooltip';
import InfoIcon from '~/assets/icons/info.svg?react';

export const DebtsAnalytics = () => {
    const {data, isLoading} = useGetDebtsSummaryQuery({
        year: dayjs().year(),
        month: Object.values(EMonths)[dayjs().month()],
    });

    return (
        <AnalyticsCard maxWidth={448} isLoading={isLoading}>
            <Flex align="start" flex={1} justify="space-between" gap={16}>
                <Flex vertical flex={1} gap={16}>
                    <Flex vertical justify="space-between">
                        <Typography.Text style={{
                            color: DesignToken.secondary,
                            fontSize: 16,
                            fontWeight: 500,
                        }}
                        >
                            Стоимость долгов
                        </Typography.Text>
                        <Typography.Text style={{
                            color: DesignToken.primaryEmphasis,
                            fontSize: 16,
                            fontWeight: 700,
                        }}
                        >
                            {data ? new BigDecimal(data.totalDebt).getPrettyValue(3, ' ') : '0'}₽
                        </Typography.Text>
                    </Flex>
                    <Flex vertical justify="space-between">
                        <Typography.Text style={{fontSize: 14, fontWeight: 500}}>
                            Выплачено
                        </Typography.Text>
                        <Typography.Text style={{
                            color: DesignToken.success,
                            fontSize: 16,
                            fontWeight: 500,
                        }}
                        >
                            {data ? new BigDecimal(data.paidDebt).getPrettyValue(3, ' ') : '0'}₽
                        </Typography.Text>
                    </Flex>
                    <Flex vertical justify="space-between">
                        <Typography.Text style={{
                            fontSize: 14,
                            fontWeight: 500,
                        }}
                        >
                            Долг уменьшился на
                        </Typography.Text>
                        <Typography.Text style={{
                            color: DesignToken.primaryEmphasis,
                            fontSize: 16,
                            fontWeight: 500,
                        }}
                        >
                            {new BigDecimal(data?.totalDebt)
                                .subtract(new BigDecimal(data?.paidDebt))
                                .getPrettyValue(3, ' ')}₽
                        </Typography.Text>
                    </Flex>
                </Flex>
                <Flex align="center">
                    <Tooltip
                        styles={{root: {maxWidth: 'fit-content'}, body: {maxWidth: 400}}}
                        title={<DebtsTooltip />}
                        arrow={false}
                    >
                        <IconButton icon={<InfoIcon />} />
                    </Tooltip>
                </Flex>
            </Flex>
        </AnalyticsCard>
    );
};
