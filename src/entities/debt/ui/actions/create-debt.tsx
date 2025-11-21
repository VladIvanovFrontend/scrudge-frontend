import React from 'react';
import {Button, Form, Input, InputNumber} from 'antd';

import {useCreateDebtMutation} from '~/store/services/debts/debts.api';
import {ICreateDebtRequest} from '~/models/debt.model';
import {EMonths} from '~/entities/selects/months/model/constants';

export interface ICreateDebtProps {
    month: EMonths;
    year: number;
    onSubmit?: () => void;
}

export const CreateDebt = ({month, year, onSubmit}: ICreateDebtProps) => {
    const [createDebt, {isLoading}] = useCreateDebtMutation();

    const handleSubmit = async (values: Omit<ICreateDebtRequest, 'year' | 'month'>) => {
        await createDebt({...values, year, month, paidAmount: values.paidAmount || 0} as ICreateDebtRequest).unwrap();
        onSubmit?.();
    };

    return (
        <Form onFinish={handleSubmit} className="debt-action-modal" initialValues={{paidAmount: 0}} >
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
                rules={[
                    {required: true, message: 'Введите сумму'},
                ]}
            >
                <InputNumber type="tel" placeholder="Уже выплатили 0₽" />
            </Form.Item>

            <Button loading={isLoading} type="primary" htmlType="submit" block>Добавить долг</Button>
        </Form>
    );
};
