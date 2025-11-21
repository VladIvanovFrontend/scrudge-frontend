import React, {useState} from 'react';
import {bigDecimal as BigDecimal} from 'js-big-decimal';
import {Button, Card, Flex, Popover, Typography} from 'antd';

import {IconButton} from '~/shared/ui/icon-button/icon-button';
import {TDebt} from '~/models/debt.model';
import {EMonths} from '~/entities/selects/months/model/constants';
import {EditDebt} from '~/entities/debt/ui/actions/edit-debt';
import {DeleteDebt} from '~/entities/debt/ui/actions/delete-debt';
import {AddDebtPayment} from '~/entities/debt/ui/actions/add-debt-payment';
import TrashIcon from '~/assets/icons/trash.svg?react';
import EditIcon from '~/assets/icons/edit-pencil.svg?react';

export interface IDebtCardProps {
    month: EMonths;
    year: number;
    debt: TDebt;
}

export const DebtCard = ({debt, month, year}: IDebtCardProps) => {
    const [showDebtPayment, setShowDebtPayment] = useState(false);
    const [showDebtEditPopover, setShowDebtEditPopover] = useState(false);
    const [showDebtDeletePopover, setShowDebtDeletePopover] = useState(false);

    return (
        <Card>
            <Flex justify="space-between" style={{padding: '4px 6px'}}>
                <Flex vertical>
                    <Typography.Text>{debt.name}</Typography.Text>
                    <Typography.Title level={5}>
                        {new BigDecimal(debt?.totalAmount).getPrettyValue(3, ' ')} ₽
                    </Typography.Title>
                </Flex>
                <Flex vertical>
                    <Typography.Text>Выплачено</Typography.Text>
                    <Typography.Title
                        style={{
                            textAlign: 'right',
                            fontWeight: 500,
                        }}
                        type="success"
                        level={5}
                    >
                        {new BigDecimal(debt?.paidAmount).getPrettyValue(3, ' ')} ₽
                    </Typography.Title>
                </Flex>
            </Flex>
            <Flex gap={4} style={{marginTop: '4px'}}>
                <Flex style={{width: 92}} gap={4}>
                    <Popover
                        arrow={false}
                        trigger="click"
                        placement="bottom"
                        open={showDebtDeletePopover}
                        onOpenChange={setShowDebtDeletePopover}
                        content={(
                            <DeleteDebt
                                id={debt.id}
                                onClose={() => setShowDebtDeletePopover(false)}
                            />
                        )}
                    >
                        <IconButton icon={<TrashIcon />} />
                    </Popover>
                    <Popover
                        arrow={false}
                        trigger="click"
                        placement="bottom"
                        open={showDebtEditPopover}
                        onOpenChange={setShowDebtEditPopover}
                        content={(
                            <EditDebt
                                debt={debt}
                                onSubmit={() => setShowDebtEditPopover(false)}
                                month={month}
                                year={year}
                            />
                        )}
                    >
                        <IconButton icon={<EditIcon />} />
                    </Popover>
                </Flex>
                <Popover
                    arrow={false}
                    trigger="click"
                    placement="bottom"
                    open={showDebtPayment}
                    onOpenChange={setShowDebtPayment}
                    content={(
                        <AddDebtPayment
                            id={debt.id}
                            onSubmit={() => setShowDebtPayment(false)}
                            month={month}
                            year={year}
                        />
                    )}
                >
                    <Button block type="default">Добавить платеж</Button>
                </Popover>
            </Flex>
        </Card>
    );
};
