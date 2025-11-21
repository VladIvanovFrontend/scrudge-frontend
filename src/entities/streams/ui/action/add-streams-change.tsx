import React from 'react';
import {Button, Form, InputNumber} from 'antd';

import {useEditStreamsMutation} from '~/store/services/streams/streams.api';
import {EStreamsUpdateOperation} from '~/models/streams.model';
import {EMonths} from '~/entities/selects/months/model/constants';

interface IAddStreamsChangeProps {
    month: EMonths;
    year: number;
    type: string;
    operation: EStreamsUpdateOperation;
}

export const AddStreamsChange = ({month, year, type, operation}: IAddStreamsChangeProps) => {
    const [form] = Form.useForm();
    const [editStreams, {isLoading}] = useEditStreamsMutation();
    const handleSubmit = async (values: { amount: number }) => {
        await editStreams({worth: values.amount, month, type, operation, year}).unwrap();
        form.resetFields();
    };

    return (
        <Form form={form} onFinish={handleSubmit} style={{width: '331px'}}>
            <Form.Item name="amount" rules={[{required: true}]}>
                <InputNumber
                    autoFocus
                    type="tel"
                    placeholder="0₽"
                    style={{width: '100%', height: '48px'}}
                />
            </Form.Item>

            <Button type="primary" htmlType="submit" block loading={isLoading} style={{marginTop: '12px'}}>
                Сохранить
            </Button>
        </Form>
    );
};
