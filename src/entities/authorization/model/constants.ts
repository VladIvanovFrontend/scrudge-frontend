import {ProvidePasswordStep} from '~/entities/authorization/ui/steps/provide-password-step';
import {ProvideEmailStep} from '~/entities/authorization/ui/steps/provide-email-step';
import {CreatePasswordStep} from '~/entities/authorization/ui/steps/create-password-step';
import {EUserLoginStep} from '~/entities/authorization/model/types';

export const LoginComponentByStep = {
    [EUserLoginStep.ProvideEmail]: ProvideEmailStep,
    [EUserLoginStep.ProvidePassword]: ProvidePasswordStep,
    [EUserLoginStep.CreatePassword]: CreatePasswordStep,
};
