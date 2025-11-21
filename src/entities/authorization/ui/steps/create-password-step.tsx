import {useNavigate} from 'react-router-dom';
import React, {useState} from 'react';
import {SHA256} from 'crypto-js';
import {Alert, Button, Flex, Form, Input, InputProps, Typography} from 'antd';

import {useRegisterUserMutation} from '~/store/services/auth/auth.api';
import {authActions} from '~/store/modules/auth/auth.slice';
import {useAppDispatch} from '~/shared/hooks/store.hook';
import {EAppUrls} from '~/shared/constants/urls/urls.constants';
import {EUserLoginStep, ILoginStepComponentProps} from '~/entities/authorization/model/types';
import EyeOn from '~/assets/icons/eye-on.svg?react';
import EyeOff from '~/assets/icons/eye-off.svg?react';
import Checkmark from '~/assets/icons/check-mark.svg?react';
import ArrowLeft from '~/assets/icons/arrow-left.svg?react';

const validatePassword = (inputPassword: string) => ({
    // eslint-disable-next-line @typescript-eslint/no-magic-numbers
    length: inputPassword.length >= 8,
    number: /\d/.test(inputPassword),
    letter: /[a-zA-Z]/.test(inputPassword),
});

export const CreatePasswordStep = ({setStep, email}: ILoginStepComponentProps) => {
    const [form] = Form.useForm();
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const [isValidPasswordLength, setIsValidPasswordLength] = useState(false);
    const [isValidPasswordNumber, setIsValidPasswordNumber] = useState(false);
    const [isValidPasswordHasLetter, setIsValidPasswordHasLetter] = useState(false);

    const [register, {isLoading}] = useRegisterUserMutation();

    const handleSubmit = async (data: {password: string}) => {
        if (!isValidPasswordLength || !isValidPasswordNumber || !isValidPasswordHasLetter) return;

        try {
            const {token} = await register({
                email,
                password: SHA256(data.password).toString(),
            }).unwrap();

            navigate(`${EAppUrls.Home}?tour`, {replace: true});
            dispatch(authActions.setUser({email, token}));
        } catch (error) {
            console.error('Registration failed:', error);
        }
    };

    const handlePasswordChange: InputProps['onChange'] = event => {
        const newPassword = event.target.value;

        const {length, number, letter} = validatePassword(newPassword);
        if (isValidPasswordLength !== length) setIsValidPasswordLength(length);
        if (isValidPasswordNumber !== number) setIsValidPasswordNumber(number);
        if (isValidPasswordHasLetter !== letter) setIsValidPasswordHasLetter(letter);
    };

    return (
        <Flex gap="0 24px" className="login-container">
            <Button
                onClick={() => setStep(EUserLoginStep.ProvideEmail)}
                type="link"
                icon={<ArrowLeft />}
                style={{height: 48, width: 48, padding: 0}}
            />
            <Flex className="login-content" vertical align="center" gap={24} >
                <Typography.Title level={1}>Придумайте пароль</Typography.Title>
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
                            onChange={handlePasswordChange}
                            iconRender={visible => (visible ? <EyeOn /> : <EyeOff />)}
                        />
                    </Form.Item>
                    <Flex vertical style={{marginTop: 4, marginLeft: 4}}>
                        <Alert
                            message="Минимум 8 символов"
                            type="success"
                            style={{color: isValidPasswordLength ? '#09AB00' : '#A1A1AA', padding: 0}}
                            action={isValidPasswordLength ? <Checkmark /> : null}
                        />
                        <Alert
                            message="Минимум 1 число"
                            type="success"
                            style={{color: isValidPasswordNumber ? '#09AB00' : '#A1A1AA', padding: 0}}
                            action={isValidPasswordNumber ? <Checkmark /> : null}
                        />
                        <Alert
                            message="Минимум 1 буква"
                            type="success"
                            style={{color: isValidPasswordHasLetter ? '#09AB00' : '#A1A1AA', padding: 0}}
                            action={isValidPasswordHasLetter ? <Checkmark /> : null}
                        />
                    </Flex>
                    <Button
                        block
                        className="login-button"
                        loading={isLoading}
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
