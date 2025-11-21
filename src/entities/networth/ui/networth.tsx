import {Cell, Pie, PieChart} from 'recharts';
import React from 'react';
import BigDecimal from 'js-big-decimal';
import {Flex, Tooltip, Typography} from 'antd';

import {DesignToken} from '~/styles/design-token';
import {IconButton} from '~/shared/ui/icon-button/icon-button';
import {AnalyticsCard} from '~/shared/ui/analytics-card';
import {TAsset} from '~/models/asset.model';
import {YearSelects} from '~/entities/selects/years/years';
import {NetworthTooltip} from '~/entities/networth/ui/networth-tooltip';
import {PIE_CHART_COLORS} from '~/entities/networth/model/constants';
import InfoIcon from '~/assets/icons/info.svg?react';
import ArrowTopRight from '~/assets/icons/arrow-top-right.svg?react';
import ArrowBottomRight from '~/assets/icons/arrow-bottom-right.svg?react';

export interface INetworthProps {
        selectedYear: number;
        setSelectedYear: (value: number) => void;
        data: TAsset[];
        isLoading: boolean;
}

export const Networth = ({selectedYear, setSelectedYear, isLoading, data}: INetworthProps) => {
    const yearComparison = selectedYear - 1;
    const totalValue = data?.reduce(
        (acc, item) => acc.add(new BigDecimal(item.value)), new BigDecimal('0'),
    ).getPrettyValue(3, ' ');

    return (
        <AnalyticsCard maxWidth={543} isLoading={isLoading}>
            <Flex align="center" flex={1} justify="space-between" style={{marginBottom: 12}}>
                <Flex vertical>
                    <Typography.Title level={5}>
                        Networth {totalValue} ₽
                    </Typography.Title>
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
                        title={<NetworthTooltip />}
                        arrow={false}
                    >
                        <IconButton icon={<InfoIcon />} />
                    </Tooltip>
                </Flex>
            </Flex>
            <Flex gap={24} align="center" justify="center" style={{padding: '24px 0 8px'}} wrap="wrap">
                <Flex vertical>
                    <PieChart width={120} height={120}>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            outerRadius={60}
                            innerRadius={35}
                            dataKey="value"
                            cornerRadius={5}
                        >
                            {data?.map((entry, index) => (
                                <Cell
                                    key={entry.description}
                                    fill={PIE_CHART_COLORS[index % PIE_CHART_COLORS.length]}
                                />
                            ))}
                        </Pie>
                    </PieChart>
                </Flex>
                <div className="dashboard-grid">
                    {data?.map((item, index) => (
                        <React.Fragment key={item.description}>
                            <Flex align="center">
                                <div
                                    className="networth-label-dot"
                                    style={{background: PIE_CHART_COLORS[index % PIE_CHART_COLORS.length]}}
                                />
                                <Typography.Text>
                                    {item.description}
                                </Typography.Text>
                            </Flex>
                            <Flex style={{color: DesignToken.secondary}}>
                                {item.difference > 0
                                    ? <ArrowTopRight style={{marginTop: 2}} />
                                    : <ArrowBottomRight style={{marginTop: 2}} />}
                                <Typography.Text>
                                    {new BigDecimal(item.difference).getPrettyValue(3, ' ')} ₽
                                </Typography.Text>
                            </Flex>
                            <Typography.Text
                                style={{color: DesignToken.primaryEmphasis, textAlign: 'right'}}
                            >
                                {new BigDecimal(item.value).getPrettyValue(3, ' ')} ₽
                            </Typography.Text>
                        </React.Fragment>
                    ))}
                </div>
            </Flex>
        </AnalyticsCard>
    );
};
