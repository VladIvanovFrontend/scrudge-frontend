import React from 'react';
import {bigDecimal as BigDecimal} from 'js-big-decimal';
import {Flex, List, Tooltip, Typography} from 'antd';

import {DesignToken} from '~/styles/design-token';
import {IconButton} from '~/shared/ui/icon-button/icon-button';
import {AnalyticsCard} from '~/shared/ui/analytics-card';
import {TAsset} from '~/models/asset.model';
import {YearSelects} from '~/entities/selects/years/years';
import {InvestmentEfficiencyTooltip} from '~/entities/investment-efficiency/ui/investment-efficiency-tooltip';
import LightningIcon from '~/assets/icons/lightning-bolt.svg?react';
import InfoIcon from '~/assets/icons/info.svg?react';
import ArrowRight from '~/assets/icons/arrow-right.svg?react';

export interface IInvestmentEfficiencyProps {
    selectedYear: number;
    setSelectedYear: (value: number) => void;
    data: TAsset[];
    isLoading: boolean;
}

export const InvestmentEfficiency = ({selectedYear, setSelectedYear, isLoading, data}: IInvestmentEfficiencyProps) => {
    const yearComparison = selectedYear - 1;

    return (
        <AnalyticsCard maxWidth={543} isLoading={isLoading}>
            <Flex align="center" flex={1} justify="space-between" style={{marginBottom: 12}}>
                <Flex vertical>
                    <Typography.Title level={5}>Эффективность вложений</Typography.Title>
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
                        title={<InvestmentEfficiencyTooltip />}
                        arrow={false}
                    >
                        <IconButton icon={<InfoIcon />} />
                    </Tooltip>
                </Flex>
            </Flex>
            <List
                size="small"
                dataSource={data}
                renderItem={item => (
                    <div className="result-grid" style={{padding: '8px 0'}}>
                        <Flex justify="space-between" align="center" style={{width: '100%'}}>
                            <Typography.Text style={{flex: 1, minWidth: 120}}>
                                {item.description}
                            </Typography.Text>
                            <Flex
                                align="center"
                                gap={8}
                                style={{
                                    flex: 1,
                                    justifyContent: 'start',
                                }}
                            >
                                <Typography.Text>
                                    {new BigDecimal(item.value).getPrettyValue(3, ' ')}
                                </Typography.Text>
                                <ArrowRight />
                                <Typography.Text style={{color: DesignToken.primaryEmphasis}}>
                                    {new BigDecimal(item.difference).getPrettyValue(3, ' ')}
                                </Typography.Text>
                            </Flex>
                            <Flex
                                align="center"
                                gap={4}
                                style={{
                                    flex: 1,
                                    justifyContent: 'flex-end',
                                    minWidth: 80,
                                    color: DesignToken.emphasis,
                                }}
                            >
                                <LightningIcon style={{marginTop: 3}} />
                                <Typography.Text style={{color: DesignToken.emphasis}}>
                                    {new BigDecimal(item.growthIndex).round(0).getValue()}
                                </Typography.Text>
                            </Flex>
                        </Flex>
                    </div>
                )}
            />
        </AnalyticsCard>
    );
};
