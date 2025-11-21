import React from 'react';
import BigDecimal from 'js-big-decimal';
import {Flex, Spin, Typography} from 'antd';

import {TStream} from '~/models/streams.model';
import {MonthsSelects} from '~/entities/selects/months/months';
import {EMonths} from '~/entities/selects/months/model/constants';

export interface IStreamsSummaryProps {
    year: number;
    month: EMonths;
    onDateChange: (year: number, month: EMonths) => void;
    streams: TStream[];
    isLoading: boolean;
}

export const StreamsSummary = ({isLoading, year, month, onDateChange, streams = []}: IStreamsSummaryProps) => {
    const totalStreamsValue = streams.reduce(
        (acc, item) => acc.add(new BigDecimal(item.value)), new BigDecimal('0'),
    );

    return (
        isLoading ? <Spin /> : (
            <Flex justify="space-between">
                <Typography.Title level={1}>
                    {totalStreamsValue.getPrettyValue(3, ' ')} ₽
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
