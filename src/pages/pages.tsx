import {lazy} from 'react';

export const ResponsiveHomepagePage = lazy(() => import('./responsive-homepage/responsive-homepage'));
export const Landing = lazy(() => import('./landing/landing'));
export const LoginPage = lazy(() => import('./login/login'));
export const NotFoundPage = lazy(() => import('./not-found/not-found'));
export const TermsOfServicePage = lazy(() => import('~/features/terms/ui/terms-of-service'));
export const PrivacyPage = lazy(() => import('~/features/terms/ui/privacy'));
