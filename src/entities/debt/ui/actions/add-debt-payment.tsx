import React from 'react';
import {Button, Form, InputNumber} from 'antd';

import {useAddDebtPaymentMutation} from '~/store/services/debts/debts.api';
import {EMonths} from '~/entities/selects/months/model/constants';

export interface ICreateDebtProps {
    id: number;
    month: EMonths;
    year: number;
    onSubmit?: () => void;
}

export const AddDebtPayment = ({month, year, onSubmit, id}: ICreateDebtProps) => {
    const [payDebt, {isLoading}] = useAddDebtPaymentMutation();

    const handleSubmit = async (values: { amount: number }) => {
        await payDebt({...values, id, year, month}).unwrap();
        onSubmit?.();
    };

    return (
        <Form className="debt-action-modal" onFinish={handleSubmit} >
            <Form.Item
                name="amount"
                rules={[
                    {required: true, message: 'Введите сумму'},
                ]}
            >
                <InputNumber autoFocus type="tel" placeholder="Заплатили" />
            </Form.Item>
            <Button loading={isLoading} type="primary" htmlType="submit" block>Сохранить</Button>
        </Form>
    );
};
