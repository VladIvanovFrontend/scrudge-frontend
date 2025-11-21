import {useRoutes} from 'react-router-dom';
import {Suspense} from 'react';
import {Flex, Layout, Spin} from 'antd';

import {authSelectors} from '~/store/modules/auth/auth.slice';
import {ProtectedRoute} from '~/shared/routing';
import {useAppSelector} from '~/shared/hooks/store.hook';
import {EAppUrls} from '~/shared/constants/urls/urls.constants';
import {Landing, LoginPage, NotFoundPage, ResponsiveHomepagePage, TermsOfServicePage, PrivacyPage} from '~/pages/pages';
import {CookieConsent} from '~/entities/сookie-сonsent/ui/CookieConsent';

export const App = () => {
    const isAuthorized = useAppSelector(authSelectors.selectAuthToken);

    const appStructure = useRoutes([
        {
            path: '*',
            element: <NotFoundPage />,
        },
        {
            path: EAppUrls.Landing,
            element: <Landing />,
        },
        {
            path: EAppUrls.Home,
            element: <ProtectedRoute component={(<ResponsiveHomepagePage />)} />,
        },
        {
            path: EAppUrls.Agreement,
            element: <TermsOfServicePage />,
        },
        {
            path: EAppUrls.Privacy,
            element: <PrivacyPage />,
        },
        ...(isAuthorized
            ? []
            : [
                {
                    path: EAppUrls.Login,
                    element: <LoginPage />,
                },
            ]),
    ]);

    return (
        <Layout className="App">
            <Layout.Content className="layout">
                <Suspense fallback={(
                    <Flex
                        style={{
                            width: '100%',
                            minHeight: '300px',
                        }}
                        justify="center"
                        align="center"
                    >
                        <Spin />
                    </Flex>
                )}
                >
                    {appStructure}
                </Suspense>
                <CookieConsent />
            </Layout.Content>
        </Layout>
    );
};
