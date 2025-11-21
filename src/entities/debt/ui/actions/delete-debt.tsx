import React from 'react';
import {Button, Flex, Typography} from 'antd';

import {useDeleteDebtMutation} from '~/store/services/debts/debts.api';

export interface IDeleteDebtProps {
    id: number;
    onClose: () => void;
}

export const DeleteDebt = ({id, onClose}: IDeleteDebtProps) => {
    const [deleteDebt, {isLoading}] = useDeleteDebtMutation();

    const handleDelete = async () => {
        await deleteDebt(id).unwrap();
        onClose();
    };

    return (
        <Flex vertical gap={16}>
            <Typography.Text>Вы действительно хотите удалить долг?<br /></Typography.Text>
            <Flex gap={16}>
                <Button onClick={onClose} block>Нет, отменить</Button>
                <Button onClick={handleDelete} loading={isLoading} type="primary" block>Да, удалить </Button>
            </Flex>
        </Flex>
    );
};
