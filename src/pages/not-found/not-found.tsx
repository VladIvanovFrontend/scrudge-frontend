import {useNavigate} from 'react-router-dom';
import React from 'react';
import {Button, Result} from 'antd';

import {EAppUrls} from '~/shared/constants/urls/urls.constants';

const NotFound = () => {
    const navigate = useNavigate();
    return (
        <Result
            status="404"
            title="404"
            subTitle="Такой страницы не существует."
            extra={(
                <Button onClick={() => navigate(EAppUrls.Home)} type="primary">
                    Домой
                </Button>
            )}
        />
    );
};

// eslint-disable-next-line import/no-default-export
export default NotFound;
