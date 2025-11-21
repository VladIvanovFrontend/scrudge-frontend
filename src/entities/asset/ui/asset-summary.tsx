import React from 'react';
import BigDecimal from 'js-big-decimal';
import {Flex, Spin, Typography} from 'antd';

import {TAsset} from '~/models/asset.model';
import {MonthsSelects} from '~/entities/selects/months/months';
import {EMonths} from '~/entities/selects/months/model/constants';

export interface IAssetSummaryProps {
    month: EMonths;
    year: number;
    onDateChange: (year: number, month: EMonths) => void;
    assets: TAsset[];
    isLoading: boolean;
}

export const AssetSummary = ({isLoading, month, assets = [], year, onDateChange}: IAssetSummaryProps) => {
    const totalAssetsValue = assets.reduce(
        (acc, item) => acc.add(new BigDecimal(item.value)), new BigDecimal('0'),
    );

    return (
        isLoading ? <Spin /> : (
            <Flex justify="space-between">
                <Typography.Title level={1}>
                    {totalAssetsValue.getPrettyValue(3, ' ')} ₽
                </Typography.Title>
                <Flex justify="end" style={{minWidth: 110}}>
                    <MonthsSelects
                        year={year}
                        month={month}
                        onChange={onDateChange}
                    />
                </Flex>
            </Flex>
        )
    );
};
