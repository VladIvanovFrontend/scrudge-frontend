/* eslint-disable @typescript-eslint/naming-convention */
import React from 'react';
import {ConfigProvider} from 'antd';

export interface ThemeProps {
    children: React.ReactNode;
}

export const Theme = ({children}: ThemeProps) => (
    <ConfigProvider
        theme={{
            token: {
                colorPrimary: '#27272a',
                colorInfo: '#27272a',
                colorSuccess: '#09ab00',
                colorError: '#ee4b00',
                borderRadius: 16,
                colorPrimaryBgHover: '#09090b',
                colorPrimaryBorder: '#09090b',
                colorPrimaryBorderHover: '#09090b',
                colorPrimaryHover: '#09090b',
                colorPrimaryText: '#27272a',
                colorWarning: '#edf6fe',
                colorErrorBg: '#ffffff',
                wireframe: true,
                fontFamily: 'Montserrat',
            },
            components: {
                Form: {
                    labelFontSize: 12,
                    itemMarginBottom: 0,
                },
                Layout: {
                    bodyBg: '#FFFFFF',
                },
                Button: {
                    linkFocusDecoration: 'none',
                    colorBorder: '#27272a',
                    defaultBorderColor: '#E4E4E7',
                    defaultBg: 'transparent',
                    defaultColor: '#09090B',
                    defaultHoverBorderColor: '#27272a',
                    defaultHoverBg: 'transparent',
                    defaultActiveBorderColor: '#71717A',
                    defaultActiveBg: '#71717A',
                    defaultActiveColor: '#ffffff',
                },
                Select: {
                    colorBorder: 'transparent',
                    optionActiveBg: '#F4F4F5',
                    optionSelectedBg: 'transparent',
                    optionSelectedColor: '#27272a',
                },
                Typography: {
                    fontWeightStrong: 800,
                    fontSizeHeading1: 32,
                    titleMarginBottom: 0,
                    titleMarginTop: 0,
                    colorText: '#71717A',
                },
                Input: {
                    paddingBlock: 13,
                    paddingInline: 16,
                    fontSize: 16,
                    activeShadow: 'none',
                    colorBorder: '#E4E4E7',
                    activeBorderColor: '#27272a',
                    hoverBorderColor: '#27272a',
                },
                InputNumber: {
                    paddingBlock: 13,
                    paddingInline: 16,
                    fontSize: 16,
                    activeShadow: 'none',
                    colorBorder: '#E4E4E7',
                    activeBorderColor: '#27272a',
                    hoverBorderColor: '#27272a',
                },
                Modal: {
                    borderRadius: 32,
                    borderRadiusLG: 32,
                },
                Alert: {
                    colorSuccessBg: '#FFFFFF',
                    colorSuccessBorder: 'none',
                },
                Segmented: {
                    trackBg: '#E4E4E7',
                },
                Tooltip: {
                    colorBgSpotlight: '#27272a',
                    borderRadius: 24,
                },
                Cascader: {
                    controlItemWidth: 150,
                    dropdownHeight: 200,
                    fontSize: 16,
                    optionSelectedBg: '#ffffff',
                },
            },
        }}
    >
        {children}
    </ConfigProvider>
);
