import {useNavigate} from 'react-router-dom';
import React from 'react';
import {Button, ConfigProvider, Flex, Space, Typography} from 'antd';
import {FileTextOutlined, LockOutlined} from '@ant-design/icons';

import {authActions, authSelectors} from '~/store/modules/auth/auth.slice';
import {IconButton} from '~/shared/ui/icon-button/icon-button';
import {useAppDispatch, useAppSelector} from '~/shared/hooks/store.hook';
import {EAppUrls} from '~/shared/constants/urls/urls.constants';
import ProfileIcon from '~/assets/icons/profile.svg?react';
import CloseIcon from '~/assets/icons/cross.svg?react';

export interface IProfileContentProps {
    onClose?: () => void;
}

export const ProfileContent = ({onClose}: IProfileContentProps) => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const email = useAppSelector(authSelectors.selectAuthEmail);

    const handleHowItWorks = () => {
        navigate(`${EAppUrls.Home}?tour`);
        onClose?.();
    };

    return (
        <Flex vertical style={{width: '100%', height: '100%'}}>
            <Flex gap={10} align="center" style={{width: '100%'}}>
                <ProfileIcon />
                <Typography.Text style={{
                    fontSize: 16,
                    fontWeight: 500,
                }}
                >
                    {email}
                </Typography.Text>
                {onClose
                    && (
                        <IconButton
                            ghost
                            style={{marginLeft: 'auto'}}
                            icon={<CloseIcon />}
                            onClick={onClose}
                        />
                    )}
            </Flex>
            <Flex style={{height: '100%'}} vertical justify="center" gap={8}>
                <Button block onClick={handleHowItWorks}>
                    Как это работает
                </Button>
                <Button block onClick={() => dispatch(authActions.logout())}>Выйти</Button>
                <Button block>
                    <Typography.Text type="danger">Удалить аккаунт</Typography.Text>
                </Button>
            </Flex>
            <ConfigProvider
                theme={{
                    components: {
                        // eslint-disable-next-line @typescript-eslint/naming-convention
                        Button: {
                            colorPrimary: '#8656F6',
                            colorPrimaryHover: '#9A72F8',
                            colorPrimaryActive: '#7443E0',
                        },
                    },
                }}
            >
                <Space direction="vertical" align="start" size={0} style={{marginBottom: 80}}>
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
            </ConfigProvider>
        </Flex>
    );
};
