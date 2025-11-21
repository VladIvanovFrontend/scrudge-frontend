import {Streams} from '~/entities/streams';
import {Debts} from '~/entities/debt';
import {Asset} from '~/entities/asset';

export enum EModules {
    STREAMS= 'STREAMS',
    ASSETS= 'ASSETS',
    DEBTS= 'DEBTS',
}

export const FinancesComponentByModule = {
    [EModules.STREAMS]: Streams,
    [EModules.ASSETS]: Asset,
    [EModules.DEBTS]: Debts,
};
