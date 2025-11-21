import React, {useState} from 'react';
import {Button, Flex, Modal, Typography} from 'antd';

export const AboutModal = () => {
    const [open, setIsOpen] = useState(true);

    return (
        <Flex>
            <Modal centered width={600} onCancel={() => setIsOpen(false)} open={open} footer={null} >
                <Flex justify="center" style={{padding: '20px 0 60px'}}>
                    <Flex align="center" vertical style={{maxWidth: 400}} gap={8} >
                        <Typography.Title level={1} >
                            Что такое mynetworth?
                        </Typography.Title>
                        <Typography.Text>
                            Мы сервис, который поможет зрело управлять финансами и стать финансово независимым
                        </Typography.Text>
                        <Button onClick={() => setIsOpen(false)} style={{marginTop: 80}} block type="primary">
                            Хорошо
                        </Button>
                    </Flex>
                </Flex>
            </Modal>
        </Flex>
    );
};
