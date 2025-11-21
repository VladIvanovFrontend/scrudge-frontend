import React, {useState} from 'react';
import dayjs from 'dayjs';

import {useGetAssetsByMonthQuery} from '~/store/services/asset/asset.api';
import {EMonths} from '~/entities/selects/months/model/constants';
import {Networth} from '~/entities/networth';

export const UserNetworth = () => {
    const [selectedYear, setSelectedYear] = useState(dayjs().year());

    const {data, isLoading} = useGetAssetsByMonthQuery({
        year: selectedYear,
        month: Object.values(EMonths)[dayjs().month()],
    });
    return (
        <Networth
            data={data || []}
            isLoading={isLoading}
            selectedYear={selectedYear}
            setSelectedYear={setSelectedYear}
        />
    );
};
