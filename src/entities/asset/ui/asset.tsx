import React, {useState} from 'react';
import dayjs from 'dayjs';
import {Flex, Skeleton} from 'antd';

import {useGetAssetsByMonthQuery} from '~/store/services/asset/asset.api';
import {LoadingWrapper} from '~/shared/ui/loading-wrapper';
import {EMonths} from '~/entities/selects/months/model/constants';
import {AssetSummary} from '~/entities/asset/ui/asset-summary';
import {AssetCard} from '~/entities/asset/ui/asset-card';

export const Asset = () => {
    const [month, setMonth] = useState<EMonths>(Object.values(EMonths)[dayjs().month()]);
    const [year, setYear] = useState<number>(dayjs().year());

    const {data, isLoading, isFetching} = useGetAssetsByMonthQuery({year, month});

    const handleDateChange = (newYear: number, newMonth: EMonths) => {
        setYear(newYear);
        setMonth(newMonth);
    };

    return (
        <Flex vertical gap={6}>
            <AssetSummary
                year={year}
                month={month}
                onDateChange={handleDateChange}
                assets={data || []}
                isLoading={isLoading || isFetching}
            />
            {isLoading || isFetching ? (
                <LoadingWrapper>
                    <Skeleton active />
                    <Skeleton active />
                    <Skeleton active />
                    <Skeleton active />
                </LoadingWrapper>
            ) : data?.map(asset => (
                <AssetCard key={asset.type} asset={asset} month={month} year={year} />
            ))}
        </Flex>
    );
};
