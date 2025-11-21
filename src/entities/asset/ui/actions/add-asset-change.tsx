import React from 'react';
import {Button, Form, InputNumber} from 'antd';

import {useEditAssetMutation} from '~/store/services/asset/asset.api';
import {EAssetUpdateOperation} from '~/models/asset.model';
import {EMonths} from '~/entities/selects/months/model/constants';

interface IAddAssetChangeProps {
    month: EMonths;
    year: number;
    type: string;
    operation: EAssetUpdateOperation;
}

export const AddAssetChange = ({month, year, type, operation}: IAddAssetChangeProps) => {
    const [editAsset, {isLoading}] = useEditAssetMutation();

    const handleSubmit = async (values: { amount: number }) => {
        await editAsset({worth: values.amount, month, type, operation, year}).unwrap();
    };

    return (
        <Form onFinish={handleSubmit} style={{width: '331px'}}>
            <Form.Item name="amount" rules={[{required: true}]}>
                <InputNumber
                    type="tel"
                    autoFocus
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
