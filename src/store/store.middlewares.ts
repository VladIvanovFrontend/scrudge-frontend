import {initialApi} from '~/store/services/initialApi';
import {debtsApiMiddleware} from '~/store/services/debts/debts.api';
import {assetsApiMiddleware} from '~/store/services/asset/asset.api';
import {streamsApiMiddleware} from '~/store/services/streams/streams.api';

export const middlewares = [
    initialApi.middleware,
    debtsApiMiddleware,
    assetsApiMiddleware,
    streamsApiMiddleware,
];
