import {BaseType} from 'antd/es/typography/Base';

export const getTextTypeByValue = (value: number): BaseType => {
    if (value > 0) {
        return 'success';
    }

    if (value < 0) {
        return 'danger';
    }

    return 'secondary';
};
