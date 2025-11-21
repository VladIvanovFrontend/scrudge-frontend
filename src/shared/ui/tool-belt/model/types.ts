import {ReactNode} from 'react';

export interface IToolBeltItem<T extends string > {
    key: T;
    icon: ReactNode;
}
