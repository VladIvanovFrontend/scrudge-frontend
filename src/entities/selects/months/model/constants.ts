import dayjs from 'dayjs';

import {YearSelectOptions} from '~/entities/selects/years/model/constants';

export enum EMonths {
  JANUARY = 'January',
  FEBRUARY = 'February',
  MARCH = 'March',
  APRIL = 'April',
  MAY = 'May',
  JUNE = 'June',
  JULY = 'July',
  AUGUST = 'August',
  SEPTEMBER = 'September',
  OCTOBER = 'October',
  NOVEMBER = 'November',
  DECEMBER = 'December',
}
export const MonthNamesRu = {
    [EMonths.JANUARY]: 'Январь',
    [EMonths.FEBRUARY]: 'Февраль',
    [EMonths.MARCH]: 'Март',
    [EMonths.APRIL]: 'Апрель',
    [EMonths.MAY]: 'Май',
    [EMonths.JUNE]: 'Июнь',
    [EMonths.JULY]: 'Июль',
    [EMonths.AUGUST]: 'Август',
    [EMonths.SEPTEMBER]: 'Сентябрь',
    [EMonths.OCTOBER]: 'Октябрь',
    [EMonths.NOVEMBER]: 'Ноябрь',
    [EMonths.DECEMBER]: 'Декабрь',
};

export const MonthsSelectOptions = Object.values(EMonths).map(month => ({
    label: MonthNamesRu[month],
    value: month,
}));

export const MonthsTillCurrentSelectOptions = Object.values(EMonths).slice(0, dayjs().month() + 1).map(month => ({
    label: MonthNamesRu[month],
    value: month,
}));

export const MonthsAndYearsCascaderOptions = YearSelectOptions.map(year => ({
    value: year.value,
    label: year.label,
    children: (year.value === dayjs().year()
        ? MonthsTillCurrentSelectOptions
        : MonthsSelectOptions),
}));
