import React from 'react';
import cn from 'classnames';
import {Button, ButtonProps} from 'antd';
import './icon-button.less';

export interface IIconButtonProps extends ButtonProps {
    ghost?: boolean;
}

export const IconButton = ({ghost, ...props}: IIconButtonProps) => (
    <Button type="default" {...props} className={cn('icon-button', props.className, {ghost})} />
);
