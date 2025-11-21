import React, {useState} from 'react';
import {Flex} from 'antd';

import {EUserLoginStep} from '~/entities/authorization/model/types';
import '~/entities/authorization/styles/login.less';
import {LoginComponentByStep} from '~/entities/authorization/model/constants';

export const Login = () => {
    const [email, setEmail] = useState('');
    const [step, setStep] = useState<EUserLoginStep>(EUserLoginStep.ProvideEmail);

    // eslint-disable-next-line @typescript-eslint/naming-convention
    const Component = LoginComponentByStep[step];
    return (
        <Flex justify="center" align="center" className="login">
            <Flex vertical className="login-wrapper" justify="center">
                <Component setStep={setStep} email={email} setEmail={setEmail} />
            </Flex>
        </Flex>
    );
};
