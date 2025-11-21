import {BrowserRouter} from 'react-router-dom';
import {Provider} from 'react-redux';
import ReactDOM from 'react-dom/client';
import React from 'react';
import ru from 'antd/lib/locale/ru_RU';
import {ConfigProvider, App as AntdApp} from 'antd';
import 'dayjs/locale/ru';

import {Theme} from './theme';
import {store} from './store/store';
import {App} from './App';

import './styles/index.less';

// eslint-disable-next-line @typescript-eslint/no-non-null-assertion
ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <AntdApp >
            <ConfigProvider locale={ru}>
                <Provider store={store}>
                    <BrowserRouter>
                        <Theme>
                            <App />
                        </Theme>
                    </BrowserRouter>
                </Provider>
            </ConfigProvider>
        </AntdApp>
    </React.StrictMode>,
);
