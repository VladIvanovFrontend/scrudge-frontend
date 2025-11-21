import {useMediaQuery} from 'usehooks-ts';
import {useNavigate, useLocation, useSearchParams} from 'react-router-dom';
import {useState} from 'react';
import {Modal, Button, Typography} from 'antd';
import {CloseOutlined} from '@ant-design/icons';

import {MOBILE_SCREEN_MEDIA_QUERY} from '~/shared/constants/screen.constants';
import {ONBOARDING_STEPS} from '~/entities/tour/model/constants';

export const Onboard = () => {
    const [currentStep, setCurrentStep] = useState(0);
    const navigate = useNavigate();
    const location = useLocation();
    const [searchParams] = useSearchParams();

    const visible = searchParams.has('tour');
    const isMobile = useMediaQuery(MOBILE_SCREEN_MEDIA_QUERY);

    const handleClose = () => {
        const newSearchParams = new URLSearchParams(searchParams);
        newSearchParams.delete('tour');

        navigate({
            pathname: location.pathname,
            search: newSearchParams.toString(),
        }, {replace: true});
        setCurrentStep(0);
    };

    const handleNext = () => {
        if (currentStep < ONBOARDING_STEPS.length - 1) {
            setCurrentStep(prev => prev + 1);
        } else {
            handleClose();
        }
    };

    return (
        <Modal
            open={visible}
            footer={null}
            closable={false}
            centered={!isMobile}
            destroyOnClose
            width={600}
            style={
                isMobile ? {
                    position: 'fixed',
                    bottom: 0,
                    top: 'auto',
                    margin: 8,
                    paddingBottom: 0,
                } : undefined
            }
        >
            <div style={{position: 'relative', padding: isMobile ? '40px 0 0 0' : '42px 76px 38px'}}>
                <Button
                    type="text"
                    icon={(
                        <CloseOutlined style={{
                            fontSize: '18px',
                        }}
                        />
                    )}
                    onClick={handleClose}
                    style={{
                        position: 'absolute',
                        top: isMobile ? '8px' : '16px',
                        right: isMobile ? '8px' : '16px',
                        padding: 5,
                    }}
                />

                <Typography.Title level={3} style={{textAlign: 'left', marginBottom: 16}}>
                    {ONBOARDING_STEPS[currentStep].title}
                </Typography.Title>

                <Typography.Paragraph
                    style={{whiteSpace: 'pre-line', textAlign: 'left', marginBottom: isMobile ? '156px' : '56px'}}
                >
                    {ONBOARDING_STEPS[currentStep].content}
                </Typography.Paragraph>

                <div style={{textAlign: 'center'}}>
                    <Button
                        type="primary"
                        onClick={handleNext}
                        block
                    >
                        Хорошо
                    </Button>
                </div>
            </div>
        </Modal>
    );
};
