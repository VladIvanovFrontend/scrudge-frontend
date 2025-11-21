import {Button, Flex, Space, Typography} from 'antd';
import {useNavigate} from 'react-router-dom';
import {FileTextOutlined, LockOutlined} from '@ant-design/icons';
import {EAppUrls} from '~/shared/constants/urls/urls.constants';
import React from 'react';

export const LandingFooter = () => {
    const navigate = useNavigate();

    return (
        <Flex
            vertical
            align="center"
            style={{
                padding: '40px 16px',
                marginTop: 40
            }}
        >
            <Typography.Text type="secondary">
                *Не является инвестиционной рекомендацией.
            </Typography.Text>
            <Typography.Text type="secondary">
                **Чисто математически, выходит 4,6%
            </Typography.Text>
            <Space align="start" size={0}>
                <Button
                    icon={<FileTextOutlined />}
                    onClick={() => navigate(EAppUrls.Agreement)}
                    style={{padding: '8px 4px', border: 0}}
                >
                    Пользовательское соглашение
                </Button>
                <Button
                    icon={<LockOutlined />}
                    onClick={() => navigate(EAppUrls.Privacy)}
                    style={{padding: '8px 4px', border: 0}}
                >
                    Политика конфиденциальности
                </Button>
            </Space>
        </Flex>
    );
};
