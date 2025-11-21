import {Avatar, Card, Flex, Typography} from 'antd';
import {UserOutlined} from '@ant-design/icons';

import WolfAvatar from '~/assets/images/wolf.png';
import LeadAvatar from '~/assets/images/lead-avatar.jpg';

const experts = [
    {
        name: 'Вовк',
        text: 'Не у всех получится стать рантье или жить на дивиденды, даже если постараться. Но если у кого и получится, то только у тех, кто попытался.',
        avatar: WolfAvatar,
    },
    {
        name: 'Алексей Марков',
        text: 'Не очень понимаю зачем делать второй snowball/intelinvest/divplan (этот вроде помер) Какая-то есть особая фишка, или это b2b-сервис, или что',
    },
    {
        name: 'Наш продакт',
        text: 'Никому не нужен второй snowballincome. Но вдруг нужен первый iCapa',
        avatar: LeadAvatar,
    },
];

export const ExpertTestimonials = () => (
    <div style={{
        width: '100%',
        margin: '80px 0',
        padding: '0 24px',
        borderRadius: '8px',
        backgroundColor: '#f9f9f9',
    }}
    >
        <Flex
            vertical
            gap={32}
            style={{
                maxWidth: 1200,
                margin: '0 auto',
            }}
        >
            <Typography.Title
                level={2}
                style={{
                    textAlign: 'center',
                    marginBottom: 16,
                }}
            >
                Эксперты о нас
            </Typography.Title>

            <Flex gap={24} wrap="wrap" justify="center">
                {experts.map((expert, index) => (
                    <Card
                        // eslint-disable-next-line react/no-array-index-key
                        key={index}
                        hoverable
                        style={{
                            width: '100%',
                            maxWidth: 380,
                            borderRadius: 12,
                            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                        }}
                        styles={{
                            body: {
                                padding: 24,
                            },
                        }}
                    >
                        <Flex gap={16} align="flex-start">
                            <Avatar
                                size={64}
                                src={expert.avatar}
                                icon={<UserOutlined />}
                                style={{
                                    backgroundColor: '#1890ff',
                                    fontSize: 24,
                                    flexShrink: 0,
                                }}
                            />
                            <Flex vertical gap={8}>
                                <Typography.Text strong style={{fontSize: 16}}>
                                    {expert.name}
                                </Typography.Text>
                                <Typography.Text style={{
                                    color: '#666',
                                    lineHeight: 1.6,
                                }}
                                >
                                    {/* eslint-disable-next-line react/no-unescaped-entities */}
                                    "{expert.text}"
                                </Typography.Text>
                            </Flex>
                        </Flex>
                    </Card>
                ))}
            </Flex>
        </Flex>
    </div>
);
