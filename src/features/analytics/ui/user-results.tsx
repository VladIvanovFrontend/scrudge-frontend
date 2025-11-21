import React, {useState} from 'react';
import dayjs from 'dayjs';

import {useGetStreamsByMonthQuery} from '~/store/services/streams/streams.api';
import {Results} from '~/entities/analytics-result-grid';

export const UserResults = () => {
    const [selectedYear, setSelectedYear] = useState(dayjs().year());

    const {
        data,
        isLoading,
    } = useGetStreamsByMonthQuery({
        year: selectedYear,
    });
    return (
        <Results
            data={data || []}
            isLoading={isLoading}
            selectedYear={selectedYear}
            setSelectedYear={setSelectedYear}
        />
    );
};
