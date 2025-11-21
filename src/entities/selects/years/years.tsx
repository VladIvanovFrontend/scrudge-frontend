import React from 'react';
import {Select, SelectProps} from 'antd';

import {YearSelectOptions} from '~/entities/selects/years/model/constants';
import ChevronDown from '~/assets/icons/chevron-down.svg?react';

export const YearSelects = ({
    ...props
}: Omit<SelectProps, 'options'>) => (
    <Select
        style={{minWidth: 82}}
        suffixIcon={<ChevronDown />}
        options={YearSelectOptions}
        {...props}
    />
);
