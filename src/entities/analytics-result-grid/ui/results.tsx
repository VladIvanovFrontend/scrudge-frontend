import React from 'react';
import BigDecimal from 'js-big-decimal';
import {Flex, List, Tooltip, Typography} from 'antd';

import {DesignToken} from '~/styles/design-token';
import {IconButton} from '~/shared/ui/icon-button/icon-button';
import {AnalyticsCard} from '~/shared/ui/analytics-card';
import {TStream} from '~/models/streams.model';
import {YearSelects} from '~/entities/selects/years/years';
import {ResultsTooltip} from '~/entities/investment-efficiency/ui/results-tooltip';
import InfoIcon from '~/assets/icons/info.svg?react';

interface IResultItem {
    description: string;
    value: number;
    difference?: number;
}

export interface IResultsProps {
    selectedYear: number;
    setSelectedYear: (value: number) => void;
    data: TStream[];
    isLoading: boolean;
}

export const Results = ({
    selectedYear,
    setSelectedYear,
    isLoading,
    data,
}: IResultsProps) => {
    const yearComparison = selectedYear - 1;

    const calculatePercentage = (value: number, difference?: number): BigDecimal => {
        if (!difference || value === 0) return new BigDecimal('0');

        const bdValue = new BigDecimal(value.toString());
        const bdDifference = new BigDecimal(difference.toString());

        return bdDifference
            .divide(bdValue, BigDecimal.RoundingModes.FLOOR)
            .multiply(new BigDecimal('100'))
            .round(2, BigDecimal.RoundingModes.FLOOR);
    };

    return (
        <AnalyticsCard maxWidth={448} isLoading={isLoading}>
            <Flex align="center" flex={1} justify="space-between" style={{marginBottom: 12}}>
                <Flex vertical>
                    <Typography.Title level={5}>Результаты</Typography.Title>
                    <Typography.Text>В сравнении с {yearComparison}</Typography.Text>
                </Flex>
                <Flex align="center" gap={6}>
                    <YearSelects
                        value={selectedYear}
                        onChange={setSelectedYear}
                        size="large"
                        variant="filled"
                    />
                    <Tooltip
                        styles={{root: {maxWidth: 'fit-content'}, body: {maxWidth: 400}}}
                        title={<ResultsTooltip />}
                        arrow={false}
                    >
                        <IconButton icon={<InfoIcon />} />
                    </Tooltip>
                </Flex>
            </Flex>
            <List
                size="small"
                dataSource={data}
                renderItem={(item: IResultItem) => {
                    const percentage = calculatePercentage(item.value, item.difference);

                    return (
                        <div className="result-grid">
                            <Flex justify="space-between" align="center" style={{width: '100%'}}>
                                <Flex align="center" gap={6}>
                                    <Typography.Text
                                        style={{
                                            fontSize: 16,
                                            whiteSpace: 'nowrap',
                                            marginRight: 6,
                                        }}
                                    >
                                        {item.description}
                                    </Typography.Text>
                                    <Typography.Text
                                        style={{
                                            color: DesignToken.primaryEmphasis,
                                            fontSize: 16,
                                            fontWeight: 500,
                                        }}
                                    >
                                        {new BigDecimal(item.value).getPrettyValue(3, ' ')}₽
                                    </Typography.Text>
                                </Flex>
                                <Flex align="center" gap={4}>
                                    <Typography.Text
                                        type={item.difference && item.difference < 0
                                            ? 'danger' : 'success'}
                                        style={{
                                            fontSize: 16,
                                            fontWeight: 500,
                                        }}
                                    >
                                        {item.difference && item.difference > 0 ? '+' : ''}
                                        {new BigDecimal(item.difference ?? 0).getPrettyValue(3, ' ')}
                                    </Typography.Text>
                                    <Typography.Text
                                        style={{color: DesignToken.secondary, whiteSpace: 'nowrap'}}
                                    >
                                        {percentage.getValue()}%
                                    </Typography.Text>
                                </Flex>
                            </Flex>
                        </div>
                    );
                }}
            />
        </AnalyticsCard>
    );
};
