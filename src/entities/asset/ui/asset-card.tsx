import React, {useState} from 'react';
import BigDecimal from 'js-big-decimal';
import {Button, Card, Flex, Popover, Typography} from 'antd';

import {getTextTypeByValue} from '~/shared/util/common';
import {IconButton} from '~/shared/ui/icon-button/icon-button';
import {EAssetUpdateOperation, TAsset} from '~/models/asset.model';
import {EMonths} from '~/entities/selects/months/model/constants';
import {AddAssetChange} from '~/entities/asset/ui/actions/add-asset-change';
import EditPencil from '~/assets/icons/edit-pencil.svg?react';

export interface IAssetCardProps {
    asset: TAsset;
    month: EMonths;
    year: number;
}

export const AssetCard = ({asset, month, year}: IAssetCardProps) => {
    const [showUpdateModal, setShowUpdateModal] = useState(false);
    const [operation, setOperation] = useState<EAssetUpdateOperation | null>(null);

    const handleOpenModal = (type: EAssetUpdateOperation) => {
        setOperation(type);
        setShowUpdateModal(true);
    };

    return (
        <Card>
            <Flex justify="space-between">
                <Flex vertical>
                    <Typography.Text>{asset.description}</Typography.Text>
                    <Typography.Title level={5}>
                        {new BigDecimal(asset?.value).getPrettyValue(3, ' ')} ₽
                    </Typography.Title>
                </Flex>
                <Flex gap={16}>
                    <Typography.Title level={5} type={getTextTypeByValue(asset?.difference)}>
                        {asset?.difference > 0 ? '+' : ''} {new BigDecimal(asset?.difference).getPrettyValue(3, ' ')} ₽
                    </Typography.Title>
                    <IconButton
                        icon={<EditPencil />}
                        onClick={() => handleOpenModal(EAssetUpdateOperation.Set)}
                    />
                </Flex>
            </Flex>
            <Flex gap={4} style={{marginTop: '4px'}}>
                <Popover
                    arrow={false}
                    trigger="click"
                    placement="bottom"
                    open={showUpdateModal}
                    onOpenChange={visible => {
                        if (!visible) setShowUpdateModal(false);
                    }}
                    content={
                        operation ? (
                            <AddAssetChange
                                year={year}
                                month={month}
                                type={asset.type}
                                operation={operation}
                            />
                        ) : null
                    }
                >
                    <Flex gap="4px" style={{width: '100%'}}>
                        <Button block type="default" onClick={() => handleOpenModal(EAssetUpdateOperation.Add)}>
                            + Покупка
                        </Button>
                        <Button block type="default" onClick={() => handleOpenModal(EAssetUpdateOperation.Subtract)}>
                            - Продажа
                        </Button>
                    </Flex>
                </Popover>
            </Flex>
        </Card>
    );
};
