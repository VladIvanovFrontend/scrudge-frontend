import {Button, Flex, Typography} from 'antd';

import {EAppUrls} from '~/shared/constants/urls/urls.constants';

export const TeamAndInvestment = () => (
    <Flex
        gap={40}
        style={{
            width: '100%',
            margin: '40px 0',
        }}
        justify="center"
        wrap="wrap"
    >
        <Flex vertical gap={16}>
            <Typography.Title level={2} style={{textAlign: 'left'}}>
                Команда
            </Typography.Title>
            <Typography.Text style={{
                textAlign: 'left',
                maxWidth: 600,
                fontSize: 16,
            }}
            >
                Заходите в чат телеграм, пообщаемся. А то вдруг нас с работы СБ повыгоняет за свой сервис. А так мы
                сделаем вид, что просто в чате сидим.
            </Typography.Text>
            <Flex>
                <Button type="primary" href="https://t.me/+QeiA0Dvfd5owYzNi" target="_blank">
                    Присоединиться к чату
                </Button>
            </Flex>
        </Flex>

        <Flex vertical gap={16} align="end">
            <Typography.Title level={2} style={{textAlign: 'right'}}>
                Инвестировать в iCapa
            </Typography.Title>
            <Typography.Text style={{
                textAlign: 'right',
                maxWidth: 600,
                fontSize: 16,
            }}
            >
                Пока еще не надо. Потом мб уже не надо будет. Лучше в чат зайдите или попробуйте сервис, нам еще
                работать и работать над ним, с этими API банковскими и требованиями можно прифигеть, хоть будем
                иногда выдыхать и работать над фичами для пользователей.
            </Typography.Text>
            <Flex>
                <Button type="primary" href={EAppUrls.Home}>
                    Войти
                </Button>
            </Flex>
        </Flex>
    </Flex>
);
