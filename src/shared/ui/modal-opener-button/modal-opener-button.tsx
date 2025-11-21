import React, {ReactNode, useState} from 'react';
import {Button, ButtonProps} from 'antd';

export interface IBaseModalProps {
    isOpen?: boolean;
    onClose: () => void;
}

export interface IModalOpenerButtonProps extends Omit<ButtonProps, 'onClick'> {
    modal: (isOpen: boolean, onClose: () => void) => ReactNode;
}

export const ModalOpenerButton = ({modal, ...props}: IModalOpenerButtonProps) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <>
            <Button onClick={() => setIsOpen(true)} {...props} />
            {isOpen && modal(isOpen, () => setIsOpen(false))}
        </>
    );
};
