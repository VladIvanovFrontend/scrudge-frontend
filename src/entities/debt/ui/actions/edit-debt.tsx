import React from 'react';
import {Button, Form, Input, InputNumber} from 'antd';

import {useEditDebtMutation} from '~/store/services/debts/debts.api';
import {TDebt} from '~/models/debt.model';
import {EMonths} from '~/entities/selects/months/model/constants';

export interface ICreateDebtProps {
    debt: TDebt;
    month: EMonths;
    year: number;
    onSubmit?: () => void;
}

export const EditDebt = ({debt, month, year, onSubmit}: ICreateDebtProps) => {
    const [editDebt, {isLoading}] = useEditDebtMutation();

    const handleSubmit = async (values: Omit<TDebt, 'id' | 'year' | 'month'>) => {
        await editDebt({...values, id: debt.id, year, month} as TDebt).unwrap();
        onSubmit?.();
    };

    return (
        <Form initialValues={debt} onFinish={handleSubmit} className="debt-action-modal">
            <Form.Item
                name="name"
                rules={[
                    {required: true, message: 'Введите название'},
                ]}
            >
                <Input autoFocus placeholder="Название долга" />
            </Form.Item>

            <Form.Item
                name="totalAmount"
                rules={[
                    {required: true, message: 'Введите сумму долга'},
                ]}
            >
                <InputNumber type="tel" placeholder="Сумма долга" />
            </Form.Item>

            <Form.Item
                name="paidAmount"
            >
                <InputNumber type="tel" placeholder="Уже выплатили" />
            </Form.Item>

            <Button loading={isLoading} type="primary" htmlType="submit" block>Сохранить изменения</Button>
        </Form>
    );
};
