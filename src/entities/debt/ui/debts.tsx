import React, {useState} from 'react';
import dayjs from 'dayjs';
import {Flex, Button, Popover, Skeleton, Divider, Typography} from 'antd';

import {useGetDebtsByMonthQuery} from '~/store/services/debts/debts.api';
import {LoadingWrapper} from '~/shared/ui/loading-wrapper';
import {EMonths} from '~/entities/selects/months/model/constants';
import {DebtsSummary} from '~/entities/debt/ui/debts-summary';
import {DebtCard} from '~/entities/debt/ui/debt-card';
import {CreateDebt} from '~/entities/debt/ui/actions/create-debt';
import CheckMark from '~/assets/icons/check-mark.svg?react';

export const Debts = () => {
    const [showCreateDebt, setShowCreateDebt] = useState(false);
    const [month, setMonth] = useState<EMonths>(Object.values(EMonths)[dayjs().month()]);
    const [year, setYear] = useState<number>(dayjs().year());

    const handleDateChange = (newYear: number, newMonth: EMonths) => {
        setYear(newYear);
        setMonth(newMonth);
    };

    const {data, isLoading, isFetching} = useGetDebtsByMonthQuery({year, month});

    const paidDebts = data?.filter(debt => debt.paidAmount >= debt.totalAmount);
    const notPaidDebts = data?.filter(debt => debt.paidAmount < debt.totalAmount);

    return (
        <Flex vertical gap={12}>
            <DebtsSummary year={year} month={month} onDateChange={handleDateChange} />

            {isLoading || isFetching ? (
                <LoadingWrapper>
                    <Skeleton active />
                    <Skeleton active />
                    <Skeleton active />
                </LoadingWrapper>
            ) : (
                <>
                    <Popover
                        arrow={false}
                        trigger="click"
                        open={showCreateDebt}
                        onOpenChange={setShowCreateDebt}
                        placement="bottom"
                        content={(
                            <CreateDebt onSubmit={() => setShowCreateDebt(false)} month={month} year={year} />
                        )}
                    >
                        <Button>+ Добавить долг</Button>
                    </Popover>
                    {notPaidDebts?.map(debt => (<DebtCard key={debt.id} debt={debt} month={month} year={year} />))}
                    {Boolean(paidDebts?.length) && (
                        <Divider
                            orientation="left"
                            orientationMargin={0}
                            style={{margin: '16px 0 0'}}
                        >
                            <Typography.Text><CheckMark /> Выплачено</Typography.Text>
                        </Divider>
                    )}
                    {paidDebts?.map(debt => (<DebtCard key={debt.id} debt={debt} month={month} year={year} />))}
                </>
            )}
        </Flex>
    );
};
