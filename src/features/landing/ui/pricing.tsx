import {Flex, List, Tag, Typography} from 'antd';

import CheckMark from '~/assets/icons/check-mark.svg?react';

const pricingPlans = [
    {
        name: 'Бесплатный',
        features: [
            {
                name: 'Все функции',
                included: true,
            },
            {
                name: 'Реклама',
                included: false,
            },
        ],
        description: 'Наверное, потом мы будем показывать рекламу всякого говна от банков, серваки сами себя'
            + ' не оплатят. В худшем случае - добавим стратегии, автоследование и прочие механизмы для передачи '
            + 'ответственности за свою жизнь каким-то другим людям, заработаем комиссию.',
    },
    {
        name: 'Премиум-фемили энтерпрайз',
        features: [
            {
                name: 'Все функции',
                included: true,
            },
            {
                name: 'Семейный доступ и совместные портфели',
                included: true,
            },
            {
                name: 'Мгновенное обновление стоимости активов',
                included: true,
            },
            {
                name: 'Локальное хранение и экспорт данных',
                included: true,
            },
            {
                name: 'Реклама',
                included: false,
            },
        ],
        description: '(как-нибудь потом)',
    },
];

export const PricingSection = () => (
    <Flex
        vertical
        gap={32}
        style={{
            width: '100%',
            margin: '40px 0',
        }}
    >
        <Typography.Title level={2} style={{textAlign: 'center'}}>
            Тарифы и наш профит
        </Typography.Title>
        <Flex gap={24} wrap="wrap" justify="center">
            {pricingPlans.map((plan, index) => (
                <List
                    // eslint-disable-next-line react/no-array-index-key
                    key={index}
                    header={<Typography.Title level={4}>{plan.name}</Typography.Title>}
                    bordered
                    style={{
                        width: 400,
                        borderRadius: 8,
                        backgroundColor: '#fff',
                    }}
                    dataSource={plan.features}
                    renderItem={feature => (
                        <List.Item>
                            <Flex justify="space-between" style={{width: '100%'}}>
                                <Typography.Text>{feature.name}</Typography.Text>
                                {feature.included ? (
                                    <Tag style={{maxHeight: 24}} color="green-inverse">
                                        <CheckMark width={10} style={{marginBottom: -2}} />
                                    </Tag>
                                ) : (
                                    <Tag color="red">✕</Tag>
                                )}
                            </Flex>
                        </List.Item>
                    )}
                    footer={(
                        <Typography.Text type="secondary">
                            {plan.description}
                        </Typography.Text>
                    )}
                />
            ))}
        </Flex>
    </Flex>
);
