import React from 'react';
import {Button, Flex, Form, Input, Typography} from 'antd';

import {useCheckEmailMutation} from '~/store/services/auth/auth.api';
import {EUserLoginStep, ILoginStepComponentProps} from '~/entities/authorization/model/types';

export const ProvideEmailStep = ({setStep, setEmail}: ILoginStepComponentProps) => {
    const [checkEmail, {isLoading: isCheckingEmail}] = useCheckEmailMutation();

    const handleSubmit = async (data: {email: string}) => {
        try {
            setEmail(data.email);
            await checkEmail(data).unwrap();
            setStep(EUserLoginStep.ProvidePassword);
        } catch (error) {
            setStep(EUserLoginStep.CreatePassword);
        }
    };

    return (
        <Flex vertical align="center" className="login-email-content">
            <Flex vertical align="center" className="login-content" gap={24} >
                <Typography.Title level={1}>Введите email</Typography.Title>
                <Form
                    name="email"
                    onFinish={handleSubmit}
                    style={{width: '100%'}}
                >
                    <Form.Item
                        name="email"
                        rules={[
                            {required: true, message: ''},
                            {type: 'email', message: 'Некорректный email'},
                        ]}
                        validateTrigger="onSubmit"
                    >
                        <Input autoFocus placeholder="Email" />
                    </Form.Item>
                    <Button
                        block
                        style={{marginTop: 16}}
                        loading={isCheckingEmail}
                        htmlType="submit"
                        type="primary"
                    >
                        Продолжить
                    </Button>
                </Form>
            </Flex>
        </Flex>
    );
};
