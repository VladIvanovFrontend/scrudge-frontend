import React, {useState} from 'react';
import {Drawer} from 'antd';

import {IconButton} from '~/shared/ui/icon-button/icon-button';
import {ProfileContent} from '~/features/profile/ui/profile-content';
import ProfileIcon from '~/assets/icons/profile.svg?react';

export const OpenProfileDrawer = () => {
    const [open, setOpen] = useState(false);
    const showDrawer = () => {
        setOpen(true);
    };

    const onClose = () => {
        setOpen(false);
    };

    return (
        <>
            <IconButton
                style={{width: '72px', height: '64px'}}
                icon={<ProfileIcon />}
                onClick={showDrawer}
            />
            <Drawer
                width={360}
                title={null}
                closable={false}
                onClose={onClose}
                open={open}
            >
                <ProfileContent onClose={onClose} />
            </Drawer>
        </>
    );
};
