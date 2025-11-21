import React, {useState} from 'react';
import BigDecimal from 'js-big-decimal';
import {Card, Flex, Popover, Typography} from 'antd';

import {IconButton} from '~/shared/ui/icon-button/icon-button';
import {EStreamsUpdateOperation, TStream} from '~/models/streams.model';
import {AddStreamsChange} from '~/entities/streams/ui/action/add-streams-change';
import {EMonths} from '~/entities/selects/months/model/constants';
import Plus from '~/assets/icons/Plus.svg?react';
import Minus from '~/assets/icons/Minus.svg?react';

export interface IStreamsCardProps {
    stream: TStream;
    month: EMonths;
    year: number;
}

export const StreamsCard = ({stream, month, year}: IStreamsCardProps) => {
    const [showUpdateModal, setShowUpdateModal] = useState(false);
    const [operation, setOperation] = useState<EStreamsUpdateOperation | null>(null);
    if (!stream) return null;

    const handleOpenModal = (type: EStreamsUpdateOperation) => {
        setOperation(type);
        setShowUpdateModal(true);
    };

    return (
        <Card>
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
                        <AddStreamsChange
                            year={year}
                            month={month}
                            type={stream.type}
                            operation={operation}
                        />
                    ) : null
                }
            >
                <Flex justify="space-between">
                    <Flex justify="space-between" style={{width: '100%'}}>
                        <Flex vertical>
                            <Typography.Text>{stream.description}</Typography.Text>
                            <Typography.Title level={5}>
                                {new BigDecimal(stream?.value).getPrettyValue(3, ' ')} ₽
                            </Typography.Title>
                        </Flex>
                        <Flex gap={4} style={{marginTop: '4px'}}>
                            <Flex gap={6}>
                                <IconButton
                                    icon={<Minus />}
                                    block
                                    type="default"
                                    onClick={() => handleOpenModal(EStreamsUpdateOperation.Subtract)}
                                />
                                <IconButton
                                    icon={<Plus />}
                                    block
                                    type="default"
                                    onClick={() => handleOpenModal(EStreamsUpdateOperation.Add)}
                                />
                            </Flex>
                        </Flex>
                    </Flex>
                </Flex>
            </Popover>
        </Card>
    );
};
