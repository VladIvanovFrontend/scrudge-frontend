import {TStream} from '~/models/streams.model';
import {TAsset} from '~/models/asset.model';

export const OVERVIEW_MOCK_ASSETS: TAsset[] = [{
    type: 'STOCKS',
    description: 'Акции',
    value: 103213.0,
    difference: 102102.0,
    growthIndex: 101.0881275587158,
}, {
    type: 'SAVINGS',
    description: 'Сбережения',
    value: 50001.0,
    difference: 24121.0,
    growthIndex: 207.29240081256995,
}, {
    type: 'REAL_ESTATE',
    description: 'Недвижимость',
    value: 50000.0,
    difference: 0.0,
    growthIndex: 0.0,
}, {
    type: 'PROPERTY',
    description: 'Имущество',
    value: 90000.0,
    difference: 80000.0,
    growthIndex: 112.5,
}];

export const OVERVIEW_MOCK_STREAMS: TStream[] = [{
    type: 'INCOME',
    description: 'Доход',
    value: 145000.0,
    difference: 20000.0,
}, {
    type: 'DIVIDENDS',
    description: 'Дивиденды',
    value: 14964.015,
    difference: 4000.0,
}, {
    type: 'RENT',
    description: 'Рента',
    value: 0.0,
    difference: -40000.0,
}, {
    type: 'PAYMENTS',
    description: 'Выплаты',
    value: -100000.0,
    difference: -29000.0,
}];
