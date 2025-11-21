import React from 'react';
import {bigDecimal as BigDecimal} from 'js-big-decimal';
import {Flex, Spin, Typography} from 'antd';

import {useGetDebtsSummaryQuery} from '~/store/services/debts/debts.api';
import {MonthsSelects} from '~/entities/selects/months/months';
import {EMonths} from '~/entities/selects/months/model/constants';

export interface IDebtsSummaryProps {
    month: EMonths;
    year: number;
    onDateChange: (year: number, month: EMonths) => void;
}

export const DebtsSummary = ({month, year, onDateChange}: IDebtsSummaryProps) => {
    const {data: summary, isLoading, isFetching} = useGetDebtsSummaryQuery({year, month});

    return isLoading || isFetching ? <Spin /> : (
        <>
            <Flex justify="space-between">
                <Typography.Title level={1}>
                    {new BigDecimal(summary?.totalDebt).getPrettyValue(3, ' ')} ₽
                </Typography.Title>
                <Flex justify="end" style={{minWidth: 110}}>
                    <MonthsSelects year={year} month={month} onChange={onDateChange} />
                </Flex>
            </Flex>
        </>
    );
};
