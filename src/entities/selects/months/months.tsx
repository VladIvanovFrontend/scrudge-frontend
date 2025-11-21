import React from 'react';
import dayjs from 'dayjs';
import {Cascader, CascaderProps} from 'antd';

import {YearSelectOptions} from '~/entities/selects/years/model/constants';
import {EMonths, MonthNamesRu, MonthsTillCurrentSelectOptions} from '~/entities/selects/months/model/constants';
import ChevronDown from '~/assets/icons/chevron-down.svg?react';

interface IYearsAndMonthsProps {
    year: number;
    month: EMonths;
    onChange: (year: number, month: EMonths) => void;
}

export const MonthsSelects = ({year, month, onChange}: IYearsAndMonthsProps) => {
    const handleChange: CascaderProps['onChange'] = ([changedYear, changedMonth]) => {
        if (!changedYear || !changedMonth) return;

        onChange(Number(changedYear), changedMonth as EMonths);
    };

    const getMonthOptions = (targetYear: number) => (targetYear === dayjs().year()
        ? MonthsTillCurrentSelectOptions
        : Object.values(EMonths).map(m => ({
            value: m,
            label: MonthNamesRu[m],
        })));

    const options = YearSelectOptions.map(yearOption => ({
        value: String(yearOption.value),
        label: String(yearOption.label),
        children: getMonthOptions(yearOption.value),
    }));

    return (
        <Cascader
            style={{width: 'auto'}}
            size="large"
            suffixIcon={<ChevronDown />}
            options={options}
            onChange={handleChange}
            allowClear={false}
            value={[String(year), month as string]}
            displayRender={labels => (labels[0] === dayjs().year().toString() ? labels[1] : labels.join(' / '))}
        />
    );
};
