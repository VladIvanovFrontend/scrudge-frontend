import {useState} from 'react';
import {Button, Flex, Typography} from 'antd';

export const CookieConsent = () => {
    const [isVisible, setIsVisible] = useState(!localStorage.getItem('cookieConsent'));

    const handleAccept = () => {
        localStorage.setItem('cookieConsent', 'accepted');
        setIsVisible(false);
    };

    if (!isVisible) {
        return null;
    }

    return (
        <Flex
            justify="space-between"
            align="center"
            style={{
                position: 'fixed',
                width: '21%',
                bottom: 16,
                right: 16,
                padding: '16px 24px',
                backgroundColor: '#fff',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
                borderRadius: 4,
                zIndex: 1000,
            }}
        >
            <Typography.Text>
                Мы используем куки-файлы, чтобы вас не разлогинивало, когда вы закрываете сайт.
            </Typography.Text>
            <Button type="primary" onClick={handleAccept}>
                Ладно
            </Button>
        </Flex>
    );
};