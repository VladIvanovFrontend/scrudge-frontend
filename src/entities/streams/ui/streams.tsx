import React, {useState} from 'react';
import dayjs from 'dayjs';
import {Flex, Skeleton} from 'antd';

import {useGetStreamsByMonthQuery} from '~/store/services/streams/streams.api';
import {LoadingWrapper} from '~/shared/ui/loading-wrapper';
import {StreamsSummary} from '~/entities/streams/ui/streams-summary';
import {StreamsCard} from '~/entities/streams/ui/streams-card';
import {EMonths} from '~/entities/selects/months/model/constants';

export const Streams = () => {
    const [year, setYear] = useState<number>(dayjs().year());
    const [month, setMonth] = useState<EMonths>(Object.values(EMonths)[dayjs().month()]);

    const {data, isLoading, isFetching} = useGetStreamsByMonthQuery({year, month});

    const handleDateChange = (newYear: number, newMonth: EMonths) => {
        setYear(newYear);
        setMonth(newMonth);
    };

    return (
        <Flex vertical gap={6}>
            <StreamsSummary
                year={year}
                month={month}
                onDateChange={handleDateChange}
                streams={data || []}
                isLoading={isLoading || isFetching}
            />
            {isLoading || isFetching ? (
                <LoadingWrapper>
                    <Skeleton active />
                    <Skeleton active />
                    <Skeleton active />
                    <Skeleton active />
                </LoadingWrapper>
            ) : data?.map(stream => (
                <StreamsCard key={stream.type} stream={stream} month={month} year={year} />
            ))}
        </Flex>
    );
};
