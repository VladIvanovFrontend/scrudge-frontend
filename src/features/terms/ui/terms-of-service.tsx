import React from 'react';
import {Card, Typography, ConfigProvider} from 'antd';

import {Paragraph} from './paragraph';
import {ListItem} from './list-Item';

// eslint-disable-next-line @typescript-eslint/naming-convention
const {Title, Text} = Typography;

const TermsOfService = () => (
    <ConfigProvider
        theme={{
            components: {
                // eslint-disable-next-line @typescript-eslint/naming-convention
                Typography: {
                    titleMarginBottom: 16,
                    titleMarginTop: 24,
                },
            },
        }}
    >
        <Card style={{maxWidth: 1200, margin: '0 auto', padding: 24}}>
            <Typography>
                <Title level={3} style={{textAlign: 'center', marginBottom: 24}}>
                    ПОЛЬЗОВАТЕЛЬСКОЕ СОГЛАШЕНИЕ<br />
                    <Text type="secondary" style={{fontSize: '18px'}}>для сервиса capitrade.ru</Text>
                </Title>

                <Title level={4}>1. Общие положения</Title>
                <Paragraph>
                    <Text strong>1.1.</Text> Настоящее Пользовательское соглашение (далее — «Соглашение»)
                    регулирует отношения между ПНПД Ковалёвым Валентином Вячеславовичем, ИНН 236104351062,q
                    статус ПНПД присвоен 12.08.2020 ИФНС №4 по г. Краснодару (capitrade.ru, далее — «Администрация»)
                    и пользователем сервиса capitrade.ru (далее — «Сервис»).
                </Paragraph>
                <Paragraph>
                    <Text strong>1.2.</Text> Сервис предоставляет пользователям возможность агрегации
                    финансовых данных через подключение банковских API для анализа счетов и networth.
                </Paragraph>
                <Paragraph>
                    <Text strong>1.3.</Text> Использование Сервиса означает безусловное согласие с
                    условиями Соглашения. Если пользователь не согласен — он обязан немедленно прекратить
                    использование Сервиса.
                </Paragraph>
                <Paragraph>
                    <Text strong>1.4.</Text> Сервис не является платежным системой, брокером или
                    финансовым советником. Данные носят информационный характер.
                </Paragraph>

                <Title level={4}>2. Права и обязанности сторон</Title>
                <Paragraph>
                    <Text strong>2.1.</Text> Пользователь вправе:
                </Paragraph>
                <ListItem>Использовать функционал Сервиса в личных целях.</ListItem>
                <ListItem>Требовать удаления своих данных (в рамках закона).</ListItem>

                <Paragraph>
                    <Text strong>2.2.</Text> Пользователь обязуется:
                </Paragraph>
                <ListItem>Не передавать третьим лицам доступ к своему аккаунту и банковским API.</ListItem>
                <ListItem>Не использовать автоматизированные скрипты для взаимодействия с Сервисом.</ListItem>
                <ListItem>Самостоятельно обеспечивать безопасность своих учетных данных.</ListItem>
                <ListItem>Не размещать чужие персональные данные без согласия.</ListItem>

                <Paragraph>
                    <Text strong>2.3.</Text> Администрация вправе:
                </Paragraph>
                <ListItem>Блокировать аккаунты при нарушении условий Соглашения без объяснения причин.</ListItem>
                <ListItem>Требовать подтверждения личности пользователя.</ListItem>
                <ListItem>Изменять условия Соглашения в одностороннем порядке (актуальная версия публикуется на сайте
                    ).
                </ListItem>
                <ListItem>Прекращать работу Сервиса для технического обслуживания.</ListItem>

                <Paragraph>
                    <Text strong>2.4.</Text> Администрация обязуется:
                </Paragraph>
                <ListItem>Обрабатывать персональные данные в соответствии с ФЗ-152 «О персональных данных».</ListItem>
                <ListItem>Не передавать данные пользователей третьим лицам, кроме случаев, предусмотренных законом
                    (например, по запросу суда).
                </ListItem>

                <Title level={4}>3. Ответственность и ограничения</Title>
                <Paragraph>
                    <Text strong>3.1.</Text> Администрация не несет ответственности:
                </Paragraph>
                <ListItem>За убытки, вызванные использованием/неиспользованием Сервиса.</ListItem>
                <ListItem>За некорректную работу из-за действий банков/провайдеров API.</ListItem>
                <ListItem>За утерю данных при форс-мажоре (кибератаки, сбои инфраструктуры и т.п.).</ListItem>
                <ListItem>За действия пользователей, нарушивших условия Соглашения.</ListItem>

                <Paragraph>
                    <Text strong>3.2.</Text> Пользователь соглашается, что:
                </Paragraph>
                <ListItem>Данные из банковских API могут обрабатываться с задержкой.</ListItem>
                <ListItem>Администрация не гарантирует 100% точность агрегированной информации.</ListItem>

                <Title level={4}>4. Персональные данные и банковские API</Title>
                <Paragraph>
                    <Text strong>4.1.</Text> Подключая банковские API, пользователь подтверждает, что:
                </Paragraph>
                <ListItem>Имеет право на доступ к этим данным.</ListItem>
                <ListItem>Осознает риски передачи учетных данных.</ListItem>

                <Paragraph>
                    <Text strong>4.2.</Text> Администрация не хранит банковские реквизиты (логины/пароли),
                    если иное не предусмотрено технологией API.
                </Paragraph>

                <Title level={4}>5. Заключительные положения</Title>
                <Paragraph>
                    <Text strong>5.1.</Text> Соглашение действует с момента начала использования Сервиса.
                </Paragraph>
                <Paragraph>
                    <Text strong>5.2.</Text> Споры разрешаются в суде по месту регистрации Администрации.
                </Paragraph>
                <Paragraph>
                    <Text strong>5.3.</Text> Если часть условий признана недействительной — остальные сохраняют силу.
                </Paragraph>
            </Typography>
        </Card>
    </ConfigProvider>
);

// eslint-disable-next-line import/no-default-export
export default TermsOfService;
