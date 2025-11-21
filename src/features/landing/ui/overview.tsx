import React, {useState} from 'react';
import dayjs from 'dayjs';
import {Button, Carousel, Flex, Typography} from 'antd';

import {EAppUrls} from '~/shared/constants/urls/urls.constants';
import {OVERVIEW_MOCK_ASSETS, OVERVIEW_MOCK_STREAMS} from '~/features/landing/model/mocks';
import {Networth} from '~/entities/networth';
import {InvestmentEfficiency} from '~/entities/investment-efficiency';
import {Results} from '~/entities/analytics-result-grid';
import Logo from '~/assets/icons/logo.svg?react';

import '../styles/carousel.less';

export const Overview = () => {
    const [selectedYear, setSelectedYear] = useState(dayjs()
        .year());

    return (
        <>
            <Flex
                justify="space-between"
                align="center"
                style={{
                    width: '100%',
                    padding: '24px 0',
                    margin: '0 auto',
                }}
            >
                <Flex gap={16} align="center">
                    <Logo width={52} height={52} />
                    <Typography.Title
                        level={1}
                        style={{
                            margin: 0,
                            fontWeight: 600,
                            fontSize: 28,
                        }}
                    >
                        Капитрейд
                    </Typography.Title>
                </Flex>
                <Button type="primary" href={EAppUrls.Home}>Войти</Button>
            </Flex>

            <Flex
                justify="center"
                align="center"
                gap={48}
                wrap="wrap"
                style={{
                    width: '100%',
                    margin: '0 auto',
                    padding: '48px 0',
                }}
            >
                <Flex
                    vertical
                    gap={24}
                    style={{
                        flex: 1,
                        minWidth: 300,
                    }}
                >
                    <Typography.Text
                        style={{
                            fontSize: 20,
                            lineHeight: 1.6,
                            color: '#333',
                            fontWeight: 400,
                        }}
                    >
                        Удобный способ управления финансами для тех, кто хочет стать Old money, сформировать пассивный
                        доход, пенсию или просто достичь финансовой гибкости.
                    </Typography.Text>

                    <Flex>
                        <Button
                            href={EAppUrls.Home}
                            type="primary"
                            size="large"
                        >
                            Начать бесплатно
                        </Button>
                    </Flex>
                </Flex>
                <Flex
                    vertical
                    className="carousel-container"
                >
                    <Carousel
                        autoplay={{dotDuration: true}}
                        infinite
                        autoplaySpeed={3000}
                        className="landing-overview-carousel"
                    >
                        <Networth
                            data={OVERVIEW_MOCK_ASSETS}
                            isLoading={false}
                            selectedYear={selectedYear}
                            setSelectedYear={setSelectedYear}
                        />
                        <InvestmentEfficiency
                            data={OVERVIEW_MOCK_ASSETS}
                            isLoading={false}
                            selectedYear={selectedYear}
                            setSelectedYear={setSelectedYear}
                        />
                        <Results
                            data={OVERVIEW_MOCK_STREAMS}
                            isLoading={false}
                            selectedYear={selectedYear}
                            setSelectedYear={setSelectedYear}
                        />
                    </Carousel>
                </Flex>
            </Flex>
        </>
    );
};
