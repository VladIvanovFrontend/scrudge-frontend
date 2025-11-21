import {Link, useNavigate} from 'react-router-dom';
import React, {useState} from 'react';
import {SHA256} from 'crypto-js';
import {Alert, Button, Flex, Form, Input, Typography} from 'antd';

import {useLoginMutation} from '~/store/services/auth/auth.api';
import {authActions} from '~/store/modules/auth/auth.slice';
import {useAppDispatch} from '~/shared/hooks/store.hook';
import {EAppUrls} from '~/shared/constants/urls/urls.constants';
import {EUserLoginStep, ILoginStepComponentProps} from '~/entities/authorization/model/types';
import EyeOn from '~/assets/icons/eye-on.svg?react';
import EyeOff from '~/assets/icons/eye-off.svg?react';
import ArrowLeft from '~/assets/icons/arrow-left.svg?react';

export const ProvidePasswordStep = ({setStep, email}: ILoginStepComponentProps) => {
    const [form] = Form.useForm();
    const [checkPassword, {isLoading: isCheckingPassword}] = useLoginMutation();
    const [passwordError, setPasswordError] = useState(false);
    const navigate = useNavigate();
    const dispatch = useAppDispatch();

    const handleSubmit = async (data: {password: string}) => {
        try {
            const {token} = await checkPassword({
                email,
                password: SHA256(data.password).toString(),
            }).unwrap();
            navigate(EAppUrls.Home);
            dispatch(authActions.setUser({email, token}));
            setPasswordError(false);
        } catch (error) {
            setPasswordError(true);
        }
    };

    return (
        <Flex gap="0 24px" className="login-container">
            <Button
                onClick={() => setStep(EUserLoginStep.ProvideEmail)}
                type="link"
                icon={<ArrowLeft />}
                style={{height: 48, width: 48, padding: 0}}
            />
            <Flex
                vertical
                className="login-content"
                align="center"
                gap={24}
            >
                <Typography.Title style={{textAlign: 'center'}} level={1}>
                    {passwordError ? 'Неверный пароль' : 'Введите пароль'}
                </Typography.Title>
                <Form
                    form={form}
                    onFinish={handleSubmit}
                    style={{width: '100%'}}
                >
                    <Form.Item
                        name="password"
                        rules={[{required: true, message: 'Введите пароль'}]}
                    >
                        <Input.Password
                            autoFocus
                            placeholder="Пароль"
                            iconRender={visible => (visible ? (<EyeOn />) : (<EyeOff />))}
                            style={passwordError ? {color: 'red'} : {}}
                        />
                    </Form.Item>
                    <Button
                        block
                        className="login-button"
                        loading={isCheckingPassword}
                        htmlType="submit"
                        type="primary"
                    >
                        Продолжить
                    </Button>
                    {passwordError && (
                        <Alert
                            style={{marginTop: 16}}
                            className="invalid-password-alert"
                            message={(
                                <Flex vertical style={{textAlign: 'center'}}>
                                    <Typography.Text>Попробуйте ввести пароль ещё раз </Typography.Text>
                                    <Typography.Text>
                                        Если войти по-прежнему не получилось,
                                        <Link style={{textDecoration: 'underline'}} to="https://www.google.com/">
                                            {' '}напишите нам
                                        </Link>
                                    </Typography.Text>
                                </Flex>
                            )}
                            type="warning"
                        />
                    )}
                </Form>

            </Flex>
        </Flex>
    );
};
