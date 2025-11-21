import {Card, Col, Flex, Row, Typography} from 'antd';
import {BulbOutlined, CarOutlined, FundOutlined, GoldOutlined, HomeOutlined, StockOutlined} from '@ant-design/icons';

const philosophyItems = [
    {
        title: 'Акции*',
        content: 'Доля в стабильных предприятиях, с простой бизнес-моделью, которая приносит тебе дивиденды - это круто.',
        icon: <StockOutlined />,
        color: '#f6ffed',
        borderColor: '#b7eb8f',
        textColor: '#237804',
    },
    {
        title: 'Сбережения*',
        content: 'Золото - деньги. Остальное - финансовые обязательства. Но по привычке к ним относим еще кэш, вклады, облигации, соответствующие паи и т.д.',
        icon: <GoldOutlined />,
        color: '#fffbe6',
        borderColor: '#ffe58f',
        textColor: '#ad8b00',
    },
    {
        title: 'Недвижимость*',
        content: 'В прямом владении или через фонд, стабильная и приносящая прибыль с арендного потока - прекрасно.',
        icon: <HomeOutlined />,
        color: '#e6f7ff',
        borderColor: '#91d5ff',
        textColor: '#0050b3',
    },
    {
        title: 'Имущество*',
        content: 'Квартира, в которой живешь, автомобиль, ноутбук и прочее, что требует обслуживания за деньги, но может быть продано при необходимости. Дело благое.',
        icon: <CarOutlined />,
        color: '#fff2f0',
        borderColor: '#ffccc7',
        textColor: '#cf1322',
    },
    {
        title: 'Фонды*',
        content: 'ну ладно.',
        icon: <FundOutlined />,
        color: '#f9f0ff',
        borderColor: '#d3adf7',
        textColor: '#531dab',
    },
    {
        title: 'Принципы*',
        content: '  - не покупаем мусор и не маемся ребалансировками\n'
            + '  - не учитываем спекулятивные позиции и вообще\n'
            + '  - оцениваем и планируем свои результаты в годах',
        icon: <BulbOutlined />,
        color: '#e6fffb',
        borderColor: '#87e8de',
        textColor: '#006d75',
    },
];

export const PhilosophySection = () => (
    <Flex
        vertical
        gap={32}
        style={{
            width: '100%',
            margin: '40px 0',
        }}
    >
        <Typography.Title level={2} style={{textAlign: 'center'}}>
            Наша философия инвестирования
        </Typography.Title>
        {/* eslint-disable-next-line @typescript-eslint/no-magic-numbers */}
        <Row gutter={[24, 24]}>
            {philosophyItems.map((item, index) => (
                // eslint-disable-next-line react/no-array-index-key
                <Col key={index} xs={24} md={12} lg={8}>
                    <Card
                        styles={{
                            header: {
                                backgroundColor: item.color,
                                borderColor: item.borderColor,
                                color: item.textColor,

                            },
                            body: {
                                backgroundColor: item.color,
                                borderColor: item.borderColor,
                                color: item.textColor,
                            },
                        }}
                        title={(
                            <Flex align="center" gap={8}>
                                {item.icon}
                                <span>{item.title}</span>
                            </Flex>
                        )}
                        style={{
                            borderColor: item.borderColor,
                        }}
                    >
                        <Typography.Text style={{color: item.textColor, whiteSpace: 'pre-wrap', fontSize: 16}}>
                            {item.content}
                        </Typography.Text>
                    </Card>
                </Col>
            ))}
        </Row>
        <Typography.Text type="secondary" style={{textAlign: 'center'}}>
            *Не является инвестиционной рекомендацией. Это наш подход к управлению капиталом.
        </Typography.Text>
    </Flex>
);
